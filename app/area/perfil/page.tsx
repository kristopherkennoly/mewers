'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { createClient } from '@/lib/supabase';
import { PROGRAM, ECOSYSTEM_PRODUCTS, NIGHTS } from '@/lib/content';

type ProductRow = { product_id: string };
type ProgressRow = { night_id: number; completed: boolean };

export default function PerfilPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [hasAccess, setHasAccess] = useState(false);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [doneNights, setDoneNights] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { window.location.href = '/login'; return; }
      setEmail(sess.session.user.email || '');
      setName(String(sess.session.user.user_metadata?.full_name || ''));
      const { data: profile } = await supabase.from('profiles').select('has_access, full_name').eq('id', sess.session.user.id).single();
      if (profile) {
        setHasAccess(Boolean(profile.has_access));
        if (profile.full_name) setName(profile.full_name);
      }
      const { data: prods } = await supabase.from('user_products').select('product_id').eq('user_id', sess.session.user.id);
      setUnlocked(new Set(((prods as ProductRow[]) || []).map((p) => p.product_id)));
      const { data: prog } = await supabase.from('progress').select('night_id, completed').eq('user_id', sess.session.user.id);
      setDoneNights(((prog as ProgressRow[]) || []).filter((r) => r.completed && r.night_id >= 1).length);
      setLoading(false);
    })();
  }, []);

  async function logout() {
    await createClient().auth.signOut();
    window.location.href = '/login';
  }

  if (loading) return <main className="container"><p>Carregando seu perfil…</p></main>;

  const initial = (name || email || 'M').charAt(0).toUpperCase();
  return (
    <>
      <Nav />
      <main className="container">
        <p className="eyebrow">Seu perfil</p>
        <div className="card">
          <div className="profile-hero">
            <span className="avatar">{initial}</span>
            <div>
              <h1 style={{ fontSize: 22, margin: 0 }}>{name || 'Membro Mewers'}</h1>
              <p className="muted small" style={{ margin: '2px 0 0' }}>{email}</p>
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <div className="kv"><span>Programa</span><strong>Ritual Desliga · R$ 27</strong></div>
            <div className="kv"><span>Acesso</span><strong>{hasAccess ? '✓ Liberado' : 'Pendente'}</strong></div>
            <div className="kv"><span>Noites concluídas</span><strong>{doneNights} de {NIGHTS.length}</strong></div>
          </div>
        </div>

        <div className="section-head"><h2>Meus desbloqueios</h2></div>
        {ECOSYSTEM_PRODUCTS.map((p) => {
          const isOpen = unlocked.has(p.id);
          return (
            <div className="modrow" key={p.id} style={{ cursor: 'default' }}>
              <span className="num">{isOpen ? '✓' : '🔒'}</span>
              <span className="body">
                <strong>{p.name}</strong>
                <span>{isOpen ? 'Desbloqueado' : p.unavailable ? 'Indisponível no momento' : `Bloqueado · ${p.price}`}</span>
              </span>
              {isOpen ? <Link className="btn btn-sm" href={p.unlockedHref}>Abrir</Link> : null}
            </div>
          );
        })}
        <Link className="btn-ghost" href="/area#desbloqueie">Ver produtos para desbloquear →</Link>

        <div className="card">
          <p className="eyebrow">Suporte</p>
          <h3 style={{ marginTop: 4 }}>Precisa de ajuda?</h3>
          <p className="muted small">Fale com a equipe pelo e-mail ou WhatsApp.</p>
          <a className="btn-ghost" href={PROGRAM.supportWhatsapp}>WhatsApp do suporte →</a>
          <p className="muted small" style={{ textAlign: 'center', marginTop: 12 }}>{PROGRAM.supportEmail}</p>
          <div style={{ height: 8 }} />
          <button className="btn-ghost" onClick={logout}>Sair da área</button>
        </div>
      </main>
    </>
  );
}
