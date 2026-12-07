'use client';
import { createClient } from './supabase';
import { COMMUNITY_INCLUDES } from './content';

export type Acesso = {
  userId: string;
  email: string;
  name: string;
  hasAccess: boolean;
  /** Ids dos produtos liberados, já incluindo 'ritual-desliga' para quem comprou o Ritual. */
  owned: Set<string>;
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
  return {
    userId: user.id,
    email: user.email || '',
    name: String(profile?.full_name || user.user_metadata?.full_name || ''),
    hasAccess,
    owned,
  };
}
