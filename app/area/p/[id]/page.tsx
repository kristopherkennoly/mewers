'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Nav from '@/components/Nav';
import Art from '@/components/Art';
import Selo from '@/components/Selo';
import { IconCheck, IconChevron, IconClock, IconLock } from '@/components/Icons';
import { carregarAcesso } from '@/lib/acesso';
import { lerProgresso, type ProgramState } from '@/lib/progresso';
import { getProgram } from '@/lib/programas';
import { ALL_PRODUCTS } from '@/lib/content';

/** Página de um programa: capa, como usar, etapas com progresso. Bloqueado = prévia das etapas + desbloquear. */
export default function ProgramPage() {
  const { id } = useParams<{ id: string }>();
  const prog = getProgram(id);
  const product = ALL_PRODUCTS.find((p) => p.id === id);
  const [owned, setOwned] = useState<boolean | null>(null);
  const [state, setState] = useState<ProgramState>({});

  useEffect(() => {
    (async () => {
      const a = await carregarAcesso();
      if (!a) return;
      const has = a.owned.has(id);
      setOwned(has);
      if (has) setState(await lerProgresso(a.userId, id));
    })();
  }, [id]);

  if (!prog || !product) return <main className="screen center"><div className="panel"><p>Programa não encontrado.</p><Link className="btn" href="/area">Voltar ao início</Link></div></main>;
  if (owned === null) return <main className="screen center"><div className="loader" aria-label="Carregando" /></main>;

  const total = prog.modules.length;
  const done = prog.modules.filter((_, i) => state[i]?.completed).length;
  const pct = Math.round((done / total) * 100);
  const next = prog.modules.findIndex((_, i) => !state[i]?.completed);

  return (
    <>
      <Nav back="/area" title={prog.name} />
      <main className="screen">
        <section className="cover">
          <div className="cover-art mock"><Art kind={product.art} /></div>
          <div className="cover-body">
            <span className="kicker">{product.label}</span>
            <h1 className="h-lg">{prog.name}</h1>
            <Selo p={{ name: prog.name, metodo: product.metodo }} />
            <p className="muted">{prog.tagline}</p>
            <div className="chips">
              <span className="chip">{total} etapas</span>
              {owned ? <span className="chip"><IconCheck size={14} /> {done}/{total} feitas</span> : <span className="chip"><IconLock size={14} /> Bloqueado</span>}
            </div>
          </div>
        </section>

        {owned ? (
          next >= 0 ? (
            <section className="continue slim">
              <div className="continue-body">
                <div className="ring" style={{ ['--p' as string]: pct }} aria-label={`${pct}% concluído`}><span>{done}/{total}</span></div>
                <span className="kicker">Próxima etapa · {prog.modules[next].tag}</span>
                <h2 className="h-md">{prog.modules[next].title}</h2>
                <Link className="btn" href={`/area/p/${id}/${next}`}>{done === 0 ? 'Começar agora' : 'Continuar'} <IconChevron size={18} /></Link>
              </div>
            </section>
          ) : (
            <div className="notice ok">Você concluiu todas as etapas. Volte nelas quando quiser.</div>
          )
        ) : (
          <>
          {/* Amostra real: a etapa 1 inteira, aberta, antes do botão de pagar (regra "específico vende"). */}
          <section className="panel amostra">
            <span className="kicker">Amostra grátis · {prog.modules[0].tag}{prog.modules[0].minutes ? ` · ${prog.modules[0].minutes} min` : ''}</span>
            <h2 className="h-md">{prog.modules[0].title}</h2>
            {prog.modules[0].subtitle && <p className="muted">{prog.modules[0].subtitle}</p>}
            <ol className="steps">{prog.modules[0].steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
            {prog.modules[0].tip && <div className="notice">{prog.modules[0].tip}</div>}
            <p className="fineprint">Esta é a etapa 1 de {total}. As outras {total - 1} abrem quando você desbloquear.</p>
          </section>
          <section className="panel buy">
            <span className="kicker">Desbloqueie dentro do app</span>
            <div className="sheet-price">{product.oldPrice && <s>{product.oldPrice}</s>}<strong>{product.price}</strong><span>pagamento único</span></div>
            {product.unavailable ? (
              <>
                <div className="notice">{product.unavailableNote}</div>
                <button className="btn" disabled>Desbloquear por {product.price}</button>
              </>
            ) : (
              <>
                <a className="btn" href={product.checkoutUrl} target="_blank" rel="noopener noreferrer">Desbloquear por {product.price} <IconChevron size={18} /></a>
                <p className="fineprint">Comprou, libera na hora nesta mesma área.</p>
              </>
            )}
          </section>
          </>
        )}

        <div className="row-head"><h2 className="h-sm">Como usar</h2></div>
        <ol className="steps">{prog.howTo.map((h, i) => <li key={i}>{h}</li>)}</ol>
        {prog.warning && <div className="notice">{prog.warning}</div>}

        <div className="row-head"><h2 className="h-sm">Etapas</h2><span className="muted small">{owned ? `${pct}% concluído` : 'o que tem dentro'}</span></div>
        <div className="panel flush">
          {prog.modules.map((m, i) => {
            const isDone = state[i]?.completed;
            const body = (
              <>
                <span className={`step-dot${isDone ? ' on' : ''}`}>{isDone ? <IconCheck size={14} /> : i + 1}</span>
                <span className="list-body"><strong>{m.title}</strong><span>{m.tag}{m.minutes ? ` · ${m.minutes} min` : ''}</span></span>
                {owned ? <IconChevron size={18} /> : <IconLock size={16} />}
              </>
            );
            return owned
              ? <Link key={i} href={`/area/p/${id}/${i}`} className="list-row bare">{body}</Link>
              : <div key={i} className="list-row bare locked-row">{body}</div>;
          })}
        </div>
      </main>
    </>
  );
}
