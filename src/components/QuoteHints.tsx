import { Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getQuoteSourceLabel, type DuneQuote } from '../data/quotes';

interface QuoteHintsProps {
  quote: DuneQuote;
  wrongGuessesCount: number;
  won: boolean;
  hint1Revealed: boolean;
  onToggleHint1: () => void;
}

const HINT_1_THRESHOLD = 2;

export function QuoteHints({
  quote,
  wrongGuessesCount,
  won,
  hint1Revealed,
  onToggleHint1,
}: QuoteHintsProps) {
  const { lang, t } = useLanguage();

  const hint1Unlocked = wrongGuessesCount >= HINT_1_THRESHOLD || won;
  const remaining1 = Math.max(0, HINT_1_THRESHOLD - wrongGuessesCount);

  return (
    <section
      aria-label="Quote hint"
      className="mx-auto w-full max-w-[305px] space-y-2.5"
    >
      <div className="flex items-center justify-center font-mono text-[11px] tracking-[0.16em] text-[#C8A97E]/70 uppercase">
        <button
          type="button"
          disabled={!hint1Unlocked}
          aria-expanded={hint1Revealed}
          onClick={onToggleHint1}
          className={`inline-flex items-center gap-1.5 uppercase transition-colors focus-visible:outline-none ${
            hint1Revealed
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
      </div>

      {hint1Revealed ? (
        <div className="rounded-[2px] border border-[#C8A97E]/25 bg-[#120F0C]/85 px-4 py-3 text-left backdrop-blur-sm">
          <div
            className="text-[10px] font-semibold tracking-[0.16em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.quoteSourceLabel}
          </div>
          <div className="mt-1 text-sm font-medium text-stone-100">
            {getQuoteSourceLabel(quote.source, lang)}
          </div>
        </div>
      ) : null}
    </section>
  );
}
