import { CHARACTER_BY_ID, type DuneCharacter } from '../data/characters';
import { DUNE_QUOTES, type DuneQuote } from '../data/quotes';
import type { Language } from '../i18n/translations';
import { getDailyClassicCharacter, getDayIndexUtc } from './classicGame';

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildQuoteCyclePermutation(cycleEpoch: number, count: number): number[] {
  const indices = Array.from({ length: count }, (_, idx) => idx);
  const rand = mulberry32(0x51554f54 ^ Math.imul(cycleEpoch + 7, 2246822519));

  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  // Soft pass to avoid adjacent quotes sharing the same speaker
  for (let i = 1; i < indices.length; i += 1) {
    if (
      DUNE_QUOTES[indices[i]].characterId ===
      DUNE_QUOTES[indices[i - 1]].characterId
    ) {
      for (let k = i + 1; k < indices.length; k += 1) {
        if (
          DUNE_QUOTES[indices[k]].characterId !==
          DUNE_QUOTES[indices[i - 1]].characterId
        ) {
          [indices[i], indices[k]] = [indices[k], indices[i]];
          break;
        }
      }
    }
  }

  return indices;
}

/**
 * Deterministically picks 1 daily quote at 00:00 UTC.
 * Avoids repeating the same quote within the cycle, avoids consecutive days
 * with the same speaker, and avoids matching today's Classic answer.
 */
export function getDailyQuote(now: Date = new Date()): DuneQuote {
  const count = DUNE_QUOTES.length;
  const dayIndex = getDayIndexUtc(now);
  const cycleEpoch = Math.floor(dayIndex / count);
  const offset = dayIndex % count;

  const perm = buildQuoteCyclePermutation(cycleEpoch, count);
  let chosenIdx = perm[offset];

  const classicCharacterId = getDailyClassicCharacter(now).id;
  const prevQuote =
    dayIndex > 0
      ? (() => {
          const prevDay = dayIndex - 1;
          const prevPerm = buildQuoteCyclePermutation(
            Math.floor(prevDay / count),
            count
          );
          return DUNE_QUOTES[prevPerm[prevDay % count]];
        })()
      : null;

  const candidate = DUNE_QUOTES[chosenIdx];
  if (
    candidate.characterId === classicCharacterId ||
    (prevQuote && candidate.characterId === prevQuote.characterId)
  ) {
    for (let step = 1; step < count; step += 1) {
      const altIdx = perm[(offset + step) % count];
      const alt = DUNE_QUOTES[altIdx];
      if (
        alt.characterId !== classicCharacterId &&
        (!prevQuote || alt.characterId !== prevQuote.characterId)
      ) {
        chosenIdx = altIdx;
        break;
      }
    }
  }

  return DUNE_QUOTES[chosenIdx];
}

export function getQuoteSpeaker(quote: DuneQuote): DuneCharacter {
  return CHARACTER_BY_ID[quote.characterId];
}

export function buildQuoteShareText(
  cycleNumber: number,
  guessesChronological: DuneCharacter[],
  targetCharacterId: string,
  lang: Language
): string {
  const tries = guessesChronological.length;
  const squares = guessesChronological
    .map((c) => (c.id === targetCharacterId ? '🟩' : '🟥'))
    .join('');

  const shareUrl =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://dunedle.app';

  const header =
    lang === 'pt'
      ? `Resolvi o #DUNEDLE Fala (#${cycleNumber}) em ${tries} ${
          tries === 1 ? 'tentativa' : 'tentativas'
        }!`
      : `I solved today's #DUNEDLE Quote (#${cycleNumber}) in ${tries} ${
          tries === 1 ? 'try' : 'tries'
        }!`;

  return [header, '', squares, '', shareUrl].join('\n');
}
