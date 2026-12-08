'use client';
import { createClient } from './supabase';
import { COMMUNITY_INCLUDES } from './content';
import { tocarCaixa } from './som';

export type Acesso = {
  userId: string;
  email: string;
  name: string;
  hasAccess: boolean;
  /** Ids dos produtos liberados, já incluindo 'ritual-desliga' para quem comprou o Ritual. */
  owned: Set<string>;
  /** Produtos que aparecem como seus pela 1ª vez neste aparelho. */
  novos: string[];
};

/**
 * Carrega sessão, perfil e produtos do usuário. Sem sessão, manda para /login.
 * Ritual Desliga: liberado se tiver a linha 'ritual-desliga' em user_products
 * OU se tiver has_access de antes (quem comprou só o Ritual, antes dos
 * programas novos). Quem entrou comprando outro programa recebe
 * access_source 'produto' no webhook e não ganha o Ritual de brinde.
 */
export async function carregarAcesso(): Promise<Acesso | null> {
  const supabase = createClient();
  const { data: sess } = await supabase.auth.getSession();
  if (!sess.session) { window.location.href = '/login'; return null; }
  const user = sess.session.user;
  // Quem comprou antes de ter conta: puxa as compras pendentes do e-mail (uma vez por sessão do navegador).
  const flag = `mewers-resgate-${user.id}`;
  if (typeof window !== 'undefined' && !sessionStorage.getItem(flag)) {
    try {
      const r = await fetch('/api/resgatar', { method: 'POST', headers: { Authorization: `Bearer ${sess.session.access_token}` } });
      if (r.ok) sessionStorage.setItem(flag, '1');
    } catch { /* tenta de novo no próximo carregamento */ }
  }
  const { data: profile } = await supabase.from('profiles').select('has_access, full_name, access_source').eq('id', user.id).single();
  const { data: prods } = await supabase.from('user_products').select('product_id').eq('user_id', user.id);
  const owned = new Set(((prods as { product_id: string }[]) || []).map((p) => p.product_id));
  const hasAccess = Boolean(profile?.has_access) || owned.size > 0;
  if (profile?.has_access && profile.access_source !== 'produto') owned.add('ritual-desliga');
  // Quem assina a Comunidade Mewers leva os programas inclusos.
  if (owned.has('comunidade-mewers')) COMMUNITY_INCLUDES.forEach((id) => owned.add(id));
  const novos = celebrarDesbloqueio(user.id, owned);
  return {
    userId: user.id,
    email: user.email || '',
    name: String(profile?.full_name || user.user_metadata?.full_name || ''),
    hasAccess,
    owned,
    novos,
  };
}

const chaveVistos = (userId: string) => `mewers-liberados-${userId}`;

/** Marca produtos como já comemorados neste aparelho. */
export function marcarVistos(userId: string, ids: string[]) {
  let vistos: string[] = [];
  try { vistos = JSON.parse(localStorage.getItem(chaveVistos(userId)) || '[]'); } catch {}
  try { localStorage.setItem(chaveVistos(userId), JSON.stringify(Array.from(new Set([...vistos, ...ids])))); } catch {}
}

/**
 * Caixa registradora só quando algo foi liberado de verdade: um produto que
 * aparece como seu pela 1ª vez neste aparelho. Nunca no toque do cadeado antes
 * de pagar. O navegador bloqueia som sem toque prévio: se a página abriu sem
 * toque (volta do checkout), manda para /obrigada, onde o botão
 * "Liberar meu acesso" toca a caixa e abre o cadeado.
 */
function celebrarDesbloqueio(userId: string, owned: Set<string>): string[] {
  if (typeof window === 'undefined') return [];
  let vistos: string[] = [];
  try { vistos = JSON.parse(localStorage.getItem(chaveVistos(userId)) || '[]'); } catch {}
  const novos = Array.from(owned).filter((id) => !vistos.includes(id));
  if (!novos.length || window.location.pathname.startsWith('/obrigada')) return novos;
  const ativa = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive;
  if (ativa === false) { window.location.replace('/obrigada'); return novos; }
  marcarVistos(userId, novos);
  tocarCaixa();
  return novos;
}

/**
 * Passa as compras feitas antes da conta (pending_purchases) para a conta logada.
 * Roda no login, no cadastro e no retorno do link de acesso, ANTES de qualquer
 * checagem de has_access: quem pagou primeiro e criou a conta depois nunca fica travado.
 */
export async function resgatarCompras(): Promise<string[]> {
  const supabase = createClient();
  const { data: sess } = await supabase.auth.getSession();
  if (!sess.session) return [];
  try {
    const r = await fetch('/api/resgatar', { method: 'POST', headers: { Authorization: `Bearer ${sess.session.access_token}` } });
    if (!r.ok) return [];
    sessionStorage.setItem(`mewers-resgate-${sess.session.user.id}`, '1');
    return ((await r.json()).redeemed as string[]) || [];
  } catch { return []; }
}
