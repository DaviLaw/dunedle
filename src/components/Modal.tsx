import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
}: ModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dunedle-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Dimmed atmospheric backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#070605]/82 backdrop-blur-sm transition-opacity"
      />

      {/* Imperial Archive / Brutalist Arrakis Dossier Container */}
      <div className="modal-panel relative z-10 w-full max-w-[400px] overflow-hidden rounded-[2px] border border-[#C8A97E]/25 bg-[#110f0d]/95 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.94)] backdrop-blur-md">
        {/* Dossier Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#C8A97E]/15 px-6 pt-5 pb-4">
          <div className="min-w-0">
            <h2
              id="dunedle-modal-title"
              className="text-sm font-semibold tracking-[0.2em] text-stone-100 uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-[#C8A97E]/65">
                {subtitle}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeDialog}
            className="-mt-1 -mr-1.5 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#C8A97E]/60 transition-colors hover:text-stone-100 focus-visible:text-[#38BDF8] focus-visible:outline-none"
          >
            <X className="h-[18px] w-[18px] stroke-[1.5]" />
          </button>
        </div>

        {/* Scrollable Dossier Body */}
        <div className="max-h-[76dvh] overflow-y-auto px-6 py-5 text-[13px] text-stone-200">
          {children}
        </div>
      </div>
    </div>
  );
}
