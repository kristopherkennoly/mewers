'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Art from '@/components/Art';
import { carregarAcesso, marcarVistos, type Acesso } from '@/lib/acesso';
import { ALL_PRODUCTS } from '@/lib/content';
import { momento } from '@/lib/som';

/**
 * Volta do checkout. O navegador só deixa tocar som depois de um toque, então
 * a tela abre com o cadeado fechado e o botão "Liberar meu acesso": no toque,
 * caixa registradora + cadeado abrindo. Se o pagamento ainda não chegou,
 * confere de novo a cada poucos segundos.
 */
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

  function liberar() {
    if (!acesso || !novos.length) return;
    momento('desbloquear');
    marcarVistos(acesso.userId, acesso.novos);
    setAberto(true);
    setTimeout(() => setSumiu(true), 850);
  }

  return (
    <main className="screen center liberado">
      {!sumiu && <div className={`cadeado${aberto ? ' aberto mv-cadeado' : ''}`} aria-hidden>
        <svg viewBox="0 -14 64 86" width="120" height="161" style={{ overflow: "visible" }}>
          <path className="argola" d="M18 32V22a14 14 0 0 1 28 0v10" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <rect x="8" y="32" width="48" height="36" rx="9" fill="currentColor" />
          <circle cx="32" cy="48" r="5" fill="var(--bg, #00032b)" />
          <rect x="29.5" y="50" width="5" height="9" rx="2.5" fill="var(--bg, #00032b)" />
        </svg>
      </div>}

      {!aberto ? (
        <section className="hello" style={{ textAlign: 'center' }}>
          <span className="kicker">Pagamento</span>
          <h1 className="h-xl">{esperando ? 'Confirmando sua compra…' : 'Compra confirmada'}</h1>
          <p className="muted">
            {acesso === null ? 'Carregando…'
              : esperando ? 'Assim que a Ticto confirmar o pagamento, o botão libera. Leva poucos segundos no Pix e no cartão.'
              : `${novos.length === 1 ? novos[0].name : `${novos.length} produtos`} pronto${novos.length === 1 ? '' : 's'} para abrir.`}
          </p>
          <button type="button" className="btn big" onClick={liberar} disabled={!novos.length} data-sem-som>
            Liberar meu acesso
          </button>
          {esperando && tentativas.current >= 20 && (
            <p className="muted small">Ainda não chegou. Entre com o mesmo e-mail da compra ou fale com o suporte no Perfil.</p>
          )}
        </section>
      ) : (
        <section className="hello mv-revela" style={{ textAlign: 'center' }}>
          <span className="kicker">Liberado</span>
          <h1 className="h-xl">É seu.</h1>
          <div className="panel flush" style={{ textAlign: 'left' }}>
            {novos.map((p, i) => (
              <Link href={p.unlockedHref} className="list-row bare mv-entra" style={{ ['--i' as string]: i + 4 }} key={p.id}>
                <span className="list-ico thumb"><Art kind={p.art} /></span>
                <span className="list-body"><strong>{p.name}</strong><span>Toque para começar</span></span>
              </Link>
            ))}
          </div>
          <Link className="btn-ghost" href="/area">Ir para o início</Link>
        </section>
      )}
    </main>
  );
}
