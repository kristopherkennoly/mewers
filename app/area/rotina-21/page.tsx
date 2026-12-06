'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { createClient } from '@/lib/supabase';
import { PROGRAM } from '@/lib/content';

export default function Rotina21Page() {
  const r = PROGRAM.rotina21;
  const [unlocked, setUnlocked] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { window.location.href = '/login'; return; }
      const { data } = await supabase.from('user_products').select('product_id').eq('user_id', sess.session.user.id).eq('product_id', 'rotina-21-dias').maybeSingle();
      setUnlocked(Boolean(data));
    })();
  }, []);

  return (
    <>
      <Nav />
      <main className="container">
        <Link href="/area">← Voltar ao programa</Link>
        <span className="badge">Próximo passo · dentro da mesma área</span>
        <h1>{r.name}</h1>
        <p>{r.pitch}</p>
        {unlocked && (
          <div className="card">
            <span className="pill ok">Desbloqueado</span>
            <p>
              <strong>Você já tem a Rotina 21 Dias.</strong> Os 21 dias guiados
              ainda estão em preparação dentro desta área — as 3 fases são
              Desligar, Regular e Consolidar. Enquanto os módulos não entram,
              continue o Ritual Desliga e acompanhe os avisos no feed.
            </p>
            <Link className="btn-ghost" href="/area/feed">Ver o feed</Link>
          </div>
        )}
        <div className="card">
          <h2>O que continua</h2>
          <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          <p><s>{r.oldPrice}</s> <strong>por {r.price} à vista</strong> — ou em até 12x no checkout da Ticto.</p>
          <a className="btn" href={r.checkoutUrl}>Quero a Rotina 21 Dias — {r.price}</a>
          <p className="small muted">Compra na Ticto, acesso liberado na mesma área de membros. Garantia de 7 dias.</p>
        </div>
      </main>
    </>
  );
}
