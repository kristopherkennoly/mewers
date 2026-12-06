'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase';
import { PROGRAM, ALL_MODULES } from '@/lib/content';

export default function Home() {
  const [email, setEmail] = useState('');
  useEffect(() => {
    createClient().auth.getSession().then(({ data }) => {
      if (data.session) window.location.href = '/area';
    });
  }, []);
  return (
    <main className="container">
      <div className="hero">
        <div className="moon">🌙</div>
        <span className="badge gold">Mewers · Área de membros</span>
        <h1>{PROGRAM.name}</h1>
        <p>{PROGRAM.tagline}</p>
        <div className="stat-row">
          <span className="stat">🌙 7 noites guiadas</span>
          <span className="stat">⏱ 10 min por noite</span>
          <span className="stat">🎧 Áudio de 5 min</span>
        </div>
      </div>

      <div className="card">
        <p className="eyebrow">Já comprou?</p>
        <h2 style={{ marginTop: 4 }}>Entre na sua área</h2>
        <p className="muted small">O acesso é liberado após a confirmação da compra na Ticto. Se você acabou de comprar e ainda não recebeu o acesso, fale com o suporte.</p>
        <label>E-mail da compra</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" type="email" />
        <Link className="btn" href={`/login${email ? `?email=${encodeURIComponent(email)}` : ''}`}>Entrar na área →</Link>
        <div style={{ height: 10 }} />
        <Link className="btn-ghost" href="/cadastro">Criar acesso com código</Link>
      </div>

      <div className="section-head">
        <h2>O que tem dentro</h2>
        <span className="badge">7 noites + bônus</span>
      </div>
      {ALL_MODULES.map((m, i) => (
        <div className="modrow" key={m.id} style={{ cursor: 'default' }}>
          <span className="num">{i === 0 ? '✦' : `🌙`}</span>
          <span className="body">
            <strong>{m.title}</strong>
            <span>{m.subtitle} · {m.durationMin} min</span>
          </span>
        </div>
      ))}
      <div className="modrow" style={{ cursor: 'default' }}>
        <span className="num">🎁</span>
        <span className="body">
          <strong>Bônus</strong>
          <span>Pack 7 Chás da Noite e Guia do Quarto</span>
        </span>
      </div>

      <div className="card">
        <p className="eyebrow">Comece hoje</p>
        <h2 style={{ marginTop: 4 }}>Ritual Desliga — {PROGRAM.price}</h2>
        <p className="muted small">Guia escrito, áudio guiado de 5 minutos, checklist e tabela de sono — tudo dentro da área, sem arquivo solto para você se perder.</p>
        <a className="btn" href={PROGRAM.checkoutUrl}>Quero o Ritual Desliga — {PROGRAM.price} →</a>
        <p className="muted small" style={{ marginTop: 12 }}>Este programa é um ritual de rotina noturna. Não é tratamento médico e não promete curar insônia. Se você tem um problema de sono persistente, procure um profissional de saúde.</p>
      </div>
      <p className="muted small" style={{ textAlign: 'center' }}>Suporte: {PROGRAM.supportEmail} · <a href={PROGRAM.supportWhatsapp}>WhatsApp</a></p>
    </main>
  );
}
