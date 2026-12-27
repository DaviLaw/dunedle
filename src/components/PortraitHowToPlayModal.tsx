import { Modal } from './Modal';
import { useLanguage } from '../context/LanguageContext';

interface PortraitHowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PortraitHowToPlayModal({
  isOpen,
  onClose,
}: PortraitHowToPlayModalProps) {
  const { lang, t } = useLanguage();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.howToPlayPortraitTitle}
      subtitle={t.howToPlayPortraitSubtitle}
    >
      <div className="space-y-5 leading-relaxed">
        <p className="text-xs leading-relaxed text-stone-400">
          {lang === 'pt' ? (
            <>
              O retrato começa altamente pixelizado em{' '}
              <span className="font-mono text-stone-200">8×8</span> px. Cada
              palpite incorreto aumenta gradualmente a nitidez até revelar a
              imagem completa. Novo ciclo às{' '}
              <span className="font-mono text-[#38BDF8]">00:00 UTC</span>.
            </>
          ) : (
            <>
              The portrait begins heavily pixelated at{' '}
              <span className="font-mono text-stone-200">8×8</span> px. Each
              wrong guess gradually sharpens the resolution until the full image
              is revealed. Resets daily at{' '}
              <span className="font-mono text-[#38BDF8]">00:00 UTC</span>.
            </>
          )}
        </p>

        {/* Boxless feedback indicators */}
        <div className="border-t border-[#C8A97E]/12 pt-4">
          <h3
            className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.clueFeedbackTitle}
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[4px] h-2.5 w-2.5 shrink-0 rounded-[1px] bg-[#228B5D]"
              />
              <p className="leading-relaxed text-stone-400">
                <strong className="font-semibold text-stone-100">
                  {t.quoteCorrect}
                </strong>
                <span className="mx-1.5 text-[#C8A97E]/40">—</span>
                {lang === 'pt'
                  ? 'Personagem identificado; o retrato é revelado em resolução total.'
                  : 'Character identified; full-resolution portrait unlocked.'}
              </p>
            </li>
            <li className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[4px] h-2.5 w-2.5 shrink-0 rounded-[1px] bg-[#8C2D36]"
              />
              <p className="leading-relaxed text-stone-400">
                <strong className="font-semibold text-stone-100">
                  {t.quoteWrong}
                </strong>
                <span className="mx-1.5 text-[#C8A97E]/40">—</span>
                {lang === 'pt'
                  ? 'Personagem incorreto; a resolução aumenta um nível.'
                  : 'Wrong character; portrait resolution sharpens one step.'}
              </p>
            </li>
          </ul>
        </div>

        {/* Technical footer — clean running copy */}
        <div className="border-t border-[#C8A97E]/12 pt-4 text-xs leading-relaxed text-stone-400">
          {lang === 'pt' ? (
            <p>
              <span className="text-[#C8A97E]">Dicas:</span> após{' '}
              <span className="font-mono font-medium text-stone-100">5</span>{' '}
              erros libera{' '}
              <span className="text-stone-200">Casa / Afiliação</span>; após{' '}
              <span className="font-mono font-medium text-stone-100">8</span>{' '}
              erros libera{' '}
              <span className="text-stone-200">Papel &amp; Estreia</span>.
            </p>
          ) : (
            <p>
              <span className="text-[#C8A97E]">Hints:</span> after{' '}
              <span className="font-mono font-medium text-stone-100">5</span>{' '}
              misses unlock{' '}
              <span className="text-stone-200">House / Affiliation</span>; after{' '}
              <span className="font-mono font-medium text-stone-100">8</span>{' '}
              misses unlock{' '}
              <span className="text-stone-200">Role &amp; Debut</span>.
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}
