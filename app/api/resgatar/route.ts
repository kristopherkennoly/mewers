import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

/**
 * Resgata compras pendentes: quem comprou na Ticto antes de ter conta no app
 * fica em pending_purchases (o webhook não achou o usuário). Depois do login ou
 * do cadastro, o app chama esta rota com o token da sessão; ela confere quem é
 * a pessoa pelo Supabase e passa as compras do e-mail dela para user_products.
 */
export async function POST(req: NextRequest) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) return NextResponse.json({ error: 'sem sessão' }, { status: 401 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) return NextResponse.json({ ok: true, skipped: 'supabase não configurado' });

  const admin = createClient(url, service);
  const { data: auth, error: authErr } = await admin.auth.getUser(token);
  const user = auth?.user;
  if (authErr || !user?.email) return NextResponse.json({ error: 'sessão inválida' }, { status: 401 });
  const email = user.email.toLowerCase();

  const { data: pend, error } = await admin.from('pending_purchases').select('id, product_id').ilike('email', email);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!pend?.length) return NextResponse.json({ ok: true, redeemed: [] });

  const productIds = [...new Set(pend.map((p) => p.product_id as string))];
  for (const productId of productIds) {
    const { error: upErr } = await admin.from('user_products').upsert({ user_id: user.id, product_id: productId, source: 'ticto_webhook' });
    if (upErr) return NextResponse.json({ error: upErr.message }, { status: 500 });
  }

  // Mesma regra do webhook: o Ritual marca o comprador antigo; outro programa marca 'produto'.
  const { data: profile } = await admin.from('profiles').select('has_access, access_source').eq('id', user.id).single();
  if (productIds.includes('ritual-desliga')) {
    await admin.from('profiles').upsert({ id: user.id, email: user.email, has_access: true, access_source: 'ticto_webhook' });
  } else if (!profile?.has_access || profile.access_source === 'manual') {
    await admin.from('profiles').upsert({ id: user.id, email: user.email, has_access: true, access_source: 'produto' });
  }

  await admin.from('pending_purchases').delete().in('id', pend.map((p) => p.id));
  return NextResponse.json({ ok: true, redeemed: productIds });
}
