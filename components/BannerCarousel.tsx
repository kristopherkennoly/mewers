'use client';
import { useEffect, useRef, useState } from 'react';
import Art from './Art';
import type { ArtKind } from '@/lib/content';

export type Banner = {
  id: string;
  art: ArtKind;
  kicker: string;
  title: string;
  cta: string;
  href: string;
  external?: boolean;
};

/** Banners do topo (modelo HuskyApp): deslizam sozinhos a cada 5 s, e o toque leva à oferta. */
export default function BannerCarousel({ banners }: { banners: Banner[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (banners.length < 2) return;
    const t = setInterval(() => {
      const el = ref.current;
      if (!el || paused.current) return;
      const next = (Math.round(el.scrollLeft / el.clientWidth) + 1) % banners.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    }, 5000);
    return () => clearInterval(t);
  }, [banners.length]);

  return (
    <div className="banners">
      <div
        className="banners-track"
        ref={ref}
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        onPointerDown={() => { paused.current = true; }}
      >
        {banners.map((b) => (
          <a key={b.id} className="banner" href={b.href} {...(b.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <span className="banner-art"><Art kind={b.art} scene /></span>
            <span className="banner-body">
              <span className="kicker">{b.kicker}</span>
              <strong>{b.title}</strong>
              <span className="banner-cta">{b.cta}</span>
            </span>
          </a>
        ))}
      </div>
      {banners.length > 1 && (
        <div className="dots" aria-hidden>
          {banners.map((b, k) => <span key={b.id} className={k === i ? 'on' : ''} />)}
        </div>
      )}
    </div>
  );
}
