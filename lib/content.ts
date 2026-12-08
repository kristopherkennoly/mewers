import type { Line } from './programas';

// Ritual Desliga — conteúdo do programa (7 noites)
// Linguagem: programa / ritual guiado. Nunca apresentar como arquivo solto.
// Sem promessa de cura de insônia ou de resultado em X dias.
// O guia escrito vive dentro da área; o material em PDF é só um anexo interno.

export type Night = {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  durationMin: number;
  focus: string;
  guide: string[];
  audioScript: string;
  audioFile: string; // caminho no bucket Supabase Storage "audios"
  checklist: string[];
};

export const PROGRAM = {
  name: 'Ritual Desliga',
  tagline: '7 noites para desligar a cabeça, dormir mais profundo e acordar com mais energia.',
  price: 'R$ 27',
  priceNote: 'Acesso à área de membros',
  supportEmail: 'diakmonds@gmail.com',
  supportWhatsapp: 'https://wa.me/5538998135905',
  checkoutUrl: 'https://checkout.ticto.app/O7FEDD8C4',
  rotina21: {
    name: 'Rotina 21 Dias · Relógio Travado',
    price: 'R$ 97',
    oldPrice: 'R$ 197',
    checkoutUrl: 'https://checkout.ticto.app/OEEF04991',
    pitch:
      'Você completou as 7 noites. A Rotina 21 Dias trava o que o Ritual começou: horário fixo de dormir e acordar, cafeína com hora, manhã com luz e um plano para os dias ruins.',
    bullets: [
      '3 fases de 7 dias: Desligar, Regular e Consolidar',
      'Cafeína com horário e manhã com luz natural, sem depender de café',
      'Plano para fim de semana e para o dia fora do trilho',
      'Na mesma área, com checklist e progresso',
    ],
  },
};

// ---------------------------------------------------------------------------
// Ecossistema Ritual Desliga — modelo HuskyApp / Matheus Bressan
// A área não vende um produto único: o Ritual Desliga (R$ 27) é a entrada e,
// dentro da área, a pessoa vê os outros produtos com cadeado. Clicar no
// cadeado (ou no botão Desbloquear) leva direto ao checkout da Ticto.
// NADA de Foliken nesta área — só o ecossistema Ritual Desliga.
// Preços e checkouts abaixo são os da Ticto em 06/12/2026. Não inventar novos.
// ---------------------------------------------------------------------------

export type EcosystemProduct = {
  id: string;
  name: string;
  short: string;
  price: string;
  oldPrice?: string;
  checkoutUrl: string;
  /** Rota interna quando o produto já está desbloqueado para o usuário. */
  unlockedHref: string;
  /** Produto ainda sem entrega liberada na Ticto (ex.: PDF não anexado). */
  unavailable?: boolean;
  unavailableNote?: string;
  tictoOffer: string; // código da oferta na Ticto — usado pelo webhook
  tictoProduct: string; // código do produto na Ticto
  /** Capa desenhada em components/Art.tsx. */
  art: ArtKind;
  /** Selo do método (nome próprio do jeito de resolver). Aparece embaixo do título na loja, no cadeado e na página do produto. */
  metodo?: string;
  /** Etiqueta curta da capa (ex.: "7 receitas"). */
  label: string;
  /** O que vem dentro — aparece na folha de desbloqueio. Só fatos do produto. */
  bullets: string[];
  /** Linha da vitrine (rosto, corpo, sono). */
  line: Line;
};

export type ArtKind = 'comunidade' | 'ritual' | 'cha' | 'blend' | 'rotina' | 'mandibula' | 'testo' | 'selfie' | 'desinchar' | 'corte' | 'treino' | 'prato';

/**
 * Imagens dos produtos, geradas no ChatGPT (ver docs/referencia-huskyapp.md):
 * - COVERS (public/produtos): mockup do produto — capa em pé + celular, com o
 *   título escrito, cada produto com sua cor. Vai na vitrine (4:5), na folha
 *   de desbloqueio e no perfil: é o que faz cada extra parecer um produto.
 * - SCENES (public/capas): foto de clima, marinho + acento vermelho, sem texto.
 *   Vai nos espaços largos (banner, promoção, topo das páginas).
 * Sem imagem aqui, cai no desenho de components/Art.tsx.
 */
export const COVERS: Partial<Record<ArtKind, string>> = {
  comunidade: '/produtos/comunidade.webp',
  ritual: '/produtos/ritual.webp',
  cha: '/produtos/cha.webp',
  blend: '/produtos/blend.webp',
  rotina: '/produtos/rotina.webp',
  mandibula: '/produtos/mandibula.webp',
  testo: '/produtos/testo.webp',
  selfie: '/produtos/selfie.webp',
  desinchar: '/produtos/desinchar.webp',
  corte: '/produtos/corte.webp',
  treino: '/produtos/treino.webp',
  prato: '/produtos/prato.webp',
};
export const SCENES: Partial<Record<ArtKind, string>> = {
  ritual: '/capas/ritual.webp',
  cha: '/capas/cha.webp',
  blend: '/capas/blend.webp',
  rotina: '/capas/rotina.webp',
};

/**
 * Para lançar uma nova oferta de valor baixo: acrescente um item em
 * ECOSYSTEM_PRODUCTS (com checkout e oferta da Ticto reais), inclua a oferta
 * em TICTO_OFFER_MAP e escolha uma capa em `art`. A vitrine, a folha de
 * desbloqueio e o perfil se montam sozinhos a partir desta lista.
 */

export const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    id: 'mandibula-21',
    name: 'Faceskin — 4 Camadas',
    metodo: 'Método das 4 Camadas',
    short: 'O método das 4 camadas que escondem o seu maxilar — gordura, inchaço, postura e ângulo —, tiradas uma por vez em 21 dias.',
    price: 'R$ 27',
    checkoutUrl: 'https://checkout.ticto.app/O23381BD8',
    unlockedHref: '/area/p/mandibula-21',
    tictoOffer: 'O23381BD8',
    tictoProduct: 'P420C3A23',
    art: 'mandibula',
    label: '4 camadas',
    line: 'rosto',
    bullets: [
      'As 4 camadas, uma por bloco, em 21 dias',
      'Língua e cabeça na posição certa, com alarme de hora em hora',
      'Foto e medida de partida para ver no dia 21',
      'Bônus: a rotina de pele que deixa a linha limpa',
    ],
  },
  {
    id: 'angulo-maxilar',
    name: 'Jawline Shot',
    metodo: 'Câmera Primeiro, Pose Depois',
    short: '15 poses que marcam o maxilar em qualquer foto, o ajuste de câmera que vem antes de todas e 2 bônus.',
    price: 'R$ 9,90',
    checkoutUrl: 'https://checkout.ticto.app/OBC03051F',
    unlockedHref: '/area/p/angulo-maxilar',
    tictoOffer: 'OBC03051F',
    tictoProduct: 'PC00D049F',
    art: 'selfie',
    label: '15 poses',
    line: 'rosto',
    bullets: [
      'Ajuste de câmera: lente 2x, distância e luz de lado',
      '15 poses: selfie, perfil, rua, noite, sem camisa',
      'Bônus: a foto de perfil que funciona',
      'Bônus: edição de 2 minutos sem filtro que muda o rosto',
    ],
  },
  {
    id: 'rosto-desinchado',
    name: 'Rosto Desinchado — Sal, Água e Gelo',
    metodo: 'Método Sal, Água e Gelo',
    short: 'O Método Sal, Água e Gelo: as 3 alavancas do rosto seco ao acordar, mais sono, álcool e drenagem, em 7 dias.',
    price: 'R$ 14,90',
    checkoutUrl: 'https://checkout.ticto.app/OB0EAA80C',
    unlockedHref: '/area/p/rosto-desinchado',
    tictoOffer: 'OB0EAA80C',
    tictoProduct: 'P8F780872',
    art: 'desinchar',
    label: '7 dias',
    line: 'rosto',
    bullets: [
      'Um hábito novo por dia, somando',
      'Drenagem de 3 minutos e o frio da manhã',
      'Foto do dia 1 e do dia 7 para comparar',
      'Bônus: o que fazer com a olheira',
    ],
  },
  {
    id: 'corte-certo',
    name: 'Haircut Xtreme · O Corte pelas 4 Medidas do Rosto',
    metodo: 'As 4 Medidas do Rosto',
    short: 'Descubra o formato do seu rosto pelas 4 medidas e chegue no barbeiro com a frase pronta.',
    price: 'R$ 12,90',
    checkoutUrl: 'https://checkout.ticto.app/OA0C75342',
    unlockedHref: '/area/p/corte-certo',
    tictoOffer: 'OA0C75342',
    tictoProduct: 'P3AB9C517',
    art: 'corte',
    label: '6 formatos',
    line: 'rosto',
    bullets: [
      'Os 6 formatos: o que usar e o que evitar',
      'Barba certa para cada formato',
      'Frase pronta para mostrar ao barbeiro',
      'Bônus: o produto certo e a manutenção em casa',
    ],
  },
  {
    id: 'testosterona-30',
    name: 'Protocolo T-6',
    metodo: '6 Hábitos, 1 por Bloco',
    short: 'Os 6 hábitos que estão roubando a sua energia, ajustados um por bloco em 30 dias.',
    price: 'R$ 27',
    checkoutUrl: 'https://checkout.ticto.app/O2DF24EF7',
    unlockedHref: '/area/p/testosterona-30',
    tictoOffer: 'O2DF24EF7',
    tictoProduct: 'PFBBA898A',
    art: 'testo',
    label: '30 dias',
    line: 'corpo',
    bullets: [
      '6 blocos de 5 dias: sono, luz, força, prato, cintura, estresse',
      'Diagnóstico no dia 0 e no dia 30',
      'Sem hormônio, sem remédio, sem suplemento milagroso',
      'Bônus: o exame certo, se precisar',
    ],
  },
  {
    id: 'treino-t',
    name: 'Treino T · 8 Semanas · Método Reserva 2',
    metodo: 'Método Reserva 2',
    short: '3 treinos de força por semana, 8 semanas, com o Método Reserva 2: a carga sobe toda semana, sem treinar até falhar.',
    price: 'R$ 19,90',
    checkoutUrl: 'https://checkout.ticto.app/OD5B130A3',
    unlockedHref: '/area/p/treino-t',
    tictoOffer: 'OD5B130A3',
    tictoProduct: 'P21919F5E',
    art: 'treino',
    label: '8 semanas',
    line: 'corpo',
    bullets: [
      'Treinos A, B e C com séries, repetições e descanso',
      'Progressão de 8 semanas pelo Método Reserva 2',
      'Versão em casa para semana sem academia',
      'Bônus: treino de 20 minutos e caderno de cargas',
    ],
  },
  {
    id: 'prato-testosterona',
    name: 'Diet of Max · 21 Pratos Medidos na Mão',
    metodo: 'Medido na Mão, sem Balança',
    short: '21 refeições de comida comum para a testosterona em dia, medidas na mão, sem balança.',
    price: 'R$ 14,90',
    checkoutUrl: 'https://checkout.ticto.app/O14768AD4',
    unlockedHref: '/area/p/prato-testosterona',
    tictoOffer: 'O14768AD4',
    tictoProduct: 'P626546DF',
    art: 'prato',
    label: '21 refeições',
    line: 'corpo',
    bullets: [
      'Café, almoço e jantar para 7 dias',
      'Lista de compras da semana',
      'Porções medidas com a mão, sem balança',
      'Bônus: lanches de 5 minutos e comer fora sem sair do plano',
    ],
  },
  {
    id: 'pack-7-chas',
    name: '7 Chás sem Cafeína do Ritual Desliga',
    metodo: '1 por Noite, na Ordem do Ritual',
    short: 'Troque o café, o energético e a tela da noite por um chá sem cafeína: 7 receitas, uma para cada noite do Ritual Desliga, preparo em 5 minutos.',
    price: 'R$ 9,90',
    // Preço sobe de R$ 7 para R$ 9,90 (decisão do Kris, 06/12/2026): ajustar a oferta O4E8FB81B na Ticto também.
    checkoutUrl: 'https://checkout.ticto.app/O4E8FB81B',
    unlockedHref: '/area/bonus',
    tictoOffer: 'O4E8FB81B',
    tictoProduct: 'P77174436',
    art: 'cha',
    line: 'sono',
    label: '7 receitas',
    bullets: [
      '7 receitas sem cafeína, com ingredientes de mercado',
      'Uma para cada noite do Ritual Desliga',
      'Preparo em 5 minutos, sem utensílio especial',
      'Libera aqui dentro assim que você desbloquear',
    ],
  },
  {
    id: 'pack-blends',
    name: '7 Blends da Noite · Medida na Colher',
    metodo: 'Medida na Colher',
    short: '7 misturas de ervas secas para a noite, sem cafeína, com a medida certa e o preparo de cada uma. Para variar o chá do Ritual Desliga.',
    price: 'R$ 14',
    checkoutUrl: 'https://checkout.ticto.app/O099B8DDD',
    unlockedHref: '/area/p/pack-blends',
    // Liberado em 06/12/2026 (decisão do Kris): ativar a oferta O099B8DDD na Ticto também.
    tictoOffer: 'O099B8DDD',
    tictoProduct: 'P8311883A',
    art: 'blend',
    line: 'sono',
    label: '7 misturas',
    bullets: [
      '7 misturas: da mais suave (camomila) à mais forte (valeriana)',
      'Lista de compras e como guardar as ervas',
      'Uma troca sem cafeína para o café ou o doce da noite',
      'Versão gelada para noite quente',
    ],
  },
  {
    id: 'rotina-21-dias',
    name: 'Rotina 21 Dias · Relógio Travado',
    metodo: 'Relógio Travado',
    short: '21 dias para travar o horário de dormir e acordar, ter energia de manhã sem depender de café e manter o foco. Continua de onde o Ritual Desliga parou.',
    price: 'R$ 97',
    oldPrice: 'R$ 197',
    checkoutUrl: 'https://checkout.ticto.app/OEEF04991',
    unlockedHref: '/area/p/rotina-21-dias',
    tictoOffer: 'OEEF04991',
    tictoProduct: 'P6F3C7316',
    art: 'rotina',
    line: 'sono',
    label: '21 dias',
    bullets: [
      '3 fases de 7 dias: Desligar, Regular e Consolidar',
      'Cafeína com horário e manhã com luz natural, sem depender de café',
      'Plano para fim de semana e para o dia fora do trilho',
      'Checklist e progresso salvos no app',
    ],
  },
];

/** O Ritual Desliga como item da vitrine (linha sono). Acesso: profiles.has_access ou user_products 'ritual-desliga'. */
export const RITUAL_PRODUCT: EcosystemProduct = {
  id: 'ritual-desliga',
  name: 'Ritual Desliga',
  metodo: 'O Sono que Seca o Rosto',
  short: 'A Noite Curta incha o rosto de manhã e pesa no treino. 7 noites para desligar a cabeça e dormir fundo. É dormindo que o corpo recupera o treino e desincha o rosto, e dormir pouco derruba a testosterona.',
  price: 'R$ 27',
  checkoutUrl: 'https://checkout.ticto.app/O7FEDD8C4',
  unlockedHref: '/area/noite/0',
  tictoOffer: 'O7FEDD8C4',
  tictoProduct: '',
  art: 'ritual',
  label: '7 noites',
  line: 'sono',
  bullets: [
    'Uma noite por vez, 10 minutos cada',
    'Um passo final para fazer deitado, luz baixa',
    'Tabela de sono: horas, qualidade e energia ao acordar',
    'A base do Protocolo T-6 e do Rosto Desinchado',
  ],
};

/** Programas que já vêm dentro da Comunidade Mewers (liberados em lib/acesso.ts). */
export const COMMUNITY_INCLUDES = ['angulo-maxilar', 'corte-certo', 'pack-7-chas'];

/**
 * Comunidade Mewers: assinatura com aula nova toda semana, conversas no feed
 * e alguns programas inclusos. Assinatura mensal R$ 29,90 na Ticto (06/12/2026).
 */
export const COMMUNITY_PRODUCT: EcosystemProduct = {
  id: 'comunidade-mewers',
  name: 'Comunidade Mewers · 1 Aula Nova por Semana',
  short: 'Uma aula nova toda semana sobre rosto, shape, testosterona e sono, conversa direto com a equipe e 3 programas já inclusos. Para quem quer ver o rosto mudar com gente do lado.',
  price: 'R$ 29,90/mês',
  checkoutUrl: 'https://checkout.ticto.app/O0608D9E5',
  unlockedHref: '/area/feed',
  tictoOffer: 'O0608D9E5',
  tictoProduct: 'PF21B125E',
  art: 'comunidade',
  label: '1 aula/semana',
  line: 'comunidade',
  bullets: [
    'Aula nova toda semana: rosto, shape, testosterona e sono',
    'Conversas no feed com a equipe e com quem está no mesmo processo',
    'Já inclusos: Jawline Shot, Haircut Xtreme e Pack 7 Chás da Noite',
    'Tudo no mesmo app, com progresso salvo',
  ],
};

/** Vitrine inteira: comunidade, programas novos, depois a linha sono. */
export const ALL_PRODUCTS: EcosystemProduct[] = [
  COMMUNITY_PRODUCT,
  ...ECOSYSTEM_PRODUCTS.filter((p) => p.line !== 'sono'),
  RITUAL_PRODUCT,
  ...ECOSYSTEM_PRODUCTS.filter((p) => p.line === 'sono'),
];

// Mapeamento oferta Ticto -> produto do ecossistema (usado pelo webhook).
// Oferta principal do Ritual Desliga (área de membros): O7FEDD8C4 -> has_access.
export const TICTO_OFFER_MAP: Record<string, string> = {
  O7FEDD8C4: 'ritual-desliga',
  OF4CBA146: 'ritual-desliga', // oferta antiga (ebook) — desativar na Ticto
  O4E8FB81B: 'pack-7-chas',
  O099B8DDD: 'pack-blends',
  OEEF04991: 'rotina-21-dias',
  O0608D9E5: 'comunidade-mewers', // Comunidade Mewers, assinatura mensal
  // Programas novos (loja Mewers na Ticto, 06/12/2026):
  O23381BD8: 'mandibula-21',
  OBC03051F: 'angulo-maxilar',
  OB0EAA80C: 'rosto-desinchado',
  OA0C75342: 'corte-certo',
  O2DF24EF7: 'testosterona-30',
  OD5B130A3: 'treino-t',
  O14768AD4: 'prato-testosterona',
};

// ---------------------------------------------------------------------------
// Feed do app — parte central da área, modelo HuskyApp
// Passos do anúncio: (2) promoções relâmpago no feed, (4) notificações,
// (3) comunidade. O feed junta os três: promoção em destaque, avisos da
// equipe e posts da comunidade.
// IMPORTANTE: os posts abaixo são da EQUIPE, marcados como tal. Não inventar
// depoimentos de clientes falsos nem atribuir resultado a pessoas reais.
// Depoimentos reais só entram quando um membro de verdade postar.
// ---------------------------------------------------------------------------

export type FeedPost = {
  id: string;
  kind: 'promocao' | 'aviso' | 'comunidade';
  author: string;
  authorNote: string; // ex.: "Equipe Ritual Desliga"
  time: string;
  title?: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
  productId?: string;
};

export const FLASH_PROMO: FeedPost = {
  id: 'flash-rotina-21',
  kind: 'promocao',
  author: 'Equipe Mewers',
  authorNote: 'Promoção relâmpago',
  time: 'Ativa agora',
  title: 'Rotina 21 Dias — de R$ 197 por R$ 97',
  body: 'Sono, energia de manhã e foco por 21 dias, na mesma área. Toque para desbloquear — comprou, libera na hora.',
  ctaLabel: 'Desbloquear por R$ 97',
  ctaUrl: 'https://checkout.ticto.app/OEEF04991',
  productId: 'rotina-21-dias',
};

export const FEED_POSTS: FeedPost[] = [
  {
    id: 'feed-lingua',
    kind: 'aviso',
    author: 'Equipe Mewers',
    authorNote: 'Aviso da equipe',
    time: 'Hoje',
    title: 'Teste de 10 segundos: onde está a sua língua agora?',
    body: 'Agora, lendo isso. Se ela está solta no meio da boca ou encostada nos dentes de baixo, sobe a língua INTEIRA pro céu da boca: ponta, meio e fundo. Lábios fechados, respira pelo nariz. Isso não muda osso — muda como o seu rosto fica em repouso e na foto. Comenta "subi" se ela tava embaixo.',
  },
  {
    id: 'feed-lanc-mandibula',
    kind: 'aviso',
    author: 'Equipe Mewers',
    authorNote: 'Lançamento',
    time: 'Hoje',
    title: 'Faceskin — 4 Camadas, 21 dias',
    body: 'Os 4 pontos que escondem o maxilar, um bloco de cada vez: postura de língua e cabeça, inchaço, gordura no rosto, barba e ângulo de foto. 8 etapas com checklist e foto de antes e depois. Dá pra ver tudo o que tem dentro.',
    ctaLabel: 'Ver as 8 etapas',
    ctaUrl: '/area/p/mandibula-21',
    productId: 'mandibula-21',
  },
  {
    id: 'feed-pergunta',
    kind: 'comunidade',
    author: 'Kristopher',
    authorNote: 'Post da equipe',
    time: 'Hoje',
    body: 'Pergunta pra comunidade: o que mais esconde o seu maxilar hoje — gordura no rosto, papada de postura, rosto inchado de manhã ou barba no lugar errado? Responde aqui. Os próximos conteúdos saem das respostas.',
  },
  {
    id: 'feed-sono-testo',
    kind: 'aviso',
    author: 'Equipe Mewers',
    authorNote: 'Aviso da equipe',
    time: 'Esta semana',
    title: '5 horas de sono, uma semana',
    body: 'Num estudo publicado na JAMA em 2011, homens jovens dormindo 5 horas por noite durante uma semana ficaram com a testosterona do dia 10 a 15% mais baixa. Antes de pensar em suplemento, conserta o sono. O Protocolo T-6 começa exatamente por aí.',
    ctaLabel: 'Ver o protocolo de 30 dias',
    ctaUrl: '/area/p/testosterona-30',
    productId: 'testosterona-30',
  },
  {
    id: 'feed-aviso-chas',
    kind: 'aviso',
    author: 'Equipe Mewers',
    authorNote: 'Linha sono',
    time: 'Esta semana',
    title: 'Pack 7 Chás da Noite — R$ 7',
    body: 'Um chá sem cafeína por noite, para quem está fazendo o Ritual Desliga. Toque para desbloquear.',
    ctaLabel: 'Desbloquear por R$ 7',
    ctaUrl: 'https://checkout.ticto.app/O4E8FB81B',
    productId: 'pack-7-chas',
  },
];

export const START_HERE: Night = {
  id: 0,
  slug: 'comece-aqui',
  title: 'Comece Aqui',
  subtitle: 'Como usar o ritual: 10 minutos por noite, sem complicar',
  durationMin: 10,
  focus: 'Preparar o terreno',
  guide: [
    'Escolha um horário fixo para começar o ritual — de preferência sempre no mesmo horário, 30 a 60 minutos antes de deitar. O corpo gosta de previsibilidade.',
    'Separe 10 minutos sem tela: deixe o celular carregando fora do quarto, se possível. O ritual foi desenhado para caber numa noite comum, não numa noite perfeita.',
    'A ordem de cada noite é sempre a mesma: 1) Desligar (respiração + soltar o dia), 2) Preparar (quarto e corpo), 3) Deitar (respiração e corpo solto, já na cama). Siga a ordem, mesmo que pareça simples.',
    'Use a tabela de sono no fim de cada noite: anote a hora de deitar, a hora de acordar e como acordou (1 a 5). Em 7 noites você vê o seu próprio padrão — sem precisar de aplicativo.',
    'Se perder uma noite, não recomece do zero: faça a próxima noite no dia seguinte. Consistência imperfeita vale mais que perfeição abandonada.',
  ],
  audioScript:
    'Áudio de boas-vindas (5 min) — roteiro: apresentação do programa, como funcionam as 7 noites, o que fazer se perder uma noite, e uma respiração guiada curta para fechar o dia. Grave em tom calmo, pausas longas, sem música alta.',
  audioFile: 'audios/comece-aqui.mp3',
  checklist: [
    'Escolhi meu horário fixo do ritual',
    'Deixei o celular fora do quarto (ou no silencioso, virado para baixo)',
    'Sei onde fica a tabela de sono',
  ],
};

export const NIGHTS: Night[] = [
  {
    id: 1, slug: 'noite-1', title: 'Noite 1 — Soltar o dia', subtitle: 'Descarregar a cabeça antes de deitar', durationMin: 10, focus: 'Respiração e descarga mental',
    guide: [
      'Pegue um papel e escreva, em 3 minutos, tudo o que ficou pendente hoje — sem organizar, só descarregar. Dobre o papel e deixe fora do quarto. O dia fica no papel, não na cabeça.',
      'Respiração 4-6 por 2 minutos: inspire em 4 tempos, expire em 6. Não force. Se a mente vagar, volte para a contagem.',
      'Alongue pescoço e ombros por 2 minutos, devagar. Solte a mandíbula — muita gente dorme com ela travada sem perceber.',
      'Deite com a luz baixa e solte o corpo por partes: pés, pernas, ombros e mandíbula. Deixe o corpo pesar na cama e o sono vir sem brigar com ele.',
    ],
    audioScript: 'Áudio Noite 1 (5 min) — roteiro: acolhimento, respiração 4-6 guiada, varredura corporal rápida (pés, pernas, ombros, mandíbula), convite para soltar o dia e deixar o corpo pesar na cama.',
    audioFile: 'audios/noite-1.mp3',
    checklist: ['Escrevi o descarrego do dia no papel', 'Fiz a respiração 4-6 por 2 minutos', 'Soltei o corpo deitado, por partes', 'Anotei na tabela de sono'],
  },
  {
    id: 2, slug: 'noite-2', title: 'Noite 2 — Escurecer', subtitle: 'A luz baixa como sinal de desligar', durationMin: 10, focus: 'Luz e ambiente',
    guide: [
      'Uma hora antes de deitar, abaixe as luzes da casa. Troque a luz branca forte por uma luz mais quente e fraca, se tiver. O ambiente escuro é o sinal mais simples de que a noite começou.',
      'Evite telas brilhantes nos últimos 30 minutos. Se precisar usar o celular, diminua o brilho ao mínimo e evite rolar feed.',
      'Prepare o quarto: cama feita, temperatura confortável, silêncio ou som baixo e constante. Pequenos ajustes valem mais que uma reforma.',
      'Repita o descarrego no papel (2 min) e a respiração 4-6. Já deitado, solte a testa e os olhos e conte devagar de 10 até 1.',
    ],
    audioScript: 'Áudio Noite 2 (5 min) — roteiro: respiração guiada, relaxamento dos olhos e da testa, visualização de um quarto escuro e fresco, e contagem regressiva suave para o sono.',
    audioFile: 'audios/noite-2.mp3',
    checklist: ['Abaixei as luzes 1h antes', 'Evitei tela brilhante nos últimos 30 min', 'Preparei o quarto', 'Contei de 10 até 1 deitado', 'Anotei na tabela de sono'],
  },
  {
    id: 3, slug: 'noite-3', title: 'Noite 3 — O corpo primeiro', subtitle: 'Temperatura, roupa e posição', durationMin: 10, focus: 'Corpo',
    guide: [
      'Um banho morno 1 hora antes de deitar ajuda o corpo a esfriar depois — e é essa queda de temperatura que sinaliza sono. Não precisa ser longo: 5 a 10 minutos bastam.',
      'Vista algo confortável e solto para dormir. Roupa apertada ou quente atrapalha mais do que parece.',
      'Deite-se na sua posição mais confortável e faça a respiração 4-6 por 3 minutos, com as mãos soltas ao lado do corpo.',
      'Percorra o corpo dos pés à cabeça, soltando cada parte. Se acordar no meio da noite, não olhe o relógio: respire em 4-6 e volte a soltar o corpo.',
    ],
    audioScript: 'Áudio Noite 3 (5 min) — roteiro: respiração 4-6, varredura corporal completa dos pés à cabeça, atenção à temperatura do corpo e ao peso na cama.',
    audioFile: 'audios/noite-3.mp3',
    checklist: ['Tomei banho morno 1h antes', 'Vesti roupa confortável', 'Fiz a respiração 4-6', 'Soltei o corpo dos pés à cabeça', 'Anotei na tabela de sono'],
  },
  {
    id: 4, slug: 'noite-4', title: 'Noite 4 — Sem telas, de verdade', subtitle: 'O teste dos 30 minutos', durationMin: 10, focus: 'Telas',
    guide: [
      'Hoje o desafio é concreto: 30 minutos antes de deitar, sem tela nenhuma. Nem "só uma olhadinha". Deixe o celular carregando fora do quarto.',
      'Use esses 30 minutos para o ritual completo: papel, respiração, preparar o quarto e um chá sem cafeína (veja o Pack 7 Chás da Noite, nos Bônus).',
      'Se a vontade de checar o celular aparecer, anote no papel o que você queria checar. Você vê amanhã. Quase sempre não era urgente.',
      'Deitado, solte as mãos e os olhos e conte devagar de 10 até 1. Repare: sem tela, o tempo até pegar no sono costuma parecer diferente.',
    ],
    audioScript: 'Áudio Noite 4 (5 min) — roteiro: respiração guiada, soltar a tensão das mãos e dos olhos, e uma contagem lenta de 10 a 1 para desligar.',
    audioFile: 'audios/noite-4.mp3',
    checklist: ['Fiquei 30 min sem tela antes de deitar', 'Fiz o ritual completo', 'Tomei um chá sem cafeína (opcional)', 'Contei de 10 até 1 deitado', 'Anotei na tabela de sono'],
  },
  {
    id: 5, slug: 'noite-5', title: 'Noite 5 — A hora de acordar', subtitle: 'O sono começa na hora de levantar', durationMin: 10, focus: 'Horário',
    guide: [
      'Escolha uma hora fixa para acordar — e mantenha nos próximos dias, inclusive no fim de semana, o máximo que der. Acordar sempre na mesma hora regula o horário de sentir sono à noite.',
      'Ao acordar, abra a janela e receba luz natural nos primeiros 30 minutos. Luz de manhã é o outro lado do ritual da noite.',
      'À noite, faça o ritual no horário fixo que escolheu no Comece Aqui. Se atrasar, faça uma versão curta: papel + respiração + corpo solto na cama.',
      'Antes de deitar, anote na tabela: hora de deitar, hora de acordar e energia ao acordar (1 a 5).',
    ],
    audioScript: 'Áudio Noite 5 (5 min) — roteiro: respiração guiada, revisão mental do dia sem julgamento, e visualização de um acordar calmo na manhã seguinte.',
    audioFile: 'audios/noite-5.mp3',
    checklist: ['Defini minha hora fixa de acordar', 'Recebi luz natural ao acordar', 'Fiz o ritual no horário', 'Fiz a respiração deitado', 'Anotei na tabela de sono'],
  },
  {
    id: 6, slug: 'noite-6', title: 'Noite 6 — Quando a cabeça não para', subtitle: 'O que fazer nas noites difíceis', durationMin: 10, focus: 'Noites difíceis',
    guide: [
      'Toda pessoa tem noites em que a cabeça não para. A regra desta noite: não brigue com o pensamento. Pensar "preciso dormir" só aumenta a tensão.',
      'Se ficar mais de 20 minutos acordado, levante, vá para outro cômodo com luz baixa, leia algo leve ou tome um chá sem cafeína — e volte para a cama quando sentir sono. A cama é para dormir, não para se preocupar.',
      'Use o papel: escreva o pensamento que está girando, em uma frase, e deixe para amanhã. Dar um lugar para o pensamento ajuda a soltá-lo.',
      'Na cama, faça a respiração 4-6 mais longa: 5 minutos. Quando um pensamento vier, dê um nome a ele ("trabalho", "conta") e deixe passar. Guarde esta noite para repetir quando precisar.',
    ],
    audioScript: 'Áudio Noite 6 (5 min) — roteiro: acolhimento para noites difíceis, respiração 4-6 mais longa, técnica de soltar o pensamento (nomear e deixar passar), sem pressa para dormir.',
    audioFile: 'audios/noite-6.mp3',
    checklist: ['Usei o papel para o pensamento que girava', 'Não briguei com o sono', 'Deixei o pensamento passar, sem brigar', 'Anotei na tabela de sono'],
  },
  {
    id: 7, slug: 'noite-7', title: 'Noite 7 — Consolidar', subtitle: 'Seu ritual, do seu jeito', durationMin: 10, focus: 'Consolidação',
    guide: [
      'Revise sua tabela de sono das 7 noites: qual noite foi melhor? O que estava diferente nela — horário, luz, tela, chá? Esse é o seu padrão, não uma regra genérica.',
      'Monte o seu ritual final com 3 passos que funcionaram para você. Escreva num papel e deixe ao lado da cama. O ritual passa a ser seu.',
      'Faça o ritual final hoje, do seu jeito, como fechamento do programa.',
      'Próximo passo: a Rotina 21 Dias continua esse trabalho por mais 21 dias, para o ritual virar hábito. Veja na página da Rotina, dentro da área.',
    ],
    audioScript: 'Áudio Noite 7 (5 min) — roteiro: respiração guiada de fechamento, revisão das 7 noites, celebração da consistência, e convite para continuar na Rotina 21 Dias.',
    audioFile: 'audios/noite-7.mp3',
    checklist: ['Revisei minha tabela de sono', 'Montei meu ritual final de 3 passos', 'Fiz o ritual final do meu jeito', 'Anotei na tabela de sono', 'Vi o próximo passo (Rotina 21 Dias)'],
  },
];

export const ALL_MODULES: Night[] = [START_HERE, ...NIGHTS];

export const TEAS = [
  { night: 1, name: 'Camomila com erva-doce', note: 'Clássico da noite, suave e sem cafeína.' },
  { night: 2, name: 'Erva-cidreira (melissa)', note: 'Calmante tradicional, preparo em 5 minutos.' },
  { night: 3, name: 'Maracujá — folha ou polpa', note: 'Infusão leve; evite açúcar em excesso.' },
  { night: 4, name: 'Lavanda com camomila', note: 'Uma colher de cada, 5 minutos em infusão.' },
  { night: 5, name: 'Capim-santo com hortelã', note: 'Refrescante, bom para noites quentes.' },
  { night: 6, name: 'Valeriana com melissa', note: 'Sabor forte — use pouco e com mel, se gostar.' },
  { night: 7, name: 'Seu chá da Noite 7', note: 'Escolha o seu favorito das 6 noites e repita.' },
];

export const ROOM_GUIDE = [
  { title: 'Escuro', text: 'Quanto mais escuro, melhor. Cortina blackout, ou uma máscara de dormir simples, já resolve boa parte.' },
  { title: 'Fresco', text: 'Quarto levemente fresco ajuda a pegar no sono. Ventilação ou ar em temperatura confortável, sem exagero.' },
  { title: 'Silencioso', text: 'Se há barulho externo, um som constante e baixo (ventilador, ruído branco) ajuda mais que o silêncio total com picos de barulho.' },
  { title: 'Só para dormir', text: 'Evite trabalhar ou comer na cama. A cama associada a dormir facilita o desligar — é condicionamento, não frescura.' },
  { title: 'Sem tela', text: 'Celular carregando fora do quarto, ou no silencioso e virado para baixo. A tentação longe é mais fácil de resistir.' },
];
