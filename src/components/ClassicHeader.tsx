import { ArrowLeft, BarChart2, HelpCircle } from 'lucide-react';
import dunedleLogo from '../assets/dunedle-logo.png';
import { useLanguage } from '../context/LanguageContext';
import type { GameModeId } from '../types/game';
import { LanguageToggle } from './LanguageToggle';

interface ClassicHeaderProps {
  activeMode?: GameModeId;
  onBackHome: () => void;
  onOpenHowToPlay: () => void;
  onOpenStats: () => void;
  onSelectMode: (modeId: GameModeId) => void;
}

export function ClassicHeader({
  activeMode = 'classic',
  onBackHome,
  onOpenHowToPlay,
  onOpenStats,
  onSelectMode,
}: ClassicHeaderProps) {
  const { t } = useLanguage();

  const modeTabs: { id: GameModeId; label: string }[] = [
    { id: 'classic', label: t.modeClassicTitle },
    { id: 'quote', label: t.modeQuoteTitle },
    { id: 'portrait', label: t.modePortraitTitle },
  ];

  return (
    <header className="relative z-40 w-full pt-4 pb-2 sm:pt-5">
      {/* Subtle borderless Back button at top-left */}
      <button
        type="button"
        onClick={onBackHome}
        aria-label={t.backHome}
        title={t.backHome}
        className="group absolute top-4 left-0 z-20 flex h-9 w-9 cursor-pointer items-center justify-center text-[#E2C08D]/75 transition-all duration-200 hover:text-[#FBE8C2] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70 sm:top-5"
      >
        <ArrowLeft className="h-[20px] w-[20px] stroke-[1.6] transition-transform duration-200 group-hover:-translate-x-0.5" />
      </button>

      {/* Monumental centered DUNEDLE logo */}
      <div className="flex justify-center px-10">
        <button
          type="button"
          onClick={onBackHome}
          aria-label="DUNEDLE Home"
          className="cursor-pointer rounded-[2px] px-1 py-0.5 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70"
        >
          <img
            src={dunedleLogo}
            alt="DUNEDLE"
            width={1024}
            height={136}
            className="mx-auto h-auto w-[280px] max-w-[78vw] object-contain drop-shadow-[0_4px_18px_rgba(229,154,60,0.3)] sm:w-[345px] md:w-[400px]"
          />
        </button>
      </div>

      {/* Centered borderless utility icons directly below DUNEDLE logo (How to Play, Stats, Language) */}
      <nav
        aria-label="Utility controls"
        className="relative z-30 mt-3.5 flex items-center justify-center gap-6"
      >
        <button
          type="button"
          onClick={onOpenHowToPlay}
          aria-label={t.howToPlay}
          title={t.howToPlay}
          className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#E2C08D]/80 transition-all duration-200 hover:scale-110 hover:text-[#FBE8C2] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70"
        >
          <HelpCircle className="h-[21px] w-[21px] stroke-[1.6]" />
        </button>

        <button
          type="button"
          onClick={onOpenStats}
          aria-label={t.statistics}
          title={t.statistics}
          className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#E2C08D]/80 transition-all duration-200 hover:scale-110 hover:text-[#FBE8C2] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70"
        >
          <BarChart2 className="h-[21px] w-[21px] stroke-[1.6]" />
        </button>

        <LanguageToggle variant="minimal" align="center" />
      </nav>

      {/* Clean minimalist text mode tabs — no pill container */}
      <nav
        aria-label="Mode selector"
        className="mt-4 flex items-center justify-center gap-7 sm:gap-9"
      >
        {modeTabs.map((tab) => {
          const isActive = tab.id === activeMode;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectMode(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`cursor-pointer border-b-[1.5px] px-1.5 pb-1.5 text-[13px] font-medium tracking-[0.2em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A359]/70 sm:text-[14px] ${
                isActive
                  ? 'border-[#D4A359] text-[#F5E6D3]'
                  : 'border-transparent text-[#C8A97E]/55 hover:text-[#C8A97E]'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
