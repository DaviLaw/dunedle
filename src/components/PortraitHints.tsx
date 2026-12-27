import { Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { DuneCharacter, FirstAppearanceOrder } from '../data/characters';
import type { Language, TranslationDict } from '../i18n/translations';

interface PortraitHintsProps {
  target: DuneCharacter;
  wrongGuessesCount: number;
  won: boolean;
  hint1Revealed: boolean;
  hint2Revealed: boolean;
  onToggleHint1: () => void;
  onToggleHint2: () => void;
}

const HINT_1_THRESHOLD = 5;
const HINT_2_THRESHOLD = 8;

function localizeDebut(
  order: FirstAppearanceOrder,
  t: TranslationDict
): string {
  switch (order) {
    case 1:
      return t.debutPartOne;
    case 2:
      return t.debutPartTwo;
    case 3:
      return t.debutProphecy;
    case 4:
      return t.debutBookOnly;
  }
}

function localizeHouse(value: string, lang: Language): string {
  if (lang === 'en') return value;
  const ptMap: Record<string, string> = {
    Unknown: 'Desconhecido',
    None: 'Nenhuma',
    Smugglers: 'Contrabandistas',
    Imperium: 'Império',
    'Spacing Guild': 'Guilda Espacial',
  };
  return ptMap[value] ?? value;
}

export function PortraitHints({
  target,
  wrongGuessesCount,
  won,
  hint1Revealed,
  hint2Revealed,
  onToggleHint1,
  onToggleHint2,
}: PortraitHintsProps) {
  const { lang, t } = useLanguage();

  const hint1Unlocked = wrongGuessesCount >= HINT_1_THRESHOLD || won;
  const hint2Unlocked = wrongGuessesCount >= HINT_2_THRESHOLD || won;

  const remaining1 = Math.max(0, HINT_1_THRESHOLD - wrongGuessesCount);
  const remaining2 = Math.max(0, HINT_2_THRESHOLD - wrongGuessesCount);

  const activeHint: 1 | 2 | null = hint1Revealed
    ? 1
    : hint2Revealed
      ? 2
      : null;

  return (
    <section
      aria-label="Portrait hints"
      className="mx-auto w-full max-w-[285px] space-y-1.5"
    >
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          disabled={!hint1Unlocked}
          aria-expanded={activeHint === 1}
          onClick={onToggleHint1}
          style={{ fontFamily: 'var(--font-display)' }}
          className={`flex items-center justify-center gap-1.5 rounded-[2px] border px-2.5 py-2 text-[11px] font-medium tracking-[0.15em] uppercase backdrop-blur-sm transition-colors ${
            activeHint === 1
              ? 'border-[#C8A97E]/25 border-b-[#60a5fa] bg-[#12100e]/90 text-[#60a5fa]'
              : hint1Unlocked
                ? 'cursor-pointer border-[#C8A97E]/20 bg-[#12100e]/70 text-[#E2C08D]/85 hover:border-[#C8A97E]/45 hover:text-stone-100'
                : 'cursor-not-allowed border-[#C8A97E]/15 bg-[#12100e]/60 text-[#C8A97E]/45'
          }`}
        >
          <span>{t.hint1}</span>
          {!hint1Unlocked ? (
            <span className="inline-flex items-center gap-0.5 text-[10px] tracking-normal tabular-nums opacity-80">
              <Lock className="h-2.5 w-2.5" />
              {remaining1}
            </span>
          ) : null}
        </button>

        <button
          type="button"
          disabled={!hint2Unlocked}
          aria-expanded={activeHint === 2}
          onClick={onToggleHint2}
          style={{ fontFamily: 'var(--font-display)' }}
          className={`flex items-center justify-center gap-1.5 rounded-[2px] border px-2.5 py-2 text-[11px] font-medium tracking-[0.15em] uppercase backdrop-blur-sm transition-colors ${
            activeHint === 2
              ? 'border-[#C8A97E]/25 border-b-[#60a5fa] bg-[#12100e]/90 text-[#60a5fa]'
              : hint2Unlocked
                ? 'cursor-pointer border-[#C8A97E]/20 bg-[#12100e]/70 text-[#E2C08D]/85 hover:border-[#C8A97E]/45 hover:text-stone-100'
                : 'cursor-not-allowed border-[#C8A97E]/15 bg-[#12100e]/60 text-[#C8A97E]/45'
          }`}
        >
          <span>{t.hint2}</span>
          {!hint2Unlocked ? (
            <span className="inline-flex items-center gap-0.5 text-[10px] tracking-normal tabular-nums opacity-80">
              <Lock className="h-2.5 w-2.5" />
              {remaining2}
            </span>
          ) : null}
        </button>
      </div>

      {activeHint === 1 ? (
        <div className="rounded-[2px] border border-[#C8A97E]/20 bg-[#12100e]/85 px-4 py-3 text-left backdrop-blur-sm">
          <div
            className="text-[10px] font-semibold tracking-[0.16em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.portraitHouseAffiliationLabel}
          </div>
          <div className="mt-1 text-sm font-medium text-stone-100">
            {localizeHouse(target.house, lang)}
          </div>
          {target.affiliation.length > 0 ? (
            <p className="mt-1 text-xs leading-relaxed text-stone-400">
              {target.affiliation.join(', ')}
            </p>
          ) : null}
        </div>
      ) : activeHint === 2 ? (
        <div className="rounded-[2px] border border-[#C8A97E]/20 bg-[#12100e]/85 px-4 py-3 text-left backdrop-blur-sm">
          <div
            className="text-[10px] font-semibold tracking-[0.16em] text-[#C8A97E]/75 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.portraitRoleDebutLabel}
          </div>
          <div className="mt-1 text-sm font-medium text-stone-100">
            {target.role}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-stone-400">
            {t.colFirstDebut}:{' '}
            <span className="text-[#60a5fa]">
              {localizeDebut(target.firstAppearance, t)}
            </span>
          </p>
        </div>
      ) : null}
    </section>
  );
}
