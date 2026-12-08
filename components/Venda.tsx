'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Conta } from './Movimento';
import { momento } from '@/lib/som';

/** Entra em cascata quando chega na tela (uma vez). */
export function Vista({ children, className = '', i = 0, as: Tag = 'div' }: { children: ReactNode; className?: string; i?: number; as?: 'div' | 'section' | 'li' }) {
  const ref = useRef<HTMLElement | null>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); io.disconnect(); } }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`rv${visto ? ' visto' : ''} ${className}`} style={{ ['--i' as string]: i }}>
      {children}
    </Tag>
  );
}

/** Número que rola quando aparece na tela. */
export function NumeroVisto({ para, ms = 700, atraso = 0 }: { para: number; ms?: number; atraso?: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVer(true); io.disconnect(); } }, { rootMargin: '0px 0px -4% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref}>
      {ver ? <Conta para={para} ms={ms} atraso={atraso} className="num-venda" /> : <span className="mv-placar">0</span>}
    </span>
  );
}

/** Carimbo do preço: bate com "tac" (som do concluir) quando aparece, se a pessoa já tocou na página. */
export function Carimbo({ texto }: { texto: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [bateu, setBateu] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setBateu(true);
      const ativo = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive;
      if (ativo) setTimeout(() => momento('concluir'), 220);
    }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} className={`carimbo${bateu ? ' bateu' : ''}`}>{texto}</span>;
}
