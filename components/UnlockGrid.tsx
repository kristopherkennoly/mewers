'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Art from './Art';
import Selo from './Selo';
import { IconLock, IconCheck, IconChevron } from './Icons';
import { ALL_PRODUCTS, type EcosystemProduct } from '@/lib/content';
import { LINES, type Line } from '@/lib/programas';
import { momento } from '@/lib/som';
import { useCamada } from './Movimento';

/**
 * Vitrine (modelo HuskyApp): grade de capas, agrupada por linha.
 * - Liberado: a capa abre o programa.
 * - Bloqueado: cadeado e preço; o toque abre a folha de desbloqueio, com o
 *   botão que vai direto ao checkout da Ticto.
 * - Sem checkout ainda (`unavailable`): folha com aviso e botão desativado.
 * Nova oferta = novo item em ECOSYSTEM_PRODUCTS; a grade cresce sozinha.
 */
function Tile({ p, owned, onOpen, rec = false }: { p: EcosystemProduct; owned: boolean; onOpen: (p: EcosystemProduct) => void; rec?: boolean }) {
  if (owned) {
    return (
      <Link href={p.unlockedHref} className="tile">
        <span className="tile-img">
          <Art kind={p.art} />
          <span className="tile-chip">{p.label}</span>
          <span className="tile-owned"><IconCheck size={14} /> Seu</span>
        </span>
        <span className="tile-cap"><strong>{p.name}</strong><Selo p={p} /><span className="tile-price owned"><IconCheck size={13} /> Abrir</span></span>
      </Link>
    );
  }
  return (
    <button type="button" className="tile locked" data-sem-som onClick={() => { momento('abrir'); onOpen(p); }} aria-label={`${p.name}, bloqueado, ${p.price}`}>
      <span className="tile-img">
        <Art kind={p.art} />
        <span className="tile-chip">{p.label}</span>
        <span className={`tile-lock${rec ? ' mv-respira' : ''}`}><IconLock size={26} /></span>
      </span>
      <span className="tile-cap">
        <strong>{p.name}</strong>
        <Selo p={p} />
        <span className={`tile-price${p.unavailable ? ' soon' : ''}`}>{p.unavailable ? 'Em breve' : p.price}</span>
      </span>
    </button>
  );
}

export default function UnlockGrid({ unlocked, grouped = false, only }: { unlocked: Set<string>; grouped?: boolean; only?: Line }) {
  const [open, setOpen] = useState<EcosystemProduct | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  useCamada(Boolean(open));
  const list = only ? ALL_PRODUCTS.filter((p) => p.line === only) : ALL_PRODUCTS;
  // Uma estrela por tela: só o próximo item recomendado (o primeiro à venda que a pessoa não tem) respira.
  const ordem = grouped ? LINES.flatMap((l) => list.filter((p) => p.line === l.id)) : list;
  const rec = ordem.find((p) => !unlocked.has(p.id) && !p.unavailable)?.id;

  return (
    <>
      {grouped ? (
        LINES.filter((l) => !only || l.id === only).map((l) => (
          <section key={l.id} className="line-group">
            <div className="row-head"><h2 className="h-sm">{l.name}</h2><span className="muted small">{l.note}</span></div>
            <div className="tiles">
              {list.filter((p) => p.line === l.id).map((p) => <Tile key={p.id} p={p} owned={unlocked.has(p.id)} onOpen={setOpen} rec={p.id === rec} />)}
            </div>
          </section>
        ))
      ) : (
        <div className="tiles">
          {list.map((p) => <Tile key={p.id} p={p} owned={unlocked.has(p.id)} onOpen={setOpen} rec={p.id === rec} />)}
        </div>
      )}

      {open && createPortal(
        <div className="sheet-wrap" onClick={() => setOpen(null)}>
          <div className="sheet mv-folha" role="dialog" aria-modal="true" aria-label={open.name} onClick={(e) => e.stopPropagation()}>
            <span className="sheet-grip" />
            <div className="sheet-art">
              <Art kind={open.art} />
              <span className="tile-lock big"><IconLock size={30} /></span>
            </div>
            <span className="kicker">Desbloqueie dentro do app</span>
            <h2 className="sheet-title">{open.name}</h2>
            <Selo p={open} />
            <p className="muted">{open.short}</p>
            <ul className="ticks">
              {open.bullets.map((b) => <li key={b}><IconCheck size={16} /> {b}</li>)}
            </ul>
            <div className="sheet-price">
              {open.oldPrice && <s>{open.oldPrice}</s>}
              <strong>{open.price}</strong>
              <span>pagamento único</span>
            </div>
            {open.unavailable ? (
              <>
                <div className="notice">{open.unavailableNote}</div>
                <button className="btn" disabled>Desbloquear por {open.price}</button>
              </>
            ) : (
              <>
                <a className="btn" href={open.checkoutUrl} target="_blank" rel="noopener noreferrer">
                  Desbloquear por {open.price} <IconChevron size={18} />
                </a>
                <p className="fineprint">Comprou, libera na hora nesta mesma área.</p>
              </>
            )}
            <button type="button" className="btn-text" onClick={() => setOpen(null)}>Agora não</button>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
