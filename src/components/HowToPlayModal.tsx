import { useLanguage } from '../context/LanguageContext';
import { Modal } from './Modal';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HowToPlayModal({ isOpen, onClose }: HowToPlayModalProps) {
  const { lang, t } = useLanguage();

  const modes =
    lang === 'pt'
      ? [
          {
            index: '01',
            title: t.modeClassicTitle,
            desc: 'Adivinhe qualquer personagem para comparar pistas de Casa, Planeta e Papel.',
          },
          {
            index: '02',
            title: t.modeQuoteTitle,
            desc: 'Identifique quem disse a frase de Duna de hoje. Dicas extras liberam após erros.',
          },
          {
            index: '03',
            title: t.modePortraitTitle,
            desc: 'Reconheça o personagem pelo retrato pixelizado. Cada erro melhora a nitidez da imagem.',
          },
        ]
      : [
          {
            index: '01',
            title: t.modeClassicTitle,
            desc: 'Guess any character to compare House, Homeworld, and Role clues.',
          },
          {
            index: '02',
            title: t.modeQuoteTitle,
            desc: "Identify who spoke today's Dune quote. Extra context unlocks after misses.",
          },
          {
            index: '03',
            title: t.modePortraitTitle,
            desc: 'Guess the character from a pixelated portrait. Each miss sharpens the image.',
          },
        ];

  const feedbackItems =
    lang === 'pt'
      ? [
          { label: 'Exato', color: 'bg-[#228B5D]' },
          { label: 'Parcial', color: 'bg-[#D48A1E]' },
          { label: 'Nenhum', color: 'bg-[#8C2D36]' },
        ]
      : [
          { label: 'Exact', color: 'bg-[#228B5D]' },
          { label: 'Partial', color: 'bg-[#D48A1E]' },
          { label: 'None', color: 'bg-[#8C2D36]' },
        ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.howToPlay}
      subtitle={t.howToPlayHomeSubtitle}
    >
      <div className="space-y-5 leading-relaxed">
        <p className="text-xs leading-relaxed text-stone-400">
          {lang === 'pt' ? (
            <>
              Todo dia às{' '}
              <span className="font-mono text-[#38BDF8]">00:00 UTC</span>, um
              novo personagem da saga Duna é sorteado para cada modo.
            </>
          ) : (
            <>
              Every day at{' '}
              <span className="font-mono text-[#38BDF8]">00:00 UTC</span>, a new
              character from the Dune saga is selected for each mode.
            </>
          )}
        </p>

        {/* Clean indexed mode list separated by fine horizontal hairlines */}
        <ol className="divide-y divide-[#C8A97E]/12 border-y border-[#C8A97E]/12">
          {modes.map((item) => (
            <li
              key={item.index}
              className="flex items-baseline gap-3.5 py-3.5 first:pt-3 last:pb-3"
            >
              <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-[#C8A97E]/65">
                {item.index}
              </span>
              <div className="min-w-0 text-xs leading-relaxed text-stone-400">
                <span
                  className="font-semibold tracking-[0.16em] text-stone-100 uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.title}
                </span>
                <span className="mx-1.5 text-[#C8A97E]/40">—</span>
                <span>{item.desc}</span>
              </div>
            </li>
          ))}
        </ol>

        {/* Compact boxless clue feedback legend */}
        <div>
          <h3
            className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.clueFeedbackTitle}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {feedbackItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-[1px] ${item.color}`}
                />
                <span className="text-xs font-medium text-stone-200">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
