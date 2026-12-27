import { Check, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ClassicHeader } from './ClassicHeader';
import { PixelatedPortraitCanvas } from './PixelatedPortraitCanvas';
import { CharacterSearch } from './CharacterSearch';
import { PortraitHints } from './PortraitHints';
import { PortraitVictoryCard } from './PortraitVictoryCard';
import { CharacterAvatar } from './CharacterAvatar';
import { usePortraitGame } from '../hooks/usePortraitGame';
import { getPortraitResolution } from '../utils/portraitGame';
import type { GameModeId } from '../types/game';

interface PortraitViewProps {
  cycleNumber: number;
  countdown: string;
  onBackHome: () => void;
  onOpenHowToPlay: () => void;
  onOpenStats: () => void;
  onSelectMode: (modeId: GameModeId) => void;
  onRecordWin: (tries: number) => void;
}

export function PortraitView({
  cycleNumber,
  countdown,
  onBackHome,
  onOpenHowToPlay,
  onOpenStats,
  onSelectMode,
  onRecordWin,
}: PortraitViewProps) {
  const { t } = useLanguage();
  const {
    target,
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
  } = usePortraitGame(onRecordWin);

  const currentResolution = getPortraitResolution(wrongGuessesCount);

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 pb-10 sm:px-6">
      <ClassicHeader
        activeMode="portrait"
        onBackHome={onBackHome}
        onOpenHowToPlay={onOpenHowToPlay}
        onOpenStats={onOpenStats}
        onSelectMode={onSelectMode}
      />

      <main className="mt-4 flex flex-1 flex-col gap-5">
        {/* Pixelated Portrait Canvas + Telemetry Bar (snaps to sharp full-res on win) */}
        <PixelatedPortraitCanvas
          imageSrc={target.image}
          resolution={currentResolution}
          attempts={totalTries}
          revealed={won}
        />

        {won ? (
          <PortraitVictoryCard
            character={target}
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

            <PortraitHints
              target={target}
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
          aria-label="Portrait guesses"
          className="mx-auto w-full max-w-[360px]"
        >
          {guessesNewestFirst.length === 0 ? (
            <div className="rounded-[2px] border border-[#E2C08D]/18 bg-[#0C0907]/75 px-5 py-5 text-center backdrop-blur-md">
              <p
                className="text-xs font-semibold tracking-[0.18em] text-[#E2C08D]/80 uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t.portraitAwaitingTitle}
              </p>
              <p className="mt-1.5 text-xs text-[#E2C08D]/65">
                {t.portraitAwaitingDesc}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {guessesNewestFirst.map((character) => {
                const isCorrect = character.id === target.id;
                const isNew = character.id === latestGuessId;
                return (
                  <div
                    key={character.id}
                    className={`${
                      isNew ? 'modal-panel' : ''
                    } flex items-center gap-3 rounded-[2px] border px-3 py-2.5 ${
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
