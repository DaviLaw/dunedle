import { type DuneCharacter } from '../data/characters';
import type { Language } from '../i18n/translations';
import {
  FILM_DAILY_CHARACTERS,
  getDailyClassicCharacter,
  getDayIndexUtc,
} from './classicGame';
import { getDailyQuote } from './quoteGame';

/**
 * Gradual pixelation resolution ladder (N × N pixels) by wrong-guess count.
 * Starts at 8×8 (abstract color blocks & silhouette) and sharpens slowly.
 */
export const PORTRAIT_RESOLUTION_STEPS = [
  8, 10, 12, 15, 19, 24, 30, 38, 48, 64, 88,
] as const;

export function getPortraitResolution(wrongGuesses: number): number {
  const clampedIdx = Math.max(
    0,
    Math.min(wrongGuesses, PORTRAIT_RESOLUTION_STEPS.length - 1)
  );
  return PORTRAIT_RESOLUTION_STEPS[clampedIdx];
}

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

function buildPortraitCyclePermutation(
  cycleEpoch: number,
  count: number
): number[] {
  const indices = Array.from({ length: count }, (_, idx) => idx);
  const rand = mulberry32(0x504f5254 ^ Math.imul(cycleEpoch + 13, 3266489917));

  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  return indices;
}

/**
 * Deterministically picks 1 screen character per UTC day (00:00 UTC reset).
 * Avoids repeating consecutive days and avoids matching today's Classic or Quote answer.
 */
export function getDailyPortraitCharacter(
  now: Date = new Date()
): DuneCharacter {
  const pool = FILM_DAILY_CHARACTERS;
  const count = pool.length;
  const dayIndex = getDayIndexUtc(now);
  const cycleEpoch = Math.floor(dayIndex / count);
  const offset = dayIndex % count;

  const perm = buildPortraitCyclePermutation(cycleEpoch, count);
  let chosenIdx = perm[offset];

  const classicId = getDailyClassicCharacter(now).id;
  const quoteSpeakerId = getDailyQuote(now).characterId;
  const prevId =
    dayIndex > 0
      ? (() => {
          const prevDay = dayIndex - 1;
          const prevPerm = buildPortraitCyclePermutation(
            Math.floor(prevDay / count),
            count
          );
          return pool[prevPerm[prevDay % count]].id;
        })()
      : null;

  const isConflicting = (id: string) =>
    id === classicId || id === quoteSpeakerId || (prevId !== null && id === prevId);

  if (isConflicting(pool[chosenIdx].id)) {
    for (let step = 1; step < count; step += 1) {
      const altIdx = perm[(offset + step) % count];
      if (!isConflicting(pool[altIdx].id)) {
        chosenIdx = altIdx;
        break;
      }
    }
  }

  return pool[chosenIdx];
}

export function buildPortraitShareText(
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
      ? `Resolvi o #DUNEDLE Retrato (#${cycleNumber}) em ${tries} ${
          tries === 1 ? 'tentativa' : 'tentativas'
        }!`
      : `I solved today's #DUNEDLE Portrait (#${cycleNumber}) in ${tries} ${
          tries === 1 ? 'try' : 'tries'
        }!`;

  return [header, '', squares, '', shareUrl].join('\n');
}
