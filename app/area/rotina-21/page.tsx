'use client';
import { useEffect } from 'react';

/** Endereço antigo da Rotina 21 Dias: agora ela é um programa em /area/p/rotina-21-dias. */
export default function Rotina21Page() {
  useEffect(() => { window.location.replace('/area/p/rotina-21-dias'); }, []);
  return <main className="screen center"><div className="loader" aria-label="Carregando" /></main>;
}
