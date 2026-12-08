'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Nav from '@/components/Nav';
import Art from '@/components/Art';
import { IconCheck, IconClock, IconPlay } from '@/components/Icons';
import { createClient } from '@/lib/supabase';
import { ALL_MODULES } from '@/lib/content';
import { Comemora } from '@/components/Movimento';


const TEM_AUDIO = false;

export default function NightPage() {
  const params = useParams();
  const id = Number(params.id);
  const mod = ALL_MODULES.find((m) => m.id === id);
  const [checks, setChecks] = useState<boolean[]>([]);
  const [pulo, setPulo] = useState(false);
  const [hours, setHours] = useState('');
  const [quality, setQuality] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [saved, setSaved] = useState('');
  const [userId, setUserId] = useState('');
  const [outras, setOutras] = useState(0);
  const [festa, setFesta] = useState(false);

  useEffect(() => {
    if (!mod) return;
    setChecks(mod.checklist.map(() => false));
    (async () => {
      const supabase = createClient();
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { window.location.href = '/login'; return; }
      setUserId(sess.session.user.id);
      supabase.from('progress').select('night_id, completed').eq('user_id', sess.session.user.id).then(({ data: todas }) => {
        setOutras(((todas as { night_id: number; completed: boolean }[]) || []).filter((r) => r.completed && r.night_id >= 1 && r.night_id !== id).length);
      });
      const { data } = await supabase.from('progress').select('*').eq('user_id', sess.session.user.id).eq('night_id', id).single();
      if (data) {
        if (Array.isArray(data.checklist)) setChecks(mod.checklist.map((_, i) => Boolean(data.checklist[i])));
        if (data.sleep_hours) setHours(String(data.sleep_hours));
        if (data.sleep_quality) setQuality(data.sleep_quality);
        if (data.wake_energy) setEnergy(data.wake_energy);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!mod) return <main className="screen center"><div className="panel"><p>Noite não encontrada.</p><Link className="btn" href="/area">Voltar ao início</Link></div></main>;

  // Concluir é otimista: check, som e placar no toque; o salvamento vem por trás.
  async function save(complete: boolean) {
    if (complete) { setPulo(true); setFesta(true); }
    const supabase = createClient();
    const { error } = await supabase.from('progress').upsert({
      user_id: userId, night_id: id, completed: complete,
      checklist: checks, sleep_hours: hours ? Number(hours) : null,
      sleep_quality: quality, wake_energy: energy, updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,night_id' });
    if (error) { setFesta(false); setSaved('Não consegui salvar: ' + error.message); return; }
    setSaved(complete ? '' : 'Progresso salvo.');
  }

  const doneCount = checks.filter(Boolean).length;

  return (
    <>
      <Nav back="/area" title={mod.id === 0 ? 'Comece aqui' : `Noite ${mod.id} de 7`} />
      <main className="screen">
        <section className="cover">
          <div className="cover-art"><Art kind="noite" night={mod.id} /></div>
          <div className="cover-body">
            <span className="kicker">{mod.id === 0 ? 'Comece aqui' : `Noite ${mod.id} de 7`}</span>
            <h1 className="h-lg">{mod.title.replace(/^Noite \d+ — /, '')}</h1>
            <p className="muted">{mod.subtitle}</p>
            <div className="chips">
              <span className="chip"><IconClock size={14} /> {mod.durationMin} min</span>
              <span className="chip">{mod.focus}</span>
              <span className="chip"><IconCheck size={14} /> {doneCount}/{mod.checklist.length} passos</span>
            </div>
          </div>
        </section>

        {/* Áudio guiado: volta quando os arquivos forem gravados (TEM_AUDIO = true). */}
        {TEM_AUDIO && (<>
        <section className="player">
          <button className="play" aria-label="Ouvir áudio" onClick={() => { const a = document.querySelector('audio'); a?.play().catch(() => {}); }}><IconPlay size={26} /></button>
          <div className="player-body">
            <span className="kicker">Áudio guiado · 5 min</span>
            <strong>Áudio {mod.id === 0 ? 'de boas-vindas' : `da Noite ${mod.id}`}</strong>
            <span className="muted small">Ouça deitado, luz baixa.</span>
          </div>
        </section>
        <audio controls preload="none" src="" className="audio-el">Seu navegador não suporta áudio.</audio>
        <details className="fold">
          <summary>Roteiro do áudio</summary>
          <p className="muted small">{mod.audioScript}</p>
        </details>
        </>)}

        <div className="row-head"><h2 className="h-sm">Guia da noite</h2><span className="muted small">{mod.guide.length} passos</span></div>
        <ol className="steps">{mod.guide.map((g, i) => <li key={i}>{g}</li>)}</ol>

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

        <div className="row-head"><h2 className="h-sm">Tabela de sono</h2></div>
        <div className="panel">
          <p className="muted small" style={{ marginTop: 0 }}>Preencha na manhã seguinte. Em 7 noites você vê o seu padrão.</p>
          <label className="field-label" htmlFor="horas">Horas dormidas (aprox.)</label>
          <input id="horas" type="number" inputMode="decimal" step="0.5" min="0" max="14" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="Ex.: 7.5" />
          <span className="field-label">Como foi a noite?</span>
          <div className="seg">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" className={quality === n ? 'on' : ''} onClick={() => setQuality(n)} aria-pressed={quality === n}>{n}</button>
            ))}
          </div>
          <span className="field-label">Energia ao acordar</span>
          <div className="seg">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" className={energy === n ? 'on' : ''} onClick={() => setEnergy(n)} aria-pressed={energy === n}>{n}</button>
            ))}
          </div>
          <span className="seg-legend"><span>1 · ruim</span><span>5 · ótima</span></span>
        </div>

        <button className={`btn${pulo ? ' mv-pula' : ''}`} data-sem-som onClick={() => save(true)}>Concluir esta noite <IconCheck size={18} /></button>
        <button className="btn-ghost" onClick={() => save(false)} style={{ marginTop: 10 }}>Salvar e continuar depois</button>
        {saved && <p className="toast" role="status">{saved}</p>}
        {festa && (mod.id === 0
          ? <Comemora tipo="concluir" feitas={1} total={1} titulo="Começo feito" sub="passo" onFim={() => { window.location.href = '/area'; }} />
          : <Comemora tipo="concluir" feitas={outras + 1} total={7} titulo={`Noite ${mod.id} concluída`} sub="noites" onFim={() => { window.location.href = '/area'; }} />)}
      </main>
    </>
  );
}
