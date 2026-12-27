import { useState } from 'react';
import type { DuneCharacter } from '../data/characters';
import {
  getCharacterInitials,
  getHouseAccentClass,
} from '../utils/classicGame';

interface CharacterAvatarProps {
  character: DuneCharacter;
  size?: 'sm' | 'md' | 'table' | 'tile' | 'victory' | 'hero';
  highlight?: boolean;
  tone?: 'default' | 'amber';
}

const SIZE_CLASSES = {
  sm: 'h-9 w-9 rounded-[3px] text-[10px]',
  md: 'h-11 w-11 rounded-[4px] text-xs',
  table: 'h-14 w-14 sm:h-16 sm:w-16 rounded-[4px] text-xs sm:text-sm',
  tile: 'h-[84px] w-[84px] sm:h-[96px] sm:w-[96px] rounded-[5px] text-sm sm:text-base',
  victory: 'h-24 w-24 sm:h-28 sm:w-28 rounded-[6px] text-2xl sm:text-3xl',
  hero: 'h-36 w-36 sm:h-44 sm:w-44 rounded-[4px] text-3xl sm:text-4xl',
} as const;

export function CharacterAvatar({
  character,
  size = 'table',
  highlight = false,
  tone = 'default',
}: CharacterAvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const showImage = Boolean(character.image) && !imageFailed;

  const borderClass =
    tone === 'amber'
      ? 'border-[#E2C08D]/65 shadow-[0_0_28px_-6px_rgba(229,154,60,0.45)]'
      : highlight
        ? 'border-[#38BDF8]/70 shadow-[0_0_20px_-4px_rgba(56,189,248,0.5)]'
        : 'border-[#E2C08D]/40';

  if (showImage) {
    return (
      <span
        className={`relative flex shrink-0 overflow-hidden border bg-black/60 ${SIZE_CLASSES[size]} ${borderClass}`}
      >
        <img
          src={character.image}
          alt={character.name}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      </span>
    );
  }

  const fallbackToneClass =
    tone === 'amber'
      ? 'border-[#E2C08D]/70 bg-[#18120C]/90 text-[#FBE8C2] shadow-[0_0_28px_-6px_rgba(229,154,60,0.48)]'
      : `${getHouseAccentClass(character.house)} ${
          highlight ? 'shadow-[0_0_22px_-4px_rgba(56,189,248,0.45)]' : ''
        }`;

  return (
    <span
      className={`flex shrink-0 items-center justify-center border font-semibold tracking-wider ${SIZE_CLASSES[size]} ${fallbackToneClass}`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {getCharacterInitials(character.name)}
    </span>
  );
}
