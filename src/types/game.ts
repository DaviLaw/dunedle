export type GameModeId = 'classic' | 'quote' | 'portrait';

export type ModalType = 'how-to-play' | 'stats' | 'about' | 'feedback' | null;

export interface GameModeConfig {
  id: GameModeId;
  title: string;
  description: string;
  tagline: string;
  cluesPreview: string[];
  estimatedTime: string;
  isPrimary?: boolean;
}
