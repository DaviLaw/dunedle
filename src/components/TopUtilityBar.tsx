import { BarChart2, HelpCircle, Info } from 'lucide-react';
import type { ModalType } from '../types/game';

interface TopUtilityBarProps {
  onOpenModal: (modal: Exclude<ModalType, null>) => void;
}

export function TopUtilityBar({ onOpenModal }: TopUtilityBarProps) {
  const buttons: {
    id: Exclude<ModalType, null>;
    label: string;
    icon: typeof HelpCircle;
  }[] = [
    { id: 'how-to-play', label: 'How to Play', icon: HelpCircle },
    { id: 'stats', label: 'Statistics', icon: BarChart2 },
    { id: 'about', label: 'Lore Scope', icon: Info },
  ];

  return (
    <header className="relative z-20 flex w-full items-center justify-end pt-3.5 pb-1 sm:pt-4">
      <nav aria-label="Utility controls" className="flex items-center gap-2">
        {buttons.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onOpenModal(id)}
            aria-label={label}
            title={label}
            className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-amber-200/15 bg-black/30 text-[#E5C687]/80 shadow-[inset_0_1px_0_rgba(244,194,122,0.1)] backdrop-blur-md transition-all duration-200 hover:border-amber-400/40 hover:bg-black/45 hover:text-[#F4C27A] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A3C]/70"
          >
            <Icon className="h-[18px] w-[18px] stroke-[1.75] transition-transform duration-200 group-hover:scale-105" />
          </button>
        ))}
      </nav>
    </header>
  );
}
