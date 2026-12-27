import { useCallback, useEffect, useState } from 'react';
import type { GameModeId } from '../types/game';
import { getTodayUtcKey } from '../utils/classicGame';

const STORAGE_KEY = 'dunedle_stats_v1';

export interface StoredDunedleStats {
  currentStreak: number;
  maxStreak: number;
  lastSolvedDateUtc: string | null;
  solvedDateUtc: string;
  solvedToday: Record<GameModeId, boolean>;
  classicWins: number;
  classicTotalTries: number;
  classicBestTries: number | null;
}

function getYesterdayUtcKey(): string {
  const now = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function createDefaultStats(todayUtc: string): StoredDunedleStats {
  return {
    currentStreak: 0,
    maxStreak: 0,
    lastSolvedDateUtc: null,
    solvedDateUtc: todayUtc,
    solvedToday: {
      classic: false,
      quote: false,
      portrait: false,
    },
    classicWins: 0,
    classicTotalTries: 0,
    classicBestTries: null,
  };
}

function loadStats(): StoredDunedleStats {
  const todayUtc = getTodayUtcKey();
  if (typeof window === 'undefined') {
    return createDefaultStats(todayUtc);
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStats(todayUtc);
    const parsed = JSON.parse(raw) as Partial<StoredDunedleStats>;

    const isSameDay = parsed.solvedDateUtc === todayUtc;
    const solvedToday: Record<GameModeId, boolean> = isSameDay
      ? {
          classic: Boolean(parsed.solvedToday?.classic),
          quote: Boolean(parsed.solvedToday?.quote),
          portrait: Boolean(parsed.solvedToday?.portrait),
        }
      : { classic: false, quote: false, portrait: false };

    const yesterdayUtc = getYesterdayUtcKey();
    const streakStillAlive =
      parsed.lastSolvedDateUtc === todayUtc ||
      parsed.lastSolvedDateUtc === yesterdayUtc;

    return {
      currentStreak: streakStillAlive ? Number(parsed.currentStreak) || 0 : 0,
      maxStreak: Number(parsed.maxStreak) || 0,
      lastSolvedDateUtc: parsed.lastSolvedDateUtc ?? null,
      solvedDateUtc: todayUtc,
      solvedToday,
      classicWins: Number(parsed.classicWins) || 0,
      classicTotalTries: Number(parsed.classicTotalTries) || 0,
      classicBestTries:
        typeof parsed.classicBestTries === 'number'
          ? parsed.classicBestTries
          : null,
    };
  } catch {
    return createDefaultStats(todayUtc);
  }
}

export function useDunedleStats() {
  const [stats, setStats] = useState<StoredDunedleStats>(() => loadStats());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [stats]);

  const recordModeWin = useCallback((modeId: GameModeId, tries?: number) => {
    setStats((prev) => {
      const todayUtc = getTodayUtcKey();
      const baseSolved =
        prev.solvedDateUtc === todayUtc
          ? prev.solvedToday
          : { classic: false, quote: false, portrait: false };

      if (baseSolved[modeId]) {
        return prev;
      }

      const nextSolved: Record<GameModeId, boolean> = {
        ...baseSolved,
        [modeId]: true,
      };

      const anySolvedBefore = Object.values(baseSolved).some(Boolean);
      let currentStreak = prev.currentStreak;
      let maxStreak = prev.maxStreak;
      let lastSolvedDateUtc = prev.lastSolvedDateUtc;

      if (!anySolvedBefore) {
        currentStreak = prev.currentStreak + 1;
        maxStreak = Math.max(prev.maxStreak, currentStreak);
        lastSolvedDateUtc = todayUtc;
      }

      const isClassic = modeId === 'classic';
      const validTries = typeof tries === 'number' && tries > 0 ? tries : 0;

      return {
        currentStreak,
        maxStreak,
        lastSolvedDateUtc,
        solvedDateUtc: todayUtc,
        solvedToday: nextSolved,
        classicWins: isClassic ? prev.classicWins + 1 : prev.classicWins,
        classicTotalTries:
          isClassic && validTries > 0
            ? prev.classicTotalTries + validTries
            : prev.classicTotalTries,
        classicBestTries:
          isClassic && validTries > 0
            ? prev.classicBestTries === null
              ? validTries
              : Math.min(prev.classicBestTries, validTries)
            : prev.classicBestTries,
      };
    });
  }, []);

  const toggleModeSolvedToday = useCallback((modeId: GameModeId) => {
    setStats((prev) => {
      const todayUtc = getTodayUtcKey();
      const baseSolved =
        prev.solvedDateUtc === todayUtc
          ? prev.solvedToday
          : { classic: false, quote: false, portrait: false };

      const nextSolved: Record<GameModeId, boolean> = {
        ...baseSolved,
        [modeId]: !baseSolved[modeId],
      };

      const anySolvedBefore = Object.values(baseSolved).some(Boolean);
      const anySolvedAfter = Object.values(nextSolved).some(Boolean);

      let currentStreak = prev.currentStreak;
      let maxStreak = prev.maxStreak;
      let lastSolvedDateUtc = prev.lastSolvedDateUtc;

      if (!anySolvedBefore && anySolvedAfter) {
        currentStreak = prev.currentStreak + 1;
        maxStreak = Math.max(prev.maxStreak, currentStreak);
        lastSolvedDateUtc = todayUtc;
      } else if (anySolvedBefore && !anySolvedAfter) {
        currentStreak = Math.max(0, prev.currentStreak - 1);
        lastSolvedDateUtc = currentStreak > 0 ? getYesterdayUtcKey() : null;
      }

      return {
        ...prev,
        currentStreak,
        maxStreak,
        lastSolvedDateUtc,
        solvedDateUtc: todayUtc,
        solvedToday: nextSolved,
      };
    });
  }, []);

  return { stats, recordModeWin, toggleModeSolvedToday };
}
