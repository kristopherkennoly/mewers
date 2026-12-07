'use client';
import { useEffect, useState } from 'react';
import Nav from '@/components/Nav';
import UnlockGrid from '@/components/UnlockGrid';
import { carregarAcesso } from '@/lib/acesso';
import { ALL_PRODUCTS } from '@/lib/content';

/** Aba Desbloqueie: a vitrine inteira, por linha, com cadeado. */
export default function DesbloqueiePage() {
  const [unlocked, setUnlocked] = useState<Set<string> | null>(null);

  useEffect(() => {
    carregarAcesso().then((a) => a && setUnlocked(a.owned));
  }, []);

  const locked = unlocked ? ALL_PRODUCTS.filter((p) => !unlocked.has(p.id)).length : 0;

  return (
    <>
      <Nav />
      <main className="screen">
        <section className="hello">
          <span className="kicker">Comunidade Mewers</span>
          <h1 className="h-xl">Desbloqueie</h1>
          <p className="muted">Mandíbula, testosterona e sono. Toque no cadeado e vá direto ao pagamento: comprou, libera na hora, aqui mesmo.</p>
          {unlocked && <span className="chip">{locked} {locked === 1 ? 'programa bloqueado' : 'programas bloqueados'}</span>}
        </section>
        {unlocked ? <UnlockGrid unlocked={unlocked} grouped /> : <div className="loader" aria-label="Carregando" />}
      </main>
    </>
  );
}
