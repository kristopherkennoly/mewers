'use client';
import Link from 'next/link';
import { ECOSYSTEM_PRODUCTS } from '@/lib/content';

/**
 * Grade do ecossistema: produtos com cadeado dentro da área.
 * - Bloqueado: botão "Desbloquear" leva direto ao checkout da Ticto.
 * - Desbloqueado (id presente em `unlocked`): botão "Abrir" leva à rota interna.
 * - Indisponível (ex.: Pack Blends sem entrega liberada na Ticto): botão desativado + aviso.
 * `unlocked` vem de `user_products` no Supabase (ver /area/page.tsx).
 */
export default function UnlockGrid({ unlocked }: { unlocked: Set<string> }) {
  return (
    <div className="lockgrid">
      {ECOSYSTEM_PRODUCTS.map((p) => {
        const isOpen = unlocked.has(p.id);
        return (
          <div className={`lockcard ${isOpen ? 'unlocked' : ''}`} key={p.id}>
            <div className="lock">{isOpen ? '✓' : '🔒'}</div>
            <h3>{p.name}</h3>
            <p className="muted small">{p.short}</p>
            <p>
              {p.oldPrice && <span className="oldprice">{p.oldPrice}</span>}
              <span className="price">{p.price}</span>{' '}
              <span className="muted small">pagamento único</span>
            </p>
            <div className="cta">
              {isOpen ? (
                <>
                  <span className="pill ok">✓ Desbloqueado</span>
                  <p><Link className="btn" href={p.unlockedHref}>Abrir →</Link></p>
                </>
              ) : p.unavailable ? (
                <>
                  <span className="pill warn">Indisponível no momento</span>
                  <p className="small muted">{p.unavailableNote}</p>
                  <button className="btn" disabled>
                    Desbloquear — {p.price}
                  </button>
                </>
              ) : (
                <>
                  <span className="pill">🔒 Bloqueado</span>
                  <p>
                    <a className="btn" href={p.checkoutUrl} target="_blank" rel="noopener noreferrer">
                      Desbloquear — {p.price} →
                    </a>
                  </p>
                  <p className="small muted">Comprou, libera na hora dentro desta área.</p>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
