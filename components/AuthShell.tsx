import Link from 'next/link';
import { Brand } from './Nav';

/** Moldura das telas de entrada (login e cadastro): símbolo da Mewers no topo, formulário embaixo. */
export default function AuthShell({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <main className="auth">
      <div className="auth-sky" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/marca/simbolo-mewers-t.png" alt="" />
      </div>
      <div className="auth-in">
        <Link href="/" className="auth-brand"><Brand /></Link>
        <h1 className="h-xl">{title}</h1>
        <p className="muted">{sub}</p>
        <div className="panel auth-panel">{children}</div>
      </div>
    </main>
  );
}
