'use client';
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

/** Troca entre modo claro e escuro. A escolha fica salva neste aparelho. */
export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<Theme>('dark');
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  }, []);
  function toggle() {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('mewers-tema', next); } catch {}
    setTheme(next);
  }
  const icon = theme === 'light' ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg>
  );
  const label = theme === 'light' ? 'Mudar para o modo escuro' : 'Mudar para o modo claro';
  if (compact) {
    return <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>{icon}</button>;
  }
  return (
    <button type="button" className="list-row bare" onClick={toggle} aria-label={label}>
      <span className="list-ico">{icon}</span>
      <span className="list-body"><strong>Aparência</strong><span>{theme === 'light' ? 'Modo claro' : 'Modo escuro'} · toque para trocar</span></span>
      <span className={`switch${theme === 'light' ? ' on' : ''}`} aria-hidden><span /></span>
    </button>
  );
}
