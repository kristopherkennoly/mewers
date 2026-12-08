'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { momento } from '@/lib/som';

/** Movimento kit v3 (ver lib/momentos.css e ../ESTUDO-ANIMACAO.md). */

const css = (o: Record<string, string | number>) => o as CSSProperties;

function semMovimento() {
  if (typeof window === 'undefined') return false;
  return matchMedia('(prefers-reduced-motion: reduce)').matches && document.documentElement.dataset.anim !== '1';
}

/** Número que rola como placar: de `de` até `para`, ease-out, com um pulo no fim. */
export function Conta({ de = 0, para, ms = 800, atraso = 0, className = '' }: { de?: number; para: number; ms?: number; atraso?: number; className?: string }) {
  const [v, setV] = useState(de);
  const [rolou, setRolou] = useState(false);
  useEffect(() => {
    if (semMovimento() || de === para) { setV(para); return; }
    let raf = 0;
    const t = setTimeout(() => {
      const t0 = performance.now();
      const passo = (agora: number) => {
        const k = Math.min(1, (agora - t0) / ms);
        const e = 1 - Math.pow(1 - k, 3);
        setV(Math.round(de + (para - de) * e));
        if (k < 1) raf = requestAnimationFrame(passo); else setRolou(true);
      };
      raf = requestAnimationFrame(passo);
    }, atraso);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [de, para, ms, atraso]);
  return <span className={`mv-placar${rolou ? ' rolou' : ''} ${className}`}>{v}</span>;
}

/** Barra que enche (só transform): de `de`% até `pct`%, começando em `atraso` ms. */
export function Barra({ pct, de = 0, atraso = 0, className = 'bar' }: { pct: number; de?: number; atraso?: number; className?: string }) {
  const p = Math.max(0, Math.min(100, pct));
  return (
    <span className={`${className} mv-barra`}>
      <i style={css({ width: `${p}%`, '--de': p ? Math.max(0, Math.min(1, de / p)) : 0, '--d': `${atraso}ms` })} />
    </span>
  );
}

/** A festa da Mewers: clarão + raios + faíscas metálicas, saindo do centro em `atraso` ms. */
export function Festa({ atraso, y = '30%', n = 28 }: { atraso?: number; y?: string; n?: number }) {
  const faiscas = useRef(
    Array.from({ length: n }, (_, i) => ({
      a: Math.round((i / n) * 360 + ((i * 47) % 13) - 6),
      dist: 120 + ((i * 53) % 110),
      h: 10 + ((i * 29) % 16),
      dd: (i % 4) * 22,
      ver: i % 5 === 0,
    })),
  ).current;
  const d: Record<string, string> = atraso === undefined ? {} : { '--d': `${atraso}ms` };
  return (
    <div className="mv-festa" aria-hidden style={css({ '--festa-y': y, ...d })}>
      <span className="mv-raios" />
      <span className="mv-clarao" />
      {faiscas.map((f, i) => (
        <span key={i} className={`mv-faisca${f.ver ? ' ver' : ''}`} style={css({ '--a': `${f.a}deg`, '--dist': `${f.dist}px`, '--h': `${f.h}px`, '--dd': `${f.dd}ms` })} />
      ))}
    </div>
  );
}

/** Check que se desenha. */
export function CheckDesenha({ size = 34, atraso = 60 }: { size?: number; atraso?: number }) {
  return (
    <svg className="mv-check" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={css({ '--d': `${atraso}ms` })}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * Comemoração depois de concluir.
 * - concluir: cartão embaixo · 60 ms check se desenha · 300 círculo pula · 350 número rola · 900 barra enche.
 * - conquista (rank-up): fundo escurece · a medalha segura (antecipação) até o impacto do som (960 ms) ·
 *   pop + glow vermelho + faíscas + tremor leve · placar rola · "continuar" só depois de 1,2 s.
 */
export function Comemora({ tipo, feitas, total, titulo, sub, onFim, acao }: {
  tipo: 'concluir' | 'conquista'; feitas: number; total: number; titulo: string; sub?: string;
  onFim?: () => void; acao?: { texto: string; href: string };
}) {
  const [botao, setBotao] = useState(false);
  // O som sai no quadro em que a animação começa: o impacto (960 ms em mw-conquista) cai no pop da medalha.
  useEffect(() => {
    const r = requestAnimationFrame(() => momento(tipo));
    return () => cancelAnimationFrame(r);
  }, [tipo]);
  useEffect(() => {
    if (tipo === 'concluir') { const t = setTimeout(() => onFim?.(), 1700); return () => clearTimeout(t); }
    const t = setTimeout(() => setBotao(true), semMovimento() ? 0 : 960 + 1200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tipo]);

  if (tipo === 'concluir') {
    return (
      <div className="comemora-concluir mv-folha" role="status">
        <span className="comemora-circ mv-pop" style={css({ '--d': '0ms' })}><span className="mv-pula" style={{ animationDelay: '300ms' }}><CheckDesenha size={22} /></span></span>
        <span className="comemora-txt">
          <strong>{titulo}</strong>
          <span><Conta de={feitas - 1} para={feitas} atraso={350} ms={500} /> de {total} {sub ?? 'etapas'}</span>
          <Barra pct={(feitas / total) * 100} de={((feitas - 1) / total) * 100} atraso={900} />
        </span>
      </div>
    );
  }

  const IMPACTO = 960;
  return (
    <div className="comemora-rank" role="dialog" aria-modal="true" aria-label={titulo}>
      <div className="comemora-rank-in mv-sacode" style={css({ '--d': `${IMPACTO}ms` })}>
        <Festa atraso={IMPACTO} y="34%" n={32} />
        <div className="medalha mv-glow" style={css({ '--d': `${IMPACTO}ms` })}>
          <div className="medalha-segura">
            <div className="medalha-face mv-brilho" style={css({ '--brilho-d': `${IMPACTO + 250}ms` })}>
              <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden>
                <path d="M32 6l7.6 15.4 17 2.5-12.3 12 2.9 16.9L32 44.8l-15.2 8 2.9-16.9-12.3-12 17-2.5z" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
        <span className="kicker mv-entra" style={css({ animationDelay: `${IMPACTO + 120}ms` })}>Rank up</span>
        <h2 className="h-xl mv-pop" style={css({ '--d': `${IMPACTO + 160}ms` })}>{titulo}</h2>
        <p className="comemora-placar mv-entra" style={css({ animationDelay: `${IMPACTO + 220}ms` })}>
          <Conta de={0} para={feitas} atraso={IMPACTO + 220} ms={700} /> <span>de {total} {sub ?? 'etapas'}</span>
        </p>
        <Barra pct={(feitas / total) * 100} atraso={IMPACTO + 300} className="bar comemora-barra" />
        {acao && (
          <a className={`btn big mv-chama comemora-btn${botao ? ' mostra' : ''}`} href={acao.href} aria-hidden={!botao} tabIndex={botao ? 0 : -1}>{acao.texto}</a>
        )}
      </div>
    </div>
  );
}

/** Folha aberta: a tela de trás encolhe para .98 em volta do que está na vista (efeito camada do iOS). */
export function useCamada(ativo: boolean) {
  useEffect(() => {
    if (!ativo) return;
    const h = document.documentElement;
    h.style.setProperty('--mv-camada-y', `${scrollY + innerHeight / 2}px`);
    h.classList.add('mv-camada');
    return () => h.classList.remove('mv-camada');
  }, [ativo]);
}
