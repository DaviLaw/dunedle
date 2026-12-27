import type { GameModeConfig } from '../types/game';

export const GAME_MODES: GameModeConfig[] = [
  {
    id: 'classic',
    title: 'CLASSIC',
    description: "Guess today's character from\u00A0clues.",
    tagline: 'Deduce the Imperium figure attribute by attribute.',
    cluesPreview: [
      'House & Allegiance',
      'Homeworld',
      'Role & Order',
      'Dune Part I & II',
    ],
    estimatedTime: '~2 min',
    isPrimary: true,
  },
  {
    id: 'quote',
    title: 'QUOTE',
    description: "Identify who spoke today's Dune\u00A0quote.",
    tagline: 'Decode legendary dialogue from across Arrakis.',
    cluesPreview: ['Daily Canon Quote', 'Speaker Hint', 'Context Unlock'],
    estimatedTime: '~1 min',
  },
  {
    id: 'portrait',
    title: 'PORTRAIT',
    description: 'Guess the character from a pixelated\u00A0portrait.',
    tagline: 'Every incorrect guess sharpens the image.',
    cluesPreview: ['8×8 Pixel Start', 'Progressive Clarity', 'Visual Match'],
    estimatedTime: '~1 min',
  },
];
