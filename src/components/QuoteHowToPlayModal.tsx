import { Modal } from './Modal';
import { useLanguage } from '../context/LanguageContext';

interface QuoteHowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuoteHowToPlayModal({
  isOpen,
  onClose,
}: QuoteHowToPlayModalProps) {
  const { lang, t } = useLanguage();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.howToPlayQuoteTitle}
      subtitle={t.howToPlayQuoteSubtitle}
    >
      <div className="space-y-5 leading-relaxed">
        <p className="text-xs leading-relaxed text-stone-400">
          {lang === 'pt' ? (
            <>
              Leia a fala diária do universo Duna e adivinhe qual personagem a
              disse. O desafio reinicia às{' '}
              <span className="font-mono text-[#38BDF8]">00:00 UTC</span>.
            </>
          ) : (
            <>
              Read the daily line from the Dune universe and identify who spoke
              it. Resets daily at{' '}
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
                  ? 'Personagem que falou a frase de hoje.'
                  : "Matched today's speaker."}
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
                  ? 'Não é o autor desta frase.'
                  : 'Not the speaker of this quote.'}
              </p>
            </li>
          </ul>
        </div>

        {/* Technical footer — clean running copy */}
        <div className="border-t border-[#C8A97E]/12 pt-4 text-xs leading-relaxed text-stone-400">
          {lang === 'pt' ? (
            <p>
              <span className="text-[#C8A97E]">Dicas:</span> após{' '}
              <span className="font-mono font-medium text-stone-100">2</span>{' '}
              erros libera a <span className="text-stone-200">Obra</span>{' '}
              (filme/série); após{' '}
              <span className="font-mono font-medium text-stone-100">4</span>{' '}
              erros libera o{' '}
              <span className="text-stone-200">Contexto da Cena</span>.
            </p>
          ) : (
            <p>
              <span className="text-[#C8A97E]">Hints:</span> after{' '}
              <span className="font-mono font-medium text-stone-100">2</span>{' '}
              misses unlock the <span className="text-stone-200">Source</span>{' '}
              (film/series); after{' '}
              <span className="font-mono font-medium text-stone-100">4</span>{' '}
              misses unlock the{' '}
              <span className="text-stone-200">Scene Context</span>.
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}
