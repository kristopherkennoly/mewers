'use client';
import { useEffect } from 'react';

/** Endereço antigo do Pack Blends: agora ele é um programa em /area/p/pack-blends. */
export default function BlendsPage() {
  useEffect(() => { window.location.replace('/area/p/pack-blends'); }, []);
  return <main className="screen center"><div className="loader" aria-label="Carregando" /></main>;
}
