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
  { id: 1, left: '12%', top: '76%', size: 2.2, dx: '34px', dy: '-72px', dur: '8.6s', delay: '-1.0s', opacity: 0.44 },
  { id: 2, left: '24%', top: '58%', size: 1.6, dx: '48px', dy: '-54px', dur: '11.0s', delay: '-4.5s', opacity: 0.34 },
  { id: 3, left: '36%', top: '80%', size: 2.3, dx: '28px', dy: '-84px', dur: '9.6s', delay: '-2.5s', opacity: 0.4 },
  { id: 4, left: '52%', top: '66%', size: 1.8, dx: '52px', dy: '-48px', dur: '12.0s', delay: '-6.5s', opacity: 0.38 },
  { id: 5, left: '68%', top: '78%', size: 2.2, dx: '36px', dy: '-70px', dur: '8.1s', delay: '-2.0s', opacity: 0.46 },
  { id: 6, left: '82%', top: '62%', size: 1.7, dx: '26px', dy: '-62px', dur: '10.5s', delay: '-5.5s', opacity: 0.36 },
  { id: 7, left: '18%', top: '34%', size: 1.5, dx: '40px', dy: '-38px', dur: '12.5s', delay: '-3.5s', opacity: 0.28 },
  { id: 8, left: '76%', top: '32%', size: 2.0, dx: '32px', dy: '-44px', dur: '10.1s', delay: '-7.5s', opacity: 0.32 },
  { id: 9, left: '44%', top: '44%', size: 1.6, dx: '44px', dy: '-40px', dur: '11.5s', delay: '-1.5s', opacity: 0.3 },
  { id: 10, left: '90%', top: '82%', size: 2.1, dx: '24px', dy: '-66px', dur: '9.1s', delay: '-4.0s', opacity: 0.42 },
  { id: 11, left: '8%', top: '48%', size: 1.8, dx: '38px', dy: '-52px', dur: '10.5s', delay: '-3.1s', opacity: 0.35 },
  { id: 12, left: '60%', top: '86%', size: 2.0, dx: '30px', dy: '-74px', dur: '9.6s', delay: '-7.0s', opacity: 0.4 },
  { id: 13, left: '5%', top: '88%', size: 1.9, dx: '42px', dy: '-68px', dur: '8.8s', delay: '-2.2s', opacity: 0.41 },
  { id: 14, left: '29%', top: '72%', size: 1.7, dx: '36px', dy: '-60px', dur: '10.2s', delay: '-5.9s', opacity: 0.37 },
  { id: 15, left: '48%', top: '84%', size: 2.1, dx: '32px', dy: '-78px', dur: '8.4s', delay: '-3.8s', opacity: 0.43 },
  { id: 16, left: '63%', top: '50%', size: 1.6, dx: '46px', dy: '-46px', dur: '11.8s', delay: '-0.8s', opacity: 0.33 },
  { id: 17, left: '86%', top: '42%', size: 1.8, dx: '28px', dy: '-50px', dur: '10.8s', delay: '-6.2s', opacity: 0.31 },
  { id: 18, left: '94%', top: '68%', size: 2.0, dx: '22px', dy: '-64px', dur: '9.3s', delay: '-4.9s', opacity: 0.39 },
  { id: 19, left: '34%', top: '28%', size: 1.5, dx: '38px', dy: '-36px', dur: '12.2s', delay: '-8.1s', opacity: 0.29 },
  { id: 20, left: '16%', top: '86%', size: 2.1, dx: '34px', dy: '-76px', dur: '8.7s', delay: '-1.6s', opacity: 0.42 },
  { id: 21, left: '41%', top: '60%', size: 1.7, dx: '46px', dy: '-56px', dur: '10.6s', delay: '-6.8s', opacity: 0.35 },
  { id: 22, left: '57%', top: '36%', size: 1.5, dx: '40px', dy: '-42px', dur: '12.0s', delay: '-2.9s', opacity: 0.3 },
  { id: 23, left: '72%', top: '66%', size: 1.9, dx: '30px', dy: '-62px', dur: '9.4s', delay: '-5.2s', opacity: 0.38 },
  { id: 24, left: '22%', top: '44%', size: 1.6, dx: '44px', dy: '-48px', dur: '11.2s', delay: '-7.4s', opacity: 0.32 },
  { id: 25, left: '80%', top: '84%', size: 2.2, dx: '28px', dy: '-74px', dur: '8.3s', delay: '-3.3s', opacity: 0.44 },
  { id: 26, left: '49%', top: '24%', size: 1.5, dx: '36px', dy: '-34px', dur: '12.4s', delay: '-4.4s', opacity: 0.27 },
  { id: 27, left: '66%', top: '92%', size: 2.0, dx: '32px', dy: '-80px', dur: '9.0s', delay: '-0.6s', opacity: 0.41 },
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
