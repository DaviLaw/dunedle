import { Check, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ClassicHeader } from './ClassicHeader';
import { CharacterSearch } from './CharacterSearch';
import { QuoteHints } from './QuoteHints';
import { QuoteVictoryCard } from './QuoteVictoryCard';
import { CharacterAvatar } from './CharacterAvatar';
import { useQuoteGame } from '../hooks/useQuoteGame';
import type { GameModeId } from '../types/game';

interface QuoteViewProps {
  cycleNumber: number;
  countdown: string;
  onBackHome: () => void;
  onOpenHowToPlay: () => void;
  onOpenStats: () => void;
  onSelectMode: (modeId: GameModeId) => void;
  onRecordWin: (tries: number) => void;
}

export function QuoteView({
  cycleNumber,
  countdown,
  onBackHome,
  onOpenHowToPlay,
  onOpenStats,
  onSelectMode,
  onRecordWin,
}: QuoteViewProps) {
  const { lang, t } = useLanguage();
  const {
    dailyQuote,
    speaker,
    won,
    totalTries,
    wrongGuessesCount,
    guessesChronological,
    guessesNewestFirst,
    guessedIdSet,
    latestGuessId,
    hint1Revealed,
    hint2Revealed,
    submitGuess,
    toggleHint1,
    toggleHint2,
  } = useQuoteGame(onRecordWin);

  const displayedQuote = lang === 'pt' ? dailyQuote.quotePt : dailyQuote.quote;

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 pb-10 sm:px-6">
      <ClassicHeader
        activeMode="quote"
        onBackHome={onBackHome}
        onOpenHowToPlay={onOpenHowToPlay}
        onOpenStats={onOpenStats}
        onSelectMode={onSelectMode}
      />

      <main className="mt-4 flex flex-1 flex-col gap-5">
        {/* Daily Quote Monolithic Display Card */}
        <section
          aria-label="Daily Dune quote"
          className="mx-auto w-full max-w-lg rounded-[3px] border border-[#C8A97E]/25 bg-[#12100e]/85 px-6 py-6 text-center shadow-xl backdrop-blur-sm sm:px-8 sm:py-7"
        >
          <p
            className="text-[10.5px] font-semibold tracking-[0.2em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.quotePrompt}
          </p>

          <blockquote className="mt-3.5 text-base leading-relaxed font-medium text-[#FBE8C2] italic sm:text-lg">
            &ldquo;{displayedQuote}&rdquo;
          </blockquote>
        </section>

        {won ? (
          <QuoteVictoryCard
            speaker={speaker}
            quote={dailyQuote}
            cycleNumber={cycleNumber}
            tries={totalTries}
            countdown={countdown}
            guessesChronological={guessesChronological}
            onPlayOtherMode={(modeId) => onSelectMode(modeId)}
            onOpenStats={onOpenStats}
          />
        ) : (
          <>
            <CharacterSearch
              guessedIds={guessedIdSet}
              disabled={won}
              onSelect={submitGuess}
            />

            <QuoteHints
              quote={dailyQuote}
              wrongGuessesCount={wrongGuessesCount}
              won={won}
              hint1Revealed={hint1Revealed}
              hint2Revealed={hint2Revealed}
              onToggleHint1={toggleHint1}
              onToggleHint2={toggleHint2}
            />
          </>
        )}

        {/* Guess History List (newest first) */}
        <section
          aria-label="Quote guesses"
          className="mx-auto w-full max-w-[360px]"
        >
          {guessesNewestFirst.length === 0 ? (
            <div className="rounded-[3px] border border-[#E2C08D]/18 bg-[#0C0907]/75 px-5 py-5 text-center backdrop-blur-md">
              <p
                className="text-xs font-semibold tracking-[0.18em] text-[#E2C08D]/80 uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t.quoteAwaitingTitle}
              </p>
              <p className="mt-1.5 text-xs text-[#E2C08D]/65">
                {t.quoteAwaitingDesc}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {guessesNewestFirst.map((character) => {
                const isCorrect = character.id === speaker.id;
                const isNew = character.id === latestGuessId;
                return (
                  <div
                    key={character.id}
                    className={`${
                      isNew ? 'modal-panel' : ''
                    } flex items-center gap-3 rounded-[4px] border px-3 py-2.5 ${
                      isCorrect
                        ? 'border-emerald-400/65 bg-[#0D3326]/92 text-emerald-50 shadow-[0_6px_16px_-6px_rgba(16,185,129,0.35)]'
                        : 'border-rose-500/45 bg-[#2E1113]/92 text-rose-100/90'
                    }`}
                  >
                    <CharacterAvatar
                      character={character}
                      size="md"
                      highlight={isCorrect}
                    />
                    <div className="min-w-0 flex-1 text-left">
                      <div className="truncate text-sm font-semibold text-[#FBE8C2]">
                        {character.name}
                      </div>
                      <div className="truncate text-[11px] opacity-75">
                        {character.house}
                      </div>
                    </div>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/30">
                      {isCorrect ? (
                        <Check className="h-4 w-4 text-emerald-300" />
                      ) : (
                        <X className="h-4 w-4 text-rose-300" />
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
