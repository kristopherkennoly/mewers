# Ritual Desliga — Área de Membros (externa, própria)

Programa guiado de 7 noites para dormir profundo e acordar com energia.
**Não é um ebook.** É uma solução / programa em área de membros: guia escrito,
áudio guiado, checklist e tabela de sono — tudo dentro da área.

- Preço: **R$ 27** — venda pela Ticto
- Checkout do Ritual Desliga (oferta antiga, tipo ebook): https://payment.ticto.app/OF4CBA146
- **Atenção — oferta nova na Ticto (área de membros, sem a palavra ebook visível):**
  produto P2BC9C34A, oferta O7FEDD8C4, checkout https://payment.ticto.app/O7FEDD8C4
  O portal Mozart dela (https://ritualdesliga.ticto.club) está **incompleto** (só
  Módulo 0 e Noites 1–2, sem áudios) e **não deve ser usado como entrega**.
  Quando esta área externa for ao ar, a venda deve apontar para a oferta
  O7FEDD8C4 e a entrega deve ser esta área — e o produto ebook antigo
  (PD0A7D9C9 / OF4CBA146) deve ser desativado/retirado da venda.
- Order bump: Pack 7 Chás da Noite, **R$ 7** — https://payment.ticto.app/O4E8FB81B
- Upsell dentro da área: Rotina 21 Dias, **R$ 97** (de R$ 197) — https://payment.ticto.app/OEEF04991
- **Ecossistema com cadeado (modelo HuskyApp):** a área não vende um produto
  único. O Ritual Desliga (R$ 27) é a entrada; dentro da área, em
  “Desbloqueie”, a pessoa vê com cadeado: Pack 7 Chás da Noite **R$ 7**
  (O4E8FB81B), Pack Blends da Noite **R$ 14** (O099B8DDD) e Rotina 21 Dias
  **R$ 97** (OEEF04991). Clicar em Desbloquear leva direto ao checkout da
  Ticto; comprou, o webhook libera na área e o cadeado some. **Atenção:**
  o Pack Blends está com o checkout **indisponível** até anexar o PDF na
  Ticto (Tictools > DRM) — o card dele aparece desativado com o aviso.
  O checkout do Pack 7 Chás também foi visto como “indisponível” num
  teste anterior na Ticto — **verifique os dois checkouts antes de
  divulgar**. Só o ecossistema Ritual Desliga — nada de outros produtos
  nesta área por enquanto.
- **Feed do app (parte central, modelo HuskyApp):** rota `/area/feed` e
  prévia no dashboard — promoção relâmpago em destaque (Rotina 21 Dias),
  avisos da equipe e posts da comunidade. Os posts iniciais são da
  equipe, marcados como tal: **não há depoimento falso de cliente** —
  depoimento real só entra quando um membro de verdade postar. Curtidas
  e comentários, por enquanto, ficam só no aparelho de quem interage;
  a comunidade persistida no Supabase é o próximo passo.
- Suporte: kristopherkennoly@gmail.com · WhatsApp (38) 99813-5905

Stack: Next.js 14 (App Router) + Supabase (Auth + Postgres + Storage) — deploy na Vercel.
Nenhuma credencial está neste repositório. Nada foi publicado.

## O que tem dentro

| Rota | O quê |
|---|---|
| `/` | Apresentação do programa + entrada |
| `/login` | Login por e-mail/senha (Supabase Auth) |
| `/cadastro` | Cadastro com código de acesso, ou pendente de liberação manual |
| `/area` | Dashboard: progresso das 7 noites, próxima noite, **feed** (prévia), **Desbloqueie** (ecossistema com cadeado), módulos, bônus |
| `/area/feed` | Feed completo: promoção relâmpago, avisos e comunidade |
| `/area/noite/[id]` | Comece Aqui + Noites 1–7: guia, áudio (roteiro + player), checklist, tabela de sono |
| `/area/bonus` | Guia do Quarto (incluído) + Pack 7 Chás (travado até desbloquear) + status do Pack Blends |
| `/area/blends` | Pack Blends da Noite: página de entrega (conteúdo em preparação) |
| `/area/rotina-21` | Upsell Rotina 21 Dias R$ 97 (mostra “Desbloqueado” quando comprado) |
| `/api/webhooks/ticto` | Webhook que libera o acesso após a compra aprovada na Ticto — por produto (ver §3) |

Supabase: `supabase/schema.sql` — tabelas `profiles` (has_access), `progress`
(noite, checklist, horas de sono, qualidade, energia), `access_codes`,
`user_products` (produtos do ecossistema comprados por usuário — é isso que
tira o cadeado) e `pending_purchases` (compras aprovadas de quem ainda não
criou a conta), com RLS (cada usuário só lê o próprio progresso e os próprios
produtos) e trigger que cria o perfil no cadastro.
Áudios: bucket privado `audios` no Supabase Storage (`audios/noite-1.mp3` … `noite-7.mp3`,
`audios/comece-aqui.mp3`). Enquanto os áudios finais não são gravados, cada noite
traz o roteiro completo do áudio de 5 minutos.

## 1. Criar o projeto no Supabase (conta do Kristopher)

1. https://supabase.com/dashboard > New project (nome `ritual-desliga`, região mais próxima, senha do banco — guarde).
2. SQL Editor > New query > cole `supabase/schema.sql` > Run.
3. Authentication > Providers > Email: deixe **Email** ligado. Em
   Authentication > Sign In / Providers, desligue “Confirm email” se quiser
   login imediato no teste (em produção, deixe ligado).
4. Storage > New bucket: nome `audios`, **Private**. Suba os áudios com os nomes
   exatos de `lib/content.ts` (`audios/noite-1.mp3` etc.).
5. Settings > API: copie `Project URL` e `anon public` — vão para as variáveis
   de ambiente. A `service_role` só vai para o servidor (webhook).

## 2. Deploy na Vercel (conta do Kristopher)

1. Suba este diretório para um repositório Git (GitHub/GitLab) — ou `vercel` na
   pasta, seguindo o assistente.
2. https://vercel.com/new > importe o repositório > Framework: Next.js.
3. Environment Variables (mesmas do `.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (só servidor)
   - `NEXT_PUBLIC_ACCESS_CODE` (código de acesso manual — crie um código seu)
   - `TICTO_WEBHOOK_SECRET` (segredo do webhook — crie um valor seu)
4. Deploy. O domínio será `https://SEU-PROJETO.vercel.app` — troque pelo
   domínio próprio depois, se quiser (ex.: `area.ritualdesliga.com.br`).

## 3. Webhook da Ticto (liberação automática após a compra)

Hoje o fluxo é manual: o comprador cria a conta em `/cadastro` e o acesso fica
pendente até alguém marcar `profiles.has_access = true` no Supabase
(Table Editor > profiles) — ou o comprador usa o código de acesso
(`NEXT_PUBLIC_ACCESS_CODE`).

Para automatizar:
1. Na Ticto (dash.ticto.com.br > Webhooks), crie um webhook apontando para
   `https://SEU-DOMINIO.vercel.app/api/webhooks/ticto`, com o segredo em
   `TICTO_WEBHOOK_SECRET`.
2. Faça uma compra-teste de R$ 27 e confira o payload real que a Ticto envia
   (nomes dos campos de e-mail, de status e do código da oferta). Ajuste
   `app/api/webhooks/ticto/route.ts` se os campos forem diferentes — o handler
   já aceita `email`, `customer.email`, `buyer.email` e status
   `approved/paid/pago/aprovado`, e procura o código da oferta em
   `offer_code`, `offer_id`, `product_code`, `product_id` e no JSON inteiro.
3. **Liberação por produto** (tabela em `lib/content.ts`, `TICTO_OFFER_MAP`):

   | Oferta Ticto | Libera |
   |---|---|
   | O7FEDD8C4 — Ritual Desliga R$ 27 | `profiles.has_access = true` |
   | O4E8FB81B — Pack 7 Chás R$ 7 | `user_products` → `pack-7-chas` |
   | O099B8DDD — Pack Blends R$ 14 | `user_products` → `pack-blends` |
   | OEEF04991 — Rotina 21 Dias R$ 97 | `user_products` → `rotina-21-dias` |

   Se o comprador ainda não criou a conta, o webhook grava em
   `pending_purchases` (e-mail + produto) para liberar quando a conta
   existir — confira essa tabela antes de dizer que alguém “não recebeu”.
4. **Regra importante:** o webhook só libera quando o pagamento está aprovado.
   Reembolso/chargeback/cancelamento remove a liberação (`has_access = false`
   ou apaga a linha de `user_products`).

## 4. Testar localmente

```bash
cd ritual-desliga-area-membros
cp .env.example .env.local   # preencha com as chaves do SEU Supabase
npm install
npm run dev                  # http://localhost:3000
npm run build                # build de produção (testado: passa)
```

Sem as chaves do Supabase, o site abre, mas login/cadastro mostram
“Supabase ainda não configurado” — é o comportamento esperado.

## 5. Antes de vender por esta área

- [ ] Supabase criado e `schema.sql` rodado (inclui `user_products` e `pending_purchases`); bucket `audios` criado
- [ ] Vercel com as 5 variáveis de ambiente; deploy verde
- [ ] Áudios gravados e enviados (ou roteiros revisados)
- [ ] Compra-teste na Ticto (oferta O7FEDD8C4) + webhook testado + login testado
- [ ] Compra-teste de cada desbloqueio (R$ 7, R$ 14, R$ 97) + cadeado sumindo
- [ ] PDF do Pack Blends anexado na Ticto (Tictools > DRM) e checkout O099B8DDD testado — hoje está indisponível; o card fica desativado até lá
- [ ] Checkout do Pack 7 Chás (O4E8FB81B) testado — num teste anterior ele também mostrou “indisponível”; confira antes de divulgar
- [ ] Produto ebook antigo (OF4CBA146) desativado; checkout da venda apontando para O7FEDD8C4
- [ ] E-mail de suporte confirmado na Ticto (kristopherkennoly@gmail.com)

## O que ainda falta (precisa das contas dele)

- Conta Supabase + conta Vercel do Kristopher (não foram criadas aqui — nada
  foi publicado e nenhum dinheiro foi gasto).
- Gravação dos 7 áudios guiados (roteiros prontos em `lib/content.ts`).
- Payload real do webhook da Ticto (só aparece com uma compra/evento real).
- Decisão do domínio final da área.
- Conteúdo da Rotina 21 Dias dentro da área (21 dias guiados — hoje a página
  só vende o acesso e avisa que os módulos estão em preparação) e o guia
  completo do Pack Blends (7 misturas — hoje a página avisa que está em
  preparação, sem inventar receitas).
- Comunidade persistida no Supabase (tabela de posts/curtidas): hoje curtidas
  e comentários do feed ficam só no aparelho de quem interage.
- Promoção relâmpago com prazo real: o `FLASH_PROMO` em `lib/content.ts` é
  um exemplo ativo — defina data de fim e troque o texto antes de anunciar.
