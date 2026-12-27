import { useLanguage } from '../context/LanguageContext';
import type { FirstAppearanceOrder } from '../data/characters';
import type { Language, TranslationDict } from '../i18n/translations';
import {
  type CellMatch,
  type ClassicGuessEvaluation,
} from '../utils/classicGame';
import { CharacterAvatar } from './CharacterAvatar';

interface GuessTableProps {
  evaluations: ClassicGuessEvaluation[];
  latestGuessId: string | null;
  revealWinHighlight?: boolean;
}

function getCellToneClasses(match: CellMatch): string {
  switch (match) {
    case 'exact':
      return 'border-emerald-400/65 bg-[#0D3326]/92 text-emerald-50 shadow-[inset_0_1px_0_rgba(110,231,183,0.28),inset_0_-10px_18px_-10px_rgba(0,0,0,0.6),0_6px_14px_-6px_rgba(0,0,0,0.6)]';
    case 'partial':
      return 'border-amber-300/85 bg-[#84500B]/92 text-[#FEF3C7] shadow-[inset_0_1px_0_rgba(253,230,138,0.42),inset_0_-10px_18px_-10px_rgba(0,0,0,0.55),0_6px_16px_-6px_rgba(245,158,11,0.34)]';
    case 'wrong':
      return 'border-rose-500/45 bg-[#2E1113]/92 text-rose-100/90 shadow-[inset_0_1px_0_rgba(251,113,133,0.16),inset_0_-10px_18px_-10px_rgba(0,0,0,0.65),0_6px_14px_-6px_rgba(0,0,0,0.6)]';
  }
}

function localizeValue(value: string, lang: Language): string {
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

function localizeAppearance(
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

// Shared identical grid template & gap for header bar and every guess row
// True square attribute tiles matching the portrait tile height (84x80 mobile / 96x96 desktop)
const TABLE_GRID_CLASS =
  'grid grid-cols-[84px_repeat(6,80px)] gap-2 sm:grid-cols-[96px_repeat(6,96px)] sm:gap-2.5';

export function GuessTable({
  evaluations,
  latestGuessId,
  revealWinHighlight = true,
}: GuessTableProps) {
  const { lang, t } = useLanguage();

  const columns = [
    t.colCharacter,
    t.colGender,
    t.colHouse,
    t.colHomeworld,
    t.colRole,
    t.colStatus,
    t.colFirstDebut,
  ];

  if (evaluations.length === 0) {
    return (
      <div className="mx-auto w-full max-w-lg rounded-[3px] border border-[#E2C08D]/20 bg-[#0C0907]/75 px-5 py-6 text-center backdrop-blur-md">
        <p
          className="text-xs font-semibold tracking-[0.2em] text-[#E2C08D]/80 uppercase"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t.awaitingFirstGuess}
        </p>
        <p className="mt-1.5 text-[13px] text-[#E2C08D]/65">
          {t.awaitingClassicDesc}
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Guess comparison table" className="w-full">
      <div className="dune-scroll w-full overflow-x-auto pb-3">
        <div className="mx-auto w-fit px-3 sm:px-4">
          {/* Continuous translucent header bar with wider outer ends while keeping exact column alignment */}
          <div
            className={`${TABLE_GRID_CLASS} -mx-3 mb-2.5 rounded-[4px] border border-[#E2C08D]/22 bg-[#0D0A08]/72 px-3 py-2.5 backdrop-blur-md sm:-mx-4 sm:px-4`}
          >
            {columns.map((label) => (
              <div
                key={label}
                className="text-center text-[10px] font-semibold tracking-[0.15em] text-[#E2C08D]/90 uppercase sm:text-[11px]"
                style={{
                  fontFamily: 'var(--font-display)',
                  textShadow: '0 1px 4px rgba(0, 0, 0, 0.85)',
                }}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Guess rows (newest first — winning 100% green row stays at the top) */}
          <div className="space-y-2 sm:space-y-2.5">
            {evaluations.map((ev) => {
              const isNew = ev.character.id === latestGuessId;
              const animClass = isNew ? 'guess-cell-animate' : '';

              return (
                <div key={ev.character.id} className={TABLE_GRID_CLASS}>
                  {/* Character portrait tile — scrolls naturally with the table; name appears ONLY on hover/focus */}
                  <div
                    tabIndex={0}
                    aria-label={ev.character.name}
                    className="group relative z-10 flex items-center justify-center rounded-[4px] focus:outline-none hover:z-30 focus:z-30"
                  >
                    <div className="transition-transform duration-200 group-hover:scale-[1.04] group-focus:scale-[1.04]">
                      <CharacterAvatar
                        character={ev.character}
                        size="tile"
                        highlight={ev.isCorrect && revealWinHighlight}
                      />
                    </div>

                    {/* Hover/focus Arrakis HUD name tooltip */}
                    <div
                      role="tooltip"
                      className="pointer-events-none absolute top-1/2 left-[calc(100%+8px)] z-40 -translate-y-1/2 translate-x-[-4px] rounded-[3px] border border-[#E2C08D]/55 bg-[#0B0806]/95 px-3 py-1.5 text-xs font-semibold tracking-[0.06em] whitespace-nowrap text-[#FBE8C2] opacity-0 shadow-[0_12px_28px_rgba(0,0,0,0.9),0_0_16px_-6px_rgba(226,192,141,0.35)] transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus:translate-x-0 group-focus:opacity-100"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 -left-[5px] h-2 w-2 -translate-y-1/2 rotate-45 border-b border-l border-[#E2C08D]/55 bg-[#0B0806]"
                      />
                      {ev.character.name}
                    </div>
                  </div>

                  {/* Gender */}
                  <div
                    style={isNew ? { animationDelay: '0ms' } : undefined}
                    className={`${animClass} flex min-h-[84px] items-center justify-center rounded-[4px] border px-1.5 py-2 text-center text-[11.5px] leading-tight font-semibold sm:min-h-[96px] sm:text-[13px] ${getCellToneClasses(
                      ev.gender
                    )}`}
                  >
                    {ev.character.gender === 'Male'
                      ? t.genderMale
                      : t.genderFemale}
                  </div>

                  {/* House (Exact & Partial via shared affiliation) */}
                  <div
                    style={isNew ? { animationDelay: '495ms' } : undefined}
                    className={`${animClass} flex min-h-[84px] items-center justify-center rounded-[4px] border px-1.5 py-2 text-center text-[11.5px] leading-tight font-semibold sm:min-h-[96px] sm:text-[13px] ${getCellToneClasses(
                      ev.house
                    )}`}
                  >
                    {localizeValue(ev.character.house, lang)}
                  </div>

                  {/* Homeworld */}
                  <div
                    style={isNew ? { animationDelay: '990ms' } : undefined}
                    className={`${animClass} flex min-h-[84px] items-center justify-center rounded-[4px] border px-1.5 py-2 text-center text-[11.5px] leading-tight font-semibold sm:min-h-[96px] sm:text-[13px] ${getCellToneClasses(
                      ev.homeworld
                    )}`}
                  >
                    {localizeValue(ev.character.homeworld, lang)}
                  </div>

                  {/* Role */}
                  <div
                    style={isNew ? { animationDelay: '1485ms' } : undefined}
                    className={`${animClass} flex min-h-[84px] items-center justify-center rounded-[4px] border px-1.5 py-2 text-center text-[11.5px] leading-tight font-semibold sm:min-h-[96px] sm:text-[12.5px] ${getCellToneClasses(
                      ev.role
                    )}`}
                  >
                    {ev.character.role}
                  </div>

                  {/* Status */}
                  <div
                    style={isNew ? { animationDelay: '1980ms' } : undefined}
                    className={`${animClass} flex min-h-[84px] items-center justify-center rounded-[4px] border px-1.5 py-2 text-center text-[11.5px] leading-tight font-semibold sm:min-h-[96px] sm:text-[13px] ${getCellToneClasses(
                      ev.status
                    )}`}
                  >
                    {ev.character.status === 'Alive'
                      ? t.statusAlive
                      : t.statusDeceased}
                  </div>

                  {/* First Debut with LOTRDLE-style solid background direction arrow */}
                  <div
                    style={isNew ? { animationDelay: '2475ms' } : undefined}
                    title={
                      ev.firstAppearance.direction === 'up'
                        ? t.debutArrowUpDesc
                        : ev.firstAppearance.direction === 'down'
                          ? t.debutArrowDownDesc
                          : ev.firstAppearance.match === 'exact'
                            ? t.colorGreenTitle
                            : t.debutBookOnly
                    }
                    className={`${animClass} relative flex min-h-[84px] items-center justify-center overflow-hidden rounded-[4px] border px-1.5 py-2 text-center text-[11.5px] leading-tight font-semibold sm:min-h-[96px] sm:text-[13px] ${getCellToneClasses(
                      ev.firstAppearance.match
                    )}`}
                  >
                    {ev.firstAppearance.match !== 'exact' &&
                    ev.firstAppearance.direction ? (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                      >
                        <svg
                          viewBox="0 0 64 64"
                          className="h-14 w-14 fill-black/45 sm:h-16 sm:w-16"
                        >
                          {ev.firstAppearance.direction === 'up' ? (
                            <path d="M32 6L56 30H42V58H22V30H8L32 6Z" />
                          ) : (
                            <path d="M32 58L8 34H22V6H42V34H56L32 58Z" />
                          )}
                        </svg>
                      </div>
                    ) : null}

                    <span className="relative z-10 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                      {localizeAppearance(ev.character.firstAppearance, t)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
