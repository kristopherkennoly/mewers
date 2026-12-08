# Mewers · Plano de campanhas (teste de criativo)

Gerado por `campanhas/gerar.py` a partir de `criativos-v2/<front>/LEIA.md` (briefing `low-ticket-ecossistema/BRIEFING-CRIATIVOS-V2.md`). Segue `low-ticket-ecossistema/ESTRATEGIA-CAMPANHAS.md` v1 (07/12/2026).

> **Nada sobe na Meta sem o OK do Kris neste chat.** Quando liberar, tudo é criado **PAUSADO** e só ativa depois do checklist abaixo.

**Trocar um criativo:** edite `criativo_id` em `campanhas/estrutura.csv` (vale ID v2, como FS-V03, ou v1, como FS-E01) e rode `python3 campanhas/gerar.py`. Plano, URLs e planilha se refazem sozinhos.

## Resumo

**Foco do teste: só o Faceskin.** T-6 e Ritual ficam para depois (o gerador volta a incluí-los quando entrarem em `ATIVOS`).

| Produto | Oferta Ticto | Preço | Conjuntos | Orçamento/dia (cheio) | Lote 1 (5 prontos) | 5 dias (cheio) |
|---|---|---|---|---|---|---|
| Faceskin — 4 Camadas | O23381BD8 | R$ 27 | 10 | R$ 300 | R$ 150/dia | R$ 1.500 |
**Lote enxuto: 5 conjuntos × R$ 30/dia = R$ 150/dia** (R$ 750 em 5 dias). Sobem C01–C05 (as 3 estáticas "número + resultado + preço" e os 2 vídeos de rolagem do app. prioridade do briefing). Os outros 5 ficam de **reserva**: quando um conjunto for cortado. o próximo da reserva entra no lugar dele (os 2 UGC só depois de gravados).

Cada estática v2 pode subir como carrossel de 2 quadros: a v2 abre e a arte v1 indicada no LEIA (**2º quadro**) vem atrás. A folha de venda v1 não abre anúncio.

**Ticket médio:** os checkouts ainda não têm bump configurado (PLANO-TICTO.md §0), então ticket médio = **R$ 27**. Quando o checkout do Ritual tiver os bumps (7 Chás + Blends), recalcular o CPA máximo.

## Regras de corte (por conjunto, valem para os 3)

| Situação | Ação |
|---|---|
| Gastou **R$ 27** (1× o preço) sem nenhum InitiateCheckout | desliga |
| Gastou **R$ 54** (2× o preço) sem venda | desliga |
| CPA ≤ **R$ 27** (ticket médio) | mantém |
| Dia 5: ROAS > 2,5 ou CPA abaixo do ticket médio | **vencedor** (meta: 4 por produto) → Fase 2 |

Fase 2 (escala): 1 campanha CBO por produto com os vencedores, começando em R$ 300/dia e subindo 20–30% a cada 48 h enquanto o ROAS ficar acima de 2 (teto R$ 1.000/dia). Toda semana entram 5 variações dos vencedores (gancho novo, mesma estrutura).

---

## Faceskin — 4 Camadas

### Campanha

| Campo | Valor |
|---|---|
| Nome | `[MEWERS] [FACESKIN] TESTE ABO 1-1-1 \| 2026-12` |
| Objetivo | Vendas |
| Evento | Purchase (pixel na página + CAPI da Ticto) |
| Orçamento | ABO, R$ 30/dia por conjunto · lote enxuto de 5 conjuntos = R$ 150/dia |
| Datas | D1 = dia em que o Kris liberar; teste de 5 dias (D1–D5); leitura dos vencedores no fim do D5 |
| Página | https://mewers.vercel.app/p/faceskin → checkout Ticto O23381BD8 |
| Público (todos os conjuntos) | Brasil · Advantage+ público, sem interesse · 18-34 M (sugestão) · Advantage+ posicionamento |

### Conjuntos (1 anúncio cada)

| # | Conjunto | R$/dia | Criativo | Ângulo | Anúncio | Arquivo | Título |
|---|---|---|---|---|---|---|---|
| 1 | `[FACESKIN] C01 aberto 18-34 M` | 30 | **FS-V01** | 21 dias, 1 check por dia | `[FACESKIN]-V01-estatica1` | criativos-v2/faceskin/FS-V01-21-dias-1-check.jpg | 21 dias, 1 check por dia, R$ 27 |
| 2 | `[FACESKIN] C02 aberto 18-34 M` | 30 | **FS-V02** | 5 a 15 min por dia, sem academia | `[FACESKIN]-V02-estatica2` | criativos-v2/faceskin/FS-V02-15-min-sem-academia.jpg | 5 a 15 min por dia, 21 dias, R$ 27 |
| 3 | `[FACESKIN] C03 aberto 18-34 M` | 30 | **FS-V03** | Face + queixo + postura: 21 dias | `[FACESKIN]-V03-estatica3` | criativos-v2/faceskin/FS-V03-face-queixo-postura.jpg | Face + queixo + postura: 21 dias, R$ 27 |
| 4 | `[FACESKIN] C04 aberto 18-34 M` | 30 | **FS-V04** | Frase-crônica + rolagem do programa | `[FACESKIN]-V04-rolagem1` | criativos-v2/faceskin/FS-V04-rolagem-4-camadas.mp4 | 4 camadas, 21 dias, R$ 27 |
| 5 | `[FACESKIN] C05 aberto 18-34 M` | 30 | **FS-V05** | 5 a 15 min por dia, rolagem das etapas | `[FACESKIN]-V05-rolagem2` | criativos-v2/faceskin/FS-V05-rolagem-15-min.mp4 | 5 a 15 min por dia, R$ 27 |
| 6 | `[FACESKIN] C06 aberto 18-34 M` | 30 | **FS-V06** | Veja o Dia 1 de graça | `[FACESKIN]-V06-dia1` | criativos-v2/faceskin/FS-V06-dia-1-gratis.mp4 | O Dia 1 é grátis. Os outros 20, R$ 27. |
| 7 | `[FACESKIN] C07 aberto 18-34 M` | 30 | **FS-V09** | Carrossel "Por dentro do Faceskin" | `[FACESKIN]-V09-carrossel` | criativos-v2/faceskin/FS-V09-carrossel/01–06.jpg | 21 dias, 1 check por dia, R$ 27 |
| 8 | `[FACESKIN] C08 aberto 18-34 M` | 30 | **FS-V10** | Variação da V01 com outra dor | `[FACESKIN]-V10-outrador` | criativos-v2/faceskin/FS-V10-50-videos-de-mewing.jpg | Chega de vídeo solto: 21 dias, R$ 27 |
| 9 | `[FACESKIN] C09 aberto 18-34 M` | 30 | **FS-V07** | UGC "Testa isso de lado no espelho" | `[FACESKIN]-V07-ugc1` | criativos-v2/faceskin/FS-V07-ugc-teste-de-lado.md | Testa isso de lado no espelho |
| 10 | `[FACESKIN] C10 aberto 18-34 M` | 30 | **FS-V08** | UGC "Mewing muda o osso?" | `[FACESKIN]-V08-ugc2` | criativos-v2/faceskin/FS-V08-ugc-muda-o-osso.md | Não muda o osso. Muda o que está por cima. |

### Texto principal e URL de cada anúncio

**FS-V01 · 21 dias, 1 check por dia** — título: *21 dias, 1 check por dia, R$ 27*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V01`

> 21 dias. Um check por dia. R$ 27.
> O Faceskin tira uma camada por vez: postura, inchaço, gordura e ângulo. Cada dia abre no app com o que fazer e um check para marcar no fim.
> Começa hoje, no Dia 0, com foto e medida.

**FS-V02 · 5 a 15 min por dia, sem academia** — título: *5 a 15 min por dia, 21 dias, R$ 27*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V02`

> 5 a 15 minutos por dia, durante 21 dias, sem academia.
> É o tempo de cada etapa do Faceskin: a língua no lugar com alarme, o pescoço fora do celular, o sal escondido, o prato na mão, a barba e a foto a favor.
> R$ 27, abre na hora no app da Mewers.

**FS-V03 · Face + queixo + postura: 21 dias** — título: *Face + queixo + postura: 21 dias, R$ 27*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V03`

> Face + queixo + postura: 21 dias por R$ 27.
> Dias 1 a 7: postura. Dias 8 a 10: inchaço. Dias 11 a 14: gordura. Dias 15 a 20: ângulo. No Dia 21 você compara com a foto do Dia 0, na mesma luz.
> Tudo no app, um dia por vez.

**FS-V04 · Frase-crônica + rolagem do programa** — título: *4 camadas, 21 dias, R$ 27*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V04`

> Treino, dieta, cardio. A foto de perfil continua igual.
> Porque por cima do maxilar tem 4 camadas: postura, inchaço, gordura e ângulo. O Faceskin trabalha uma por vez, em 21 dias, com um check por dia.
> R$ 27, acesso na hora.

**FS-V05 · 5 a 15 min por dia, rolagem das etapas** — título: *5 a 15 min por dia, R$ 27*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V05`

> Face, queixo e postura em 5 a 15 minutos por dia.
> São 9 etapas, do Dia 0 ao Dia 21, cada uma com o passo a passo e um checklist. Sem academia, no celular.
> R$ 27.

**FS-V06 · Veja o Dia 1 de graça** — título: *O Dia 1 é grátis. Os outros 20, R$ 27.*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V06`

> Esse é o Dia 1 do Faceskin, inteiro, de graça:
> 1. Diga "N" e repare onde a ponta da língua encosta. Agora suba o meio e o fundo também: a língua inteira no céu da boca.
> 2. Lábios fechados, dentes encostando leve, respiração pelo nariz.
> 3. Alarme de hora em hora, das 9h às 21h. Tocou, confere a língua.
> Os outros 20 dias (inchaço, gordura e ângulo) estão no app. R$ 27.

**FS-V09 · Carrossel "Por dentro do Faceskin"** — título: *21 dias, 1 check por dia, R$ 27*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V09`

> 21 dias, 4 camadas, 1 check por dia. Arrasta para ver o Faceskin por dentro, tela por tela.
> Dia 0: foto e medida. Dias 1 a 7: língua e pescoço. Dias 8 a 20: inchaço, gordura e ângulo. Dia 21: compara.
> R$ 27, abre na hora no app.

**FS-V10 · Variação da V01 com outra dor** — título: *Chega de vídeo solto: 21 dias, R$ 27*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V10`

> Viu 50 vídeos de mewing e ainda não sabe se está fazendo certo?
> No Faceskin cada dia abre com o que fazer, na ordem, e um check para marcar. 21 dias, uma camada por vez: postura, inchaço, gordura e ângulo.
> R$ 27, acesso na hora.

**FS-V07 · UGC "Testa isso de lado no espelho"** — título: *Testa isso de lado no espelho*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V07`

> Testa isso de lado no espelho agora: fala "N", repara na ponta da língua e sobe o resto dela para o céu da boca.
> Esse é o Dia 1 do Faceskin. Depois vêm o inchaço, a gordura e o ângulo, uma camada por vez, em 21 dias.
> R$ 27.

**FS-V08 · UGC "Mewing muda o osso?"** — título: *Não muda o osso. Muda o que está por cima.*  
URL: `https://mewers.vercel.app/p/faceskin?utm_source=meta&utm_medium=cpc&utm_campaign=mewers-faceskin-teste&utm_content=FS-V08`

> Mewing muda o osso? Em adulto, não.
> O que dá para mexer é o que está por cima: postura, inchaço, gordura e ângulo. O Faceskin trabalha uma camada por vez, de 5 a 15 minutos por dia, com foto e medida no Dia 0 e no Dia 21.
> 21 dias, R$ 27.

### Ordem de subida

1. **Lote 1, sobe já:** C01 V01 21 dias, 1 check por dia · C02 V02 5 a 15 min por dia, sem academia · C03 V03 Face + queixo + postura: 21 dias · C04 V04 Frase-crônica + rolagem do programa · C05 V05 5 a 15 min por dia, rolagem das etapas.
2. **Reserva, na ordem (entra quando um conjunto for cortado):** C06 V06 Veja o Dia 1 de graça · C07 V09 Carrossel "Por dentro do Faceskin" · C08 V10 Variação da V01 com outra dor · C09 V07 UGC "Testa isso de lado no espelho" · C10 V08 UGC "Mewing muda o osso?".
3. Os 2 UGC da reserva só entram depois de gravados.

---

## Checklist de pré-subida (tudo marcado antes de ativar)

- [ ] **Pixel da Meta nas páginas /p/*** — o código está pronto (`components/Rastreio.tsx`, local, sem deploy): lê `NEXT_PUBLIC_META_PIXEL_ID`, dispara PageView ao abrir e InitiateCheckout no clique do botão. **Falta o ID do pixel do Kris** na Vercel e o deploy.
- [ ] **UTM até a venda:** as páginas repassam `utm_*` e `fbclid` para o link do checkout da Ticto (mesmo componente). Conferir numa compra de teste que a venda aparece com `utm_content` = ID do anúncio.
- [ ] **Purchase chegando da Ticto** (integração Meta/CAPI no painel da Ticto, na oferta do Faceskin, O23381BD8) e testado com uma compra de teste no Gerenciador de Eventos.
- [ ] **12x liberado no painel da Ticto** na oferta do Faceskin (as páginas dizem "12x de R$ 2,79"; hoje o checkout mostra 5x).
- [ ] **Taxa de R$ 2,49** decidida pelo Kris (a página não cita taxa).
- [ ] **Domínio publicado:** página /p/faceskin no ar em https://mewers.vercel.app (hoje só local) e domínio verificado no Business Manager.
- [ ] **Página aprovada** pelo Kris (/p/faceskin).
- [ ] **Criativos v2 aprovados** pelo Kris (`criativos-v2/<front>/folha-v2.jpg`), `estrutura.csv` conferido e `gerar.py` rodado.
- [ ] Tudo criado **PAUSADO**, nomes conferidos com a nomenclatura, UTM conferida em cada anúncio.

## Acompanhamento diário

`campanhas/acompanhamento.csv`: uma linha por conjunto por dia (D1–D5 × 30 conjuntos), com gasto, impressões, CPM, cliques no link, CTR, IC, compras, receita, CPA, ROAS, os dois limites de corte em reais, status e decisão. Fórmulas para quem abrir no Sheets: CPM = gasto/impressões×1000 · CTR = cliques/impressões · CPA = gasto/compras · ROAS = receita/gasto. As linhas dos UGC (lote 2) começam como "aguardando".

`campanhas/estrutura.csv`: a estrutura completa (conjunto, criativo, arquivo, título, texto, URL), pronta para colar no Gerenciador quando liberar.
