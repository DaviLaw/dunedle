import {
  DUNE_CHARACTERS,
  FIRST_APPEARANCE_LABELS,
  type DuneCharacter,
  type FirstAppearanceOrder,
} from '../data/characters';
import type { Language } from '../i18n/translations';

export type CellMatch = 'exact' | 'partial' | 'wrong';
export type AppearanceDirection = 'up' | 'down' | null;

export interface ClassicGuessEvaluation {
  character: DuneCharacter;
  isCorrect: boolean;
  gender: CellMatch;
  house: CellMatch;
  homeworld: CellMatch;
  role: CellMatch;
  status: CellMatch;
  firstAppearance: {
    match: CellMatch;
    direction: AppearanceDirection;
  };
}

// Launch epoch aligned with useUtcCountdown.ts (2026-12-26 00:00 UTC -> Cycle #1)
const EPOCH_UTC_MS = Date.UTC(2026, 11, 26, 0, 0, 0);
const DAY_MS = 24 * 60 * 60 * 1000;

export function getTodayUtcKey(now: Date = new Date()): string {
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDayIndexUtc(now: Date = new Date()): number {
  const todayStartUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  );
  return Math.max(0, Math.floor((todayStartUtc - EPOCH_UTC_MS) / DAY_MS));
}

// Seeded deterministic PRNG (Mulberry32)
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

function buildCyclePermutation(cycleEpoch: number, count: number): number[] {
  const indices = Array.from({ length: count }, (_, idx) => idx);
  const rand = mulberry32(0x44554e45 ^ Math.imul(cycleEpoch + 1, 2654435761));

  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

/**
 * Daily secret character pool covers live-action screen appearances:
 * Dune: Part One (1), Dune: Part Two (2), and Dune: Prophecy (3).
 */
export const FILM_DAILY_CHARACTERS: DuneCharacter[] = DUNE_CHARACTERS.filter(
  (character) =>
    character.firstAppearance === 1 ||
    character.firstAppearance === 2 ||
    character.firstAppearance === 3
);

/**
 * Deterministically picks 1 film character per UTC day (00:00 UTC reset).
 * Uses shuffled full-cycle permutations with boundary guard so the same
 * character never repeats on consecutive days.
 */
export function getDailyClassicCharacter(now: Date = new Date()): DuneCharacter {
  const pool = FILM_DAILY_CHARACTERS;
  const count = pool.length;
  const dayIndex = getDayIndexUtc(now);
  const cycleEpoch = Math.floor(dayIndex / count);
  const offset = dayIndex % count;

  const perm = buildCyclePermutation(cycleEpoch, count);

  // Prevent boundary repeat if first element of new cycle matches last of previous cycle
  if (cycleEpoch > 0 && offset === 0) {
    const prevPerm = buildCyclePermutation(cycleEpoch - 1, count);
    if (perm[0] === prevPerm[count - 1]) {
      [perm[0], perm[1]] = [perm[1], perm[0]];
    }
  }

  return pool[perm[offset]];
}

function normalizeTag(value: string): string {
  return value
    .toLowerCase()
    .replace(/^house\s+/, '')
    .trim();
}

function getHouseTokens(character: DuneCharacter): Set<string> {
  const tokens = new Set<string>();
  tokens.add(normalizeTag(character.house));
  for (const aff of character.affiliation) {
    tokens.add(normalizeTag(aff));
  }
  return tokens;
}

export function evaluateClassicGuess(
  guess: DuneCharacter,
  target: DuneCharacter
): ClassicGuessEvaluation {
  const isCorrect = guess.id === target.id;
  const gender: CellMatch = guess.gender === target.gender ? 'exact' : 'wrong';

  let house: CellMatch = 'wrong';
  if (guess.house === target.house) {
    house = 'exact';
  } else {
    const guessTokens = getHouseTokens(guess);
    const targetTokens = getHouseTokens(target);
    for (const token of guessTokens) {
      if (token && token !== 'none' && targetTokens.has(token)) {
        house = 'partial';
        break;
      }
    }
  }

  const homeworld: CellMatch =
    guess.homeworld === target.homeworld ? 'exact' : 'wrong';

  let role: CellMatch = 'wrong';
  if (guess.role === target.role) {
    role = 'exact';
  } else if (guess.roleGroup === target.roleGroup) {
    role = 'partial';
  }

  const status: CellMatch = guess.status === target.status ? 'exact' : 'wrong';

  let appearanceMatch: CellMatch = 'wrong';
  let direction: AppearanceDirection = null;
  if (guess.firstAppearance === target.firstAppearance) {
    appearanceMatch = 'exact';
  } else if (guess.firstAppearance <= 3 && target.firstAppearance <= 3) {
    // Compare chronological release order across Part One (1), Part Two (2), and Prophecy (3).
    // Never show arrows for Book Only (4) characters.
    direction = guess.firstAppearance < target.firstAppearance ? 'up' : 'down';
  }

  return {
    character: guess,
    isCorrect,
    gender,
    house,
    homeworld,
    role,
    status,
    firstAppearance: {
      match: appearanceMatch,
      direction,
    },
  };
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function getCharacterInitials(name: string): string {
  const cleaned = name
    .replace(/^(Duke|Lady|Baron|Emperor|Princess|Dr\.|Count|Lieutenant|Reverend Mother)\s+/i, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return name.slice(0, 2).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getHouseAccentClass(house: string): string {
  switch (house) {
    case 'Atreides':
      return 'border-emerald-400/35 bg-emerald-950/60 text-emerald-200';
    case 'Harkonnen':
      return 'border-rose-400/35 bg-rose-950/60 text-rose-200';
    case 'Fremen':
      return 'border-[#38BDF8]/40 bg-[#0C2535]/70 text-[#BAE6FD]';
    case 'Corrino':
      return 'border-amber-300/40 bg-amber-950/60 text-amber-200';
    case 'Bene Gesserit':
      return 'border-violet-300/35 bg-violet-950/60 text-violet-200';
    case 'Richese':
      return 'border-sky-300/35 bg-sky-950/60 text-sky-200';
    default:
      return 'border-[#E2C08D]/30 bg-black/55 text-[#E2C08D]';
  }
}

function matchToEmoji(match: CellMatch): string {
  if (match === 'exact') return '🟩';
  if (match === 'partial') return '🟨';
  return '🟥';
}

export function buildClassicShareText(
  cycleNumber: number,
  evaluationsChronological: ClassicGuessEvaluation[],
  lang: Language = 'en'
): string {
  const tries = evaluationsChronological.length;
  const rows = evaluationsChronological.map((ev) => {
    const filmEmoji =
      ev.firstAppearance.match === 'exact'
        ? '🟩'
        : ev.firstAppearance.direction === 'up'
          ? '⬆️'
          : '⬇️';
    return [
      matchToEmoji(ev.gender),
      matchToEmoji(ev.house),
      matchToEmoji(ev.homeworld),
      matchToEmoji(ev.role),
      matchToEmoji(ev.status),
      filmEmoji,
    ].join('');
  });

  const shareUrl =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://dunedle.app';

  const header =
    lang === 'pt'
      ? `Resolvi o #DUNEDLE Clássico (#${cycleNumber}) em ${tries} ${
          tries === 1 ? 'tentativa' : 'tentativas'
        }!`
      : `I solved today's #DUNEDLE Classic (#${cycleNumber}) in ${tries} ${
          tries === 1 ? 'try' : 'tries'
        }!`;

  return [header, '', ...rows, '', shareUrl].join('\n');
}

export function getAppearanceLabel(order: FirstAppearanceOrder): string {
  return FIRST_APPEARANCE_LABELS[order].short;
}
