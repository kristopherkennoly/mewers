'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Nav from '@/components/Nav';
import { createClient } from '@/lib/supabase';
import { ALL_MODULES } from '@/lib/content';

export default function NightPage() {
  const params = useParams();
  const id = Number(params.id);
  const mod = ALL_MODULES.find((m) => m.id === id);
  const [checks, setChecks] = useState<boolean[]>([]);
  const [hours, setHours] = useState('');
  const [quality, setQuality] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [saved, setSaved] = useState('');
  const [userId, setUserId] = useState('');

  useEffect(() => {
    if (!mod) return;
    setChecks(mod.checklist.map(() => false));
    (async () => {
      const supabase = createClient();
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { window.location.href = '/login'; return; }
      setUserId(sess.session.user.id);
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

  if (!mod) return <main className="container"><p>Módulo não encontrado.</p><Link href="/area">Voltar</Link></main>;

  async function save(complete: boolean) {
    const supabase = createClient();
    const { error } = await supabase.from('progress').upsert({
      user_id: userId, night_id: id, completed: complete,
      checklist: checks, sleep_hours: hours ? Number(hours) : null,
      sleep_quality: quality, wake_energy: energy, updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,night_id' });
    setSaved(error ? 'Não consegui salvar: ' + error.message : complete ? 'Noite concluída. Bom descanso.' : 'Progresso salvo.');
    if (complete) setTimeout(() => { window.location.href = '/area'; }, 900);
  }

  const doneCount = checks.filter(Boolean).length;

  return (
    <>
      <Nav />
      <main className="container">
        <Link className="backlink" href="/area">← Voltar ao programa</Link>
        <div className="night-hero">
          <p className="big">{mod.id === 0 ? '✦ Comece aqui' : `🌙 Noite ${mod.id} de 7`}</p>
          <h1 style={{ fontSize: 26 }}>{mod.title}</h1>
          <p className="muted">{mod.subtitle}</p>
          <div className="stat-row">
            <span className="stat">⏱ {mod.durationMin} min</span>
            <span className="stat">🎯 {mod.focus}</span>
            <span className="stat">✓ {doneCount}/{mod.checklist.length} passos</span>
          </div>
        </div>

        <div className="section-head"><h2>Guia da noite</h2></div>
        <div className="card tight">
          <ol className="steps">{mod.guide.map((g, i) => <li key={i}>{g}</li>)}</ol>
        </div>

        <div className="audio">
          <p className="eyebrow">Áudio guiado</p>
          <h2 style={{ marginTop: 4 }}>Ouça antes de dormir — 5 min</h2>
          <div className="playrow">
            <button className="playbtn" aria-label="Ouvir áudio" onClick={() => { const a = document.querySelector('audio'); a?.play().catch(() => {}); }}>▶</button>
            <div>
              <strong>Áudio da {mod.id === 0 ? 'boas-vindas' : `Noite ${mod.id}`}</strong>
              <p className="muted small" style={{ margin: 0 }}>Voz calma, pausas longas, sem música alta.</p>
            </div>
          </div>
          <audio controls preload="none" src="">
            Seu navegador não suporta áudio.
          </audio>
          <p className="small muted" style={{ marginTop: 12 }}><strong>Roteiro do áudio:</strong> {mod.audioScript}</p>
        </div>

        <div className="section-head"><h2>Checklist da noite</h2><span className="badge">{doneCount}/{mod.checklist.length}</span></div>
        <div className="card tight">
          {mod.checklist.map((c, i) => (
            <label className="check" key={i}>
              <input type="checkbox" checked={checks[i] || false} onChange={() => setChecks(checks.map((v, j) => (j === i ? !v : v)))} />
              <span>{c}</span>
            </label>
          ))}
        </div>

        <div className="section-head"><h2>Tabela de sono</h2></div>
        <div className="card">
          <p className="muted small">Preencha na manhã seguinte — é assim que você vê o seu padrão em 7 noites.</p>
          <label>Horas dormidas (aprox.)</label>
          <input type="number" step="0.5" min="0" max="14" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="Ex.: 7.5" />
          <label>Como foi a noite?</label>
          <div className="seg">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" className={quality === n ? 'on' : ''} onClick={() => setQuality(n)}>{n}</button>
            ))}
          </div>
          <label>Energia ao acordar</label>
          <div className="seg">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" className={energy === n ? 'on' : ''} onClick={() => setEnergy(n)}>{n}</button>
            ))}
          </div>
          <button className="btn-ghost" onClick={() => save(false)}>Salvar progresso</button>
          <div style={{ height: 10 }} />
          <button className="btn" onClick={() => save(true)}>Concluir esta noite ✓</button>
          {saved && <p className="small" style={{ marginTop: 12 }}>{saved}</p>}
        </div>
      </main>
    </>
  );
}
