# Prompt para o Claude — Redesenhar o visual do Mewers

Copie e cole este prompt no Claude, com o código da pasta `ritual-desliga-area-membros/` (repositório https://github.com/kristopherkennoly/mewers, branch main).

## O que é
Mewers é uma área de membros em formato de app, comunidade-ecossistema de produtos. Primeiro produto: Ritual Desliga — programa guiado de 7 noites para dormir profundo e acordar com energia, R$ 27, checkout Ticto O7FEDD8C4.

Stack: Next.js 14 App Router + Supabase (Auth + Postgres + Storage), deploy na Vercel em https://mewers.vercel.app/.

## O problema
A tela de entrada atual é escura e simples demais, sem cara de app. O usuário achou feia. Quero um visual de app moderno, no modelo do vídeo HuskyApp / Matheus Bressan (Ads Library ID 1858462102203894): formato de app, feed central, produtos com cadeado, desbloqueio direto ao checkout.

## O que fazer
Redesenhe home (/), login, cadastro, dashboard (/area), feed (/area/feed), noite (/area/noite/[id]), bônus, blends e rotina-21: visual de app mobile-first, navegação inferior fixa (Início, Feed, Desbloqueie, Perfil), cards arredondados, hierarquia clara, botões grandes, paleta noite/calma premium com dourado como acento.

## Manter tudo
- Funcionalidade e conteúdo: progresso das 7 noites, guia, áudio, checklist, tabela de sono, feed com promoção relâmpago, seção Desbloqueie com cadeado.
- Preços e checkouts, sem inventar nada: Ritual Desliga R$ 27 (O7FEDD8C4), Pack 7 Chás da Noite R$ 7 (O4E8FB81B), Pack Blends da Noite R$ 14 (O099B8DDD — card desativado com aviso de checkout indisponível sem PDF), Rotina 21 Dias R$ 97 (OEEF04991).
- Nunca usar "ebook", "PDF solto" ou "livro digital" em nenhuma tela visível.
- Nada de Foliken nesta área.
- Nada de depoimentos fictícios de clientes — posts iniciais do feed são da equipe, marcados como tal.

## Entrega
Edite o código, rode `npm run build` e reporte se passou, quais arquivos mudaram e o que mudou visualmente em cada tela. Não publique nada.
