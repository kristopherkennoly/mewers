'use client';
import { useId } from 'react';
import { COVERS, SCENES, type ArtKind } from '@/lib/content';

/**
 * Capas desenhadas dos produtos (sem foto de banco): cada produto tem um
 * desenho próprio em SVG, na paleta noite + dourado. Ocupam 100% do pai.
 * Para uma oferta nova, acrescente um tipo em ArtKind e um desenho aqui.
 */
export default function Art({ kind, night, scene = false }: { kind: ArtKind | 'noite'; night?: number; scene?: boolean }) {
  const uid = useId().replace(/:/g, '');
  // Sem foto de cena, o espaço largo usa o mockup inteiro (contain), sem cortar o título.
  const sceneImg = kind !== 'noite' && scene ? SCENES[kind] : undefined;
  const photo = kind !== 'noite' ? sceneImg ?? COVERS[kind] : undefined;
  if (photo) {
    const mock = scene && !sceneImg;
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photo} alt="" className={`art-photo${mock ? ' mock' : ''}`} loading="lazy" />;
  }
  const g = (n: string) => `${n}-${uid}`;
  const common = { viewBox: '0 0 200 250', preserveAspectRatio: 'xMidYMid slice', width: '100%', height: '100%', 'aria-hidden': true } as const;

  if (kind === 'cha') {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={g('bg')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1f3d" /><stop offset="1" stopColor="#1a1024" /></linearGradient>
          <radialGradient id={g('glow')} cx=".5" cy=".55" r=".5"><stop offset="0" stopColor="#f3c77c" stopOpacity=".55" /><stop offset="1" stopColor="#f3c77c" stopOpacity="0" /></radialGradient>
          <linearGradient id={g('cup')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e7c8" /><stop offset="1" stopColor="#d9b98a" /></linearGradient>
        </defs>
        <rect width="200" height="250" fill={`url(#${g('bg')})`} />
        <circle cx="100" cy="150" r="95" fill={`url(#${g('glow')})`} />
        <path d="M82 92c-8-12 8-18 0-32M100 88c-8-12 8-18 0-32M118 92c-8-12 8-18 0-32" stroke="#f6e7c8" strokeOpacity=".55" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M58 110h84l-6 52a22 22 0 0 1-22 19h-28a22 22 0 0 1-22-19z" fill={`url(#${g('cup')})`} />
        <path d="M142 122c18 0 20 26 0 28" stroke="#d9b98a" strokeWidth="7" fill="none" />
        <ellipse cx="100" cy="111" rx="42" ry="7" fill="#8a4e22" />
        <ellipse cx="100" cy="196" rx="62" ry="8" fill="#000" opacity=".3" />
        <path d="M150 40c8 0 14 6 14 14-3-4-7-6-12-6-7 0-12 5-12 12-6-2-6-20 10-20z" fill="#f3dda6" opacity=".85" />
      </svg>
    );
  }

  if (kind === 'blend') {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={g('bg')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#173a33" /><stop offset="1" stopColor="#0c1a1f" /></linearGradient>
          <radialGradient id={g('glow')} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#9fe0c0" stopOpacity=".35" /><stop offset="1" stopColor="#9fe0c0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="200" height="250" fill={`url(#${g('bg')})`} />
        <circle cx="100" cy="125" r="90" fill={`url(#${g('glow')})`} />
        <g fill="#7cc9a2">
          <path d="M100 200C60 170 58 110 100 60c42 50 40 110 0 140z" opacity=".9" />
          <path d="M100 200c-46-6-74-40-72-88 40 8 66 40 72 88z" fill="#5aa886" />
          <path d="M100 200c46-6 74-40 72-88-40 8-66 40-72 88z" fill="#4a917a" />
        </g>
        <path d="M100 205V80" stroke="#173a33" strokeWidth="3" />
        <circle cx="152" cy="50" r="4" fill="#f3dda6" /><circle cx="40" cy="70" r="2.5" fill="#f3dda6" opacity=".7" />
      </svg>
    );
  }

  if (kind === 'rotina') {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={g('bg')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d2a5c" /><stop offset="1" stopColor="#0d1230" /></linearGradient>
          <linearGradient id={g('ring')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e2ad" /><stop offset="1" stopColor="#c99a45" /></linearGradient>
        </defs>
        <rect width="200" height="250" fill={`url(#${g('bg')})`} />
        <circle cx="100" cy="122" r="62" stroke="#ffffff" strokeOpacity=".08" strokeWidth="12" fill="none" />
        <circle cx="100" cy="122" r="62" stroke={`url(#${g('ring')})`} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray="300 390" transform="rotate(-90 100 122)" />
        <text x="100" y="138" textAnchor="middle" fontSize="50" fontWeight="800" fill="#f6e2ad" fontFamily="inherit">21</text>
        <text x="100" y="158" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="3" fill="#c9cff0" fontFamily="inherit">DIAS</text>
        <circle cx="160" cy="44" r="12" fill="#f6e2ad" /><circle cx="166" cy="40" r="12" fill="#1d2a5c" />
      </svg>
    );
  }

  if (kind !== 'ritual' && kind !== 'noite') {
    // Programa sem mockup ainda: marinho + vermelho da marca.
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={g('bg')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1249" /><stop offset="1" stopColor="#00032b" /></linearGradient>
          <radialGradient id={g('glow')} cx=".5" cy=".45" r=".5"><stop offset="0" stopColor="#df2134" stopOpacity=".5" /><stop offset="1" stopColor="#df2134" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="200" height="250" fill={`url(#${g('bg')})`} />
        <circle cx="100" cy="112" r="90" fill={`url(#${g('glow')})`} />
        <path d="M62 96c0-24 17-40 38-40s38 16 38 40c0 20-8 34-18 44l-20 16-20-16c-10-10-18-24-18-44z" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="4" strokeLinejoin="round" />
      </svg>
    );
  }

  // ritual e noite: lua sobre o céu noturno
  const n = night ?? 0;
  return (
    <svg {...common}>
      <defs>
        <linearGradient id={g('bg')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#262a6b" /><stop offset=".6" stopColor="#151a45" /><stop offset="1" stopColor="#0b0e26" /></linearGradient>
        <radialGradient id={g('moon')} cx=".4" cy=".4" r=".7"><stop offset="0" stopColor="#fff3cf" /><stop offset="1" stopColor="#e2c27d" /></radialGradient>
        <radialGradient id={g('halo')} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#e2c27d" stopOpacity=".4" /><stop offset="1" stopColor="#e2c27d" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="200" height="250" fill={`url(#${g('bg')})`} />
      <circle cx="100" cy="100" r="80" fill={`url(#${g('halo')})`} />
      <circle cx="100" cy="100" r="40" fill={`url(#${g('moon')})`} />
      {kind === 'noite' && n > 0 && (
        <circle cx={100 + 12 + n * 7} cy="94" r="40" fill="#1a1f52" opacity=".92" />
      )}
      {[[30, 40, 1.6], [168, 30, 2.2], [150, 82, 1.4], [40, 120, 2], [170, 150, 1.6], [24, 70, 1.2]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".8" />
      ))}
      <path d="M0 210c40-26 70-26 100-12s60 14 100-6v58H0z" fill="#0a0c22" />
      <path d="M0 226c50-18 90-10 120-2s56 4 80-6v32H0z" fill="#06081a" />
    </svg>
  );
}
