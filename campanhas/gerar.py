# Gera PLANO-CAMPANHAS.md, estrutura.csv e acompanhamento.csv a partir de
# criativos-v2/<front>/LEIA.md (os v1 de criativos/<front>/ continuam valendo como troca). Para trocar um criativo: edite a coluna criativo_id
# (ou o arquivo) em estrutura.csv e rode de novo:  python3 campanhas/gerar.py
import csv, os, re

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, 'campanhas')
PRECO = 27.0
ORC = 30  # R$/dia por conjunto
PUBLICO = 'Brasil · Advantage+ público, sem interesse · 18-34 M (sugestão) · Advantage+ posicionamento'

FRONTS = [
    dict(pasta='faceskin', pre='FS', nome='FACESKIN', titulo='Faceskin — 4 Camadas', slug='faceskin',
         oferta='O23381BD8', utm='mewers-faceskin-teste'),
    dict(pasta='t6', pre='T6', nome='T-6', titulo='Protocolo T-6', slug='t6',
         oferta='O2DF24EF7', utm='mewers-t6-teste'),
    dict(pasta='ritual-desliga', pre='RD', nome='RITUAL', titulo='Ritual Desliga', slug='ritual-desliga',
         oferta='O7FEDD8C4', utm='mewers-ritual-desliga-teste'),
]
VERSAO = 'v2'
# Foco do teste (Orchestrador, 07/12): só o Faceskin, 1 campanha, lote enxuto de 5 conjuntos (R$ 150/dia).
ATIVOS = ['faceskin']
N_LOTE = 5
# Ordem do briefing v2 (BRIEFING-CRIATIVOS-V2.md). V07 e V08 são roteiros UGC: só sobem depois de gravados.
ORDEM = ['V01', 'V02', 'V03', 'V04', 'V05', 'V06', 'V09', 'V10', 'V07', 'V08']
GRAVAR = {'V07', 'V08'}
CURTO = {'V01': 'estatica1', 'V02': 'estatica2', 'V03': 'estatica3', 'V04': 'rolagem1', 'V05': 'rolagem2',
         'V06': 'dia1', 'V07': 'ugc1', 'V08': 'ugc2', 'V09': 'carrossel', 'V10': 'outrador',
         'E01': 'dor', 'E02': 'numeros', 'E03': 'naoevoce', 'E04': 'telaapp', 'E05': 'preco'}


def ler_leia(f, dirc='criativos-v2'):
    caminho = os.path.join(RAIZ, dirc, f['pasta'], 'LEIA.md')
    if not os.path.exists(caminho):
        return {}
    txt = open(caminho, encoding='utf-8').read()
    arquivos = {}
    for m in re.finditer(r'^\|\s*\**(\w\w-[ERV]\d\d)\**\s*\|(.*)$', txt, re.M):
        a = re.findall(r'`([^`]+)`', m.group(2))
        if a:
            arquivos[m.group(1)] = a[-1]
    out = {}
    for bloco in re.split(r'\n## ', txt)[1:]:
        m = re.match(r'(\w\w-[ERV]\d\d)\s*[·—-]\s*(.+)', bloco)
        if not m:
            continue
        cid, angulo = m.group(1), m.group(2).split(' (')[0].strip()
        tp = re.search(r'\*\*Texto principal:\*\*\s*\n?(.*?)\n\*\*(?:Título|Titulo):\*\*', bloco, re.S)
        ti = re.search(r'\*\*Título:\*\* (.+)', bloco)
        out[cid] = dict(id=cid, angulo=angulo, texto=tp.group(1).strip() if tp else '',
                        titulo=ti.group(1).strip() if ti else '',
                        arquivo=f"{dirc}/{f['pasta']}/{arquivos[cid]}" if cid in arquivos else f'{dirc}/{f["pasta"]}/LEIA.md')
    return out


def url(f, cid):
    return (f"https://mewers.vercel.app/p/{f['slug']}?utm_source=meta&utm_medium=cpc"
            f"&utm_campaign={f['utm']}&utm_content={cid}")


# 1) estrutura.csv: fonte da verdade da troca de criativo (se já existir, respeita a coluna criativo_id)
est_path = os.path.join(SAIDA, 'estrutura.csv')
escolhido = {}
if os.path.exists(est_path):
    for r in csv.DictReader(open(est_path, encoding='utf-8')):
        if r.get('versao') == VERSAO:  # estrutura de antes do v2 é descartada
            escolhido[(r['produto'], r['conjunto'])] = r['criativo_id']

FRONTS = [f for f in FRONTS if f['pasta'] in ATIVOS]
linhas = []
for f in FRONTS:
    cr = {**ler_leia(f, 'criativos'), **ler_leia(f)}
    for i, slot in enumerate(ORDEM, 1):
        conj = f"[{f['nome']}] C{i:02d} aberto 18-34 M"
        cid = escolhido.get((f['titulo'], conj), f"{f['pre']}-{slot}")
        c = cr.get(cid) or dict(angulo='(falta no LEIA)', texto='', titulo='', arquivo='(falta)')
        linhas.append(dict(versao=VERSAO, produto=f['titulo'], ordem=i,
                           lote='1º (sobe já)' if i <= N_LOTE and cid.split('-')[1] not in GRAVAR else ('reserva (UGC: gravar antes)' if cid.split('-')[1] in GRAVAR else 'reserva (entra no lugar de quem for cortado)'),
                           conjunto=conj, orcamento_dia=ORC, criativo_id=cid, angulo=c['angulo'],
                           anuncio=f"[{f['nome']}]-{cid.split('-')[1]}-{CURTO.get(cid.split('-')[1], 'v')}",
                           arquivo=c['arquivo'], titulo=c['titulo'], texto_principal=c['texto'], url=url(f, cid)))
with open(est_path, 'w', newline='', encoding='utf-8') as fh:
    w = csv.DictWriter(fh, fieldnames=list(linhas[0].keys()))
    w.writeheader(); w.writerows(linhas)

# 2) acompanhamento.csv: 5 dias × 30 conjuntos, métricas em branco
cols = ['data', 'dia', 'produto', 'conjunto', 'criativo_id', 'gasto', 'impressoes', 'cpm', 'cliques_link', 'ctr',
        'ic', 'compras', 'receita', 'cpa', 'roas', 'corte_sem_ic_RS', 'corte_sem_venda_RS', 'status', 'decisao']
with open(os.path.join(SAIDA, 'acompanhamento.csv'), 'w', newline='', encoding='utf-8') as fh:
    w = csv.writer(fh); w.writerow(cols)
    for d in range(1, 6):
        for l in linhas:
            w.writerow(['', f'D{d}', l['produto'], l['conjunto'], l['criativo_id']] + [''] * 10 +
                       [f'{PRECO:.0f}', f'{2 * PRECO:.0f}', 'ativo' if l['lote'].startswith('1') else 'aguardando', ''])

# 3) PLANO-CAMPANHAS.md
md = []
A = md.append
A('# Mewers · Plano de campanhas (teste de criativo)\n')
N1 = N_LOTE
NF = len(FRONTS)
A('Gerado por `campanhas/gerar.py` a partir de `criativos-v2/<front>/LEIA.md` (briefing `low-ticket-ecossistema/BRIEFING-CRIATIVOS-V2.md`). Segue `low-ticket-ecossistema/ESTRATEGIA-CAMPANHAS.md` v1 (07/12/2026).\n')
A('> **Nada sobe na Meta sem o OK do Kris neste chat.** Quando liberar, tudo é criado **PAUSADO** e só ativa depois do checklist abaixo.\n')
A('**Trocar um criativo:** edite `criativo_id` em `campanhas/estrutura.csv` (vale ID v2, como FS-V03, ou v1, como FS-E01) e rode `python3 campanhas/gerar.py`. Plano, URLs e planilha se refazem sozinhos.\n')
A('## Resumo\n')
A('**Foco do teste: só o Faceskin.** T-6 e Ritual ficam para depois (o gerador volta a incluí-los quando entrarem em `ATIVOS`).\n')
A(f'| Produto | Oferta Ticto | Preço | Conjuntos | Orçamento/dia (cheio) | Lote 1 ({N1} prontos) | 5 dias (cheio) |')
A('|---|---|---|---|---|---|---|')
for f in FRONTS:
    A(f"| {f['titulo']} | {f['oferta']} | R$ 27 | 10 | R$ {10 * ORC} | R$ {N1 * ORC}/dia | R$ {10 * ORC * 5:,} |".replace(',', '.'))
A(f'**Lote enxuto: {N1} conjuntos × R$ {ORC}/dia = R$ {N1 * ORC}/dia** (R$ {N1 * ORC * 5:,} em 5 dias). Sobem C01–C{N1:02d} (as 3 estáticas "número + resultado + preço" e os 2 vídeos de rolagem do app, prioridade do briefing). Os outros 5 ficam de **reserva**: quando um conjunto for cortado, o próximo da reserva entra no lugar dele (os 2 UGC só depois de gravados).\n'.replace(',', '.'))
A('Cada estática v2 pode subir como carrossel de 2 quadros: a v2 abre e a arte v1 indicada no LEIA (**2º quadro**) vem atrás. A folha de venda v1 não abre anúncio.\n')
A('**Ticket médio:** os checkouts ainda não têm bump configurado (PLANO-TICTO.md §0), então ticket médio = **R$ 27**. Quando o checkout do Ritual tiver os bumps (7 Chás + Blends), recalcular o CPA máximo.\n')
A('## Regras de corte (por conjunto, valem para os 3)\n')
A('| Situação | Ação |')
A('|---|---|')
A(f'| Gastou **R$ {PRECO:.0f}** (1× o preço) sem nenhum InitiateCheckout | desliga |')
A(f'| Gastou **R$ {2 * PRECO:.0f}** (2× o preço) sem venda | desliga |')
A(f'| CPA ≤ **R$ {PRECO:.0f}** (ticket médio) | mantém |')
A('| Dia 5: ROAS > 2,5 ou CPA abaixo do ticket médio | **vencedor** (meta: 4 por produto) → Fase 2 |\n')
A('Fase 2 (escala): 1 campanha CBO por produto com os vencedores, começando em R$ 300/dia e subindo 20–30% a cada 48 h enquanto o ROAS ficar acima de 2 (teto R$ 1.000/dia). Toda semana entram 5 variações dos vencedores (gancho novo, mesma estrutura).\n')

for f in FRONTS:
    L = [l for l in linhas if l['produto'] == f['titulo']]
    A(f"---\n\n## {f['titulo']}\n")
    A('### Campanha\n')
    A('| Campo | Valor |')
    A('|---|---|')
    A(f"| Nome | `[MEWERS] [{f['nome']}] TESTE ABO 1-1-1 \\| 2026-12` |")
    A('| Objetivo | Vendas |')
    A('| Evento | Purchase (pixel na página + CAPI da Ticto) |')
    A(f'| Orçamento | ABO, R$ {ORC}/dia por conjunto · lote enxuto de {N_LOTE} conjuntos = R$ {N_LOTE * ORC}/dia |')
    A('| Datas | D1 = dia em que o Kris liberar; teste de 5 dias (D1–D5); leitura dos vencedores no fim do D5 |')
    A(f"| Página | https://mewers.vercel.app/p/{f['slug']} → checkout Ticto {f['oferta']} |")
    A(f'| Público (todos os conjuntos) | {PUBLICO} |\n')
    A('### Conjuntos (1 anúncio cada)\n')
    A('| # | Conjunto | R$/dia | Criativo | Ângulo | Anúncio | Arquivo | Título |')
    A('|---|---|---|---|---|---|---|---|')
    for l in L:
        A(f"| {l['ordem']} | `{l['conjunto']}` | {l['orcamento_dia']} | **{l['criativo_id']}** | {l['angulo']} | `{l['anuncio']}` | {l['arquivo']} | {l['titulo']} |")
    A('\n### Texto principal e URL de cada anúncio\n')
    for l in L:
        A(f"**{l['criativo_id']} · {l['angulo']}** — título: *{l['titulo']}*  ")
        A(f"URL: `{l['url']}`\n")
        A('> ' + l['texto_principal'].replace('\n', '\n> ') + '\n')
    A('### Ordem de subida\n')
    A('1. **Lote 1, sobe já:** ' + ' · '.join(f"C{l['ordem']:02d} {l['criativo_id'].split('-')[1]} {l['angulo']}" for l in L if l['lote'].startswith('1')) + '.')
    A('2. **Reserva, na ordem (entra quando um conjunto for cortado):** ' + ' · '.join(f"C{l['ordem']:02d} {l['criativo_id'].split('-')[1]} {l['angulo']}" for l in L if not l['lote'].startswith('1')) + '.')
    A('3. Os 2 UGC da reserva só entram depois de gravados.\n')

A('---\n\n## Checklist de pré-subida (tudo marcado antes de ativar)\n')
for item in [
    '**Pixel da Meta nas páginas /p/*** — o código está pronto (`components/Rastreio.tsx`, local, sem deploy): lê `NEXT_PUBLIC_META_PIXEL_ID`, dispara PageView ao abrir e InitiateCheckout no clique do botão. **Falta o ID do pixel do Kris** na Vercel e o deploy.',
    '**UTM até a venda:** as páginas repassam `utm_*` e `fbclid` para o link do checkout da Ticto (mesmo componente). Conferir numa compra de teste que a venda aparece com `utm_content` = ID do anúncio.',
    '**Purchase chegando da Ticto** (integração Meta/CAPI no painel da Ticto, na oferta do Faceskin, O23381BD8) e testado com uma compra de teste no Gerenciador de Eventos.',
    '**12x liberado no painel da Ticto** na oferta do Faceskin (as páginas dizem "12x de R$ 2,79"; hoje o checkout mostra 5x).',
    '**Taxa de R$ 2,49** decidida pelo Kris (a página não cita taxa).',
    '**Domínio publicado:** página /p/faceskin no ar em https://mewers.vercel.app (hoje só local) e domínio verificado no Business Manager.',
    '**Página aprovada** pelo Kris (/p/faceskin).',
    '**Criativos v2 aprovados** pelo Kris (`criativos-v2/<front>/folha-v2.jpg`), `estrutura.csv` conferido e `gerar.py` rodado.',
    'Tudo criado **PAUSADO**, nomes conferidos com a nomenclatura, UTM conferida em cada anúncio.',
]:
    A(f'- [ ] {item}')
A('\n## Acompanhamento diário\n')
A('`campanhas/acompanhamento.csv`: uma linha por conjunto por dia (D1–D5 × 30 conjuntos), com gasto, impressões, CPM, cliques no link, CTR, IC, compras, receita, CPA, ROAS, os dois limites de corte em reais, status e decisão. Fórmulas para quem abrir no Sheets: CPM = gasto/impressões×1000 · CTR = cliques/impressões · CPA = gasto/compras · ROAS = receita/gasto. As linhas dos UGC (lote 2) começam como "aguardando".\n')
A('`campanhas/estrutura.csv`: a estrutura completa (conjunto, criativo, arquivo, título, texto, URL), pronta para colar no Gerenciador quando liberar.')
open(os.path.join(SAIDA, 'PLANO-CAMPANHAS.md'), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
print('ok', len(linhas), 'conjuntos')
