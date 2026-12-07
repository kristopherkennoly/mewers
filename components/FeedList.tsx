'use client';
import { useState } from 'react';
import Art from './Art';
import { IconHeart, IconComment, IconBolt, IconLock, IconChevron } from './Icons';
import { FLASH_PROMO, FEED_POSTS, ALL_PRODUCTS, type FeedPost } from '@/lib/content';

/**
 * Feed do app — parte central da área (modelo HuskyApp).
 * Ordem: promoção relâmpago em destaque, depois avisos e posts.
 * Curtidas, comentários e posts novos ficam só neste aparelho até a
 * comunidade ter tabela própria no Supabase (ver README).
 * Os posts iniciais são da equipe, marcados como tal — nada de depoimento
 * inventado. Depoimento real só entra quando um membro postar.
 */
const KIND_LABEL: Record<FeedPost['kind'], string> = {
  promocao: 'Promoção',
  aviso: 'Aviso',
  comunidade: 'Comunidade',
};

function productOf(post: FeedPost) {
  return post.productId ? ALL_PRODUCTS.find((p) => p.id === post.productId) : undefined;
}

/** Link interno (/area/...) abre no app; checkout abre em outra aba. */
const ext = (url?: string) => (url && !url.startsWith('/') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

function PostCard({ post, mine = false }: { post: FeedPost; mine?: boolean }) {
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [writing, setWriting] = useState(false);
  const product = productOf(post);
  const initial = post.author.charAt(0).toUpperCase();

  return (
    <article className="post">
      <header className="post-head">
        <span className={`avatar${mine ? '' : ' team'}`}>{initial}</span>
        <span className="post-who">
          <strong>{post.author}{!mine && <span className="team-tag">Equipe</span>}</strong>
          <span>{post.authorNote} · {post.time}</span>
        </span>
        <span className="kind-tag">{KIND_LABEL[post.kind]}</span>
      </header>
      {post.title && <h3 className="post-title">{post.title}</h3>}
      <p className="post-body">{post.body}</p>
      {product && post.ctaUrl && (
        <a className="post-media" href={post.ctaUrl} {...ext(post.ctaUrl)}>
          <Art kind={product.art} scene />
          <span className="tile-lock"><IconLock size={24} /></span>
          <span className="post-media-foot">
            <strong>{product.name}</strong>
            <span>{post.ctaLabel} <IconChevron size={16} /></span>
          </span>
        </a>
      )}
      {!product && post.ctaLabel && post.ctaUrl && (
        <a className="btn" href={post.ctaUrl} {...ext(post.ctaUrl)}>{post.ctaLabel}</a>
      )}
      <div className="post-actions">
        <button type="button" className={liked ? 'on' : ''} onClick={() => setLiked(!liked)} aria-pressed={liked}>
          <IconHeart filled={liked} size={21} /> {liked ? 'Curtido' : 'Curtir'}
        </button>
        <button type="button" onClick={() => setWriting(true)}>
          <IconComment size={21} /> Comentar{comments.length ? ` · ${comments.length}` : ''}
        </button>
      </div>
      {comments.length > 0 && (
        <ul className="comments">{comments.map((c, k) => <li key={k}><strong>Você</strong> {c}</li>)}</ul>
      )}
      {writing && (
        <form
          className="comment-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            setComments([...comments, draft.trim()]);
            setDraft('');
          }}
        >
          <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Escreva um comentário…" aria-label="Comentário" />
          <button type="submit" disabled={!draft.trim()}>Enviar</button>
        </form>
      )}
    </article>
  );
}

function Composer({ onPost }: { onPost: (text: string) => void }) {
  const [text, setText] = useState('');
  return (
    <form
      className="composer"
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onPost(text.trim());
        setText('');
      }}
    >
      <span className="avatar">V</span>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="O que você fez hoje pelo seu rosto e shape?" aria-label="Escrever post" />
      <button type="submit" disabled={!text.trim()}>Publicar</button>
    </form>
  );
}

export function FlashPromo() {
  const product = productOf(FLASH_PROMO);
  return (
    <a className="flash" href={FLASH_PROMO.ctaUrl} target="_blank" rel="noopener noreferrer">
      {product && <span className="flash-art"><Art kind={product.art} scene /></span>}
      <span className="flash-body">
        <span className="flash-tag"><IconBolt size={14} /> Promoção relâmpago · {FLASH_PROMO.time}</span>
        <strong>{FLASH_PROMO.title}</strong>
        <span className="flash-text">{FLASH_PROMO.body}</span>
        <span className="flash-cta">{FLASH_PROMO.ctaLabel} <IconChevron size={16} /></span>
      </span>
    </a>
  );
}

export default function FeedList({ limit, composer = false }: { limit?: number; composer?: boolean }) {
  const [mine, setMine] = useState<FeedPost[]>([]);
  const posts = limit ? FEED_POSTS.slice(0, limit) : FEED_POSTS;
  return (
    <div className="feed">
      {composer && (
        <>
          <Composer
            onPost={(body) =>
              setMine([{ id: `meu-${Date.now()}`, kind: 'comunidade', author: 'Você', authorNote: 'Só neste aparelho por enquanto', time: 'Agora', body }, ...mine])
            }
          />
        </>
      )}
      <FlashPromo />
      {mine.map((p) => <PostCard key={p.id} post={p} mine />)}
      {posts.map((p) => <PostCard key={p.id} post={p} />)}
    </div>
  );
}
