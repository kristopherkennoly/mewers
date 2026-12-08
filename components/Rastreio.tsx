'use client';
import { useEffect } from 'react';

/**
 * Rastreio das páginas de venda (/p/...):
 * 1) Repassa utm_* e fbclid da URL da página para os links do checkout da Ticto
 *    (a Ticto grava as UTMs na venda; assim dá para saber qual anúncio vendeu).
 *    Guarda na sessão para não perder se a pessoa navegar dentro do site.
 * 2) Pixel da Meta, só se NEXT_PUBLIC_META_PIXEL_ID existir: PageView ao abrir,
 *    InitiateCheckout no clique do botão de compra. Sem ID, nada é carregado.
 */
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID || '';
const CHAVES = /^(utm_[a-z_]+|fbclid)$/;
const GUARDA = 'mewers-utm';

type Fbq = ((...a: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[][]; loaded?: boolean; version?: string; push?: unknown };

function carregaPixel(id: string) {
  const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
  if (w.fbq) return;
  const f = function (...a: unknown[]) { if (f.callMethod) f.callMethod(...a); else f.queue.push(a); } as Fbq;
  f.queue = []; f.loaded = true; f.version = '2.0'; f.push = f;
  w.fbq = f; w._fbq = f;
  const s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(s);
  f('init', id);
}

export default function Rastreio({ conteudo, valor }: { conteudo: string; valor: number }) {
  useEffect(() => {
    // 1 · UTMs e fbclid: da URL (prioridade) ou da sessão
    const daUrl = new URLSearchParams(window.location.search);
    const params: Record<string, string> = {};
    try { Object.assign(params, JSON.parse(sessionStorage.getItem(GUARDA) || '{}')); } catch { /* sessão indisponível */ }
    daUrl.forEach((v, k) => { if (CHAVES.test(k) && v) params[k] = v; });
    try { if (Object.keys(params).length) sessionStorage.setItem(GUARDA, JSON.stringify(params)); } catch { /* ok */ }

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href*="checkout.ticto.app"]'));
    for (const a of links) {
      const u = new URL(a.href);
      for (const [k, v] of Object.entries(params)) if (!u.searchParams.has(k)) u.searchParams.set(k, v);
      a.href = u.toString();
    }

    // 2 · Pixel (só com ID)
    if (!PIXEL) return;
    carregaPixel(PIXEL);
    const fbq = (window as unknown as { fbq: Fbq }).fbq;
    fbq('track', 'PageView');
    let enviado = false;
    const clique = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href*="checkout.ticto.app"]');
      if (!a || enviado) return;
      enviado = true;
      fbq('track', 'InitiateCheckout', { content_name: conteudo, value: valor, currency: 'BRL' });
    };
    document.addEventListener('click', clique, true);
    return () => document.removeEventListener('click', clique, true);
  }, [conteudo, valor]);
  return null;
}
