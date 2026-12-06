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
      <span className="badge">Área de membros · Programa guiado de 7 noites</span>
      <h1>{PROGRAM.name}</h1>
      <p>{PROGRAM.tagline}</p>
      <p className="muted">10 minutos por noite. Guia escrito, áudio guiado de 5 minutos, checklist e tabela de sono — tudo dentro da área, sem arquivo solto para você se perder.</p>
      <div className="card">
        <h2>Já comprou? Entre com seu e-mail</h2>
        <p className="muted small">O acesso é liberado após a confirmação da compra na Ticto. Se você acabou de comprar e ainda não recebeu o acesso, fale com o suporte.</p>
        <label>E-mail da compra</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" type="email" />
        <Link className="btn" href={`/login${email ? `?email=${encodeURIComponent(email)}` : ''}`}>Entrar na área</Link>{' '}
        <Link className="btn-ghost" href="/cadastro">Criar acesso com código</Link>
      </div>
      <div className="card">
        <h2>O que tem dentro</h2>
        <ul>
          {ALL_MODULES.map((m) => (
            <li key={m.id}><strong>{m.title}</strong> — {m.subtitle}</li>
          ))}
          <li><strong>Bônus</strong> — Pack 7 Chás da Noite e Guia do Quarto</li>
        </ul>
        <p className="muted small">Este programa é um ritual de rotina noturna. Não é tratamento médico e não promete curar insônia. Se você tem um problema de sono persistente, procure um profissional de saúde.</p>
        <a className="btn" href={PROGRAM.checkoutUrl}>Quero o Ritual Desliga — {PROGRAM.price}</a>
      </div>
      <p className="muted small">Suporte: {PROGRAM.supportEmail} · <a href={PROGRAM.supportWhatsapp}>WhatsApp</a></p>
    </main>
  );
}
