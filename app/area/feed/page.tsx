'use client';
import Nav from '@/components/Nav';
import FeedList from '@/components/FeedList';

export default function FeedPage() {
  return (
    <>
      <Nav />
      <main className="screen">
        <section className="hello">
          <span className="kicker">Comunidade</span>
          <h1 className="h-xl">Feed</h1>
          <p className="muted small">Promoções relâmpago, avisos da equipe e a conversa da comunidade. Por enquanto, curtidas, comentários e posts ficam só neste aparelho.</p>
        </section>
        <FeedList composer />
      </main>
    </>
  );
}
