import { ClassicHeader } from './ClassicHeader';
import { CharacterSearch } from './CharacterSearch';
import { ClassicHints } from './ClassicHints';
import { GuessTable } from './GuessTable';
import { ClassicVictoryCard } from './ClassicVictoryCard';
import { useLanguage } from '../context/LanguageContext';
import { useClassicGame } from '../hooks/useClassicGame';
import type { GameModeId } from '../types/game';

interface ClassicViewProps {
  cycleNumber: number;
  countdown: string;
  globalSolveCount: number | null;
  solveRank: number | null;
  onBackHome: () => void;
  onOpenHowToPlay: () => void;
  onOpenStats: () => void;
  onSelectMode: (modeId: GameModeId) => void;
  onRecordWin: (tries: number) => void;
}

export function ClassicView({
  cycleNumber,
  countdown,
  globalSolveCount,
  solveRank,
  onBackHome,
  onOpenHowToPlay,
  onOpenStats,
  onSelectMode,
  onRecordWin,
}: ClassicViewProps) {
  const { t } = useLanguage();
  const {
    target,
    won,
    showVictoryCard,
    totalTries,
    wrongGuessesCount,
    evaluationsChronological,
    evaluationsNewestFirst,
    guessedIdSet,
    latestGuessId,
    hint1Revealed,
    hint2Revealed,
    submitGuess,
    revealHint1,
    revealHint2,
  } = useClassicGame(onRecordWin);

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 pb-10 sm:px-6">
      <ClassicHeader
        onBackHome={onBackHome}
        onOpenHowToPlay={onOpenHowToPlay}
        onOpenStats={onOpenStats}
        onSelectMode={onSelectMode}
      />

      {/* Main Gameplay Area */}
      <main className="mt-3 flex flex-1 flex-col gap-5">
        {globalSolveCount !== null ? (
          <p className="text-center font-mono text-[11px] tracking-[0.14em] text-[#C8A97E]/75 uppercase">
            {t.playersSolvedToday(globalSolveCount)}
          </p>
        ) : null}

        {showVictoryCard ? (
          <ClassicVictoryCard
            character={target}
            cycleNumber={cycleNumber}
            tries={totalTries}
            countdown={countdown}
            solveRank={solveRank}
            evaluationsChronological={evaluationsChronological}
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

            <ClassicHints
              target={target}
              wrongGuessesCount={wrongGuessesCount}
              won={won}
              hint1Revealed={hint1Revealed}
              hint2Revealed={hint2Revealed}
              onRevealHint1={revealHint1}
              onRevealHint2={revealHint2}
            />
          </>
        )}

        <GuessTable
          evaluations={evaluationsNewestFirst}
          latestGuessId={latestGuessId}
          revealWinHighlight={showVictoryCard}
        />
      </main>
    </div>
  );
}
