'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createClient, isSupabaseConfigured } from '@/lib/supabase';

/**
 * Navegação do app (modelo HuskyApp):
 * - topo: logo Mewers + nome do programa
 * - inferior fixa: Início · Feed · Desbloqueie · Perfil
 * "Desbloqueie" aponta para a seção do dashboard (/area#desbloqueie).
 */
const TABS = [
  { href: '/area', label: 'Início', icon: '🏠' },
  { href: '/area/feed', label: 'Feed', icon: '⚡' },
  { href: '/area#desbloqueie', label: 'Desbloqueie', icon: '🔓' },
  { href: '/area/perfil', label: 'Perfil', icon: '👤' },
];

export default function Nav() {
  const pathname = usePathname();
  async function logout() {
    await createClient().auth.signOut();
    window.location.href = '/login';
  }
  return (
    <>
      <header className="appheader">
        <div className="appheader-inner">
          <Link href="/area" className="logo">
            <span className="logo-mark"><span>🌙</span></span>
            <span>
              Mewers
              <span className="sub" style={{ display: 'block' }}>Ritual Desliga · área de membros</span>
            </span>
          </Link>
          <span className="spacer" />
          <button className="icon-btn" onClick={logout} title="Sair" aria-label="Sair">↪</button>
        </div>
      </header>
      <nav className="tabbar" aria-label="Navegação do app">
        <div className="tabbar-inner">
          {TABS.map((t) => {
            const active =
              t.href === '/area'
                ? pathname === '/area'
                : pathname.startsWith(t.href.split('#')[0]);
            return (
              <Link key={t.href} href={t.href} className={active ? 'active' : ''}>
                <span className="ico">{t.icon}</span>
                {t.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
export { isSupabaseConfigured };
