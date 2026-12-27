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

/**
 * Lightweight inline SVG topographic dune contours positioned on the right half
 * of each mode card, fading cleanly before the text via CSS mask-image.
 */
function DuneTopography({ variant }: { variant: GameModeId }) {
  const shiftY = variant === 'classic' ? 0 : variant === 'quote' ? -14 : 12;

  return (
    <div
      aria-hidden="true"
      className="dune-topo-mask pointer-events-none absolute top-0 right-0 bottom-0 z-[2] w-[58%] overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 240 110"
        preserveAspectRatio="xMaxYMid slice"
        className="h-full w-full opacity-[0.14] transition-opacity duration-150 group-hover:opacity-[0.24]"
        fill="none"
        stroke="#C8A97E"
        strokeWidth="0.9"
        strokeLinecap="round"
      >
        <g transform={`translate(0 ${shiftY})`}>
          {/* Left sweeping dune ridge */}
          <path d="M18 122C42 98 72 90 92 70C114 48 112 18 134 -8" />
          <path d="M34 124C56 102 82 94 102 76C124 56 124 26 148 -6" />
          <path d="M50 126C72 106 94 98 112 82C134 62 138 34 162 -4" />
          <path d="M68 128C88 110 108 102 126 88C146 70 152 44 176 2" />
          <path d="M88 128C106 112 124 106 142 92C160 76 168 54 190 10" />

          {/* Nested hilltop contour rings on the right edge */}
          <path d="M110 126C128 112 146 106 164 94C182 82 188 60 206 20C214 4 228 -4 246 -6" />
          <path d="M132 126C150 114 166 108 182 96C198 84 206 66 220 32C228 14 238 6 250 4" />
          <path d="M154 126C170 116 184 110 198 98C212 86 222 70 234 42C240 28 246 22 252 20" />
          <path d="M176 126C190 118 202 112 214 102C226 92 236 78 248 56" />
          <path d="M198 126C210 120 220 114 230 106C238 100 245 90 252 78" />

          {/* Upper-left secondary ridge echo */}
          <path d="M56 -8C72 12 88 22 92 40C96 58 76 74 52 84C34 92 18 100 4 114" />
          <path d="M76 -10C90 8 102 20 104 38C106 54 88 68 68 78" />
          <path d="M96 -10C108 6 116 16 116 32" />
        </g>
      </svg>
    </div>
  );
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
      className={`dune-mode-card group flex min-h-[92px] w-full cursor-pointer items-center gap-4 rounded-[4px] border-[3px] px-5 py-4 text-left transition-all duration-150 hover:border-[#6B533B] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70 sm:min-h-[96px] ${
        isSelected ? 'border-[#6B533B]' : 'border-[#3B2E22]'
      }`}
    >
      {/* Topographic Arrakis dune contours fading cleanly on the right */}
      <DuneTopography variant={mode.id} />

      {/* Left: loose fine-stroke sand-gold icon */}
      <div className="relative z-10 flex w-12 shrink-0 items-center justify-center sm:w-13">
        <ModeIcon id={mode.id} />
      </div>

      {/* Center: enlarged uppercase title + discreet spice-blue check when solved + concise description */}
      <div className="relative z-10 min-w-0 flex-1">
        <div className="flex items-center gap-2.5">
          <h2
            className="text-[18px] font-semibold tracking-[0.16em] text-[#F5E6D3] uppercase transition-colors duration-150 group-hover:text-white sm:text-[20px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {localizedTitle}
          </h2>

          {isSolved ? (
            <CheckCircle2
              aria-label={t.solvedBadge}
              className="h-[19px] w-[19px] shrink-0 text-[#38BDF8]"
            />
          ) : null}
        </div>

        <p className="mt-1 text-pretty text-[12.5px] leading-snug text-[#C8A97E]/75 transition-colors duration-150 group-hover:text-[#E2C08D]/90 sm:text-[13px]">
          {localizedDescription}
        </p>
      </div>

      {/* Right: fine arrow → shifts 3px right on hover */}
      <div className="relative z-10 flex shrink-0 items-center justify-center pl-1 text-[#C8A97E]/65 transition-all duration-150 group-hover:translate-x-[3px] group-hover:text-[#F5E6D3]">
        <ArrowRight className="h-4.5 w-4.5 stroke-[1.6]" />
      </div>
    </button>
  );
}
