'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { createClient } from '@/lib/supabase';
import Art from '@/components/Art';
import { IconCheck, IconChevron, IconLock } from '@/components/Icons';
import { TEAS, ROOM_GUIDE, PROGRAM, ECOSYSTEM_PRODUCTS } from '@/lib/content';

/**
 * Bônus dentro da área.
 * - Guia do Quarto: incluído no acesso ao Ritual Desliga (R$ 27).
 * - 7 Chás sem Cafeína do Ritual Desliga: produto à parte (checkout O4E8FB81B).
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

  const chas = ECOSYSTEM_PRODUCTS.find((x) => x.id === 'pack-7-chas')!;
  const blends = ECOSYSTEM_PRODUCTS.find((x) => x.id === 'pack-blends')!;
  return (
    <>
      <Nav back="/area" title="Bônus" />
      <main className="screen">
        <section className="hello">
          <span className="kicker">Bônus</span>
          <h1 className="h-xl">Para a sua noite</h1>
          <p className="muted">O Guia do Quarto já vem no seu acesso. Os packs são extras que você desbloqueia aqui dentro.</p>
        </section>

        <section className="cover">
          <div className="cover-art short"><Art kind="cha" scene /></div>
          <div className="cover-body">
            <span className="kicker">{chas.name}</span>
            <h2 className="h-md">7 receitas para a noite</h2>
            <p className="muted small">7 receitas simples de chá e infusão para a noite, sem cafeína — uma por noite, preparo em poucos minutos.</p>
            {hasChas === null ? (
              <div className="loader" aria-label="Carregando" />
            ) : hasChas ? (
              <>
                <span className="chip ok"><IconCheck size={14} /> Desbloqueado</span>
                <ol className="recipes">
                  {TEAS.map((t) => (
                    <li key={t.night}><span className="recipe-n">{t.night}</span><span><strong>{t.name}</strong><span className="muted small">{t.note}</span></span></li>
                  ))}
                </ol>
                <p className="fineprint">Sem promessa de efeito medicinal. Se você usa medicação ou tem alguma condição de saúde, converse com um profissional antes de incluir uma planta nova na rotina.</p>
              </>
            ) : (
              <>
                <p className="muted small">As 7 receitas aparecem aqui depois do desbloqueio.</p>
                <a className="btn" href={chas.checkoutUrl} target="_blank" rel="noopener noreferrer"><IconLock size={18} /> Desbloquear por {chas.price}</a>
                <p className="fineprint">Comprou, libera na hora nesta mesma área.</p>
              </>
            )}
          </div>
        </section>

        <Link href="/area/blends" className="list-row">
          <span className="list-ico thumb"><Art kind="blend" /></span>
          <span className="list-body"><strong>{blends.name}</strong><span>{blends.metodo} · {blends.price}</span></span>
          <IconChevron size={18} />
        </Link>

        <div className="row-head"><h2 className="h-sm">Guia do Quarto</h2><span className="chip ok">Incluído</span></div>
        <div className="room">
          {ROOM_GUIDE.map((r, i) => (
            <div className="room-item" key={r.title}>
              <span className="recipe-n">{i + 1}</span>
              <span><strong>{r.title}</strong><span className="muted small">{r.text}</span></span>
            </div>
          ))}
        </div>
        <p className="fineprint center">Suporte: {PROGRAM.supportEmail} · <a href={PROGRAM.supportWhatsapp}>WhatsApp</a></p>
      </main>
    </>
  );
}
