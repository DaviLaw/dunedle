import { BarChart2, HelpCircle, Info } from 'lucide-react';
import dunedleLogo from '../assets/dunedle-logo.png';
import { useLanguage } from '../context/LanguageContext';
import type { ModalType } from '../types/game';
import { LanguageToggle } from './LanguageToggle';

interface HeroHeaderProps {
  onOpenModal: (modal: Exclude<ModalType, null>) => void;
}

export function HeroHeader({ onOpenModal }: HeroHeaderProps) {
  const { t } = useLanguage();

  const utilityIcons: {
    id: Exclude<ModalType, null>;
    label: string;
    icon: typeof HelpCircle;
  }[] = [
    { id: 'how-to-play', label: t.howToPlay, icon: HelpCircle },
    { id: 'stats', label: t.statistics, icon: BarChart2 },
    { id: 'about', label: t.loreScope, icon: Info },
  ];

  return (
    <section
      aria-label="DUNEDLE header"
      className="relative z-20 flex flex-col items-center pt-20 pb-5 text-center sm:pt-24 sm:pb-6"
    >
      {/* Logo + Dark Solar Eclipse ("Black Sun") */}
      <div className="relative flex w-full items-center justify-center">
        {/* Soft wide ambient amber haze behind the eclipse */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-18px] left-1/2 z-0 h-44 w-[340px] -translate-x-1/2 rounded-full blur-3xl select-none sm:bottom-[-24px] sm:h-52 sm:w-[440px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(229, 154, 60, 0.16) 0%, rgba(180, 95, 25, 0.08) 48%, rgba(9, 8, 7, 0) 76%)',
          }}
        />

        {/* Dark obsidian solar eclipse disc positioned behind the logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-4px] left-1/2 z-0 h-[138px] w-[138px] -translate-x-1/2 rounded-full border border-[#D8A866]/50 shadow-[0_0_36px_6px_rgba(216,154,72,0.16),0_0_72px_16px_rgba(165,92,30,0.1)] select-none sm:bottom-[-5px] sm:h-[166px] sm:w-[166px]"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(26, 19, 13, 0.82) 0%, rgba(18, 13, 9, 0.88) 72%, rgba(28, 19, 11, 0.9) 100%)',
          }}
        />

        {/* Monumental transparent DUNEDLE logo */}
        <h1 className="relative z-10 flex w-full justify-center">
          <img
            src={dunedleLogo}
            alt="DUNEDLE"
            width={1024}
            height={136}
            decoding="async"
            className="h-auto w-[340px] max-w-[90vw] shrink-0 object-contain drop-shadow-[0_2px_16px_rgba(229,154,60,0.26)] select-none sm:w-[430px] sm:max-w-none md:w-[460px]"
          />
        </h1>
      </div>

      {/* Centered clean utility icons (?, Stats, i) + single flag switcher right beside Lore Scope */}
      <nav
        aria-label="Utility controls"
        className="relative z-20 mt-8 flex items-center justify-center gap-6"
      >
        {utilityIcons.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onOpenModal(id)}
            aria-label={label}
            title={label}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#E2C08D]/80 transition-all duration-200 hover:scale-110 hover:text-[#FBE8C2] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70"
          >
            <Icon className="h-[22px] w-[22px] stroke-[1.6]" />
          </button>
        ))}

        <LanguageToggle variant="minimal" align="center" />
      </nav>
    </section>
  );
}
