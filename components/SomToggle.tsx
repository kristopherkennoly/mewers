'use client';
import { useEffect, useState } from 'react';
import { setSom, somLigado } from '@/lib/som';

/** Liga/desliga os sons do app (clique e caixa registradora). Fica salvo neste aparelho. */
export default function SomToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => { setOn(somLigado()); }, []);
  function toggle() {
    const next = !on;
    setSom(next);
    setOn(next);
  }
  return (
    <button type="button" className="list-row bare" onClick={toggle} aria-pressed={on}>
      <span className="list-ico">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
          {on ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
        </svg>
      </span>
      <span className="list-body"><strong>Sons</strong><span>{on ? 'Ligados' : 'Desligados'} · toque para trocar</span></span>
      <span className={`switch${on ? ' on' : ''}`} aria-hidden><span /></span>
    </button>
  );
}
