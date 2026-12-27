import { useEffect, useState } from 'react';

interface UtcCountdownState {
  formatted: string;
  cycleNumber: number;
}

// Launch epoch (2026-12-26 00:00 UTC) so Cycle starts at #1
const EPOCH_UTC_MS = Date.UTC(2026, 11, 26, 0, 0, 0);
const DAY_MS = 24 * 60 * 60 * 1000;

function computeUtcCountdown(now: Date): UtcCountdownState {
  const todayStartUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    0,
    0,
    0,
    0
  );
  const nextMidnightUtc = todayStartUtc + DAY_MS;

  const remainingMs = Math.max(0, nextMidnightUtc - now.getTime());
  const totalSeconds = Math.floor(remainingMs / 1000);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (value: number) => String(value).padStart(2, '0');
  const cycleNumber =
    Math.max(0, Math.floor((todayStartUtc - EPOCH_UTC_MS) / DAY_MS)) + 1;

  return {
    formatted: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
    cycleNumber,
  };
}

export function useUtcCountdown(): UtcCountdownState {
  const [countdown, setCountdown] = useState<UtcCountdownState>(() =>
    computeUtcCountdown(new Date())
  );

  useEffect(() => {
    const tick = () => setCountdown(computeUtcCountdown(new Date()));
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return countdown;
}
