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

  return (
    <>
      <Nav />
      <main className="container">
        <Link href="/area">← Voltar ao programa</Link>
        <h1>{mod.title}</h1>
        <p className="muted">{mod.subtitle} · {mod.durationMin} min · Foco: {mod.focus}</p>
        <div className="card">
          <h2>Guia da noite</h2>
          <ol>{mod.guide.map((g, i) => <li key={i}>{g}</li>)}</ol>
        </div>
        <div className="card audio">
          <h2>Áudio guiado — 5 min</h2>
          <p className="muted small">Arquivo: {mod.audioFile} (bucket Supabase “audios”). Enquanto o áudio final não é enviado, siga o roteiro abaixo com uma voz calma — ou use o guia escrito acima.</p>
          <audio controls preload="none" style={{ width: '100%' }} src="">
            Seu navegador não suporta áudio.
          </audio>
          <p className="small"><strong>Roteiro do áudio:</strong> {mod.audioScript}</p>
        </div>
        <div className="card">
          <h2>Checklist da noite</h2>
          {mod.checklist.map((c, i) => (
            <label className="check" key={i}>
              <input type="checkbox" checked={checks[i] || false} onChange={() => setChecks(checks.map((v, j) => (j === i ? !v : v)))} />
              <span>{c}</span>
            </label>
          ))}
        </div>
        <div className="card">
          <h2>Tabela de sono</h2>
          <p className="muted small">Preencha na manhã seguinte — é assim que você vê o seu padrão em 7 noites.</p>
          <label>Horas dormidas (aprox.)</label>
          <input type="number" step="0.5" min="0" max="14" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="Ex.: 7.5" />
          <label>Como foi a noite? (1 a 5)</label>
          <input type="number" min="1" max="5" value={quality} onChange={(e) => setQuality(Number(e.target.value))} />
          <label>Energia ao acordar (1 a 5)</label>
          <input type="number" min="1" max="5" value={energy} onChange={(e) => setEnergy(Number(e.target.value))} />
          <button className="btn-ghost" onClick={() => save(false)}>Salvar progresso</button>{' '}
          <button className="btn" onClick={() => save(true)}>Concluir esta noite ✓</button>
          <p>{saved}</p>
        </div>
      </main>
    </>
  );
}
