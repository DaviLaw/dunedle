import { useLanguage } from '../context/LanguageContext';
import { Modal } from './Modal';
import type { StoredDunedleStats } from '../hooks/useDunedleStats';
import type { GameModeId } from '../types/game';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  countdown: string;
  stats: StoredDunedleStats;
}

export function StatsModal({
  isOpen,
  onClose,
  countdown,
  stats,
}: StatsModalProps) {
  const { t } = useLanguage();

  const modeLabels: { id: GameModeId; label: string }[] = [
    { id: 'classic', label: t.modeClassicTitle },
    { id: 'quote', label: t.modeQuoteTitle },
    { id: 'portrait', label: t.modePortraitTitle },
  ];

  const solvedCount = modeLabels.filter((m) => stats.solvedToday[m.id]).length;
  const avgClassicTries =
    stats.classicWins > 0
      ? (stats.classicTotalTries / stats.classicWins).toFixed(1)
      : '—';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.statistics}
      subtitle={t.statsSubtitle}
    >
      <div className="space-y-5">
        {/* Primary metrics report row — 3 loose columns separated by vertical hairlines */}
        <div className="grid grid-cols-3 divide-x divide-[#C8A97E]/15 py-1 text-center">
          <div className="px-2">
            <div className="font-mono text-2xl font-semibold tabular-nums text-stone-100">
              {stats.currentStreak}
            </div>
            <div className="mt-1.5 text-[9.5px] tracking-[0.14em] text-[#C8A97E]/70 uppercase">
              {t.currentStreak}
            </div>
          </div>

          <div className="px-2">
            <div className="font-mono text-2xl font-semibold tabular-nums text-stone-100">
              {stats.maxStreak}
            </div>
            <div className="mt-1.5 text-[9.5px] tracking-[0.14em] text-[#C8A97E]/70 uppercase">
              {t.maxStreak}
            </div>
          </div>

          <div className="px-2">
            <div className="font-mono text-2xl font-semibold tabular-nums text-[#38BDF8]">
              {solvedCount}/3
            </div>
            <div className="mt-1.5 text-[9.5px] tracking-[0.14em] text-[#C8A97E]/70 uppercase">
              {t.solvedToday}
            </div>
          </div>
        </div>

        {/* Secondary compact Classic metrics row */}
        <div className="grid grid-cols-3 divide-x divide-[#C8A97E]/12 border-t border-[#C8A97E]/12 pt-4 text-center">
          <div className="px-2">
            <div className="font-mono text-base font-medium tabular-nums text-stone-200">
              {stats.classicWins}
            </div>
            <div className="mt-1 text-[9.5px] tracking-[0.14em] text-stone-400 uppercase">
              {t.classicWins}
            </div>
          </div>

          <div className="px-2">
            <div className="font-mono text-base font-medium tabular-nums text-stone-200">
              {avgClassicTries}
            </div>
            <div className="mt-1 text-[9.5px] tracking-[0.14em] text-stone-400 uppercase">
              {t.avgTries}
            </div>
          </div>

          <div className="px-2">
            <div className="font-mono text-base font-medium tabular-nums text-stone-200">
              {stats.classicBestTries ?? '—'}
            </div>
            <div className="mt-1 text-[9.5px] tracking-[0.14em] text-stone-400 uppercase">
              {t.bestTries}
            </div>
          </div>
        </div>

        {/* Modes Solved Today — minimalist 3-row list with hairline dividers */}
        <div className="border-t border-[#C8A97E]/12 pt-4">
          <h3
            className="mb-2 text-[10px] font-semibold tracking-[0.18em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.modesSolvedToday}
          </h3>
          <ul className="divide-y divide-[#C8A97E]/10">
            {modeLabels.map(({ id, label }) => {
              const solved = stats.solvedToday[id];
              return (
                <li
                  key={id}
                  className="flex items-center justify-between py-2.5 text-xs"
                >
                  <span
                    className="font-medium tracking-[0.16em] text-stone-200 uppercase"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {label}
                  </span>

                  {solved ? (
                    <span className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#38BDF8] uppercase">
                      ◆ {t.solvedBadge}
                    </span>
                  ) : (
                    <span className="font-mono text-[10.5px] tracking-[0.14em] text-stone-500 uppercase">
                      — {t.pendingBadge}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer — clean single-line cycle timer, no box */}
        <div className="flex items-baseline justify-between border-t border-[#C8A97E]/15 pt-4">
          <span
            className="text-[10px] font-semibold tracking-[0.18em] text-[#C8A97E]/70 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.nextPuzzleIn}
          </span>
          <time className="font-mono text-sm font-medium tabular-nums text-[#38BDF8]">
            {countdown}
          </time>
        </div>
      </div>
    </Modal>
  );
}
