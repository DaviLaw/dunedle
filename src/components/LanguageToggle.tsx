import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../i18n/translations';

interface LanguageToggleProps {
  variant?: 'minimal' | 'circle';
  align?: 'center' | 'left' | 'right';
}

function FlagUS({ className = 'h-4 w-[22px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-hidden="true"
      className={`${className} shrink-0 rounded-[2px]`}
    >
      <rect width="28" height="20" fill="#B22234" />
      <rect y="3" width="28" height="2" fill="#FFFFFF" />
      <rect y="7" width="28" height="2" fill="#FFFFFF" />
      <rect y="11" width="28" height="2" fill="#FFFFFF" />
      <rect y="15" width="28" height="2" fill="#FFFFFF" />
      <rect width="12" height="11" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="2.5" cy="2.5" r="0.7" />
        <circle cx="5.8" cy="2.5" r="0.7" />
        <circle cx="9.1" cy="2.5" r="0.7" />
        <circle cx="4.1" cy="5.2" r="0.7" />
        <circle cx="7.4" cy="5.2" r="0.7" />
        <circle cx="2.5" cy="7.9" r="0.7" />
        <circle cx="5.8" cy="7.9" r="0.7" />
        <circle cx="9.1" cy="7.9" r="0.7" />
      </g>
    </svg>
  );
}

function FlagBR({ className = 'h-4 w-[22px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-hidden="true"
      className={`${className} shrink-0 rounded-[2px]`}
    >
      <rect width="28" height="20" fill="#009B3A" />
      <polygon points="14,2.4 25.2,10 14,17.6 2.8,10" fill="#FEDF00" />
      <circle cx="14" cy="10" r="4.1" fill="#002776" />
      <path
        d="M10.2 9.4C12.7 8.4 15.5 8.8 17.9 10.6"
        stroke="#FFFFFF"
        strokeWidth="0.9"
        fill="none"
      />
    </svg>
  );
}

const LANGUAGE_OPTIONS: {
  id: Language;
  label: string;
  Flag: typeof FlagUS;
}[] = [
  { id: 'en', label: 'English', Flag: FlagUS },
  { id: 'pt', label: 'Português', Flag: FlagBR },
];

export function LanguageToggle({
  variant = 'minimal',
  align = 'center',
}: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.id === lang) ?? LANGUAGE_OPTIONS[0];
  const ActiveFlag = currentOption.Flag;

  const triggerClass =
    variant === 'circle'
      ? 'flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-amber-200/15 bg-black/35 shadow-[inset_0_1px_0_rgba(244,194,122,0.1)] backdrop-blur-md transition-all duration-200 hover:border-amber-400/40 hover:bg-black/50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70'
      : 'flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-200 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70';

  const alignClass =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  return (
    <div ref={containerRef} className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Language: ${currentOption.label}`}
        title={currentOption.label}
        className={triggerClass}
      >
        <ActiveFlag className="h-[15px] w-[22px] ring-1 ring-[#E2C08D]/40" />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Choose language"
          className={`modal-panel absolute top-[calc(100%+8px)] z-50 min-w-[142px] overflow-hidden rounded-[3px] border border-[#C8A97E]/30 bg-[#12100e]/95 py-1 shadow-[0_18px_40px_-8px_rgba(0,0,0,0.92)] backdrop-blur-xl ${alignClass}`}
        >
          {LANGUAGE_OPTIONS.map(({ id, label, Flag }) => {
            const isSelected = id === lang;
            return (
              <button
                key={id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => {
                  setLang(id);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-xs transition-colors ${
                  isSelected
                    ? 'bg-[#C8A97E]/15 font-medium text-[#FBE8C2]'
                    : 'text-[#E2C08D]/80 hover:bg-white/[0.06] hover:text-[#FBE8C2]'
                }`}
              >
                <Flag className="h-3.5 w-5 ring-1 ring-white/15" />
                <span className="flex-1">{label}</span>
                {isSelected ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
