import type { CSSProperties } from 'react';
import arrakisBg from '../assets/arrakis-bg.jpg';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  dx: string;
  dy: string;
  dur: string;
  delay: string;
  opacity: number;
}

const DUST_PARTICLES: ParticleSpec[] = [
  { id: 1, left: '12%', top: '76%', size: 2.2, dx: '34px', dy: '-72px', dur: '10.1s', delay: '-1.2s', opacity: 0.44 },
  { id: 2, left: '24%', top: '58%', size: 1.6, dx: '48px', dy: '-54px', dur: '13s', delay: '-5.3s', opacity: 0.34 },
  { id: 3, left: '36%', top: '80%', size: 2.3, dx: '28px', dy: '-84px', dur: '11.3s', delay: '-3s', opacity: 0.4 },
  { id: 4, left: '52%', top: '66%', size: 1.8, dx: '52px', dy: '-48px', dur: '14.2s', delay: '-7.7s', opacity: 0.38 },
  { id: 5, left: '68%', top: '78%', size: 2.2, dx: '36px', dy: '-70px', dur: '9.5s', delay: '-2.4s', opacity: 0.46 },
  { id: 6, left: '82%', top: '62%', size: 1.7, dx: '26px', dy: '-62px', dur: '12.4s', delay: '-6.5s', opacity: 0.36 },
  { id: 7, left: '18%', top: '34%', size: 1.5, dx: '40px', dy: '-38px', dur: '14.8s', delay: '-4.1s', opacity: 0.28 },
  { id: 8, left: '76%', top: '32%', size: 2.0, dx: '32px', dy: '-44px', dur: '11.9s', delay: '-8.9s', opacity: 0.32 },
  { id: 9, left: '44%', top: '44%', size: 1.6, dx: '44px', dy: '-40px', dur: '13.6s', delay: '-1.8s', opacity: 0.3 },
  { id: 10, left: '90%', top: '82%', size: 2.1, dx: '24px', dy: '-66px', dur: '10.7s', delay: '-4.7s', opacity: 0.42 },
  { id: 11, left: '8%', top: '48%', size: 1.8, dx: '38px', dy: '-52px', dur: '12.4s', delay: '-3.6s', opacity: 0.35 },
  { id: 12, left: '60%', top: '86%', size: 2.0, dx: '30px', dy: '-74px', dur: '11.3s', delay: '-8.3s', opacity: 0.4 },
];

export function ArrakisBackdrop() {
  return (
    <>
      {/* 1. Fixed full-bleed Arrakis desert landscape background */}
      <img
        src={arrakisBg}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover object-center select-none"
      />

      {/* 2. Atmospheric readability dark gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-[#080605]/80 via-[#080605]/45 to-[#080605]/75 select-none"
      />

      {/* 3. Preserved slow-drifting sand/spice particle layer (above image & overlay, below UI) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        {DUST_PARTICLES.map((p) => {
          const style = {
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--p-dx': p.dx,
            '--p-dy': p.dy,
            '--p-dur': p.dur,
            '--p-delay': p.delay,
            '--p-opacity': p.opacity,
          } as CSSProperties;

          return (
            <span
              key={p.id}
              style={style}
              className="spice-particle absolute rounded-full bg-[#F4C27A] shadow-[0_0_6px_rgba(244,194,122,0.65)]"
            />
          );
        })}

        {/* Subtle film grain texture */}
        <div className="film-grain absolute inset-0 opacity-[0.038] mix-blend-overlay" />
      </div>
    </>
  );
}
