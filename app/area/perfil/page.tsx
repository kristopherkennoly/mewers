'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { createClient } from '@/lib/supabase';
import Art from '@/components/Art';
import ThemeToggle from '@/components/ThemeToggle';
import SomToggle from '@/components/SomToggle';
import { IconCheck, IconChevron, IconLock, IconLogout, IconWhats } from '@/components/Icons';
import { PROGRAM, ALL_PRODUCTS, NIGHTS } from '@/lib/content';
import { carregarAcesso } from '@/lib/acesso';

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
      const a = await carregarAcesso();
      if (!a) return;
      setEmail(a.email);
      setName(a.name);
      setHasAccess(a.hasAccess);
      setUnlocked(a.owned);
      if (a.owned.has('ritual-desliga')) {
        const { data: prog } = await createClient().from('progress').select('night_id, completed').eq('user_id', a.userId);
        setDoneNights(((prog as ProgressRow[]) || []).filter((r) => r.completed && r.night_id >= 1).length);
      }
      setLoading(false);
    })();
  }, []);

  async function logout() {
    await createClient().auth.signOut();
    window.location.href = '/login';
  }

  if (loading) return <main className="screen center"><div className="loader" aria-label="Carregando" /></main>;

  const initial = (name || email || 'M').charAt(0).toUpperCase();
  return (
    <>
      <Nav />
      <main className="screen">
        <section className="profile">
          <span className="avatar xl">{initial}</span>
          <h1 className="h-lg">{name || 'Membro Mewers'}</h1>
          <p className="muted small">{email}</p>
          <div className="stats">
            <div><strong>{unlocked.size}</strong><span>programas</span></div>
            <div><strong>{ALL_PRODUCTS.length - unlocked.size}</strong><span>bloqueados</span></div>
            <div><strong>{hasAccess ? 'Ativo' : 'Pendente'}</strong><span>acesso</span></div>
          </div>
        </section>

        <div className="row-head"><h2 className="h-sm">Meus produtos</h2></div>
        <div className="panel flush">
          {[...ALL_PRODUCTS].sort((x, y) => Number(unlocked.has(y.id)) - Number(unlocked.has(x.id))).map((p, i) => {
            const isOpen = unlocked.has(p.id);
            return (
              <Link href={isOpen ? p.unlockedHref : '/area/desbloqueie'} className="list-row bare mv-entra" style={{ ['--i' as string]: i }} key={p.id}>
                <span className="list-ico thumb"><Art kind={p.art} /></span>
                <span className="list-body"><strong>{p.name}</strong><span>{isOpen ? (p.id === 'ritual-desliga' ? `Desbloqueado · ${doneNights}/${NIGHTS.length} noites` : 'Desbloqueado') : p.unavailable ? 'Em breve' : `Bloqueado · ${p.price}`}</span></span>
                {isOpen ? <span className="chip ok"><IconCheck size={13} /> Seu</span> : <IconLock size={18} />}
              </Link>
            );
          })}
        </div>

        <div className="row-head"><h2 className="h-sm">Ajustes</h2></div>
        <div className="panel flush">
          <ThemeToggle />
          <SomToggle />
          <a href={PROGRAM.supportWhatsapp} className="list-row bare">
            <span className="list-ico"><IconWhats size={20} /></span>
            <span className="list-body"><strong>WhatsApp do suporte</strong><span>{PROGRAM.supportEmail}</span></span>
            <IconChevron size={18} />
          </a>
          <button type="button" onClick={logout} className="list-row bare">
            <span className="list-ico"><IconLogout size={20} /></span>
            <span className="list-body"><strong>Sair da área</strong></span>
          </button>
        </div>
      </main>
    </>
  );
}
