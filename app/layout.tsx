import './globals.css';
import '@/lib/momentos.css';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import SomInit from '@/components/SomInit';

const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

const THEME_SCRIPT = `try{var t=localStorage.getItem('mewers-tema');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t;if(/[?&]anim=1/.test(location.search))document.documentElement.dataset.anim='1'}catch(e){document.documentElement.dataset.theme='dark'}`;

export const metadata: Metadata = {
  title: 'Mewers — Comunidade',
  description: 'Mewers Comunidade: app com programas guiados, feed e conteúdos para desbloquear.',
  icons: { icon: '/marca/simbolo-mewers-t.png', apple: '/marca/simbolo-mewers.png' },
  appleWebApp: { capable: true, title: 'Mewers', statusBarStyle: 'black-translucent' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#00032b',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-casa="mewers" className={sans.variable} suppressHydrationWarning>
      <head>
        {/* Aplica o tema antes de pintar a tela: escolha salva, senão o modo do aparelho. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://checkout.ticto.app" />
        {/* Acesso demo só no build local de conferência (sem Supabase real). Nunca liga em produção. */}
        {process.env.NEXT_PUBLIC_DEMO === '1' && !process.env.NEXT_PUBLIC_SUPABASE_URL && <script src="/demo.js" />}
      </head>
      <body><SomInit />{children}</body>
    </html>
  );
}
