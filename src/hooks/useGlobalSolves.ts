import { useCallback, useEffect, useRef, useState } from 'react';
import type { GameModeId } from '../types/game';
import { getTodayUtcKey } from '../utils/classicGame';

export type GlobalSolveCounts = Record<GameModeId, number | null>;
export type PlayerSolveRanks = Record<GameModeId, number | null>;

const MODES: GameModeId[] = ['classic', 'quote', 'portrait'];

function getReportedKey(utcDate: string, mode: GameModeId): string {
  return `dunedle_reported_${utcDate}_${mode}`;
}

function getRankKey(utcDate: string, mode: GameModeId): string {
  return `dunedle_rank_${utcDate}_${mode}`;
}

function loadStoredRanks(utcDate: string): PlayerSolveRanks {
  const ranks: PlayerSolveRanks = {
    classic: null,
    quote: null,
    portrait: null,
  };

  if (typeof window === 'undefined') return ranks;

  for (const mode of MODES) {
    try {
      const raw = window.localStorage.getItem(getRankKey(utcDate, mode));
      if (!raw) continue;
      const parsed = Number(raw);
      if (Number.isInteger(parsed) && parsed > 0) {
        ranks[mode] = parsed;
      }
    } catch {
      // Ignore storage read errors
    }
  }

  return ranks;
}

function isAlreadyReported(utcDate: string, mode: GameModeId): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(getReportedKey(utcDate, mode)) === '1';
  } catch {
    return false;
  }
}

export function useGlobalSolves() {
  const [utcDate, setUtcDate] = useState<string>(() => getTodayUtcKey());
  const [counts, setCounts] = useState<GlobalSolveCounts>({
    classic: null,
    quote: null,
    portrait: null,
  });
  const [ranks, setRanks] = useState<PlayerSolveRanks>(() =>
    loadStoredRanks(getTodayUtcKey())
  );
  const inFlightRef = useRef<Set<string>>(new Set());

  const fetchCounts = useCallback(async (dateKey: string) => {
    try {
      const res = await fetch(
        `/api/solves?date=${encodeURIComponent(dateKey)}`,
        {
          headers: { Accept: 'application/json' },
        }
      );

      if (!res.ok) return;
      const contentType = res.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) return;

      const data = (await res.json()) as Partial<Record<GameModeId, unknown>>;
      if (
        typeof data.classic !== 'number' ||
        typeof data.quote !== 'number' ||
        typeof data.portrait !== 'number' ||
        !Number.isFinite(data.classic) ||
        !Number.isFinite(data.quote) ||
        !Number.isFinite(data.portrait)
      ) {
        return;
      }

      setCounts({
        classic: Math.max(0, Math.floor(data.classic)),
        quote: Math.max(0, Math.floor(data.quote)),
        portrait: Math.max(0, Math.floor(data.portrait)),
      });
    } catch {
      // Silent fallback: keep counts null when API is unavailable (e.g. local vite dev)
    }
  }, []);

  useEffect(() => {
    void fetchCounts(utcDate);
    setRanks(loadStoredRanks(utcDate));
  }, [fetchCounts, utcDate]);

  // Watch for 00:00 UTC rollover
  useEffect(() => {
    const timer = window.setInterval(() => {
      const nextDate = getTodayUtcKey();
      setUtcDate((prev) => (prev === nextDate ? prev : nextDate));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const reportModeSolve = useCallback(async (mode: GameModeId) => {
    const todayUtc = getTodayUtcKey();
    const dedupeKey = `${todayUtc}:${mode}`;

    if (isAlreadyReported(todayUtc, mode) || inFlightRef.current.has(dedupeKey)) {
      return;
    }

    inFlightRef.current.add(dedupeKey);

    try {
      const res = await fetch('/api/solves', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ mode }),
      });

      if (!res.ok) return;
      const contentType = res.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) return;

      const data = (await res.json()) as { count?: unknown };
      if (typeof data.count !== 'number' || !Number.isFinite(data.count)) {
        return;
      }

      const solvedCount = Math.max(1, Math.floor(data.count));

      try {
        window.localStorage.setItem(getReportedKey(todayUtc, mode), '1');
        window.localStorage.setItem(
          getRankKey(todayUtc, mode),
          String(solvedCount)
        );
      } catch {
        // Ignore storage errors
      }

      setCounts((prev) => ({
        ...prev,
        [mode]: Math.max(prev[mode] ?? 0, solvedCount),
      }));

      setRanks((prev) => ({
        ...prev,
        [mode]: solvedCount,
      }));
    } catch {
      // Silent fallback on network/dev error
    } finally {
      inFlightRef.current.delete(dedupeKey);
    }
  }, []);

  return {
    counts,
    ranks,
    reportModeSolve,
  };
}
