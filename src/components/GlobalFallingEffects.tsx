import type { CSSProperties } from 'react';
import { PawPrint } from 'lucide-react';

interface FallingPetal {
  x: string;
  tilt: string;
  delay: string;
  duration: string;
  sway: string;
}

interface FallingPaw extends FallingPetal {
  size: string;
}

const PETALS: FallingPetal[] = [
  { x: '4%', tilt: '-26deg', delay: '-1s', duration: '9.5s', sway: '16px' },
  { x: '14%', tilt: '38deg', delay: '-5.2s', duration: '11s', sway: '-16px' },
  { x: '26%', tilt: '-18deg', delay: '-8.4s', duration: '10.2s', sway: '14px' },
  { x: '42%', tilt: '28deg', delay: '-2.8s', duration: '12s', sway: '-14px' },
  { x: '61%', tilt: '-22deg', delay: '-6.5s', duration: '10.8s', sway: '18px' },
  { x: '77%', tilt: '32deg', delay: '-3.6s', duration: '11.4s', sway: '-15px' },
  { x: '91%', tilt: '-30deg', delay: '-9.1s', duration: '9.8s', sway: '14px' },
];

const PAWS: FallingPaw[] = [
  { x: '8%', size: '21px', tilt: '-24deg', delay: '-2s', duration: '13s', sway: '14px' },
  { x: '21%', size: '17px', tilt: '19deg', delay: '-7.5s', duration: '14.5s', sway: '-12px' },
  { x: '52%', size: '18px', tilt: '-16deg', delay: '-4.2s', duration: '12.5s', sway: '15px' },
  { x: '71%', size: '20px', tilt: '22deg', delay: '-10s', duration: '14s', sway: '-13px' },
  { x: '87%', size: '22px', tilt: '-28deg', delay: '-6s', duration: '13.5s', sway: '16px' },
];

export function GlobalFallingEffects() {
  return (
    <div
      className="pointer-events-none fixed inset-0 w-full h-full z-30 overflow-hidden"
      aria-hidden="true"
    >
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <linearGradient id="global-petal-pink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffb6c1" />
            <stop offset="100%" stopColor="#e8a7bf" />
          </linearGradient>
        </defs>
      </svg>

      {PETALS.map((petal, idx) => (
        <svg
          key={`global-petal-${idx}`}
          viewBox="0 0 20 24"
          className="cloud-fall-item w-4 h-[19px] opacity-90 drop-shadow-xs"
          style={
            {
              '--x': petal.x,
              '--tilt': petal.tilt,
              '--delay': petal.delay,
              '--duration': petal.duration,
              '--sway': petal.sway,
            } as CSSProperties
          }
        >
          <path
            d="M10 23C3 17 1 9 5 3C6.5 1.2 8.5 2 10 4.5C11.5 2 13.5 1.2 15 3C19 9 17 17 10 23Z"
            fill="url(#global-petal-pink)"
          />
        </svg>
      ))}

      {PAWS.map((paw, idx) => (
        <span
          key={`global-paw-${idx}`}
          className="cloud-fall-item text-[#c55a7e]/85 drop-shadow-xs"
          style={
            {
              '--x': paw.x,
              '--tilt': paw.tilt,
              '--delay': paw.delay,
              '--duration': paw.duration,
              '--sway': paw.sway,
              width: paw.size,
              height: paw.size,
            } as CSSProperties
          }
        >
          <PawPrint className="w-full h-full fill-current stroke-[1.4]" />
        </span>
      ))}
    </div>
  );
}
