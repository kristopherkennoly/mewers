# Mewers · Ecossistema de venda automática

Análise de 08/12/2026: funil, copy, página, produto e automação.

Fontes:
- código do app (`lib/`, `app/`, `components/`);
- docs em `low-ticket-ecossistema/`;
- Biblioteca de Anúncios da Meta (BR e EUA);
- App Store e guias de checkout.

O que é **fato** traz a fonte. O que é **hipótese** vem marcado e vira teste.

Nada aqui foi publicado, criado na Ticto ou subido na Meta. Toda mudança de preço, oferta, página no ar ou anúncio precisa do OK do Kris.

---

## 0. Em uma tela

**Hoje a Mewers é uma loja de 12 programas com uma porta só e sem máquina em volta.**
- O anúncio leva para a página, a página para o checkout, e a venda termina ali em R$ 27.
- Não há bump nem upsell no Faceskin e no T-6.
- Não há pixel ativo, e-mail, WhatsApp ou push.
- Quem compra antes de ter conta pode ficar **travado no login** (bug, ver 1.1).

**A régua do mercado é outra:**
- Os gringos (Look Max AI, Umax) vendem **scan do rosto → resultado → app com assinatura**.
- Eles sobem **lotes de 10–20 criativos por título, toda semana** (Look Max: 353 anúncios; Maxilla: 54 ativos).
- Em português **ninguém faz isso no nicho de rosto masculino**: a busca "mewing" no BR deu 31 anúncios, quase todos gringos.

**A tese:** a Mewers vira o **"scan do perfil + programa de 21 dias" em português**.
- O sistema monetiza em 5 camadas: porta R$ 27 → bumps → upsell de 1 clique → loja com cadeado dentro do app → assinatura.
- Ele se alimenta sozinho: pixel e CAPI otimizam a compra, e-mail e WhatsApp recuperam e reativam, o app empurra a próxima compra no momento de dopamina, e a fazenda de criativos repõe o anúncio toda semana.

**Meta de economia (hipótese a provar no teste):**
- Ticket médio de R$ 27 → **R$ 38–45** no checkout, e **R$ 55+ em 30 dias** com loja e assinatura.
- Com isso, o CPA de equilíbrio sobe de ~R$ 21 para ~R$ 35–40.
- É essa folga que deixa escalar.

---

## 1. Diagnóstico: onde o dinheiro vaza (por ordem de gravidade)

### 1.1 Cliente pagante pode não conseguir entrar (bloqueador)

**O caminho de quem compra pela página sem ter conta:**
1. Paga na Ticto.
2. Não recebe nada do app: não existe envio de e-mail no código.
3. Precisa achar o app e criar o cadastro.
   - O cadastro grava `has_access:false` e diz "aguarde o e-mail" (`app/cadastro/page.tsx:25-29`).
   - O e-mail nunca chega.
4. No login, `has_access` é conferido **antes** de puxar a compra pendente do e-mail.
   - O login para em "acesso ainda não foi liberado" (`app/login/page.tsx:22-25`) e nunca chega a `/area`.
   - O resgate só roda em `/area` (`lib/acesso.ts:30-36`).

**Resultado:** pagou, não entra, pede reembolso. Nenhum anúncio deve rodar antes de corrigir.

**A correção:**
- O login segue para `/area` e o resgate decide o acesso.
- A Ticto manda para `/obrigada?email=…`, com cadastro em 1 tela já com o e-mail preenchido.
- O e-mail de acesso sai pelo webhook.

### 1.2 Ticket travado em R$ 27
- Faceskin e T-6 não têm checkout com bump nem upsell (`PLANO-TICTO.md:205`; `campanhas/PLANO-CAMPANHAS.md:20`). Só o Ritual tem.
- Não há downsell em nenhum.
- Pela régua dos vídeos de referência, **o front não precisa se pagar; quem paga o CPA é o bump e o upsell**. Hoje o front carrega o CPA sozinho.

### 1.3 Sem sinal para a Meta
- `Rastreio.tsx` está pronto: PageView, InitiateCheckout e UTM até a Ticto. Mas o pixel está **sem ID**.
- O **Purchase** depende da integração CAPI da Ticto, que ainda não está ligada.
- Sem Purchase, a campanha de Vendas otimiza no escuro.
- Não há pixel dentro do app, então não existe público de "comprou Faceskin, não comprou T-6".

### 1.4 Ninguém fala com o cliente depois da compra
- Zero e-mail, zero WhatsApp, zero push (busca no repo).
- Não há recuperação de carrinho nem de Pix.
- Pela régua (HeroSpark), a recuperação de Pix e cartão é o dinheiro mais barato do funil.

### 1.5 O app não vende no pico de dopamina
- Ao concluir um programa, o único botão é "Ver meu programa" (`app/area/p/[id]/[n]/page.tsx:114`).
- O Faceskin cita o Rosto Desinchado e o Jawline Shot no texto, **sem link** (`lib/programas.ts:97,126`).
- A "promoção relâmpago" é fixa, sem prazo (`lib/content.ts:424-435`). Um post ainda vende os Chás a R$ 7, mas o preço atual é R$ 9,90 (`content.ts:485-488`).

### 1.6 A página promete o que o checkout não entrega
- A página diz "12x de R$ 2,79"; o checkout mostra 5x.
- A página do T-6 e a do Ritual repetem a mesma imagem nas 3 legendas de telas (`lib/paginas.ts:169-173, 248-252`).
- Não há mecanismo com **nome próprio** repetido do anúncio ao app.

### 1.7 Criativo abaixo da régua
- O Kris achou o v2 fraco, e a régua explica por quê: o v2 é texto e preço sobre fundo liso.
- Os longevos usam **reenquadramento** ("não é gordura, é ___"), **crônica masculina curta** (Renuva) e **foto realista** (memória "Padrão de criativo low ticket").
- E o volume é de **lote**, não de 10 peças.

---

## 2. A régua do mercado (resumo do estudo)

| Etapa | O melhor do mercado | Mewers hoje |
|---|---|---|
| Anúncio | 10–20 criativos por título, renovação a cada 3–7 dias. Sem "mewing", sem antes/depois. Transformação nomeada ("do inchado ao definido", Erilson, ~284 dias no ar) | 10 peças por produto, nenhuma no ar |
| Gancho | "Não é X, é Y" (Maxilla, Renuva). Crônica do esforço inútil. Preço e combo na headline (TakeClass "Face + Jawline + Posture: $19") | Texto e preço; a crônica aparece só no V04 |
| Entrada | Scan ou quiz → resultado → paywall (Look Max, Umax). No BR: escaneamento grátis (Rosto Firme), "qual seu nível" (Alpha Prime) | Página longa direta |
| Checkout | 2–3 bumps a 20–40% do front; aceite ≥10% no bump e ≥5% no upsell | Sem bump (Faceskin/T-6) |
| Pós-compra | Assinatura semanal ou anual (US$ 1,99–12,99/sem; US$ 19,99–39,99/ano) com teste | Assinatura só na Comunidade (R$ 29,90), sem empurrão |
| Recuperação | 15 min / 24 h / 72 h + WhatsApp no checkout | Nenhuma |
| Lançamento relâmpago | Grupo VIP, 50% off por 24 h (Xô Rugas, ~40 anúncios num dia) | Nenhum |

**Terrenos vazios em português:**
- scan/app de rosto masculino;
- "desligar a mente à noite" para homem (hoje só falam com mulher);
- energia **sem suplemento** (o Doseprimal vende pílula).

---

## 3. A arquitetura do ecossistema

```
 FAZENDA DE CRIATIVOS (lote semanal, 10–20 por porta)
        │  Meta: ABO de teste → CBO dos vencedores · Purchase via CAPI
        ▼
 ┌────────────── PORTA A ──────────────┐   ┌──── PORTA B ────┐
 │ Scan do Perfil (quiz 60 s, grátis)  │   │ Página longa /p/ │  ← hoje
 │ 6 perguntas + foto opcional* → nota │   └────────┬────────┘
 │ e "sua camada principal"            │            │
 └───────────────┬─────────────────────┘            │
                 ▼                                  ▼
       CHECKOUT TICTO (porta R$ 27) + 2 BUMPS + UPSELL 1 CLIQUE → DOWNSELL
                 │                     │
                 │ (não pagou)         └→ recuperação 15 min · 24 h · 72 h (e-mail + WhatsApp)
                 ▼
       /obrigada → cadastro em 1 tela → "É seu." (som + animação) → Dia 0
                 │
                 ▼
       APP: dia a dia com check, sequência, nota do Dia 0 → Dia 21
                 │  momentos de venda: amostra grátis do próximo programa,
                 │  fim de programa (rank-up), dia 7, dia 14
                 ▼
       LOJA COM CADEADO (12 programas, R$ 9,90–97)  →  ASSINATURA Mewers
                 │
                 ▼
       Base própria (e-mail + WhatsApp + push): lançamento relâmpago mensal no grupo VIP
```

\* A foto fica no aparelho. A "nota" é calculada pelas respostas (postura, hábitos, sono, sal, foto de baixo para cima). Sem análise de rosto por IA nesta fase: é mais barato, não cria risco de privacidade e o resultado continua personalizado.

---

## 4. A escada de produtos (usa o que já existe)

**Os bumps saem da própria loja.** Não precisa criar produto novo: só ofertas de checkout. Cada porta ganha os 2 programas da loja mais próximos da promessa dela.

| Porta (R$ 27) | Bump 1 | Bump 2 | Upsell 1 clique | Downsell (recusou o upsell) |
|---|---|---|---|---|
| **Faceskin — 4 Camadas** (O23381BD8) | Rosto Desinchado · R$ 14,90 (OB0EAA80C) | Jawline Shot · R$ 9,90 (OBC03051F) | **Pacote Rosto Completo** = Haircut + Diet of Max + T-6 · R$ 47 *(oferta nova)* | Comunidade Mewers 1º mês · R$ 19,90, depois R$ 29,90 *(oferta nova)* |
| **Protocolo T-6** (O2DF24EF7) | Diet of Max · R$ 14,90 (O14768AD4) | Treino T · R$ 19,90 (OD5B130A3) | Pacote: Faceskin + Ritual · R$ 47 *(nova)* | Comunidade 1º mês · R$ 19,90 |
| **Ritual Desliga** (O7FEDD8C4) | 7 Chás · R$ 9,90 (O4E8FB81B) ✔ já existe | 7 Blends · R$ 14 (O099B8DDD) ✔ | Rotina 21 Dias · R$ 97 (OEEF04991) ✔ | Rotina 21 Dias · R$ 47 *(nova)* |

**Por que o upsell é um pacote, e não um programa só:**
- O TakeClass prova que o "combo de 3 áreas" vende.
- O pacote sobe o valor percebido sem criar conteúdo novo.

**A assinatura (Comunidade, R$ 29,90/mês) é o destino de todo cliente:**
- É ela que transforma a venda de R$ 27 em receita que se repete.
- Inclui Jawline, Haircut e 7 Chás (`lib/content.ts:348`). Proposta: passar a incluir **um programa novo por mês** (o desafio do mês), para ter motivo de ficar.

**Conta do ticket (hipótese, com as taxas de aceite da régua):**

| | Taxa | Valor | Conta |
|---|---|---|---|
| Porta | 100% | R$ 27,00 | 27,00 |
| Bump 1 | 25% | R$ 14,90 | 3,73 |
| Bump 2 | 15% | R$ 9,90 | 1,49 |
| Upsell | 8% | R$ 47,00 | 3,76 |
| Downsell | 5% dos que recusaram | R$ 19,90 | 0,92 |
| **Ticket no checkout** | | | **≈ R$ 36,90** |
| Loja + assinatura em 30 dias (meta) | | | **+ R$ 10–20** |

- Com taxa e imposto de ~20%, o **CPA de equilíbrio** passa de ~R$ 21,60 (só a porta) para **~R$ 29,50 no checkout** e **~R$ 37–45 em 30 dias**.
- Essa folga é o que permite comprar tráfego caro e escalar.

---

## 5. Copy: uma ideia grande por porta, repetida do anúncio ao app

**Regra:** uma promessa por peça; mecanismo com **nome próprio**; prazo = **duração do programa**, nunca resultado no corpo; nada de atributo pessoal de quem lê.

### Faceskin: "As 4 Camadas" (o nome já existe; vira a marca do mecanismo)
- **Reenquadramento** (gancho principal, modelo Maxilla/Renuva): *o maxilar não sumiu: está embaixo de 4 camadas.* Postura da língua, inchaço, gordura e ângulo. Mewing sozinho mexe em uma.
- **Crônicas** (modelo Renuva, voz masculina curta):
  - "Treino, dieta, cardio. A foto de perfil continua igual."
  - "Tirou 11 fotos de lado. Postou a de frente."
  - "Ergueu o queixo na foto. De novo."
- **Scan** (porta A): "Descubra qual das 4 camadas pesa mais no seu perfil: 6 perguntas, 60 segundos."
- **Antes da agulha:** a demanda de clínica é enorme ("maxilar" tem 3.072 anúncios ativos e "papada", 14.338). Ângulo: "o que fazer antes de pagar por harmonização: 21 dias, 5 a 15 min por dia, R$ 27". Sem falar mal de procedimento.
- **Números reais para usar:**
  - 21 dias, 9 etapas, 29 checks;
  - 5–15 min por etapa;
  - 13 conferências da língua por dia (9h–21h);
  - 6 fotos e 2 medidas;
  - 8 mil passos; 7 h de sono.

### T-6: "o protocolo antes do suplemento"
- **Contra a pílula** (terreno do Doseprimal): "Antes de comprar mais um pote: 6 hábitos, 30 dias."
- **Crônicas:**
  - "Café às 7, às 10, às 15. A tarde ainda some."
  - "Acordou cansado depois de 8 horas na cama."
- **Identidade, sem hormônio:** presença e pique no dia. Nada de "T", libido ou músculo.
- **Números:**
  - 6 blocos de 5 dias;
  - 3 treinos de ~50 min por semana;
  - 7–9 h de sono, 8 mil passos;
  - 5 dias de álcool zero.

### Ritual: "desligar, para homem" (terreno vazio)
- **POV:** "23h47. Deitado. Na cabeça, a reunião de amanhã." → "Noite 1: o que eu faço em vez disso".
- **Crônica:** "Deitou às 23h. Respondeu e-mail até 1h40."
- **Números:**
  - 7 noites, 10 min;
  - 30 min sem tela;
  - respiração 4-6;
  - 4 passos por noite.
- **Nunca:** "dormir melhor", insônia ou áudio (o produto não tem).

---

## 6. Página e entrada

### 6.1 Porta A: Scan do Perfil (nova, é o que ninguém faz em português)
- **Rota:** `/scan` dentro do próprio app, mesmo visual e com som.
  - 6 perguntas de toque único: como fica a língua, celular por dia, sono, sal/álcool, de que ângulo costuma tirar foto, o que mais incomoda na foto.
  - Foto de perfil opcional, que fica só no aparelho, só para a pessoa ver a linha guia.
- **Resultado:**
  - "Sua camada nº 1 é **Postura**" + 3 linhas do porquê.
  - O Dia 1 do Faceskin de amostra.
  - Botão "Destravar os 21 dias · R$ 27".
- **Por que funciona:** o anúncio vira "descubra" (curiosidade). A política fica protegida porque a palavra sensível sai do anúncio e entra no quiz. E o resultado personalizado aumenta a conversão do paywall, que é o modelo dos apps gringos.
- O mesmo molde serve para o T-6 ("Teste do seu pique: onde a energia escapa") e para o Ritual ("Que tipo de noite é a sua").
- Já existe um quiz parecido na UF (`uf-quiz`); dá para reaproveitar o motor e o funil de eventos.

### 6.2 Porta B: página longa /p/ (já pronta, só ajustes)
- **Parcelas:** alinhar com o checkout. Ou o Kris libera o 12x na Ticto, ou a página passa a dizer "5x".
- **Mecanismo:** o nome dele aparece no 1º bloco (hoje só aparece no 9º).
- **Prova permitida, no lugar do antes/depois:**
  - perfil ilustrado com a linha traçada;
  - checklist dos 21 dias;
  - a "nota do scan" do Dia 0 e do Dia 21 como dado do app.
- **Telas:** trocar as imagens repetidas das 3 legendas do T-6 e do Ritual.
- **Pixel:** ViewContent ao rolar 50% da página (barato, ajuda a Meta a achar compradores).

---

## 7. Produto e app: o app é o vendedor

Prioridade, do maior impacto ao menor:

1. **Acesso sem atrito** (corrige o 1.1):
   - O login sempre segue para `/area` e o resgate decide.
   - O cadastro acontece dentro do `/obrigada`, com o e-mail da compra preenchido.
   - Link de acesso por e-mail (sem senha), se o Kris quiser.
2. **Próxima compra no pico:**
   - Ao concluir uma etapa ou o programa, antes do botão "ver meu programa", entra uma folha "Próxima camada: Rosto Desinchado, R$ 14,90 · desbloquear", com o checkout dentro do app (CheckoutSheet já existe).
   - Vale a regra "funil com dopamina": som de desbloqueio e animação.
3. **Amostra em todo cadeado:** o Dia 1 de cada programa já abre grátis (`app/area/p/[id]/page.tsx:72-96`). Empurrar isso no feed e no fim de cada programa.
4. **Sequência e nota:**
   - Sequência de dias com check (hoje não existe).
   - A "nota" do scan revisitada no Dia 7, no Dia 14 e no Dia 21. É motivo para voltar e é prova que nasce do uso.
5. **Push no navegador (PWA):**
   - "Hora da língua" de hora em hora nos dias 1–7: é o próprio produto e cria hábito de abrir o app.
   - Lembrete de "dia novo liberado".
6. **Feed vivo:** a promoção relâmpago com prazo real (48 h, com contador) e preços corrigidos.
7. **Assinatura com motivo:**
   - "Desafio do mês" liberado só para quem assina.
   - Tela de cancelamento com oferta de pausa ou desconto (hoje o acesso só sai no `access_closed`).
8. **Robustez:** o webhook busca usuário com `listUsers` limitado a 1.000 contas (`app/api/webhooks/ticto/route.ts:82-83`). Trocar por busca por e-mail antes de escalar.

---

## 8. Automação: a máquina que roda sozinha

### 8.1 Sinais
| Evento | Onde | Estado |
|---|---|---|
| PageView, ViewContent (50%), InitiateCheckout | /p/ e /scan (pixel) | Código pronto; falta o ID do pixel e o ViewContent |
| Lead (terminou o scan) | /scan | A fazer |
| Purchase com valor real (porta + bumps + upsell) | CAPI da Ticto | Ligar no painel da Ticto (Kris) |
| UTM até a venda | link do checkout | ✔ pronto (`Rastreio.tsx`) |
| Compra por produto (para públicos) | webhook → tabela de eventos | A fazer |

### 8.2 Públicos que se montam sozinhos
- Viu 50% da página e não iniciou checkout (7 dias) → remarketing com a folha de venda (o v1 serve aqui).
- Iniciou checkout e não comprou (3 dias) → anúncio de objeção (garantia de 7 dias, "abre na hora").
- Comprou o Faceskin e não comprou o T-6 (30 dias) → anúncio da próxima porta.
- Semelhante de compradores (1%) → quando passar de 100 compras.

### 8.3 Mensagens (e-mail + WhatsApp; ferramenta a escolher pelo Kris)
| Quando | Para quem | Mensagem |
|---|---|---|
| 0 min | Comprou | Acesso: link direto para o `/obrigada` com o e-mail preenchido |
| 15 min · 24 h · 72 h | Pix gerado ou carrinho sem pagar | Lembrete → objeção → última chamada (a Ticto tem recuperação nativa: ligar) |
| D1 | Comprou, não abriu o app | "Seu Dia 0 leva 10 min" |
| D3 | Ativo | Amostra grátis do bump que não levou |
| D7 | Ativo | Fim da camada 1, com oferta da próxima porta a preço de cliente |
| D14 | Parado há 3+ dias | Reengajamento: "faltam X checks" |
| D21 | Concluiu | Rank-up + Comunidade a R$ 19,90 no 1º mês |
| Mensal | Base toda | Lançamento relâmpago de 48 h no grupo VIP (modelo Xô Rugas) |

### 8.4 Fazenda de criativos (o combustível)
- **Lote semanal por porta:** 10 novos.
  - 4 crônicas com foto realista, uma imagem por cena (padrão aprovado);
  - 3 reenquadramentos "não é X, é Y";
  - 2 rolagens do app com dopamina (tela, som, check);
  - 1 "descubra sua camada" levando ao scan.
- **Teste:** ABO 1-1-1, R$ 30 por conjunto. Regras de corte do `PLANO-CAMPANHAS.md`.
- **Vencedor:** vai para o CBO e ganha 5 variações de gancho na semana seguinte.
- Molde aprovado é piso: cada lote modela os longevos da Biblioteca (Erilson, Renuva, Maxilla) e tenta superar.

### 8.5 Painel de controle (uma linha por dia)
- Gasto, CPM, CTR do link, custo por InitiateCheckout e custo por compra.
- Aceite do bump 1 e do bump 2, aceite do upsell.
- Ticket médio, ROAS no D0 e ROAS em 30 dias.
- Assinantes ativos, cancelamentos, receita da loja dentro do app.
- A planilha `campanhas/acompanhamento.csv` vira o esqueleto. Os dados da Ticto podem vir pela API (relatórios de vendas e de origem).

---

## 9. Ordem de execução

**Etapa 0 · Bloqueadores (antes de qualquer real em anúncio)**
- [ ] Corrigir o acesso pós-compra: login, cadastro no /obrigada, e-mail de acesso. *Código: eu.*
- [ ] Definir no painel da Ticto a página de obrigado de cada oferta como `/obrigada`. *Kris.*
- [ ] ID do pixel + CAPI da Ticto ligado + compra de teste no Gerenciador de Eventos. *Kris + eu.*
- [ ] Parcelas: decidir entre liberar o 12x e mudar a página para 5x. Decidir a taxa de R$ 2,49. *Kris.*

**Etapa 1 · Ticket (semana 1)**
- [ ] Checkouts do Faceskin e do T-6 com os 2 bumps da tabela 4 (as ofertas dos bumps já existem). *Kris aprova; os checkouts são criados no painel ou pela API com o OK dele.*
- [ ] Ofertas novas: Pacote R$ 47 e Comunidade 1º mês R$ 19,90. *Decisão de preço: Kris.*
- [ ] Recuperação de carrinho e Pix da Ticto ligada.

**Etapa 2 · Entrada e criativo (semana 2)**
- [ ] `/scan` do Faceskin (quiz de 6 perguntas → resultado → paywall), com pixel Lead.
- [ ] 1º lote de 10 criativos no padrão novo, metade levando à página e metade ao scan. Teste A/B de porta.

**Etapa 3 · Retenção e recorrência (semanas 3–4)**
- [ ] Próxima compra no fim de etapa e de programa; sequência de dias; push "hora da língua".
- [ ] Sequência D0–D21 por e-mail e WhatsApp.
- [ ] Desafio do mês na Comunidade e tela de cancelamento com pausa.

**Etapa 4 · Escala**
- [ ] CBO dos vencedores; T-6 e Ritual entram com o mesmo molde (scan próprio + bumps já definidos).
- [ ] Lançamento relâmpago mensal no grupo VIP.

---

## 10. Decisões que são do Kris

1. **Prioridade:** o Orchestrador colocou a Ceia em 1º e a Mewers parada. Este plano está pronto para quando a Mewers voltar à fila. Ou o Kris prefere já rodar a Etapa 0, que é o bug de acesso e vale para qualquer venda que já aconteça hoje?
2. **Preços novos:** Pacote R$ 47, Comunidade 1º mês R$ 19,90, downsell da Rotina R$ 47.
3. **Parcelas e taxa:** 12x ou 5x; cobrar ou não os R$ 2,49.
4. **Ferramenta de e-mail/WhatsApp** para a sequência (a Ticto cobre a recuperação; o resto precisa de uma ferramenta).
5. **Porta A (scan):** fazer agora ou testar só a página primeiro.
6. **Divergência a resolver:** `low-ticket-ecossistema/PLANO.md:28` (06/12) diz Mewers só no orgânico a R$ 19,90; o plano de campanhas (07/12) diz Faceskin pago a R$ 27.
