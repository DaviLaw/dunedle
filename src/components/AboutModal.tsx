import { useLanguage } from '../context/LanguageContext';
import { Modal } from './Modal';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  const { lang, t } = useLanguage();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t.loreScopeTitle}>
      <div className="leading-relaxed">
        {/* Editorial Colophon */}
        <div
          className="text-[10px] font-semibold tracking-[0.18em] text-[#C8A97E]/75 uppercase"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t.currentPoolLabel}
        </div>
        <p className="mt-1.5 text-[15px] font-medium text-stone-100">
          {t.currentPoolValue}
        </p>
        <p className="mt-2.5 text-xs leading-relaxed text-stone-400">
          {t.currentPoolDesc}
        </p>
        <p className="mt-2.5 text-xs leading-relaxed text-stone-400">
          {lang === 'pt' ? (
            <>
              Inclui figuras marcantes das Casas Atreides, Harkonnen, Corrino,
              Richese, Fremen e Bene Gesserit. Os desafios reiniciam às{' '}
              <span className="font-mono text-[#38BDF8]">00:00 UTC</span>.
            </>
          ) : (
            <>
              Includes key figures across House Atreides, House Harkonnen, House
              Corrino, House Richese, the Fremen, and the Bene Gesserit. Puzzles
              reset daily at{' '}
              <span className="font-mono text-[#38BDF8]">00:00 UTC</span>.
            </>
          )}
        </p>
      </div>
    </Modal>
  );
}
