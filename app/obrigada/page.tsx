'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Art from '@/components/Art';
import Selo from '@/components/Selo';
import { IconCheck } from '@/components/Icons';
import { carregarAcesso, marcarVistos, type Acesso } from '@/lib/acesso';
import { ALL_PRODUCTS } from '@/lib/content';
import { momento } from '@/lib/som';

/**
 * Volta do checkout. O navegador só deixa tocar som depois de um toque, então
 * a tela abre com o cadeado fechado e o botão "Liberar meu acesso": no toque,
 * caixa registradora + cadeado abrindo. Se o pagamento ainda não chegou,
 * confere de novo a cada poucos segundos.
 */
/** Confete da casa Mewers: vermelho, branco e azul, em leque saindo do cadeado. */
const CONFETE = Array.from({ length: 34 }, (_, i) => {
  const ang = (-90 + (i / 34) * 360 + (i % 3) * 7) * (Math.PI / 180);
  const dist = 110 + ((i * 37) % 90);
  return {
    x: Math.round(Math.cos(ang) * dist),
    y: Math.round(Math.sin(ang) * dist * 0.85 - 40),
    r: (i * 53) % 360,
    cor: ['#df2134', '#ffffff', '#ff5a6b', '#7d8cff'][i % 4],
    atraso: (i % 5) * 18,
    forma: i % 3 === 0 ? 'tira' : 'ponto',
  };
});

export default function ObrigadaPage() {
  const [acesso, setAcesso] = useState<Acesso | null>(null);
  const [aberto, setAberto] = useState(false);
  const [sumiu, setSumiu] = useState(false);
  const tentativas = useRef(0);

  useEffect(() => {
    // Aberta dentro da folha de checkout do app: avisa o app, que fecha a folha e libera.
    if (window.top !== window) {
      try { window.parent.postMessage({ mewers: 'pago' }, location.origin); } catch {}
      return;
    }
    let parar = false;
    async function checar() {
      const a = await carregarAcesso();
      if (!a || parar) return;
      setAcesso(a);
      if (!a.novos.length && tentativas.current < 20) {
        tentativas.current += 1;
        // Compra feita antes de ter conta: força o resgate de novo na próxima volta.
        try { sessionStorage.removeItem(`mewers-resgate-${a.userId}`); } catch {}
        setTimeout(checar, 4000);
      }
    }
    checar();
    return () => { parar = true; };
  }, []);

  const novos = acesso ? ALL_PRODUCTS.filter((p) => acesso.novos.includes(p.id)) : [];
  const esperando = acesso !== null && novos.length === 0;
  const [destaque, ...outros] = novos;

  function liberar() {
    if (!acesso || !novos.length) return;
    momento('desbloquear');
    marcarVistos(acesso.userId, acesso.novos);
    setAberto(true);
    setTimeout(() => setSumiu(true), 850);
  }

  return (
    <main className="screen center liberado">
      {aberto && (
        <div className="explosao" aria-hidden>
          <span className="clarao" />
          {CONFETE.map((c, i) => (
            <span key={i} className={`confete ${c.forma}`} style={{ ['--x' as string]: `${c.x}px`, ['--y' as string]: `${c.y}px`, ['--r' as string]: `${c.r}deg`, ['--d' as string]: `${c.atraso}ms`, background: c.cor }} />
          ))}
        </div>
      )}
      {!sumiu && <div className={`cadeado${aberto ? ' aberto mv-cadeado' : ' chega'}`} aria-hidden>
        <span className="halo" />
        <svg viewBox="0 -14 64 86" width="120" height="161" style={{ overflow: "visible" }}>
          <path className="argola" d="M18 32V22a14 14 0 0 1 28 0v10" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <rect x="8" y="32" width="48" height="36" rx="9" fill="currentColor" />
          <circle cx="32" cy="48" r="5" fill="var(--bg, #00032b)" />
          <rect x="29.5" y="50" width="5" height="9" rx="2.5" fill="var(--bg, #00032b)" />
        </svg>
      </div>}

      {!aberto ? (
        <section className="hello" style={{ textAlign: 'center' }}>
          <span className="kicker mv-entra" style={{ ['--i' as string]: 3 }}>Pagamento</span>
          <h1 className="h-xl mv-entra" style={{ ['--i' as string]: 4 }}>{esperando ? 'Confirmando sua compra…' : 'Compra confirmada'}</h1>
          <p className="muted mv-entra" style={{ ['--i' as string]: 5 }}>
            {acesso === null ? 'Carregando…'
              : esperando ? 'Assim que a Ticto confirmar o pagamento, o botão libera. Leva poucos segundos no Pix e no cartão.'
              : `${novos.length === 1 ? novos[0].name : `${novos.length} produtos`} pronto${novos.length === 1 ? '' : 's'} para abrir.`}
          </p>
          <button type="button" className={`btn big mv-entra${novos.length ? ' chama' : ''}`} style={{ ['--i' as string]: 7 }} onClick={liberar} disabled={!novos.length} data-sem-som>
            Liberar meu acesso
          </button>
          {esperando && tentativas.current >= 20 && (
            <p className="muted small">Ainda não chegou. Entre com o mesmo e-mail da compra ou fale com o suporte no Perfil.</p>
          )}
        </section>
      ) : (
        <section className="ganhou">
          <span className="kicker mv-entra" style={{ ['--i' as string]: 6 }}>Desbloqueado agora</span>
          <h1 className="h-xl e-seu">É seu.</h1>
          {destaque && (
            <>
              <div className="ganhou-capa mv-revela">
                <span className="raios" aria-hidden />
                <div className="ganhou-art mv-brilho"><Art kind={destaque.art} /></div>
                <span className="ganhou-chip"><IconCheck size={13} /> Seu</span>
              </div>
              <div className="ganhou-nome mv-entra" style={{ ['--i' as string]: 14 }}>
                <strong>{destaque.name}</strong>
                <Selo p={destaque} />
              </div>
              <ul className="ganhou-lista">
                {destaque.bullets.slice(0, 3).map((b, i) => (
                  <li key={b} className="mv-entra" style={{ ['--i' as string]: 17 + i * 3 }}>
                    <span className="ganhou-check mv-check" style={{ animationDelay: `${(17 + i * 3) * 40 + 150}ms` }}><IconCheck size={14} /></span>
                    {b}
                  </li>
                ))}
              </ul>
              {acesso && (
                <div className="colecao mv-entra" style={{ ['--i' as string]: 28 }}>
                  <span>Sua coleção</span>
                  <div className="colecao-barra"><span style={{ width: `${Math.round((acesso.owned.size / ALL_PRODUCTS.length) * 100)}%` }} /></div>
                  <strong>{acesso.owned.size} de {ALL_PRODUCTS.length}</strong>
                </div>
              )}
              <Link className="btn big chama mv-entra" style={{ ['--i' as string]: 30 }} href={destaque.unlockedHref}>Começar agora</Link>
            </>
          )}
          {outros.length > 0 && (
            <div className="panel flush" style={{ textAlign: 'left' }}>
              {outros.map((p, i) => (
                <Link href={p.unlockedHref} className="list-row bare mv-entra" style={{ ['--i' as string]: 32 + i }} key={p.id}>
                  <span className="list-ico thumb"><Art kind={p.art} /></span>
                  <span className="list-body"><strong>{p.name}</strong><span>Também liberado · toque para abrir</span></span>
                </Link>
              ))}
            </div>
          )}
          <Link className="btn-text mv-entra" style={{ ['--i' as string]: 34 }} href="/area">Ir para o início</Link>
        </section>
      )}
    </main>
  );
}
