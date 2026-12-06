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
  supportEmail: 'kristopherkennoly@gmail.com',
  supportWhatsapp: 'https://wa.me/5538998135905',
  checkoutUrl: 'https://payment.ticto.app/O7FEDD8C4',
  rotina21: {
    name: 'Rotina 21 Dias — Sono + Energia + Foco',
    price: 'R$ 97',
    oldPrice: 'R$ 197',
    checkoutUrl: 'https://payment.ticto.app/OEEF04991',
    pitch:
      'Você completou o ritual de 7 noites. A Rotina 21 Dias continua de onde o Ritual Desliga parou: 21 dias guiados para consolidar o horário de dormir, a energia da manhã e o foco do dia — com a mesma área de membros, sem começar do zero.',
    bullets: [
      '21 dias guiados, um passo por dia, 10 minutos por noite',
      'Rotina da manhã para acordar com energia, sem depender de café',
      'Plano para os dias em que a rotina sai do trilho',
      'Acesso na mesma área de membros do Ritual Desliga',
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
};

export const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    id: 'pack-7-chas',
    name: 'Pack 7 Chás da Noite',
    short: '7 receitas simples de chá e infusão para a noite, sem cafeína — uma por noite, preparo em poucos minutos.',
    price: 'R$ 7',
    checkoutUrl: 'https://payment.ticto.app/O4E8FB81B',
    unlockedHref: '/area/bonus',
    tictoOffer: 'O4E8FB81B',
    tictoProduct: 'P77174436',
  },
  {
    id: 'pack-blends',
    name: 'Pack Blends da Noite',
    short: '7 misturas para a noite, para acompanhar o ritual de desligar antes de dormir.',
    price: 'R$ 14',
    checkoutUrl: 'https://payment.ticto.app/O099B8DDD',
    unlockedHref: '/area/blends',
    unavailable: true,
    unavailableNote:
      'Checkout ainda indisponível: falta anexar o PDF do Pack Blends na Ticto (Tictools > DRM). Não divulgue este desbloqueio até anexar o arquivo e testar o checkout.',
    tictoOffer: 'O099B8DDD',
    tictoProduct: 'P8311883A',
  },
  {
    id: 'rotina-21-dias',
    name: 'Rotina 21 Dias — Sono + Energia + Foco',
    short: '21 dias guiados para consolidar o horário de dormir, a energia da manhã e o foco do dia — continua de onde o Ritual Desliga parou.',
    price: 'R$ 97',
    oldPrice: 'R$ 197',
    checkoutUrl: 'https://payment.ticto.app/OEEF04991',
    unlockedHref: '/area/rotina-21',
    tictoOffer: 'OEEF04991',
    tictoProduct: 'P6F3C7316',
  },
];

// Mapeamento oferta Ticto -> produto do ecossistema (usado pelo webhook).
// Oferta principal do Ritual Desliga (área de membros): O7FEDD8C4 -> has_access.
export const TICTO_OFFER_MAP: Record<string, string> = {
  O7FEDD8C4: 'ritual-desliga',
  OF4CBA146: 'ritual-desliga', // oferta antiga (ebook) — desativar na Ticto
  O4E8FB81B: 'pack-7-chas',
  O099B8DDD: 'pack-blends',
  OEEF04991: 'rotina-21-dias',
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
  author: 'Equipe Ritual Desliga',
  authorNote: 'Promoção relâmpago',
  time: 'Ativa agora',
  title: 'Rotina 21 Dias — de R$ 197 por R$ 97',
  body: 'Promoção relâmpago no feed do app: continue o ritual por mais 21 dias, na mesma área. Toque para desbloquear — comprou, libera na hora.',
  ctaLabel: 'Desbloquear por R$ 97',
  ctaUrl: 'https://payment.ticto.app/OEEF04991',
  productId: 'rotina-21-dias',
};

export const FEED_POSTS: FeedPost[] = [
  {
    id: 'feed-aviso-noite-1',
    kind: 'aviso',
    author: 'Equipe Ritual Desliga',
    authorNote: 'Aviso da equipe',
    time: 'Hoje',
    title: 'Comece pela Noite 1 hoje',
    body: 'Se você entrou hoje, faça só a Noite 1: papel, respiração 4-6 e o áudio guiado. 10 minutos. Não tente fazer as 7 noites de uma vez — o ritual é uma por noite.',
  },
  {
    id: 'feed-comunidade-1',
    kind: 'comunidade',
    author: 'Kristopher',
    authorNote: 'Post da equipe',
    time: 'Hoje',
    body: 'Conta aqui na comunidade: qual parte do ritual foi mais difícil na primeira noite — soltar o dia no papel, ficar sem tela ou pegar no sono? Responde nos comentários que eu leio tudo.',
  },
  {
    id: 'feed-aviso-chas',
    kind: 'aviso',
    author: 'Equipe Ritual Desliga',
    authorNote: 'Novo no app',
    time: 'Esta semana',
    title: 'Pack 7 Chás da Noite — R$ 7',
    body: 'Um chá sem cafeína por noite, para acompanhar o ritual. Toque no cadeado na seção “Desbloqueie” para ver as 7 receitas.',
    ctaLabel: 'Desbloquear por R$ 7',
    ctaUrl: 'https://payment.ticto.app/O4E8FB81B',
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
    'A ordem de cada noite é sempre a mesma: 1) Desligar (respiração + soltar o dia), 2) Preparar (quarto e corpo), 3) Deitar (áudio guiado). Siga a ordem, mesmo que pareça simples.',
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
      'Ouça o áudio guiado da Noite 1 deitado, luz baixa, e deixe o sono vir sem brigar com ele.',
    ],
    audioScript: 'Áudio Noite 1 (5 min) — roteiro: acolhimento, respiração 4-6 guiada, varredura corporal rápida (pés, pernas, ombros, mandíbula), convite para soltar o dia e deixar o corpo pesar na cama.',
    audioFile: 'audios/noite-1.mp3',
    checklist: ['Escrevi o descarrego do dia no papel', 'Fiz a respiração 4-6 por 2 minutos', 'Ouvi o áudio guiado', 'Anotei na tabela de sono'],
  },
  {
    id: 2, slug: 'noite-2', title: 'Noite 2 — Escurecer', subtitle: 'A luz baixa como sinal de desligar', durationMin: 10, focus: 'Luz e ambiente',
    guide: [
      'Uma hora antes de deitar, abaixe as luzes da casa. Troque a luz branca forte por uma luz mais quente e fraca, se tiver. O ambiente escuro é o sinal mais simples de que a noite começou.',
      'Evite telas brilhantes nos últimos 30 minutos. Se precisar usar o celular, diminua o brilho ao mínimo e evite rolar feed.',
      'Prepare o quarto: cama feita, temperatura confortável, silêncio ou som baixo e constante. Pequenos ajustes valem mais que uma reforma.',
      'Repita o descarrego no papel (2 min) e a respiração 4-6, e ouça o áudio da Noite 2.',
    ],
    audioScript: 'Áudio Noite 2 (5 min) — roteiro: respiração guiada, relaxamento dos olhos e da testa, visualização de um quarto escuro e fresco, e contagem regressiva suave para o sono.',
    audioFile: 'audios/noite-2.mp3',
    checklist: ['Abaixei as luzes 1h antes', 'Evitei tela brilhante nos últimos 30 min', 'Preparei o quarto', 'Ouvi o áudio guiado', 'Anotei na tabela de sono'],
  },
  {
    id: 3, slug: 'noite-3', title: 'Noite 3 — O corpo primeiro', subtitle: 'Temperatura, roupa e posição', durationMin: 10, focus: 'Corpo',
    guide: [
      'Um banho morno 1 hora antes de deitar ajuda o corpo a esfriar depois — e é essa queda de temperatura que sinaliza sono. Não precisa ser longo: 5 a 10 minutos bastam.',
      'Vista algo confortável e solto para dormir. Roupa apertada ou quente atrapalha mais do que parece.',
      'Deite-se na sua posição mais confortável e faça a respiração 4-6 por 3 minutos, com as mãos soltas ao lado do corpo.',
      'Ouça o áudio da Noite 3. Se acordar no meio da noite, não olhe o relógio: respire e volte para o áudio mentalmente.',
    ],
    audioScript: 'Áudio Noite 3 (5 min) — roteiro: respiração 4-6, varredura corporal completa dos pés à cabeça, atenção à temperatura do corpo e ao peso na cama.',
    audioFile: 'audios/noite-3.mp3',
    checklist: ['Tomei banho morno 1h antes', 'Vesti roupa confortável', 'Fiz a respiração 4-6', 'Ouvi o áudio guiado', 'Anotei na tabela de sono'],
  },
  {
    id: 4, slug: 'noite-4', title: 'Noite 4 — Sem telas, de verdade', subtitle: 'O teste dos 30 minutos', durationMin: 10, focus: 'Telas',
    guide: [
      'Hoje o desafio é concreto: 30 minutos antes de deitar, sem tela nenhuma. Nem "só uma olhadinha". Deixe o celular carregando fora do quarto.',
      'Use esses 30 minutos para o ritual completo: papel, respiração, preparar o quarto e um chá sem cafeína (veja o Pack 7 Chás da Noite, nos Bônus).',
      'Se a vontade de checar o celular aparecer, anote no papel o que você queria checar. Você vê amanhã. Quase sempre não era urgente.',
      'Ouça o áudio da Noite 4 e repare: sem tela, o tempo até pegar no sono costuma parecer diferente.',
    ],
    audioScript: 'Áudio Noite 4 (5 min) — roteiro: respiração guiada, soltar a tensão das mãos e dos olhos, e uma contagem lenta de 10 a 1 para desligar.',
    audioFile: 'audios/noite-4.mp3',
    checklist: ['Fiquei 30 min sem tela antes de deitar', 'Fiz o ritual completo', 'Tomei um chá sem cafeína (opcional)', 'Ouvi o áudio guiado', 'Anotei na tabela de sono'],
  },
  {
    id: 5, slug: 'noite-5', title: 'Noite 5 — A hora de acordar', subtitle: 'O sono começa na hora de levantar', durationMin: 10, focus: 'Horário',
    guide: [
      'Escolha uma hora fixa para acordar — e mantenha nos próximos dias, inclusive no fim de semana, o máximo que der. Acordar sempre na mesma hora regula o horário de sentir sono à noite.',
      'Ao acordar, abra a janela e receba luz natural nos primeiros 30 minutos. Luz de manhã é o outro lado do ritual da noite.',
      'À noite, faça o ritual no horário fixo que escolheu no Comece Aqui. Se atrasar, faça uma versão curta: papel + respiração + áudio.',
      'Ouça o áudio da Noite 5 e anote na tabela: hora de deitar, hora de acordar e energia ao acordar (1 a 5).',
    ],
    audioScript: 'Áudio Noite 5 (5 min) — roteiro: respiração guiada, revisão mental do dia sem julgamento, e visualização de um acordar calmo na manhã seguinte.',
    audioFile: 'audios/noite-5.mp3',
    checklist: ['Defini minha hora fixa de acordar', 'Recebi luz natural ao acordar', 'Fiz o ritual no horário', 'Ouvi o áudio guiado', 'Anotei na tabela de sono'],
  },
  {
    id: 6, slug: 'noite-6', title: 'Noite 6 — Quando a cabeça não para', subtitle: 'O que fazer nas noites difíceis', durationMin: 10, focus: 'Noites difíceis',
    guide: [
      'Toda pessoa tem noites em que a cabeça não para. A regra desta noite: não brigue com o pensamento. Pensar "preciso dormir" só aumenta a tensão.',
      'Se ficar mais de 20 minutos acordado, levante, vá para outro cômodo com luz baixa, leia algo leve ou tome um chá sem cafeína — e volte para a cama quando sentir sono. A cama é para dormir, não para se preocupar.',
      'Use o papel: escreva o pensamento que está girando, em uma frase, e deixe para amanhã. Dar um lugar para o pensamento ajuda a soltá-lo.',
      'Ouça o áudio da Noite 6. Ele foi feito para as noites difíceis — guarde-o para repetir quando precisar.',
    ],
    audioScript: 'Áudio Noite 6 (5 min) — roteiro: acolhimento para noites difíceis, respiração 4-6 mais longa, técnica de soltar o pensamento (nomear e deixar passar), sem pressa para dormir.',
    audioFile: 'audios/noite-6.mp3',
    checklist: ['Usei o papel para o pensamento que girava', 'Não briguei com o sono', 'Ouvi o áudio guiado', 'Anotei na tabela de sono'],
  },
  {
    id: 7, slug: 'noite-7', title: 'Noite 7 — Consolidar', subtitle: 'Seu ritual, do seu jeito', durationMin: 10, focus: 'Consolidação',
    guide: [
      'Revise sua tabela de sono das 7 noites: qual noite foi melhor? O que estava diferente nela — horário, luz, tela, chá? Esse é o seu padrão, não uma regra genérica.',
      'Monte o seu ritual final com 3 passos que funcionaram para você. Escreva num papel e deixe ao lado da cama. O ritual passa a ser seu.',
      'Faça o ritual final hoje, do seu jeito, e ouça o áudio da Noite 7 como fechamento do programa.',
      'Próximo passo: a Rotina 21 Dias continua esse trabalho por mais 21 dias, para o ritual virar hábito. Veja na página da Rotina, dentro da área.',
    ],
    audioScript: 'Áudio Noite 7 (5 min) — roteiro: respiração guiada de fechamento, revisão das 7 noites, celebração da consistência, e convite para continuar na Rotina 21 Dias.',
    audioFile: 'audios/noite-7.mp3',
    checklist: ['Revisei minha tabela de sono', 'Montei meu ritual final de 3 passos', 'Ouvi o áudio guiado', 'Anotei na tabela de sono', 'Vi o próximo passo (Rotina 21 Dias)'],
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
