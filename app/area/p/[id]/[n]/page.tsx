'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Nav from '@/components/Nav';
import Art from '@/components/Art';
import { IconCheck, IconChevron, IconClock } from '@/components/Icons';
import { carregarAcesso } from '@/lib/acesso';
import { lerProgresso, salvarEtapa } from '@/lib/progresso';
import { getProgram } from '@/lib/programas';
import { ALL_PRODUCTS } from '@/lib/content';
import { Comemora } from '@/components/Movimento';

/** Uma etapa de um programa: passos, dica, checklist e concluir. */
export default function ModulePage() {
  const params = useParams<{ id: string; n: string }>();
  const id = params.id;
  const n = Number(params.n);
  const prog = getProgram(id);
  const product = ALL_PRODUCTS.find((p) => p.id === id);
  const mod = prog?.modules[n];
  const [userId, setUserId] = useState('');
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [checks, setChecks] = useState<boolean[]>([]);
  const [msg, setMsg] = useState('');
  const [pulo, setPulo] = useState(false);
  const [festa, setFesta] = useState<null | { feitas: number }>(null);
  const [outras, setOutras] = useState(0);

  useEffect(() => {
    if (!mod) return;
    setChecks(mod.checklist.map(() => false));
    (async () => {
      const a = await carregarAcesso();
      if (!a) return;
      setUserId(a.userId);
      const ok = a.owned.has(id);
      setAllowed(ok);
      if (!ok) return;
      const st = await lerProgresso(a.userId, id);
      setOutras(prog!.modules.filter((_, i) => i !== n && st[i]?.completed).length);
      if (st[n]) setChecks(mod.checklist.map((_, i) => Boolean(st[n].checklist[i])));
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, n]);

  if (!prog || !mod || !product) return <main className="screen center"><div className="panel"><p>Etapa não encontrada.</p><Link className="btn" href="/area">Voltar ao início</Link></div></main>;
  if (allowed === null) return <main className="screen center"><div className="loader" aria-label="Carregando" /></main>;
  if (!allowed) {
    return (
      <main className="screen center">
        <div className="panel" style={{ textAlign: 'center' }}>
          <h1 className="h-lg">Etapa bloqueada</h1>
          <p className="muted">Desbloqueie o {prog.name} para abrir esta etapa.</p>
          <Link className="btn" href={`/area/p/${id}`}>Ver o programa</Link>
        </div>
      </main>
    );
  }

  // Concluir é otimista: o check, o som e o número aparecem no toque; o salvamento vem por trás.
  async function save(complete: boolean) {
    const fim = n + 1 >= prog!.modules.length;
    if (complete) {
      setPulo(true);
      setFesta({ feitas: outras + 1 });
    }
    const where = await salvarEtapa(userId, id, n, { completed: complete, checklist: checks });
    const extra = where === 'aparelho' ? ' (guardado neste aparelho)' : '';
    if (!complete) setMsg(`Progresso salvo${extra}.`);
  }
  const proxima = () => { window.location.href = n + 1 < prog!.modules.length ? `/area/p/${id}/${n + 1}` : `/area/p/${id}`; };

  const doneCount = checks.filter(Boolean).length;
  const last = n + 1 >= prog.modules.length;

  return (
    <>
      <Nav back={`/area/p/${id}`} title={`${mod.tag} · ${prog.name}`} />
      <main className="screen">
        <section className="cover">
          <div className="cover-art mock"><Art kind={product.art} /></div>
          <div className="cover-body">
            <span className="kicker">{prog.name} · {mod.tag}</span>
            <h1 className="h-lg">{mod.title}</h1>
            {mod.subtitle && <p className="muted">{mod.subtitle}</p>}
            <div className="chips">
              {mod.minutes > 0 && <span className="chip"><IconClock size={14} /> {mod.minutes} min</span>}
              <span className="chip">Etapa {n + 1} de {prog.modules.length}</span>
              <span className="chip"><IconCheck size={14} /> {doneCount}/{mod.checklist.length}</span>
            </div>
          </div>
        </section>

        <div className="row-head"><h2 className="h-sm">Passo a passo</h2><span className="muted small">{mod.steps.length} passos</span></div>
        <ol className="steps">{mod.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
        {mod.tip && <div className="notice">{mod.tip}</div>}

        <div className="row-head"><h2 className="h-sm">Checklist</h2><span className="chip">{doneCount}/{mod.checklist.length}</span></div>
        <div className="panel flush">
          {mod.checklist.map((c, i) => (
            <label className={`check${checks[i] ? ' on' : ''}`} key={i}>
              <input type="checkbox" checked={checks[i] || false} onChange={() => setChecks(checks.map((v, j) => (j === i ? !v : v)))} />
              <span className="box"><IconCheck size={15} /></span>
              <span>{c}</span>
            </label>
          ))}
        </div>

        <button className={`btn${pulo ? (last ? ' mv-pula mv-brilho' : ' mv-pula') : ''}`} data-sem-som onClick={() => save(true)}>{last ? 'Concluir o programa' : 'Concluir e ir para a próxima'} <IconChevron size={18} /></button>
        <button className="btn-ghost" onClick={() => save(false)} style={{ marginTop: 10 }}>Salvar e continuar depois</button>
        {msg && <p className="toast" role="status">{msg}</p>}
        {festa && (last
          ? <Comemora tipo="conquista" feitas={prog.modules.length} total={prog.modules.length} titulo={`${prog.name} completo`} acao={{ texto: 'Ver meu programa', href: `/area/p/${id}` }} />
          : <Comemora tipo="concluir" feitas={festa.feitas} total={prog.modules.length} titulo={`${mod.tag} concluída`} onFim={proxima} />)}
      </main>
    </>
  );
}
