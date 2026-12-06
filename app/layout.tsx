import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ritual Desliga — Área de Membros',
  description: 'Programa guiado de 7 noites para desligar a cabeça, dormir mais profundo e acordar com mais energia.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
