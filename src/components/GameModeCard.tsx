import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { GameModeConfig, GameModeId } from '../types/game';

interface GameModeCardProps {
  mode: GameModeConfig;
  isSelected: boolean;
  isSolved: boolean;
  onSelect: (mode: GameModeConfig) => void;
}

/**
 * Loose minimalist fine-stroke line-art icons in warm sand/gold (#E2C08D),
 * with no surrounding circles or boxes.
 */
function ModeIcon({ id }: { id: GameModeId }) {
  const iconClass =
    'h-11 w-11 text-[#E2C08D] transition-colors duration-200 group-hover:text-[#FBE8C2] sm:h-12 sm:w-12';

  switch (id) {
    case 'classic':
      return (
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className={iconClass}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M26.5 5.5C21.2 6.9 17.3 10.4 14.7 15L11.8 19L14.1 21.3L18.4 18.4C22.1 15 24.8 10.5 26.5 5.5Z" />
          <path
            d="M23.8 8.2C20.5 10.5 17.9 13.5 15.6 17.1"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <path d="M10.4 18.1L14.7 22.4" />
          <path d="M11.3 19.3L6.8 23.7C5.9 24.6 5.9 25.9 6.7 26.7C7.5 27.5 8.8 27.4 9.7 26.5L13.5 21.7" />
        </svg>
      );

    case 'quote':
      return (
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className={iconClass}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13.6 16.4H6.8V11.8L8.8 9.8H13.6V18.4C13.6 20.8 12.1 22.5 9.6 23.3" />
          <path d="M25.2 16.4H18.4V11.8L20.4 9.8H25.2V18.4C25.2 20.8 23.7 22.5 21.2 23.3" />
        </svg>
      );

    case 'portrait':
      return (
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className={iconClass}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3.8 16C6.9 11.2 11.1 8.8 16 8.8C20.9 8.8 25.1 11.2 28.2 16C25.1 20.8 20.9 23.2 16 23.2C11.1 23.2 6.9 20.8 3.8 16Z" />
          <circle cx="16" cy="16" r="4.2" />
          <circle cx="16" cy="16" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export function GameModeCard({
  mode,
  isSelected,
  isSolved,
  onSelect,
}: GameModeCardProps) {
  const { t } = useLanguage();

  const localizedTitle =
    mode.id === 'classic'
      ? t.modeClassicTitle
      : mode.id === 'quote'
        ? t.modeQuoteTitle
        : t.modePortraitTitle;

  const localizedDescription =
    mode.id === 'classic'
      ? t.modeClassicDesc
      : mode.id === 'quote'
        ? t.modeQuoteDesc
        : t.modePortraitDesc;

  return (
    <button
      type="button"
      onClick={() => onSelect(mode)}
      aria-label={`${localizedTitle}${
        isSolved ? ` — ${t.solvedBadge}` : ''
      } — ${localizedDescription}`}
      className={`group flex min-h-[88px] w-full cursor-pointer items-center gap-4 rounded-[3px] border bg-[#12100e]/85 px-5 py-4 text-left backdrop-blur-sm transition-all duration-200 hover:border-[#C8A97E]/55 hover:bg-[#171411]/92 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70 sm:min-h-[92px] ${
        isSelected ? 'border-[#C8A97E]/60' : 'border-[#C8A97E]/25'
      }`}
    >
      {/* Left: enlarged loose fine-stroke sand-gold icon */}
      <div className="flex w-12 shrink-0 items-center justify-center sm:w-13">
        <ModeIcon id={mode.id} />
      </div>

      {/* Center: larger uppercase title + discreet spice-blue check when solved + concise description */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h2
            className="text-[16px] font-semibold tracking-[0.16em] text-[#FBE8C2] uppercase transition-colors duration-200 group-hover:text-white sm:text-[17px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {localizedTitle}
          </h2>

          {isSolved ? (
            <CheckCircle2
              aria-label={t.solvedBadge}
              className="h-[18px] w-[18px] shrink-0 text-[#38BDF8]"
            />
          ) : null}
        </div>

        <p className="mt-1 text-pretty text-[12px] leading-snug text-[#C8A97E]/75 transition-colors duration-200 group-hover:text-[#E2C08D]/90 sm:text-[12.5px]">
          {localizedDescription}
        </p>
      </div>

      {/* Right: fine arrow → vertically centered */}
      <div className="flex shrink-0 items-center justify-center pl-1 text-[#C8A97E]/65 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#FBE8C2]">
        <ArrowRight className="h-4.5 w-4.5 stroke-[1.6]" />
      </div>
    </button>
  );
}
