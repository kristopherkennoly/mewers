'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Art from '@/components/Art';
import { Conta, Barra } from '@/components/Movimento';
import { IconChevron, IconLock } from '@/components/Icons';
import { createClient } from '@/lib/supabase';
import { carregarAcesso } from '@/lib/acesso';
import { lerProgresso } from '@/lib/progresso';
import { PROGRAMS } from '@/lib/programas';
import { ALL_PRODUCTS, NIGHTS } from '@/lib/content';

type Card = { id: string; nome: string; art: (typeof ALL_PRODUCTS)[number]['art']; feito: number; total: number; checks: number; href: string };

/** Progresso: tudo o que a pessoa já fez, num lugar só (programas, etapas e checks). */
export default function ProgressoPage() {
  const [cards, setCards] = useState<Card[] | null>(null);
  useEffect(() => {
    (async () => {
      const a = await carregarAcesso();
      if (!a) return;
      const lista: Card[] = [];
      if (a.owned.has('ritual-desliga')) {
        const { data } = await createClient().from('progress').select('night_id, completed').eq('user_id', a.userId);
        const feitas = ((data as { night_id: number; completed: boolean }[]) || []).filter((r) => r.completed && r.night_id >= 1).length;
        const p = ALL_PRODUCTS.find((x) => x.id === 'ritual-desliga')!;
        lista.push({ id: p.id, nome: p.name, art: p.art, feito: feitas, total: NIGHTS.length, checks: feitas, href: '/area' });
      }
      for (const prog of PROGRAMS.filter((x) => a.owned.has(x.id))) {
        const st = await lerProgresso(a.userId, prog.id);
        const p = ALL_PRODUCTS.find((x) => x.id === prog.id);
        if (!p) continue;
        const feito = prog.modules.filter((_, i) => st[i]?.completed).length;
        const checks = Object.values(st).reduce((s, m) => s + (m?.checklist?.filter(Boolean).length || 0), 0);
        lista.push({ id: prog.id, nome: p.name, art: p.art, feito, total: prog.modules.length, checks, href: `/area/p/${prog.id}` });
      }
      setCards(lista);
    })();
  }, []);

  const etapas = (cards || []).reduce((s, c) => s + c.feito, 0);
  const checks = (cards || []).reduce((s, c) => s + c.checks, 0);
  const concluidos = (cards || []).filter((c) => c.total && c.feito >= c.total).length;

  return (
    <>
      <Nav />
      <main className="screen">
        <section className="hello mv-entra" style={{ ['--i' as string]: 0 }}>
          <span className="muted">O que você já fez</span>
          <h1 className="h-xl">Seu progresso</h1>
        </section>
        {cards === null ? (
          <span className="mv-esqueleto esq-card" />
        ) : (
          <>
            <div className="stats mv-entra" style={{ ['--i' as string]: 1 }}>
              <div><strong><Conta para={etapas} /></strong><span>etapas feitas</span></div>
              <div><strong><Conta para={checks} /></strong><span>checks</span></div>
              <div><strong><Conta para={concluidos} /></strong><span>concluídos</span></div>
            </div>
            {cards.length === 0 ? (
              <div className="panel" style={{ textAlign: 'center' }}>
                <span className="lock-circle"><IconLock size={26} /></span>
                <p className="muted">Nenhum programa ainda.</p>
                <Link className="btn mv-chama" href="/area/desbloqueie">Ver o que dá para desbloquear</Link>
              </div>
            ) : (
              <div className="prog-cards mv-entra" style={{ ['--i' as string]: 2 }}>
                {cards.map((c) => (
                  <Link key={c.id} href={c.href} className="prog-card">
                    <span className="list-ico thumb"><Art kind={c.art} /></span>
                    <span className="list-body" style={{ flex: 1 }}>
                      <strong>{c.nome}</strong>
                      <span>{c.feito} de {c.total} · {c.checks} checks</span>
                      <Barra pct={c.total ? (c.feito / c.total) * 100 : 0} atraso={300} />
                    </span>
                    <IconChevron size={18} />
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
}
