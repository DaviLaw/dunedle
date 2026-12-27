import { useLanguage } from '../context/LanguageContext';
import { Modal } from './Modal';

interface ClassicHowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ClassicHowToPlayModal({
  isOpen,
  onClose,
}: ClassicHowToPlayModalProps) {
  const { lang, t } = useLanguage();

  const feedbackRows =
    lang === 'pt'
      ? [
          {
            color: 'bg-[#228B5D]',
            label: 'Exato',
            desc: 'O atributo coincide exatamente com o personagem do dia.',
          },
          {
            color: 'bg-[#D48A1E]',
            label: 'Parcial',
            desc: 'Compartilha afiliação ou casa secundária (ex.: Paul é Atreides + Fremen) ou categoria de papel.',
          },
          {
            color: 'bg-[#8C2D36]',
            label: 'Incorreto',
            desc: 'Esse atributo não coincide com o personagem alvo.',
          },
        ]
      : [
          {
            color: 'bg-[#228B5D]',
            label: 'Exact',
            desc: "Matches today's character attribute exactly.",
          },
          {
            color: 'bg-[#D48A1E]',
            label: 'Partial',
            desc: 'Shares a secondary affiliation/house (e.g., Paul is Atreides + Fremen) or role family.',
          },
          {
            color: 'bg-[#8C2D36]',
            label: 'None',
            desc: 'Does not overlap with the target character.',
          },
        ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.howToPlayClassicTitle}
      subtitle={t.howToPlayClassicSubtitle}
    >
      <div className="space-y-5 leading-relaxed">
        <p className="text-xs leading-relaxed text-stone-400">
          {lang === 'pt' ? (
            <>
              Busque qualquer personagem por nome ou apelido (ex.:{' '}
              <span className="text-stone-200">Muad&apos;Dib</span>) para
              revelar pistas. Novo ciclo diário às{' '}
              <span className="font-mono text-[#38BDF8]">00:00 UTC</span>.
            </>
          ) : (
            <>
              Search any character by name or alias (e.g.{' '}
              <span className="text-stone-200">Muad&apos;Dib</span>) to reveal
              attribute clues. Resets daily at{' '}
              <span className="font-mono text-[#38BDF8]">00:00 UTC</span>.
            </>
          )}
        </p>

        {/* Boxless color feedback list */}
        <div className="border-t border-[#C8A97E]/12 pt-4">
          <h3
            className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.clueFeedbackTitle}
          </h3>
          <ul className="space-y-2.5 text-xs">
            {feedbackRows.map((row) => (
              <li key={row.label} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`mt-[4px] h-2.5 w-2.5 shrink-0 rounded-[1px] ${row.color}`}
                />
                <p className="leading-relaxed text-stone-400">
                  <strong className="font-semibold text-stone-100">
                    {row.label}
                  </strong>
                  <span className="mx-1.5 text-[#C8A97E]/40">—</span>
                  {row.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Boxless First Debut Arrows */}
        <div className="border-t border-[#C8A97E]/12 pt-4">
          <h3
            className="mb-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.debutArrowsTitle}
          </h3>
          <div className="space-y-2 text-xs text-stone-400">
            <div className="flex items-baseline gap-2.5">
              <span
                aria-hidden="true"
                className="w-3 shrink-0 font-mono text-sm leading-none font-semibold text-[#38BDF8]"
              >
                ↑
              </span>
              <span>{t.debutArrowUpDesc}</span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span
                aria-hidden="true"
                className="w-3 shrink-0 font-mono text-sm leading-none font-semibold text-[#38BDF8]"
              >
                ↓
              </span>
              <span>{t.debutArrowDownDesc}</span>
            </div>
          </div>
        </div>

        {/* Technical footer (Hints & Canon) — clean running copy, no blue box */}
        <div className="space-y-2 border-t border-[#C8A97E]/12 pt-4 text-xs leading-relaxed text-stone-400">
          {lang === 'pt' ? (
            <>
              <p>
                <span className="text-[#C8A97E]">Dicas:</span> pistas opcionais
                liberam após{' '}
                <span className="font-mono font-medium text-stone-100">4</span>{' '}
                e{' '}
                <span className="font-mono font-medium text-stone-100">7</span>{' '}
                erros.
              </p>
              <p>
                <span className="text-[#C8A97E]">Status canônico:</span> segue
                os eventos até{' '}
                <span className="text-stone-200">Duna: Parte Dois</span> e{' '}
                <span className="text-stone-200">
                  Duna: Profecia (1ª temp.)
                </span>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                <span className="text-[#C8A97E]">Hints:</span> optional clues
                unlock after{' '}
                <span className="font-mono font-medium text-stone-100">4</span>{' '}
                and{' '}
                <span className="font-mono font-medium text-stone-100">7</span>{' '}
                wrong guesses.
              </p>
              <p>
                <span className="text-[#C8A97E]">Canon status:</span> reflects
                events up to{' '}
                <span className="text-stone-200">Dune: Part Two</span> and{' '}
                <span className="text-stone-200">Dune: Prophecy (S1)</span>.
              </p>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
