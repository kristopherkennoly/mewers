'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Art from '@/components/Art';
import { Brand } from '@/components/Nav';
import ThemeToggle from '@/components/ThemeToggle';
import { IconCheck, IconChevron, IconLock } from '@/components/Icons';
import { createClient } from '@/lib/supabase';
import { PROGRAM, ALL_PRODUCTS } from '@/lib/content';
import { LINES } from '@/lib/programas';

const PROGRAM_ID = 'ritual-desliga';

export default function Home() {
  const [email, setEmail] = useState('');
  useEffect(() => {
    createClient().auth.getSession().then(({ data }) => {
      if (data.session) window.location.href = '/area';
    });
  }, []);

  return (
    <main className="landing">
      <div className="landing-top"><span /><ThemeToggle compact /></div>
      <section className="landing-hero">
        <div className="landing-logo"><Brand big /></div>
        <h1 className="h-hero center">Mandíbula, testosterona e sono. Num app só.</h1>
        <p className="lead center">Protocolos guiados dia a dia, com checklist e progresso. Comece por um e desbloqueie os outros quando quiser.</p>
      </section>

      <section className="panel">
        <span className="kicker">Já comprou?</span>
        <h2 className="h-md">Entre no app</h2>
        <label className="field-label" htmlFor="email">E-mail da compra</label>
        <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" type="email" autoComplete="email" />
        <Link className="btn" href={`/login${email ? `?email=${encodeURIComponent(email)}` : ''}`}>Entrar na comunidade <IconChevron size={18} /></Link>
        <Link className="btn-text" href="/cadastro">Primeiro acesso? Criar com código</Link>
      </section>

      {LINES.map((l) => (
        <section key={l.id} className="line-group">
          <div className="row-head"><h2 className="h-sm">{l.name}</h2><span className="muted small">{l.note}</span></div>
          <div className="tiles">
            {ALL_PRODUCTS.filter((p) => p.line === l.id).map((p) => {
              const buy = p.id === PROGRAM_ID;
              const inner = (
                <>
                  <span className="tile-img">
                    <Art kind={p.art} />
                    <span className="tile-chip">{p.label}</span>
                    {!buy && <span className="tile-lock"><IconLock size={24} /></span>}
                  </span>
                  <span className="tile-cap"><strong>{p.name}</strong><span className={`tile-price${buy ? '' : ' soon'}`}>{buy ? p.price : p.unavailable ? 'Em breve' : 'Dentro do app'}</span></span>
                </>
              );
              return buy
                ? <a className="tile" href={p.checkoutUrl} key={p.id}>{inner}</a>
                : <div className="tile locked" key={p.id}>{inner}</div>;
            })}
          </div>
        </section>
      ))}
      <p className="fineprint center">Comece por um programa. Os outros ficam com cadeado e você desbloqueia lá dentro.</p>

      <div className="row-head"><h2 className="h-sm">Dentro do app</h2></div>
      <ul className="ticks panel">
        <li><IconCheck size={16} /> Uma etapa por vez, com passo a passo e checklist</li>
        <li><IconCheck size={16} /> Progresso salvo: você sempre sabe qual é o próximo passo</li>
        <li><IconCheck size={16} /> Foto e medida de partida para comparar no fim</li>
        <li><IconCheck size={16} /> Feed com avisos da equipe e promoções relâmpago</li>
      </ul>

      <section className="panel buy">
        <span className="kicker">Já disponível · comece pelo sono</span>
        <h2 className="h-md">{PROGRAM.name}</h2>
        <div className="sheet-price"><strong>{PROGRAM.price}</strong><span>pagamento único · entra na comunidade</span></div>
        <a className="btn" href={PROGRAM.checkoutUrl}>Quero o Ritual Desliga <IconChevron size={18} /></a>
        <p className="lead" style={{ marginTop: 0 }}>{PROGRAM.tagline} Dormir bem é o primeiro passo da testosterona.</p>
        <p className="fineprint">Os programas Mewers são rotinas de hábito, aparência e treino. Não são tratamento médico, não usam hormônio nem remédio e não prometem mudar osso. Problema de sono, dor ou sintoma persistente: procure um profissional de saúde.</p>
      </section>

      <p className="fineprint center">Suporte: {PROGRAM.supportEmail} · <a href={PROGRAM.supportWhatsapp}>WhatsApp</a></p>
    </main>
  );
}
