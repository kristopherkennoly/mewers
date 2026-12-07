'use client';
import { useEffect } from 'react';
import { iniciarSom } from '@/lib/som';

/** Liga o clique em todos os botões do app. Sem música de fundo. */
export default function SomInit() {
  useEffect(() => iniciarSom('mewers'), []);
  return null;
}
