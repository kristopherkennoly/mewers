'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import UnlockGrid from '@/components/UnlockGrid';
import BannerCarousel, { type Banner } from '@/components/BannerCarousel';
import { FlashPromo } from '@/components/FeedList';
import Art from '@/components/Art';
import Selo from '@/components/Selo';
import { IconCheck, IconChevron, IconClock } from '@/components/Icons';
import { createClient } from '@/lib/supabase';
import { Conta, Barra } from '@/components/Movimento';
import { carregarAcesso } from '@/lib/acesso';
import { lerProgresso } from '@/lib/progresso';
import { PROGRAMS } from '@/lib/programas';
import { PROGRAM, ALL_MODULES, NIGHTS, ALL_PRODUCTS, RITUAL_PRODUCT } from '@/lib/content';

type Row = { night_id: number; completed: boolean };
type ProgCard = { id: string; done: number; total: number; next: string };

function greeting() {
  const h = new Date().getHours();
  return h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}

export default function AreaPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [done, setDone] = useState<number[]>([]);
  const [owned, setOwned] = useState<Set<string>>(new Set());
  const [cards, setCards] = useState<ProgCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [gate, setGate] = useState('');

  useEffect(() => {
    (async () => {
      const a = await carregarAcesso();
      if (!a) return;
      setEmail(a.email);
      setName(a.name);
      if (!a.hasAccess) { setGate('Seu acesso ainda não foi liberado. Aguarde a confirmação da compra ou fale com o suporte.'); setLoading(false); return; }
      setOwned(a.owned);
      if (a.owned.has('ritual-desliga')) {
        const { data } = await createClient().from('progress').select('night_id, completed').eq('user_id', a.userId);
        setDone(((data as Row[]) || []).filter((r) => r.completed).map((r) => r.night_id));
      }
      // Programas novos que a pessoa tem, com o progresso de cada um.
      const mine = PROGRAMS.filter((p) => a.owned.has(p.id));
      const list = await Promise.all(mine.map(async (p) => {
        const st = await lerProgresso(a.userId, p.id);
        const d = p.modules.filter((_, i) => st[i]?.completed).length;
        const nx = p.modules.find((_, i) => !st[i]?.completed);
        return { id: p.id, done: d, total: p.modules.length, next: nx ? `${nx.tag} · ${nx.title}` : 'Concluído' };
      }));
      setCards(list);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <>
        <Nav />
        <main className="screen esq" aria-busy="true" aria-label="Carregando">
          <span className="mv-esqueleto esq-l1" />
          <span className="mv-esqueleto esq-l2" />
          <span className="mv-esqueleto esq-card" />
          <span className="esq-tiles"><span className="mv-esqueleto esq-tile" /><span className="mv-esqueleto esq-tile" /></span>
        </main>
      </>
    );
  }
  if (gate) {
    return (
      <main className="screen center">
        <div className="panel" style={{ textAlign: 'center' }}>
          <span className="lock-circle"><IconClock size={28} /></span>
          <h1 className="h-lg">Acesso pendente</h1>
          <p className="muted">{gate}</p>
          <p className="fineprint">Logado como {email}</p>
          <a className="btn" href={PROGRAM.supportWhatsapp}>Falar com o suporte</a>
        </div>
      </main>
    );
  }

  const ownsRitual = owned.has('ritual-desliga');
  const total = NIGHTS.length;
  const doneNights = done.filter((d) => d >= 1).length;
  const pct = Math.round((doneNights / total) * 100);
  const next = done.length === 0 ? ALL_MODULES[0] : NIGHTS.find((n) => !done.includes(n.id)) || null;
  const firstName = (name || '').trim().split(' ')[0];

  // Banners do topo: só ofertas com checkout de verdade que a pessoa ainda não tem.
  const banners: Banner[] = ALL_PRODUCTS.filter((p) => !p.unavailable && !owned.has(p.id)).map((p) => ({
    id: p.id,
    art: p.art,
    kicker: p.oldPrice ? `De ${p.oldPrice} por ${p.price}` : `Desbloqueie por ${p.price}`,
    title: p.name,
    cta: 'Toque para desbloquear',
    href: p.checkoutUrl,
    external: true,
  }));

  return (
    <>
      <Nav />
      <main className="screen">
        <section className="hello mv-entra" style={{ ['--i' as string]: 0 }}>
          <span className="muted">{greeting()}{firstName ? `, ${firstName}` : ''}</span>
          <h1 className="h-xl">Seu próximo passo</h1>
        </section>

        {cards.length > 0 && (
          <>
            <div className="row-head mv-entra" style={{ ['--i' as string]: 1 }}><h2 className="h-sm">Seus programas</h2></div>
            <div className="prog-cards mv-entra" style={{ ['--i' as string]: 2 }}>
              {cards.map((c) => {
                const p = ALL_PRODUCTS.find((x) => x.id === c.id)!;
                return (
                  <Link key={c.id} href={`/area/p/${c.id}`} className="prog-card">
                    <span className="list-ico thumb"><Art kind={p.art} /></span>
                    <span className="list-body" style={{ flex: 1 }}>
                      <strong>{p.name}</strong>
                      <span>{c.next}</span>
                      <Barra pct={(c.done / c.total) * 100} atraso={350} />
                    </span>
                    <IconChevron size={18} />
                  </Link>
                );
              })}
            </div>
          </>
        )}

        {ownsRitual && (
          <>
            <section className="continue mv-entra" style={{ ['--i' as string]: 1 }}>
              <div className="continue-art"><Art kind="noite" night={next?.id ?? 7} /></div>
              <div className="continue-body">
                <div className="ring" style={{ ['--p' as string]: pct }} aria-label={`${pct}% concluído`}>
                  <span><Conta para={doneNights} atraso={300} ms={700} />/{total}</span>
                </div>
                {next ? (
                  <>
                    <span className="kicker">{PROGRAM.name} · {next.id === 0 ? 'Comece aqui' : `Noite ${next.id} de ${total}`}</span>
                    <h2 className="h-md">{next.title.replace(/^Noite \d+ — /, '')}</h2>
                    <p className="muted small">{next.subtitle} · {next.durationMin} min</p>
                    <Link className="btn mv-chama" href={`/area/noite/${next.id}`}>
                      {next.id === 0 ? 'Começar o ritual' : `Começar a Noite ${next.id}`} <IconChevron size={18} />
                    </Link>
                  </>
                ) : (
                  <>
                    <span className="kicker">{PROGRAM.name} · concluído</span>
                    <h2 className="h-md">Você completou as 7 noites.</h2>
                    <p className="muted small">Agora é consolidar o ritual por mais 21 dias.</p>
                    <Link className="btn mv-chama" href="/area/rotina-21">Continuar na Rotina 21 Dias <IconChevron size={18} /></Link>
                  </>
                )}
              </div>
            </section>

            <div className="row-head mv-entra" style={{ ['--i' as string]: 3 }}>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}><h2 className="h-sm">{PROGRAM.name} · 7 noites</h2><Selo p={RITUAL_PRODUCT} /></span>
              <span className="muted small">{pct}% concluído</span>
            </div>
            <div className="rail mv-entra" style={{ ['--i' as string]: 4 }}>
              {ALL_MODULES.map((m) => {
                const isDone = done.includes(m.id);
                const isNext = next?.id === m.id;
                return (
                  <Link key={m.id} href={`/area/noite/${m.id}`} className={`night${isDone ? ' done' : ''}${isNext ? ' next' : ''}`}>
                    <span className="night-art"><Art kind="noite" night={m.id} /></span>
                    <span className="night-num">{m.id === 0 ? '✦' : m.id}</span>
                    {isDone && <span className="night-check"><IconCheck size={13} /></span>}
                    <span className="night-label">{m.id === 0 ? 'Comece aqui' : m.title.replace(/^Noite \d+ — /, '')}</span>
                  </Link>
                );
              })}
            </div>
          </>
        )}

        {banners.length > 0 && (
          <>
            <div className="row-head"><h2 className="h-sm">Para você</h2></div>
            <BannerCarousel banners={banners} />
          </>
        )}

        <UnlockGrid unlocked={owned} grouped />

        <div className="row-head">
          <h2 className="h-sm">Do feed</h2>
          <Link href="/area/feed" className="link">Abrir feed</Link>
        </div>
        <FlashPromo />

        {ownsRitual && (
          <Link href="/area/bonus" className="list-row">
            <span className="list-ico">🛏</span>
            <span className="list-body"><strong>Guia do Quarto</strong><span>Bônus incluído no Ritual Desliga</span></span>
            <IconChevron size={18} />
          </Link>
        )}
      </main>
    </>
  );
}
