import { useCallback, useState } from 'react';
import { ArrakisBackdrop } from './components/ArrakisBackdrop';
import { HeroHeader } from './components/HeroHeader';
import { GameModeCard } from './components/GameModeCard';
import { ClassicView } from './components/ClassicView';
import { QuoteView } from './components/QuoteView';
import { PortraitView } from './components/PortraitView';
import { HowToPlayModal } from './components/HowToPlayModal';
import { ClassicHowToPlayModal } from './components/ClassicHowToPlayModal';
import { QuoteHowToPlayModal } from './components/QuoteHowToPlayModal';
import { PortraitHowToPlayModal } from './components/PortraitHowToPlayModal';
import { StatsModal } from './components/StatsModal';
import { AboutModal } from './components/AboutModal';
import { FeedbackModal } from './components/FeedbackModal';
import { useLanguage } from './context/LanguageContext';
import { GAME_MODES } from './data/modes';
import { useUtcCountdown } from './hooks/useUtcCountdown';
import { useDunedleStats } from './hooks/useDunedleStats';
import { useGlobalSolves } from './hooks/useGlobalSolves';
import type { GameModeId, ModalType } from './types/game';

type ActiveScreen = 'home' | 'classic' | 'quote' | 'portrait';

export function App() {
  const { t } = useLanguage();
  const { formatted: countdown, cycleNumber } = useUtcCountdown();
  const { stats, recordModeWin } = useDunedleStats();
  const { counts: globalSolves, ranks: solveRanks, reportModeSolve } =
    useGlobalSolves();
  const [screen, setScreen] = useState<ActiveScreen>('home');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [classicRulesOpen, setClassicRulesOpen] = useState(false);
  const [quoteRulesOpen, setQuoteRulesOpen] = useState(false);
  const [portraitRulesOpen, setPortraitRulesOpen] = useState(false);

  const handleSelectMode = useCallback((modeId: GameModeId) => {
    setScreen(modeId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRecordClassicWin = useCallback(
    (tries: number) => {
      recordModeWin('classic', tries);
      void reportModeSolve('classic');
    },
    [recordModeWin, reportModeSolve]
  );

  const handleRecordQuoteWin = useCallback(
    (tries: number) => {
      recordModeWin('quote', tries);
      void reportModeSolve('quote');
    },
    [recordModeWin, reportModeSolve]
  );

  const handleRecordPortraitWin = useCallback(
    (tries: number) => {
      recordModeWin('portrait', tries);
      void reportModeSolve('portrait');
    },
    [recordModeWin, reportModeSolve]
  );

  return (
    <div className="relative isolate flex min-h-dvh w-full flex-col overflow-x-hidden text-[#E5C687]">
      {/* Shared Full-Bleed Arrakis background, dark overlay & drifting particles */}
      <ArrakisBackdrop />

      {screen === 'classic' ? (
        <ClassicView
          cycleNumber={cycleNumber}
          countdown={countdown}
          globalSolveCount={globalSolves.classic}
          solveRank={solveRanks.classic}
          onBackHome={() => setScreen('home')}
          onOpenHowToPlay={() => setClassicRulesOpen(true)}
          onOpenStats={() => setActiveModal('stats')}
          onSelectMode={handleSelectMode}
          onRecordWin={handleRecordClassicWin}
        />
      ) : screen === 'quote' ? (
        <QuoteView
          cycleNumber={cycleNumber}
          countdown={countdown}
          globalSolveCount={globalSolves.quote}
          solveRank={solveRanks.quote}
          onBackHome={() => setScreen('home')}
          onOpenHowToPlay={() => setQuoteRulesOpen(true)}
          onOpenStats={() => setActiveModal('stats')}
          onSelectMode={handleSelectMode}
          onRecordWin={handleRecordQuoteWin}
        />
      ) : screen === 'portrait' ? (
        <PortraitView
          cycleNumber={cycleNumber}
          countdown={countdown}
          globalSolveCount={globalSolves.portrait}
          solveRank={solveRanks.portrait}
          onBackHome={() => setScreen('home')}
          onOpenHowToPlay={() => setPortraitRulesOpen(true)}
          onOpenStats={() => setActiveModal('stats')}
          onSelectMode={handleSelectMode}
          onRecordWin={handleRecordPortraitWin}
        />
      ) : (
        /* Centered clean Home column (max-w-md) */
        <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-6 sm:px-6">
          <main className="flex flex-1 flex-col justify-start pt-8 sm:pt-12">
            {/* 1. Logo with eclipse + 2. Centered utility icons & flag toggle */}
            <HeroHeader onOpenModal={(modal) => setActiveModal(modal)} />

            {/* 3. Uniform vertical stack of 3 modes */}
            <section
              aria-label="Game modes"
              className="flex flex-col gap-3"
            >
              {GAME_MODES.map((mode) => (
                <GameModeCard
                  key={mode.id}
                  mode={mode}
                  isSelected={false}
                  isSolved={stats.solvedToday[mode.id]}
                  onSelect={(chosen) => handleSelectMode(chosen.id)}
                />
              ))}
            </section>
          </main>

          {/* 4. Discreet footer */}
          <footer className="mt-8 pt-3 text-center">
            <p className="mx-auto max-w-[320px] text-[11px] leading-relaxed text-[#C8A97E]/55">
              {t.footerDisclaimer}
            </p>
            <div className="mt-2 flex items-center justify-center gap-3 text-[11px] tracking-wider text-[#C8A97E]/70">
              <button
                type="button"
                onClick={() => setActiveModal('about')}
                className="cursor-pointer transition-colors hover:text-[#FBE8C2] focus-visible:text-[#38BDF8] focus-visible:outline-none"
              >
                {t.footerAbout}
              </button>
              <span aria-hidden="true" className="text-[#C8A97E]/30">
                ·
              </span>
              <button
                type="button"
                onClick={() => setActiveModal('feedback')}
                className="cursor-pointer transition-colors hover:text-[#FBE8C2] focus-visible:text-[#38BDF8] focus-visible:outline-none"
              >
                {t.footerFeedback}
              </button>
            </div>
          </footer>
        </div>
      )}

      {/* Interactive Modals */}
      <HowToPlayModal
        isOpen={activeModal === 'how-to-play'}
        onClose={() => setActiveModal(null)}
      />

      <ClassicHowToPlayModal
        isOpen={classicRulesOpen}
        onClose={() => setClassicRulesOpen(false)}
      />

      <QuoteHowToPlayModal
        isOpen={quoteRulesOpen}
        onClose={() => setQuoteRulesOpen(false)}
      />

      <PortraitHowToPlayModal
        isOpen={portraitRulesOpen}
        onClose={() => setPortraitRulesOpen(false)}
      />

      <StatsModal
        isOpen={activeModal === 'stats'}
        onClose={() => setActiveModal(null)}
        countdown={countdown}
        stats={stats}
      />

      <AboutModal
        isOpen={activeModal === 'about'}
        onClose={() => setActiveModal(null)}
      />

      <FeedbackModal
        isOpen={activeModal === 'feedback'}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}

export default App;
