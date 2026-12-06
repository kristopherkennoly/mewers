'use client';
import Link from 'next/link';
import Nav from '@/components/Nav';
import FeedList from '@/components/FeedList';

export default function FeedPage() {
  return (
    <>
      <Nav />
      <main className="container">
        <Link href="/area">← Voltar ao programa</Link>
        <span className="badge">Feed do app · promoções, avisos e comunidade</span>
        <h1>Feed</h1>
        <p className="muted">
          É aqui que aparecem as promoções relâmpago, os avisos da equipe e as
          conversas da comunidade. Ative as notificações do celular para não
          perder uma promoção relâmpago.
        </p>
        <p className="small muted">
          Por enquanto, curtidas e comentários ficam salvos só neste aparelho.
          A comunidade com posts salvos no servidor é o próximo passo (ver README).
        </p>
        <FeedList />
        <div className="card">
          <h2>Quer ver os produtos com cadeado?</h2>
          <p>Na página inicial da área, em “Desbloqueie”, estão o Pack 7 Chás (R$ 7), o Pack Blends (R$ 14) e a Rotina 21 Dias (R$ 97).</p>
          <Link className="btn" href="/area">Ver produtos para desbloquear</Link>
        </div>
      </main>
    </>
  );
}
