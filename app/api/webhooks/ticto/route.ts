import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { TICTO_OFFER_MAP } from '@/lib/content';

/**
 * Webhook da Ticto -> libera acesso na área de membros.
 * Configurar em https://dash.ticto.com.br (Webhooks) apontando para:
 *   https://SEU-DOMINIO.vercel.app/api/webhooks/ticto
 * com o segredo em TICTO_WEBHOOK_SECRET.
 *
 * Liberação por produto (ecossistema, não um produto único):
 *   O7FEDD8C4 (Ritual Desliga, R$ 27)  -> profiles.has_access = true
 *   O4E8FB81B (Pack 7 Chás, R$ 7)      -> user_products 'pack-7-chas'
 *   O099B8DDD (Pack Blends, R$ 14)     -> user_products 'pack-blends'
 *   OEEF04991 (Rotina 21 Dias, R$ 97)  -> user_products 'rotina-21-dias'
 *   OF4CBA146 (oferta antiga, ebook)   -> 'ritual-desliga' (desativar na Ticto)
 *
 * O código da oferta pode vir em campos diferentes por evento; o handler
 * procura em offer_code, offer_id, product_code, product_id, item.code e
 * em qualquer string do payload que contenha um código conhecido.
 * Só libera com pagamento aprovado. Reembolso/chargeback/cancelamento
 * remove a liberação. Teste com uma compra real de R$ 27 antes de anunciar
 * — o payload real da Ticto ainda não foi visto.
 */
function findOfferCode(body: Record<string, unknown>): string {
  const candidates: unknown[] = [
    body.offer_code, body.offer_id, body.product_code, body.product_id,
    (body.offer as Record<string, unknown>)?.code,
    (body.offer as Record<string, unknown>)?.id,
    (body.product as Record<string, unknown>)?.code,
    (body.product as Record<string, unknown>)?.id,
    (body.item as Record<string, unknown>)?.code,
  ];
  for (const c of candidates) {
    if (typeof c === 'string' && TICTO_OFFER_MAP[c]) return c;
  }
  // Último recurso: varre o JSON em busca de um código conhecido.
  const raw = JSON.stringify(body);
  for (const code of Object.keys(TICTO_OFFER_MAP)) {
    if (raw.includes(code)) return code;
  }
  return '';
}

export async function POST(req: NextRequest) {
  const secret = process.env.TICTO_WEBHOOK_SECRET;
  const sent = req.headers.get('x-ticto-signature') || req.headers.get('x-webhook-secret') || '';
  if (secret && sent !== secret) {
    return NextResponse.json({ error: 'assinatura inválida' }, { status: 401 });
  }
  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'json inválido' }, { status: 400 }); }

  const email =
    (body.email as string) ||
    ((body.customer as Record<string, unknown>)?.email as string) ||
    ((body.buyer as Record<string, unknown>)?.email as string) ||
    '';
  const status = String(
    (body.status as string) || (body.event as string) || (body.payment_status as string) || '',
  ).toLowerCase();
  const offerCode = findOfferCode(body);
  const productId = offerCode ? TICTO_OFFER_MAP[offerCode] : '';

  const refunded = ['refund', 'reembolso', 'chargeback', 'cancel', 'estorno'].some((s) => status.includes(s));
  const approved = ['approved', 'paid', 'pago', 'aprovado', 'purchase_approved', 'payment.approved'].some((s) => status.includes(s));
  if (!email || (!approved && !refunded) || !productId) {
    return NextResponse.json({ ok: true, ignored: true, status, email: Boolean(email), offerCode, productId });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) return NextResponse.json({ error: 'supabase não configurado no servidor' }, { status: 500 });

  const admin = createClient(url, service);
  const { data: users } = await admin.auth.admin.listUsers({ perPage: 200 });
  const user = users?.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());

  // Comprador ainda sem conta: registra a compra pendente para liberar
  // quando a conta for criada (ver tabela pending_purchases no schema.sql).
  if (!user) {
    await admin.from('pending_purchases').insert({
      email, product_id: productId, source: 'ticto_webhook', payload: body,
    });
    return NextResponse.json({ ok: true, pending: 'usuario ainda sem conta', email, productId });
  }

  if (refunded) {
    if (productId === 'ritual-desliga') {
      await admin.from('profiles').update({ has_access: false }).eq('id', user.id);
    } else {
      await admin.from('user_products').delete().eq('user_id', user.id).eq('product_id', productId);
    }
    return NextResponse.json({ ok: true, revoked: email, productId });
  }

  if (productId === 'ritual-desliga') {
    const { error } = await admin.from('profiles').upsert({
      id: user.id, email: user.email, has_access: true, access_source: 'ticto_webhook',
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  } else {
    const { error } = await admin.from('user_products').upsert({
      user_id: user.id, product_id: productId, source: 'ticto_webhook',
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true, released: email, productId });
}
