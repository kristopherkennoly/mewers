import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mewers — Ritual Desliga',
  description: 'Programa guiado de 7 noites para desligar a cabeça, dormir mais profundo e acordar com mais energia.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#070b18',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
