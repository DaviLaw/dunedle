import { Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { DuneCharacter } from '../data/characters';

interface ClassicHintsProps {
  target: DuneCharacter;
  wrongGuessesCount: number;
  won: boolean;
  hint1Revealed: boolean;
  hint2Revealed: boolean;
  onRevealHint1: () => void;
  onRevealHint2: () => void;
}

const HINT_1_THRESHOLD = 4;
const HINT_2_THRESHOLD = 7;

export function ClassicHints({
  target,
  wrongGuessesCount,
  won,
  hint1Revealed,
  hint2Revealed,
  onRevealHint1,
  onRevealHint2,
}: ClassicHintsProps) {
  const { t } = useLanguage();
  const hint1Unlocked = wrongGuessesCount >= HINT_1_THRESHOLD || won;
  const hint2Unlocked = wrongGuessesCount >= HINT_2_THRESHOLD || won;

  const remaining1 = Math.max(0, HINT_1_THRESHOLD - wrongGuessesCount);
  const remaining2 = Math.max(0, HINT_2_THRESHOLD - wrongGuessesCount);

  const activeHint: 1 | 2 | null = hint1Revealed
    ? 1
    : hint2Revealed
      ? 2
      : null;

  return (
    <section
      aria-label="Progressive hints"
      className="mx-auto w-full max-w-[305px] space-y-2.5"
    >
      {/* Minimalist centered single-line monospace hint controls */}
      <div className="flex items-center justify-center gap-7 font-mono text-[11px] tracking-[0.16em] text-[#C8A97E]/70 uppercase">
        <button
          type="button"
          disabled={!hint1Unlocked}
          aria-expanded={activeHint === 1}
          onClick={onRevealHint1}
          className={`inline-flex items-center gap-1.5 uppercase transition-colors focus-visible:outline-none ${
            activeHint === 1
              ? 'cursor-pointer text-[#D4A359] underline decoration-[#D4A359]/80 underline-offset-4'
              : hint1Unlocked
                ? 'cursor-pointer text-[#C8A97E]/80 hover:text-[#F5E6D3] hover:underline hover:decoration-[#D4A359]/60 hover:underline-offset-4'
                : 'cursor-not-allowed text-[#C8A97E]/45'
          }`}
        >
          <span>{t.hint1}</span>
          {!hint1Unlocked ? (
            <span className="inline-flex items-center gap-0.5 text-[10px] tracking-normal tabular-nums opacity-75">
              <Lock className="h-2.5 w-2.5" />
              {remaining1}
            </span>
          ) : null}
        </button>

        <button
          type="button"
          disabled={!hint2Unlocked}
          aria-expanded={activeHint === 2}
          onClick={onRevealHint2}
          className={`inline-flex items-center gap-1.5 uppercase transition-colors focus-visible:outline-none ${
            activeHint === 2
              ? 'cursor-pointer text-[#D4A359] underline decoration-[#D4A359]/80 underline-offset-4'
              : hint2Unlocked
                ? 'cursor-pointer text-[#C8A97E]/80 hover:text-[#F5E6D3] hover:underline hover:decoration-[#D4A359]/60 hover:underline-offset-4'
                : 'cursor-not-allowed text-[#C8A97E]/45'
          }`}
        >
          <span>{t.hint2}</span>
          {!hint2Unlocked ? (
            <span className="inline-flex items-center gap-0.5 text-[10px] tracking-normal tabular-nums opacity-75">
              <Lock className="h-2.5 w-2.5" />
              {remaining2}
            </span>
          ) : null}
        </button>
      </div>

      {/* Collapsible single-hint panel */}
      {activeHint === 1 ? (
        <div className="rounded-[2px] border border-[#C8A97E]/25 bg-[#120F0C]/85 px-4 py-3 text-left backdrop-blur-sm">
          <div
            className="text-[10px] font-semibold tracking-[0.16em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.affiliationLabel}
          </div>
          <div className="mt-1 text-sm font-medium text-stone-100">
            {target.affiliation.join(', ')}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-stone-400">
            {target.epithet}
          </p>
        </div>
      ) : activeHint === 2 ? (
        <div className="rounded-[2px] border border-[#C8A97E]/25 bg-[#120F0C]/85 px-4 py-3 text-left backdrop-blur-sm">
          <div
            className="text-[10px] font-semibold tracking-[0.16em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.startsWithLabel}
          </div>
          <div className="mt-1 text-sm font-medium text-stone-100">
            &ldquo;
            <span className="font-semibold text-[#60a5fa]">
              {target.name[0]}
            </span>
            &rdquo;
          </div>
          <p className="mt-1 text-xs leading-relaxed text-stone-400">
            {target.clue}
          </p>
        </div>
      ) : null}
    </section>
  );
}
