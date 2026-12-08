'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ALL_PRODUCTS, type EcosystemProduct } from '@/lib/content';
import { carregarAcesso } from '@/lib/acesso';
import { useCamada, CheckDesenha } from './Movimento';

const HOST = 'checkout.ticto.app';
const PRAZO_MS = 10000;

/** Navegador embutido do Instagram/Facebook: o checkout em iframe não é confiável lá. */
function navegadorEmbutido() {
  return typeof navigator !== 'undefined' && /Instagram|FBAN|FBAV|FB_IAB/i.test(navigator.userAgent);
}

function produtoDaUrl(url: string): EcosystemProduct | undefined {
  const oferta = url.split('/').pop()?.split('?')[0];
  return ALL_PRODUCTS.find((p) => p.checkoutUrl.endsWith(`/${oferta}`));
}

/**
 * Checkout da Ticto dentro do app, numa folha que sobe de baixo.
 * Pega o toque em qualquer link para checkout.ticto.app dentro da área de membros
 * (cadeado, banners, feed), então os botões continuam sendo links normais.
 * Fechar devolve a pessoa ao ponto onde estava e reconsulta o que foi liberado.
 */
export default function CheckoutSheet() {
  const [url, setUrl] = useState<string | null>(null);
  const [carregou, setCarregou] = useState(false);
  const [demorou, setDemorou] = useState(false);
  const [liberado, setLiberado] = useState<EcosystemProduct | null>(null);
  useCamada(Boolean(url || liberado));
  const produto = url ? produtoDaUrl(url) : undefined;
  const aberto = useRef(false);

  const fechar = useCallback(async (porVoltar = false) => {
    if (!aberto.current) return;
    aberto.current = false;
    const p = url ? produtoDaUrl(url) : undefined;
    setUrl(null);
    if (!porVoltar && history.state?.checkoutSheet) history.back();
    // O webhook da Ticto libera; reconsulta (refazendo o resgate de compra pendente).
    const a0 = await carregarAcesso();
    if (!a0) return;
    try { sessionStorage.removeItem(`mewers-resgate-${a0.userId}`); } catch {}
    const a = await carregarAcesso();
    if (a && p && a.owned.has(p.id)) {
      // O som de desbloqueio já toca em carregarAcesso (1ª vez que o produto aparece).
      setLiberado(p);
    }
  }, [url]);

  // Toque em link de checkout dentro do app → abre a folha.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || a.hasAttribute('data-fora')) return;
      let u: URL;
      try { u = new URL(a.href); } catch { return; }
      if (u.hostname !== HOST && u.hostname !== 'payment.ticto.app') return;
      if (navegadorEmbutido()) return; // plano B: segue o link normal (aba nova/página)
      e.preventDefault();
      u.hostname = HOST;
      setCarregou(false);
      setDemorou(false);
      setLiberado(null);
      aberto.current = true;
      history.pushState({ ...(history.state || {}), checkoutSheet: true }, '');
      setUrl(u.toString());
    }
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Voltar do Android/gesto fecha a folha; Esc também.
  useEffect(() => {
    if (!url) return;
    const onPop = () => fechar(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && fechar();
    // /obrigada carregada dentro da folha avisa que pagou.
    const onMsg = (e: MessageEvent) => { if (e.origin === location.origin && e.data?.mewers === 'pago') fechar(); };
    addEventListener('popstate', onPop);
    addEventListener('keydown', onKey);
    addEventListener('message', onMsg);
    const antes = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => setDemorou(true), PRAZO_MS);
    return () => {
      removeEventListener('popstate', onPop);
      removeEventListener('keydown', onKey);
      removeEventListener('message', onMsg);
      document.body.style.overflow = antes;
      clearTimeout(t);
    };
  }, [url, fechar]);

  if (liberado) {
    return (
      <div className="sheet-wrap checkout-wrap" onClick={() => location.reload()}>
        <div className="sheet mv-folha checkout-ok" role="dialog" aria-modal="true" aria-label="Liberado" onClick={(e) => e.stopPropagation()}>
          <span className="sheet-grip" />
          <span className="checkout-ok-check mv-pop"><CheckDesenha size={30} atraso={120} /></span>
          <span className="kicker">Liberado</span>
          <h2 className="sheet-title mv-revela">{liberado.name} é seu.</h2>
          <a className="btn" href={liberado.unlockedHref}>Abrir agora</a>
          {/* A tela de trás ainda mostra o cadeado: recarrega já liberada. */}
          <button type="button" className="btn-text" onClick={() => location.reload()}>Depois</button>
        </div>
      </div>
    );
  }

  if (!url) return null;

  return (
    <div className="sheet-wrap checkout-wrap" onClick={() => fechar()}>
      <div className="sheet mv-folha checkout-sheet" role="dialog" aria-modal="true" aria-label={`Pagamento${produto ? ` · ${produto.name}` : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="checkout-top">
          <span className="sheet-grip" />
          <div className="checkout-head">
            <span className="checkout-name">{produto ? <><strong>{produto.name}</strong><span>{produto.price}</span></> : <strong>Pagamento seguro</strong>}</span>
            <button type="button" className="icon-btn" onClick={() => fechar()} aria-label="Fechar o pagamento">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        </div>
        <div className="checkout-body">
          {!carregou && (
            <div className="checkout-wait">
              <div className="loader" aria-label="Carregando o pagamento" />
              {demorou
                ? <><p className="muted small">O pagamento está demorando para abrir aqui.</p><a className="btn" href={url} target="_blank" rel="noopener noreferrer" data-fora>Abrir o pagamento em nova aba</a></>
                : <p className="muted small">Abrindo o pagamento seguro da Ticto…</p>}
            </div>
          )}
          <iframe src={url} title="Pagamento Ticto" allow="payment *; clipboard-write" onLoad={() => setCarregou(true)} />
        </div>
        <a className="checkout-fora" href={url} target="_blank" rel="noopener noreferrer" data-fora>Abrir em nova aba</a>
      </div>
    </div>
  );
}
