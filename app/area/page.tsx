'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import UnlockGrid from '@/components/UnlockGrid';
import FeedList from '@/components/FeedList';
import { createClient } from '@/lib/supabase';
import { PROGRAM, ALL_MODULES, NIGHTS } from '@/lib/content';

type Row = { night_id: number; completed: boolean };
type ProductRow = { product_id: string };

export default function AreaPage() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState<number[]>([]);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [gate, setGate] = useState('');

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { window.location.href = '/login'; return; }
      setEmail(sess.session.user.email || '');
      const { data: profile } = await supabase.from('profiles').select('has_access').eq('id', sess.session.user.id).single();
      if (profile && !profile.has_access) { setGate('Seu acesso ainda não foi liberado. Aguarde a confirmação da compra ou fale com o suporte.'); setLoading(false); return; }
      const { data } = await supabase.from('progress').select('night_id, completed').eq('user_id', sess.session.user.id);
      setDone(((data as Row[]) || []).filter((r) => r.completed).map((r) => r.night_id));
      // Produtos do ecossistema já comprados por este usuário (liberados via webhook da Ticto).
      const { data: prods } = await supabase.from('user_products').select('product_id').eq('user_id', sess.session.user.id);
      setUnlocked(new Set(((prods as ProductRow[]) || []).map((p) => p.product_id)));
      setLoading(false);
    })();
  }, []);

  const total = NIGHTS.length;
  const doneNights = done.filter((d) => d >= 1).length;
  const pct = Math.round((doneNights / total) * 100);
  const next = NIGHTS.find((n) => !done.includes(n.id)) || null;

  if (loading) return <main className="container"><p>Carregando sua área…</p></main>;
  if (gate) return <main className="container"><div className="card"><h1>Acesso pendente</h1><p>{gate}</p><p className="muted small">Logado como {email}</p><a className="btn" href={PROGRAM.supportWhatsapp}>Falar com o suporte</a></div></main>;

  return (
    <>
      <Nav />
      <main className="container">
        <p className="eyebrow">Mewers · Ritual Desliga</p>
        <h1>Boa noite, <br />vamos desligar? 🌙</h1>
        <p className="muted small">{email}</p>

        <div className="card">
          <div className="progress-head">
            <strong>{doneNights} de {total} noites concluídas</strong>
            <span>{pct}%</span>
          </div>
          <div className="progress"><div style={{ width: `${pct}%` }} /></div>
          {next ? (
            <>
              <p className="muted small">Próxima noite</p>
              <h3 style={{ fontSize: 19 }}>{next.title}</h3>
              <p className="muted">{next.subtitle} · {next.durationMin} min</p>
              <Link className="btn" href={`/area/noite/${next.id}`}>Começar agora →</Link>
            </>
          ) : (
            <>
              <h3 style={{ fontSize: 19 }}>Você completou as 7 noites. ✨</h3>
              <p className="muted">Agora é consolidar o ritual — veja o próximo passo abaixo.</p>
              <Link className="btn" href="/area/rotina-21">Continuar na Rotina 21 Dias →</Link>
            </>
          )}
        </div>

        <div className="section-head">
          <h2>Feed do app</h2>
          <Link href="/area/feed">Ver tudo →</Link>
        </div>
        <p className="muted small">Promoções relâmpago, avisos da equipe e a comunidade — tudo aqui dentro.</p>
        <FeedList limit={2} />
        <Link className="btn-ghost" href="/area/feed">Ver todo o feed</Link>

        <div id="desbloqueie" style={{ scrollMarginTop: 80 }}>
          <div className="section-head">
            <h2>🔓 Desbloqueie</h2>
            <span className="badge gold">Ecossistema</span>
          </div>
          <p className="muted small">Seu acesso inclui o Ritual Desliga (7 noites). Os produtos abaixo ficam com cadeado até você desbloquear: toque e vá direto ao checkout — comprou, libera na hora, na mesma área.</p>
          <UnlockGrid unlocked={unlocked} />
        </div>

        <div className="section-head">
          <h2>Seu programa</h2>
          <span className="badge">7 noites</span>
        </div>
        {ALL_MODULES.map((m) => {
          const isDone = done.includes(m.id);
          return (
            <Link className={`modrow${isDone ? ' done' : ''}`} href={`/area/noite/${m.id}`} key={m.id}>
              <span className="num">{m.id === 0 ? '✦' : '🌙'}</span>
              <span className="body">
                <strong>{m.title}</strong>
                <span>{m.subtitle} · {m.durationMin} min</span>
              </span>
              {isDone ? <span className="checkdot">✓</span> : <span className="opendot">›</span>}
            </Link>
          );
        })}

        <div className="card">
          <p className="eyebrow">Bônus dentro da área</p>
          <h3 style={{ fontSize: 18, marginTop: 4 }}>Guia do Quarto</h3>
          <p className="muted small">Incluído no seu acesso. O Pack 7 Chás da Noite é um produto à parte: veja acima, em “Desbloqueie”.</p>
          <Link className="btn-ghost" href="/area/bonus">Ver bônus →</Link>
        </div>
      </main>
    </>
  );
}
