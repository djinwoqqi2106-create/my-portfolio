import type { CSSProperties } from 'react';
import { Cat, PawPrint } from 'lucide-react';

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

const KICKER_WORDS = ['Cuốn', 'nhật', 'kí', 'bí', 'mật'];
const DESCRIPTION_WORDS = [
  'Chúng', 'tui', 'đơn', 'giản', 'là', 'meo', 'béo', 'và', 'mèo', 'ốm',
  'xin', 'phép', 'được', 'đồng', 'hành', 'cùng', 'con', 'sen', 'đi', 'lựa',
  'các', 'ngoan', 'xih', 'iuuu', '⋆˚🐾˖°',
];

export function DiaryHero() {
  return (
    <section
      aria-labelledby="collection-title"
      className="relative isolate my-5 sm:my-8 grid place-items-center min-h-[26rem] sm:min-h-[31rem] md:min-h-[35rem] py-10 px-2"
    >
      {/* Subtle falling blush petals & tiny cat paws */}
      <div
        className="cloud-fall-layer pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[75rem] -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <svg className="absolute w-0 h-0" aria-hidden="true">
          <defs>
            <linearGradient id="diary-petal-pink" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffe7f0" />
              <stop offset="100%" stopColor="#e8a7bf" />
            </linearGradient>
          </defs>
        </svg>

        {PETALS.map((petal, idx) => (
          <svg
            key={`petal-${idx}`}
            viewBox="0 0 20 24"
            className="cloud-fall-item w-4 h-[19px] opacity-75"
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
              fill="url(#diary-petal-pink)"
            />
          </svg>
        ))}

        {PAWS.map((paw, idx) => (
          <span
            key={`paw-${idx}`}
            className="cloud-fall-item text-[#d77b9f]/70"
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

      {/* Spiral-bound lined diary page backdrop */}
      <div
        className="diary-paper-bg pointer-events-none absolute inset-y-0 left-2.5 right-1 -z-20"
        aria-hidden="true"
      >
        {/* Left spiral rings */}
        <div className="absolute inset-y-6 -left-2.5 flex flex-col justify-between">
          {Array.from({ length: 10 }).map((_, index) => (
            <span
              key={index}
              className="diary-ring w-4 sm:w-7 h-2.5"
            />
          ))}
        </div>

        {/* Bottom-left hand-drawn pencil sketch cat */}
        <svg
          className="absolute bottom-3 left-5 sm:left-10 w-16 sm:w-28 h-auto stroke-[#7f6870] stroke-[1.45] opacity-70 -rotate-6"
          viewBox="0 0 132 92"
          fill="none"
          focusable="false"
        >
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 68C12 58 15 46 24 38L23 22Q35 25 42 33Q52 30 62 34L74 26L74 43C80 49 81 55 78 61C89 57 101 60 103 69C106 81 84 85 65 83C47 86 28 82 21 68Z" />
            <path d="M77 50C89 45 109 46 118 57C127 69 118 82 105 84C96 85 88 83 82 80M34 54q4 5 8-1m14-1q4 5 8 0m-17 7 4 2 3-3m-32 2-9-1m11 6-8 3m53-10 9-3m-8 8h9m-7 8q-12 5-22 2" />
            <path
              className="stroke-[0.7] opacity-55"
              d="M19 67q7 16 30 17m33-34q25-10 37 10M26 36l-2-11m36 57q17 4 31-1"
            />
            <path d="M94 23q2-8 6-4 3 3-3 11-9-3-8-7 1-4 5 0Z" />
          </g>
        </svg>

        {/* Top-right hand-drawn pencil sketch cat */}
        <svg
          className="absolute top-2.5 right-3 sm:right-9 w-16 sm:w-28 h-auto stroke-[#7f6870] stroke-[1.45] opacity-70 rotate-6"
          viewBox="0 0 123 112"
          fill="none"
          focusable="false"
        >
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 81Q14 68 25 54L23 33Q36 35 44 46Q57 42 68 46Q77 38 90 34L88 56Q100 67 94 79Q88 93 60 93Q36 95 22 81Z" />
            <path d="M29 51l-2-12 11 8m36 2 11-9-2 13m-48 20q4-5 8 0m22-1q5-5 9 0m-24 5 6 3 5-3m-5 3q-2 6-7 4m7-4q3 6 8 3M27 77l-12-2m14 7-10 4m68-9 12-4m-10 8 11 3m-63 7q-5 10 5 12 11 1 11-9m15 0q1 11 11 9 8-2 5-12" />
            <path
              className="stroke-[0.7] opacity-55"
              d="M20 80q8 15 31 15m35-3q21-9 9-31m-56 42q8 2 15-6m16 1q4 8 11 7"
            />
            <path d="M98 23q5-10 9-5 2 4-7 12-9-3-8-8 1-4 6 1Z" />
          </g>
        </svg>
      </div>

      {/* Full, well-proportioned Dreamy Pink Cloud Centerpiece (comfortable, unclamped space for text) */}
      <div className="relative grid place-items-center text-center w-[min(94%,45rem)] min-h-[20rem] sm:min-h-[24rem] md:min-h-[27rem]">
        <svg
          className="absolute inset-0 w-full h-full drop-shadow-[0_12px_24px_rgba(159,71,108,0.15)]"
          viewBox="0 0 760 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="collection-cloud-pink" x1="0%" x2="0%" y1="0%" y2="100%">
              <stop stopColor="#fff1f7" />
              <stop offset="1" stopColor="#f9cddd" />
            </linearGradient>
          </defs>
          <path
            d="M146 385C71 385 29 343 29 285C29 233 63 196 108 185C112 120 159 83 218 85C243 43 298 22 350 29C390 34 424 54 442 78C487 53 550 62 585 98C604 117 615 140 618 163C682 167 731 213 731 274C731 335 685 385 615 385Z"
            fill="url(#collection-cloud-pink)"
            stroke="#eeb9cf"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <g fill="#fffafd" stroke="#fffafd" strokeWidth="1.2" opacity="0.74">
            <circle cx="174" cy="143" r="4" />
            <circle cx="202" cy="118" r="2.5" />
            <circle cx="261" cy="79" r="3" />
            <circle cx="388" cy="75" r="4" />
            <circle cx="551" cy="126" r="3" />
            <circle cx="586" cy="151" r="5" />
            <circle cx="86" cy="270" r="5" />
            <circle cx="670" cy="240" r="4" />
            <circle cx="224" cy="351" r="4" />
            <circle cx="497" cy="355" r="3" />
            <path d="M306 67Q306 79 318 79Q306 79 306 91Q306 79 294 79Q306 79 306 67Z" />
            <path d="M514 102Q514 112 524 112Q514 112 514 122Q514 112 504 112Q514 112 514 102Z" />
            <path d="M104 227Q104 238 115 238Q104 238 104 249Q104 238 93 238Q104 238 104 227Z" />
            <path d="M655 269Q655 280 666 280Q655 280 655 291Q655 280 644 280Q655 280 655 269Z" />
          </g>
          <g fill="none" stroke="#fffafd" strokeWidth="2" opacity="0.65">
            <circle cx="146" cy="184" r="10" />
            <circle cx="599" cy="196" r="8" />
            <circle cx="129" cy="330" r="12" />
            <circle cx="619" cy="342" r="11" />
          </g>
        </svg>

        <div className="relative z-10 grid justify-items-center w-[85%] pt-9 sm:pt-11 pb-8 sm:pb-9 text-[#552239]">
          <p className="mb-1.5 text-sm sm:text-base font-bold tracking-[0.06em] text-[#86405e]">
            {KICKER_WORDS.map((word, idx) => (
              <span
                key={idx}
                className="diary-wave mr-1.5 last:mr-0"
                style={{ '--wave-step': idx } as CSSProperties}
              >
                {word}
              </span>
            ))}
          </p>

          <h1
            id="collection-title"
            aria-label="Ổ Meo Meo"
            className="font-display diary-title-text font-black text-[clamp(2.4rem,8vw,5.2rem)] leading-[1.12] whitespace-nowrap select-none"
          >
            <span className="diary-title-wave mr-2 sm:mr-3" style={{ '--wave-step': 1 } as CSSProperties}>
              Ổ
            </span>
            <span className="diary-title-wave mr-2 sm:mr-3" style={{ '--wave-step': 2 } as CSSProperties}>
              M
              <Cat className="cloud-cat-mark" aria-hidden="true" />
              o
            </span>
            <span className="diary-title-wave" style={{ '--wave-step': 3 } as CSSProperties}>
              M
              <Cat className="cloud-cat-mark" aria-hidden="true" />
              o
            </span>
          </h1>

          <p className="mt-3.5 sm:mt-4 max-w-[29rem] text-[0.92rem] sm:text-[1.02rem] leading-relaxed text-[#552239]/90 [text-wrap:balance]">
            {DESCRIPTION_WORDS.map((word, idx) => (
              <span
                key={idx}
                className="diary-wave mr-[0.28em] last:mr-0"
                style={{ '--wave-step': idx + 3 } as CSSProperties}
              >
                {word}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
