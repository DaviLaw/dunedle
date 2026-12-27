import type { ReactNode } from 'react';
import arrakeenStone from '../assets/arrakeen-stone.jpg';

interface VictoryCardShellProps {
  children: ReactNode;
  compact?: boolean;
  showTopAccent?: boolean;
}

/**
 * Shared brutalist Arrakeen stone container for Victory & Share blocks
 * (used across Classic, Quote, and Portrait modes).
 */
export function VictoryCardShell({
  children,
  compact = false,
  showTopAccent = true,
}: VictoryCardShellProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[3px] border border-[#C8A97E]/25 bg-[#151311] text-center shadow-2xl ${
        compact ? 'px-5 py-5 sm:px-6 sm:py-5' : 'px-6 py-7 sm:px-8 sm:py-8'
      }`}
    >
      {/* Real Arrakeen carved stone & diagonal sunbeam background image */}
      <img
        src={arrakeenStone}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Subtle dark readability scrim + soft edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
        style={{
          background:
            'radial-gradient(ellipse 85% 82% at 58% 36%, rgba(10, 9, 8, 0.34) 0%, rgba(10, 9, 8, 0.56) 65%, rgba(8, 7, 6, 0.74) 100%)',
        }}
      />

      {/* Subtle top spice-blue accent hairline */}
      {showTopAccent ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 z-10 h-[2px] w-28 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#38BDF8]/80 to-transparent"
        />
      ) : null}

      {/* Technical HUD corner reticles (┐ └) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-2.5 w-2.5 border-t border-r border-[#C8A97E]/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-2.5 w-2.5 border-b border-l border-[#C8A97E]/40"
      />

      {/* Foreground content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
