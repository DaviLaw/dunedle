import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { DuneCharacter } from '../data/characters';
import { getQuoteSourceLabel, type DuneQuote } from '../data/quotes';
import type { GameModeId } from '../types/game';
import { buildQuoteShareText } from '../utils/quoteGame';
import { CharacterAvatar } from './CharacterAvatar';
import { VictoryCardShell } from './VictoryCardShell';

interface QuoteVictoryCardProps {
  speaker: DuneCharacter;
  quote: DuneQuote;
  cycleNumber: number;
  tries: number;
  countdown: string;
  solveRank?: number | null;
  guessesChronological: DuneCharacter[];
  onPlayOtherMode: (modeId: Exclude<GameModeId, 'quote'>) => void;
  onOpenStats: () => void;
}

export function QuoteVictoryCard({
  speaker,
  quote,
  cycleNumber,
  tries,
  countdown,
  solveRank = null,
  guessesChronological,
  onPlayOtherMode,
  onOpenStats,
}: QuoteVictoryCardProps) {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [fallbackText, setFallbackText] = useState<string | null>(null);

  const shareText = buildQuoteShareText(
    cycleNumber,
    guessesChronological,
    speaker.id,
    lang
  );

  const handleCopy = async () => {
    let didCopy = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareText);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = shareText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setFallbackText(null);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } else {
      setFallbackText(shareText);
    }
  };

  const handlePostX = () => {
    const intentUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(
      shareText
    )}`;
    window.open(intentUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      aria-label="Quote victory summary"
      className="modal-panel mx-auto w-full max-w-[440px] space-y-3"
    >
      {/* Block 1: Main Victory Card */}
      <VictoryCardShell>
        <h2
          className="text-2xl font-semibold tracking-[0.22em] text-[#FBE8C2] uppercase sm:text-[26px]"
          style={{
            fontFamily: 'var(--font-display)',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
          }}
        >
          {t.youWin}
        </h2>

        <div className="mt-5 flex justify-center">
          <CharacterAvatar character={speaker} size="hero" tone="amber" />
        </div>

        <div className="mt-4">
          <p className="text-xs text-[#C8A97E]/85">{t.todaysSpeakerWas}</p>
          <div
            className="mt-1 text-xl font-semibold tracking-[0.14em] text-[#FBE8C2] uppercase sm:text-2xl"
            style={{
              fontFamily: 'var(--font-display)',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
            }}
          >
            {speaker.name}
          </div>
          <p className="mt-0.5 text-xs text-[#C8A97E]/75">
            {getQuoteSourceLabel(quote.source, lang)}
          </p>
          <p className="mt-1.5 text-[13px] font-medium text-[#E2C08D]/90">
            {t.foundInGuesses(tries)}
          </p>
          {solveRank ? (
            <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-[#C8A97E]/75 uppercase">
              {t.youAreSolveRank(solveRank)}
            </p>
          ) : null}
        </div>

        <div
          aria-hidden="true"
          className="mx-auto my-5 h-px w-full bg-gradient-to-r from-transparent via-[#C8A97E]/30 to-transparent"
        />

        <div>
          <p className="text-[13.5px] font-medium text-[#E2C08D]/90">
            {t.nextQuoteIn}{' '}
            <time className="font-semibold tabular-nums text-[#38BDF8]">
              {countdown}
            </time>
          </p>
          <p className="mt-0.5 text-[11px] tracking-wider text-[#C8A97E]/65">
            (00:00 UTC)
          </p>
        </div>

        <div className="mt-5">
          <div
            className="text-[10.5px] font-semibold tracking-[0.2em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.nextMode}
          </div>

          <button
            type="button"
            onClick={() => onPlayOtherMode('portrait')}
            className="group mt-2.5 inline-flex min-w-[180px] cursor-pointer items-center justify-center gap-2.5 rounded-[3px] border border-[#C8A97E]/35 bg-black/55 px-5 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#FBE8C2] uppercase transition-all hover:border-[#38BDF8]/65 hover:bg-black/75 active:scale-[0.98]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4 text-[#E2C08D]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.8 12C5.2 8.4 8.3 6.6 12 6.6C15.7 6.6 18.8 8.4 21.2 12C18.8 15.6 15.7 17.4 12 17.4C8.3 17.4 5.2 15.6 2.8 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>{t.modePortraitTitle}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={onOpenStats}
            className="cursor-pointer text-xs text-[#C8A97E]/80 underline decoration-[#C8A97E]/45 underline-offset-4 transition-colors hover:text-[#FBE8C2] hover:decoration-[#FBE8C2]"
          >
            {t.viewStats}
          </button>
        </div>
      </VictoryCardShell>

      {/* Block 2: Share Result Card */}
      <VictoryCardShell compact showTopAccent={false}>
        <div
          className="text-[10.5px] font-semibold tracking-[0.2em] text-[#C8A97E]/75 uppercase"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t.shareResult}
        </div>

        <p className="mt-2 text-[13px] font-medium text-[#FBE8C2]">
          {t.solvedBannerQuote(tries)}
        </p>

        {/* Visual colored squares row */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1">
          {guessesChronological.map((c) => {
            const isWin = c.id === speaker.id;
            return (
              <span
                key={c.id}
                className={`h-4 w-4 rounded-[2px] border shadow-xs ${
                  isWin
                    ? 'border-emerald-400/75 bg-emerald-600/90'
                    : 'border-rose-400/60 bg-rose-800/90'
                }`}
              />
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-[3px] border border-[#C8A97E]/25 bg-black/50 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FBE8C2] transition-colors hover:border-[#38BDF8]/60 hover:bg-black/70 active:scale-[0.99]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{t.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#E2C08D]" />
                <span>{t.copyBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePostX}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-[3px] border border-[#C8A97E]/25 bg-black/50 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FBE8C2] transition-colors hover:border-[#38BDF8]/60 hover:bg-black/70 active:scale-[0.99]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-3.5 w-3.5 fill-current text-[#E2C08D]"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>{t.postBtn}</span>
          </button>
        </div>

        {fallbackText ? (
          <pre className="mt-3 overflow-x-auto rounded-[3px] border border-[#C8A97E]/20 bg-black/60 p-2.5 text-left font-mono text-[11px] leading-snug text-[#F6E3B4] select-all">
            {fallbackText}
          </pre>
        ) : null}
      </VictoryCardShell>
    </section>
  );
}
