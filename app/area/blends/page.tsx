'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { createClient } from '@/lib/supabase';
import { PROGRAM } from '@/lib/content';

/**
 * Pack Blends da Noite (R$ 14) — página de entrega.
 * O conteúdo completo (as 7 misturas) ainda não foi escrito nem anexado:
 * o checkout da Ticto está indisponível até o PDF ser anexado em
 * Tictools > DRM. Esta página existe para o desbloqueio não cair no vazio,
 * e diz isso com clareza — sem inventar receitas de óleos essenciais.
 */
export default function BlendsPage() {
  const [unlocked, setUnlocked] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { window.location.href = '/login'; return; }
      const { data } = await supabase.from('user_products').select('product_id').eq('user_id', sess.session.user.id).eq('product_id', 'pack-blends').maybeSingle();
      setUnlocked(Boolean(data));
    })();
  }, []);

  return (
    <>
      <Nav />
      <main className="container">
        <Link href="/area">← Voltar ao programa</Link>
        <span className="badge">Produto desbloqueável · R$ 14</span>
        <h1>Pack Blends da Noite</h1>
        <p className="muted">7 misturas para a noite, para acompanhar o ritual de desligar antes de dormir.</p>
        {unlocked === null ? (
          <p>Carregando…</p>
        ) : unlocked ? (
          <div className="card">
            <h2>✓ Desbloqueado</h2>
            <p>
              Seu acesso ao Pack Blends está liberado, mas o guia completo com
              as 7 misturas ainda está em preparação — ele aparece aqui assim
              que o material for finalizado. Enquanto isso, use o ritual das
              7 noites e o Pack 7 Chás da Noite, que já estão na área.
            </p>
            <p className="small muted">
              Dúvida? Suporte: {PROGRAM.supportEmail} ·{' '}
              <a href={PROGRAM.supportWhatsapp}>WhatsApp</a>
            </p>
          </div>
        ) : (
          <div className="card">
            <h2>🔒 Bloqueado</h2>
            <p>Desbloqueie por R$ 14 para ver as 7 misturas dentro desta área.</p>
            <p className="small muted">
              Atenção: o checkout deste produto está indisponível no momento —
              falta anexar o PDF na Ticto. Não finalize a compra até o aviso
              sumir desta página.
            </p>
            <button className="btn" disabled style={{ opacity: 0.45, cursor: 'not-allowed' }}>
              Desbloquear — R$ 14
            </button>
          </div>
        )}
      </main>
    </>
  );
}
