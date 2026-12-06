'use client';
import { useState } from 'react';
import { FLASH_PROMO, FEED_POSTS, type FeedPost } from '@/lib/content';

/**
 * Feed do app — parte central da área (modelo HuskyApp).
 * Ordem: promoção relâmpago em destaque, depois avisos e posts da comunidade.
 * Interações (curtir / comentar) são locais por enquanto: ficam só neste
 * aparelho até a comunidade ter tabela própria no Supabase (ver README).
 * Os posts iniciais são da equipe, marcados como tal — não há depoimento
 * falso de cliente aqui. Depoimento real só entra quando um membro postar.
 */
function PostCard({ post }: { post: FeedPost }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [comments, setComments] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const initial = post.author.charAt(0).toUpperCase();
  return (
    <article className="feedpost">
      <div className="who">
        <span className="avatar team">{initial}</span>
        <div>
          <strong>{post.author}</strong>
          <span>{post.authorNote} · {post.time}</span>
        </div>
        <span style={{ flex: 1 }} />
        <span className="pill">{post.kind === 'promocao' ? '⚡ Promoção' : post.kind === 'aviso' ? '📣 Aviso' : '💬 Comunidade'}</span>
      </div>
      {post.title && <h3>{post.title}</h3>}
      <p>{post.body}</p>
      {post.ctaLabel && post.ctaUrl && (
        <p><a className="btn" href={post.ctaUrl} target="_blank" rel="noopener noreferrer">{post.ctaLabel}</a></p>
      )}
      <div className="feedactions">
        <button
          className={liked ? 'active' : ''}
          onClick={() => { setLiked(!liked); setLikeCount(liked ? likeCount - 1 : likeCount + 1); }}
        >
          {liked ? '♥ Curtido' : '♡ Curtir'}{likeCount > 0 ? ` · ${likeCount}` : ''}
        </button>
        <button onClick={() => { const el = document.getElementById(`c-${post.id}`); el?.focus(); }}>💬 Comentar</button>
      </div>
      {comments.length > 0 && (
        <ul style={{ marginTop: 12 }}>{comments.map((c, i) => <li key={i}>{c}</li>)}</ul>
      )}
      <label className="small muted">Comentar (visível só neste aparelho por enquanto)</label>
      <textarea id={`c-${post.id}`} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Escreva um comentário…" />
      <button
        className="btn-ghost"
        onClick={() => {
          if (!draft.trim()) return;
          setComments([...comments, draft.trim()]);
          setDraft('');
        }}
      >
        Publicar comentário
      </button>
    </article>
  );
}

export default function FeedList({ limit }: { limit?: number }) {
  const posts = limit ? FEED_POSTS.slice(0, limit) : FEED_POSTS;
  return (
    <div>
      <div className="flash">
        <p className="meta">⚡ Promoção relâmpago · {FLASH_PROMO.time}</p>
        <h3>{FLASH_PROMO.title}</h3>
        <p>{FLASH_PROMO.body}</p>
        {FLASH_PROMO.ctaLabel && FLASH_PROMO.ctaUrl && (
          <a className="btn" href={FLASH_PROMO.ctaUrl} target="_blank" rel="noopener noreferrer">
            {FLASH_PROMO.ctaLabel}
          </a>
        )}
      </div>
      {posts.map((p) => <PostCard key={p.id} post={p} />)}
    </div>
  );
}
