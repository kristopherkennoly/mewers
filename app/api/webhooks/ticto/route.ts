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
 *   Toda compra aprovada -> user_products (product_id) + profiles.has_access = true
 *   O7FEDD8C4 (Ritual Desliga, R$ 27)  -> também access_source 'ticto_webhook'
 *   O4E8FB81B (Pack 7 Chás, R$ 9,90)    -> user_products 'pack-7-chas'
 *   O099B8DDD (Pack Blends, R$ 14)     -> user_products 'pack-blends'
 *   OEEF04991 (Rotina 21 Dias, R$ 97)  -> user_products 'rotina-21-dias'
 *   OF4CBA146 (oferta antiga, ebook)   -> 'ritual-desliga' (desativar na Ticto)
 *
 * Comprador sem conta: a compra fica em pending_purchases e ele recebe o
 * e-mail de convite do Supabase (link para /entrar, que resgata e abre o app).
 *
 * Só libera com venda paga (authorized). Reembolso/chargeback remove a
 * liberação; na assinatura, o acesso só sai no access_closed (fim do período pago).
 */
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Formato real da Ticto v2 (o mesmo do App UF): status "authorized" para venda
 * paga, "refunded"/"chargeback" para estorno; a oferta principal vem em
 * item.offer_code e cada order bump em bumps[].offer_code; o token vem no corpo.
 * Uma compra com bumps libera todos os produtos dela.
 */
function findOfferCodes(body: Obj): string[] {
  const codes: string[] = [];
  const push = (c: unknown) => { if (typeof c === 'string' && TICTO_OFFER_MAP[c] && !codes.includes(c)) codes.push(c); };
  const item = isObj(body.item) ? body.item : {};
  push(item.offer_code);
  if (Array.isArray(body.bumps)) for (const b of body.bumps) if (isObj(b)) push(b.offer_code);
  // Formatos antigos / de teste.
  for (const c of [
    body.offer_code, body.offer_id, body.product_code, body.product_id, item.code,
    isObj(body.offer) ? body.offer.code : undefined, isObj(body.offer) ? body.offer.id : undefined,
  ]) push(c);
  if (codes.length) return codes;
  // Último recurso: varre o JSON em busca de um código conhecido.
  const raw = JSON.stringify(body);
  for (const code of Object.keys(TICTO_OFFER_MAP)) if (raw.includes(code)) push(code);
  return codes;
}

const GRANT = new Set(['authorized', 'extended', 'uncanceled', 'approved', 'paid', 'pago', 'aprovado']);
// access_closed: a assinatura (Comunidade) acabou de vez, depois do período pago.
const REVOKE = new Set(['refunded', 'chargeback', 'access_closed', 'reembolso', 'estorno']);

export async function POST(req: NextRequest) {
  let body: Obj = {};
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'json inválido' }, { status: 400 }); }

  // Segredo: a Ticto manda o token no corpo; cabeçalho fica aceito para teste manual.
  const secret = process.env.TICTO_WEBHOOK_SECRET;
  const sent = (typeof body.token === 'string' ? body.token : '') || req.headers.get('x-ticto-signature') || req.headers.get('x-webhook-secret') || '';
  if (secret && sent !== secret) {
    return NextResponse.json({ error: 'assinatura inválida' }, { status: 401 });
  }

  const customer = isObj(body.customer) ? body.customer : isObj(body.buyer) ? body.buyer : {};
  const email = String((customer.email as string) || (body.email as string) || '').trim().toLowerCase();
  const status = String((body.status as string) || (body.event as string) || (body.payment_status as string) || '').toLowerCase();
  const offerCodes = findOfferCodes(body);
  const productIds = [...new Set(offerCodes.map((c) => TICTO_OFFER_MAP[c]))];

  // Cancelamento de assinatura, pix/boleto pendente etc. não mudam nada.
  const refunded = REVOKE.has(status);
  const approved = GRANT.has(status);
  if (!email || (!approved && !refunded) || !productIds.length) {
    return NextResponse.json({ ok: true, ignored: true, status, email: Boolean(email), offerCodes, productIds });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) return NextResponse.json({ error: 'supabase não configurado no servidor' }, { status: 500 });

  const admin = createClient(url, service);
  const { data: users } = await admin.auth.admin.listUsers({ perPage: 1000 });
  const user = users?.users.find((u) => u.email?.toLowerCase() === email);

  // Comprador ainda sem conta: registra a compra pendente para liberar
  // quando a conta for criada (ver tabela pending_purchases no schema.sql).
  if (!user) {
    let convite = 'nao enviado';
    if (approved) {
      for (const productId of productIds) {
        await admin.from('pending_purchases').insert({ email, product_id: productId, source: 'ticto_webhook', payload: body });
      }
      // E-mail de acesso: convite do Supabase com link que entra direto (sem criar senha).
      // A compra continua em pending_purchases e é resgatada na volta do link (/entrar).
      const nome = typeof customer.name === 'string' ? customer.name : '';
      const { error: invErr } = await admin.auth.admin.inviteUserByEmail(email, {
        redirectTo: `${req.nextUrl.origin}/entrar`,
        data: nome ? { full_name: nome } : undefined,
      });
      convite = invErr ? `erro: ${invErr.message}` : 'enviado';
    }
    return NextResponse.json({ ok: true, pending: 'usuario ainda sem conta', convite, productIds });
  }

  const { data: profile } = await admin.from('profiles').select('has_access, access_source').eq('id', user.id).single();

  if (refunded) {
    for (const productId of productIds) {
      await admin.from('user_products').delete().eq('user_id', user.id).eq('product_id', productId);
    }
    const { count } = await admin.from('user_products').select('product_id', { count: 'exact', head: true }).eq('user_id', user.id);
    if (productIds.includes('ritual-desliga')) {
      // Sem o Ritual: se ainda tem outro programa, continua entrando, mas sem o Ritual.
      await admin.from('profiles').update(count ? { access_source: 'produto' } : { has_access: false }).eq('id', user.id);
    } else if (!count && profile?.access_source === 'produto') {
      await admin.from('profiles').update({ has_access: false }).eq('id', user.id);
    }
    return NextResponse.json({ ok: true, revoked: true, productIds });
  }

  // Toda compra entra em user_products (o Ritual também, desde os programas novos).
  for (const productId of productIds) {
    const { error: prodErr } = await admin.from('user_products').upsert({
      user_id: user.id, product_id: productId, source: 'ticto_webhook',
    });
    if (prodErr) return NextResponse.json({ error: prodErr.message }, { status: 500 });
  }

  // Qualquer compra abre a área. access_source 'produto' marca quem entrou
  // por um programa novo, para o app não liberar o Ritual de brinde
  // (quem tem has_access antigo sem essa marca é comprador do Ritual).
  if (productIds.includes('ritual-desliga')) {
    const { error } = await admin.from('profiles').upsert({
      id: user.id, email: user.email, has_access: true, access_source: 'ticto_webhook',
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  } else if (!profile?.has_access) {
    const { error } = await admin.from('profiles').upsert({
      id: user.id, email: user.email, has_access: true, access_source: 'produto',
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true, released: true, productIds });
}
