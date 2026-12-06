'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { createClient } from '@/lib/supabase';
import { TEAS, ROOM_GUIDE, PROGRAM } from '@/lib/content';

/**
 * Bônus dentro da área.
 * - Guia do Quarto: incluído no acesso ao Ritual Desliga (R$ 27).
 * - Pack 7 Chás da Noite: produto à parte (R$ 7, checkout O4E8FB81B).
 *   As receitas só aparecem para quem desbloqueou; para os demais, a página
 *   mostra o teaser + botão Desbloquear. Sem isso, o cadeado da grade
 *   seria só enfeite — o conteúdo estaria liberado de graça.
 */
export default function BonusPage() {
  const [hasChas, setHasChas] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { window.location.href = '/login'; return; }
      const { data } = await supabase.from('user_products').select('product_id').eq('user_id', sess.session.user.id).eq('product_id', 'pack-7-chas').maybeSingle();
      setHasChas(Boolean(data));
    })();
  }, []);

  return (
    <>
      <Nav />
      <main className="container">
        <Link className="backlink" href="/area">← Voltar ao programa</Link>
        <p className="eyebrow">Bônus</p>
        <h1>Bônus dentro da área</h1>
        <p className="muted">Guia do Quarto incluído no seu acesso ao Ritual Desliga.</p>

        <div className="card">
          <span className="badge gold">🍵 Pack 7 Chás da Noite</span>
          <h2 style={{ marginTop: 10 }}>{hasChas ? '✓ Desbloqueado' : '🔒 7 receitas para a noite'}</h2>
          <p className="muted">7 receitas simples de chá e infusão para a noite, sem cafeína — uma por noite, preparo em poucos minutos.</p>
          {hasChas === null ? (
            <p>Carregando…</p>
          ) : hasChas ? (
            <>
              <span className="pill ok">✓ Desbloqueado</span>
              <ul>{TEAS.map((t) => <li key={t.night}><strong>Noite {t.night} — {t.name}.</strong> {t.note}</li>)}</ul>
              <p className="small muted">Sem promessa de efeito medicinal. Se você usa medicação ou tem alguma condição de saúde, converse com um profissional antes de incluir uma planta nova na rotina.</p>
            </>
          ) : (
            <>
              <span className="pill">🔒 Bloqueado — R$ 7</span>
              <p className="muted">As 7 receitas aparecem aqui depois do desbloqueio. Toque abaixo para ir direto ao checkout — comprou, libera na hora.</p>
              <a className="btn" href="https://payment.ticto.app/O4E8FB81B" target="_blank" rel="noopener noreferrer">Desbloquear — R$ 7 →</a>
            </>
          )}
        </div>

        <div className="card">
          <span className="badge">🌿 Pack Blends da Noite</span>
          <h2 style={{ marginTop: 10 }}>7 misturas para a noite</h2>
          <p className="muted">Produto à parte, R$ 14. No momento o checkout está indisponível — estamos finalizando a entrega deste produto.</p>
          <Link className="btn-ghost" href="/area/blends">Ver o Pack Blends →</Link>
        </div>

        <div className="section-head"><h2>🛏 Guia do Quarto</h2><span className="badge gold">Incluído</span></div>
        <div className="card tight">
          {ROOM_GUIDE.map((r) => (
            <div className="modrow" key={r.title} style={{ cursor: 'default', boxShadow: 'none', margin: '8px 0' }}>
              <span className="num">✦</span>
              <span className="body">
                <strong>{r.title}</strong>
                <span>{r.text}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="muted small" style={{ textAlign: 'center' }}>Suporte: {PROGRAM.supportEmail} · <a href={PROGRAM.supportWhatsapp}>WhatsApp</a></p>
      </main>
    </>
  );
}
