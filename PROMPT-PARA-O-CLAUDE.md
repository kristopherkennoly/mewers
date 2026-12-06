# Prompt para o Claude — Área de membros Ritual Desliga (ecossistema, não ebook)

Copie e cole este prompt no Claude, com o código da pasta `ritual-desliga-area-membros/` junto.

---

Crie / atualize uma área de membros externa própria em Next.js 14 (App Router) + Supabase, pronta para deploy na Vercel. Produto: Ritual Desliga — programa guiado de 7 noites para dormir profundo e acordar com energia, R$ 27, venda pela Ticto, checkout https://payment.ticto.app/O7FEDD8C4

REGRA CENTRAL: nunca apresentar como ebook, PDF solto ou livro digital, em nenhuma tela. É uma solução / programa em área de membros, com o guia escrito dentro da área. Não usar a palavra ebook na interface.

MODELO A SEGUIR: anúncio HuskyApp com Matheus Bressan, ID 1858462102203894, vídeo 0:42, "Como vender mais Order Bump e Upsell". Os 5 passos do vídeo:
1. Tirar o produto da área de membros padrão e colocar em formato de aplicativo.
2. Encher o app de Order Bump e Upsell bloqueados com cadeado; clique leva direto ao checkout, comprou libera na hora.
3. Comunidade dentro do app com depoimentos de quem comprou os upsells e teve resultado.
4. Promoções relâmpago no feed do app.
5. Notificações push direto na tela do celular do cliente.

O QUE A ÁREA TEM QUE TER:
- Login por e-mail/senha com Supabase Auth. Acesso liberado só após compra, via webhook da Ticto em /api/webhooks/ticto que marca profiles.has_access.
- Dashboard com progresso das 7 noites, próxima noite, checklist e tabela de sono (horas, qualidade 1-5, energia ao acordar), salvo no Supabase com RLS.
- Módulos: Comece Aqui (como usar em 10 min por noite), Noite 1 a 7, cada uma com guia escrito, player de áudio guiado de 5 min (roteiros em lib/content.ts), checklist da noite.
- FEED dentro do app, parte central: promoções relâmpago, avisos e posts da comunidade, igual ao HuskyApp.
- ECOSSISTEMA COM CADEADO, na /area, seção "Desbloqueie":
  - Pack 7 Chás da Noite — R$ 7 — https://payment.ticto.app/O4E8FB81B
  - Pack Blends da Noite — R$ 14 — https://payment.ticto.app/O099B8DDD
  - Rotina 21 Dias — Sono + Energia + Foco — R$ 97 (de R$ 197) — https://payment.ticto.app/OEEF04991
  Cada card com cadeado, preço e botão "Desbloquear" para o checkout. Quando comprado, liberar na área.
- NÃO incluir Foliken agora. Só Ritual Desliga e os 3 produtos acima.
- Design noturno, calmo, premium, mobile-first, em português, sem promessa de cura de insônia.
- Supabase: tabelas profiles (has_access), progress, access_codes, com RLS, trigger de criação de perfil, bucket privado audios.
- .env.example com todas as variáveis, sem credencial inventada. README com deploy na Vercel e no Supabase, webhook da Ticto e teste local.
- Rodar npm run build no final e reportar o que mudou e o que falta (contas, áudios, compra-teste, domínio).
