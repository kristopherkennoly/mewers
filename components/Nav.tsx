'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/supabase';
import { IconHome, IconFeed, IconLock, IconUser, IconBack, IconBell, IconProgresso } from './Icons';
import { momento } from '@/lib/som';

/**
 * Moldura do app (modelo HuskyApp):
 * - topo: marca Mewers + sino (dashboard) ou voltar + título (telas internas)
 * - navegação inferior fixa, 5 itens (Lei de Hick: 1 ação principal):
 *   Início · Feed · [Desbloquear] · Progresso · Perfil
 *   O meio é a vitrine dos cadeados: botão redondo, maior e elevado, na cor da casa.
 */
const TABS = [
  { href: '/area', label: 'Início', Icon: IconHome },
  { href: '/area/feed', label: 'Feed', Icon: IconFeed },
  { href: '/area/desbloqueie', label: 'Desbloquear', Icon: IconLock, meio: true },
  { href: '/area/progresso', label: 'Progresso', Icon: IconProgresso },
  { href: '/area/perfil', label: 'Perfil', Icon: IconUser },
];

export function Brand({ big = false }: { big?: boolean }) {
  return (
    <span className={`brand${big ? ' big' : ''}`} aria-label="Mewers Comunidade">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/marca/simbolo-mewers-t.png" alt="" className="brand-mark" />
      <span className="brand-word"><b>Mewers</b><small>Comunidade</small></span>
    </span>
  );
}

export default function Nav({ title, back }: { title?: string; back?: string }) {
  const pathname = usePathname();
  return (
    <>
      <header className="topbar">
        <div className="topbar-in">
          {back ? (
            <Link href={back} className="topbar-back" aria-label="Voltar"><IconBack /></Link>
          ) : (
            <Link href="/area" aria-label="Início"><Brand /></Link>
          )}
          {title && <span className="topbar-title">{title}</span>}
          <span className="spacer" />
          <Link href="/area/feed" className="icon-btn" aria-label="Novidades no feed">
            <IconBell size={20} />
            <span className="dot" />
          </Link>
        </div>
      </header>
      <nav className="tabbar" aria-label="Navegação do app">
        <div className="tabbar-in">
          {TABS.map(({ href, label, Icon, meio }) => {
            const active = href === '/area' ? pathname === '/area' || pathname.startsWith('/area/noite') : pathname.startsWith(href);
            if (meio) {
              return (
                <Link key={href} href={href} className={`tab-meio${active ? ' on' : ''}`} aria-current={active ? 'page' : undefined}
                  data-sem-som onClick={() => momento('abrir')}>
                  <span className="tab-meio-bola"><Icon size={26} /></span>
                  <span>{label}</span>
                </Link>
              );
            }
            return (
              <Link key={href} href={href} className={active ? 'on' : ''} aria-current={active ? 'page' : undefined}>
                <Icon size={23} />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
export { isSupabaseConfigured };
