/**
 * Páginas de venda dos fronts (molde: low-ticket-ecossistema/MOLDE-PAGINA-DE-VENDA.md).
 * Sem VSL, 375 px primeiro. Botões vão ao checkout da Ticto que já existe (id em content.ts).
 * Regras: sem promessa de resultado físico garantido, sem depoimento inventado,
 * números = os do conteúdo real do app (lib/programas.ts).
 */
import { ALL_PRODUCTS } from './content';
import { getProgram } from './programas';
import { START_HERE, NIGHTS } from './content';

export type Linha = { rotulo: string; hoje: string; hojeNota: string; depois: string; depoisNota: string };
export type Fase = { n: string; nome: string; dias: string; texto: string };
export type ItemPilha = { nome: string; valor: number; nota: string };
export type Pagina = {
  slug: string;
  produtoId: string;
  capa: string;
  marca: [string, string];
  dor: string;
  headline: { antes: string; destaque1: string; meio: string; destaque2: string; depois: string };
  sub: string;
  pilula: string;
  antesDepois: Linha[];
  antesDepoisNota: string;
  cta: string;
  euSei: string[];
  compromisso: string;
  causa: { nome: string; texto: string; kicker?: string };
  solucao: { nome: string; fases: Fase[]; aviso: string; kicker?: string };
  beneficios: string[];
  telas: { src: string; legenda: string }[];
  pilha: ItemPilha[];
  parcela: string;
  quem: string;
  opcao1: string;
  opcao2: string;
  faq: { p: string; r: string }[];
  /** Peças-imagem do padrão visual v2 (webp ≤ 120 kB, em public/p/<slug>/). */
  img: {
    logo: string; logoH?: number; avatar: string; avatarAlt?: string; antesDepois: string; beneficios: string; beneficiosAlt: string;
    metodo: string; bonus?: string; telas: string; caixa?: string; opcoes?: string; opcoesAlt?: string;
  };
};

export const PAGINAS: Pagina[] = [
  {
    slug: 'faceskin',
    produtoId: 'mandibula-21',
    capa: '/produtos/mandibula.webp',
    marca: ['Faceskin', '4 Camadas'],
    dor: 'Tira foto de perfil e o queixo some no pescoço?',
    headline: { antes: 'Tire, uma por vez, as ', destaque1: '4 camadas', meio: ' que escondem o seu maxilar, em ', destaque2: '21 dias', depois: '.' },
    sub: 'Postura, inchaço, gordura e ângulo. Um bloco para cada, guiado no app, com o que fazer no dia e um check para marcar.',
    pilula: '5 a 15 minutos por dia, no celular',
    antesDepois: [
      { rotulo: 'Vezes por dia que você confere a língua', hoje: '0', hojeNota: 'você nem lembra dela', depois: '13', depoisNota: 'alarme de hora em hora, das 9h às 21h' },
      { rotulo: 'Fotos que dá para comparar', hoje: '0', hojeNota: 'selfie solta, cada uma com uma luz', depois: '6', depoisNota: '3 no dia 0 e 3 no dia 21, mesma luz e lente' },
      { rotulo: 'Medidas anotadas', hoje: '0', hojeNota: 'só o "acho que mudou"', depois: '2', depoisNota: 'pescoço e cintura, no dia 0 e no dia 21' },
    ],
    antesDepoisNota: 'O lado verde é o que o método faz você fazer. O que aparece no espelho depende de você e do seu corpo.',
    cta: 'Quero o meu Faceskin',
    euSei: [
      'Você já viu 50 vídeos de mewing e não sabe se está fazendo certo.',
      'Já pensou que é genética e que não tem o que fazer.',
      'Já baixou a cabeça na foto do grupo para a papada não aparecer.',
    ],
    compromisso: 'Se você tivesse um plano de 21 dias, um bloco por vez, dizendo o que fazer em cada dia e com um check para marcar, você faria?',
    causa: {
      nome: 'As 4 Camadas',
      texto: 'O maxilar quase sempre já está aí. O que some com ele são 4 coisas por cima: a postura (língua solta e pescoço de celular), o inchaço (sal escondido, álcool, sono curto), a gordura do rosto e do pescoço e o ângulo (barba descendo no pescoço e foto de baixo para cima). Mewing sozinho mexe em uma só.',
    },
    solucao: {
      nome: 'Método das 4 Camadas',
      fases: [
        { n: '1', nome: 'Postura', dias: 'Dias 1 a 7', texto: 'Língua inteira no céu da boca, com alarme de hora em hora, e o queixo de volta para o lugar.' },
        { n: '2', nome: 'Inchaço', dias: 'Dias 8 a 10', texto: 'Corta o sal escondido, acerta a água, zera o álcool e dorme 7 horas.' },
        { n: '3', nome: 'Gordura', dias: 'Dias 11 a 14', texto: 'O prato medido na mão, sem balança, zero bebida com açúcar e 8 mil passos.' },
        { n: '4', nome: 'Ângulo', dias: 'Dias 15 a 20', texto: 'Mastigação na medida, a linha da barba que marca o maxilar e a foto a favor.' },
      ],
      aviso: 'Começa no Dia 0 com foto e medida, e fecha no Dia 21 comparando nas mesmas condições. Em adulto, nenhum exercício muda o osso: o método mexe no que está por cima dele.',
    },
    beneficios: [
      'Saber onde fica a língua e lembrar dela 13 vezes por dia, até virar automático',
      'Parar de baixar a cabeça para o celular, que cria papada aparente',
      'Cortar o sal escondido que incha o rosto de manhã',
      'Montar o prato com a mão, sem balança e sem dieta maluca',
      'Achar a linha da barba que desenha o ângulo do maxilar',
      'Comparar o dia 0 com o dia 21 na mesma luz, com número anotado',
    ],
    telas: [
      { src: '/p/faceskin/tela-programa.webp', legenda: 'As 9 etapas, com a próxima sempre na frente' },
      { src: '/p/faceskin/tela-etapa.webp', legenda: 'Cada dia com o passo a passo e o checklist' },
      { src: '/p/faceskin/tela-concluir.webp', legenda: 'Concluiu, marca e vê o progresso subir' },
    ],
    // Valores de referência: o programa de 21 dias da casa (Rotina 21 Dias) sai a R$ 97,
    // e um guia de tema único da casa (Rosto Desinchado) sai a R$ 14,90.
    pilha: [
      { nome: 'Método das 4 Camadas', valor: 47, nota: '8 etapas, do Dia 0 ao Dia 21' },
      { nome: 'Bônus: Pele que Deixa a Linha Limpa', valor: 14.9, nota: 'a rotina de manhã e de noite, com protetor' },
    ],
    parcela: '12x de R$ 2,79',
    quem: 'Mewers (@mewersoficial) é uma comunidade de mewing e looksmaxxing masculino. A gente trabalha com hábito, postura e rotina, sem promessa de milagre e sem mexer no que é de médico.',
    opcao1: 'Continuar baixando a cabeça na foto, vendo vídeo solto de mewing e sem saber se alguma coisa mudou.',
    opcao2: 'Por R$ 27, seguir as 4 Camadas por 21 dias, um check por dia, e comparar com foto e medida no fim.',
    faq: [
      { p: 'Como eu recebo?', r: 'Depois do pagamento, você cria o acesso com o mesmo e-mail da compra e o Faceskin abre na hora, dentro do app da Mewers.' },
      { p: 'Funciona no celular?', r: 'Foi feito para o celular. Abre no navegador e dá para salvar na tela inicial como app.' },
      { p: 'Quanto tempo por dia?', r: 'De 5 a 15 minutos, conforme a etapa. A postura da língua você faz durante o dia, com o alarme.' },
      { p: 'Isso muda o osso da mandíbula?', r: 'Não. Em adulto, nenhum exercício muda o osso. O método trabalha a postura, o inchaço, a gordura e o ângulo, que são o que cobre o maxilar.' },
      { p: 'E se eu não gostar?', r: 'Você tem 7 dias para pedir o reembolso pela Ticto, sem precisar explicar.' },
    ],
    img: {
      logo: '/p/faceskin/logo.webp',
      avatar: '/p/faceskin/avatar.webp',
      antesDepois: '/p/faceskin/antes-depois.webp',
      beneficios: '/p/faceskin/beneficios.webp',
      beneficiosAlt: 'Língua no lugar, 13 vezes por dia. Fim do pescoço de celular. Menos sal escondido, menos inchaço. Prato medido na mão. A barba que marca o ângulo. Dia 0 contra dia 21.',
      metodo: '/p/faceskin/mockup-metodo.webp',
      bonus: '/p/faceskin/mockup-bonus.webp',
      telas: '/p/faceskin/telas.webp',
      caixa: '/p/faceskin/caixa.webp',
      opcoes: '/p/faceskin/opcoes.webp',
    },
  },
  {
    slug: 't6',
    produtoId: 'testosterona-30',
    capa: '/produtos/testo.webp',
    marca: ['Protocolo T-6', '6 Hábitos'],
    dor: 'Cansado o dia todo, treino que não rende e sem pique depois das 3 da tarde?',
    headline: { antes: 'Ajuste, um por bloco, os ', destaque1: '6 hábitos', meio: ' que roubam a sua energia, em ', destaque2: '30 dias', depois: '.' },
    sub: 'Sono, luz, força, prato, cintura e estresse. Um bloco de 5 dias para cada, guiado no app, com o que fazer no dia e um check para marcar.',
    pilula: 'Sem hormônio, sem remédio, sem suplemento',
    antesDepois: [
      { rotulo: 'Hábitos ajustados', hoje: '0', hojeNota: 'tudo no automático', depois: '6', depoisNota: 'um por bloco de 5 dias' },
      { rotulo: 'Treinos de força por semana', hoje: '0', hojeNota: 'treino sem carga ou sem treino', depois: '3', depoisNota: 'exercícios grandes, carga de verdade' },
      { rotulo: 'Diagnósticos anotados', hoje: '0', hojeNota: 'só o "acho que estou cansado"', depois: '2', depoisNota: 'no dia 0 e no dia 30' },
    ],
    antesDepoisNota: 'O lado verde é o que o protocolo faz você fazer. O que muda no seu corpo depende de você.',
    cta: 'Quero o meu Protocolo T-6',
    euSei: [
      'Você já dormiu 5 horas e foi treinar achando que estava tudo bem.',
      'Já viu anúncio de "booster" milagroso e quase comprou.',
      'Já ficou sem energia às 3 da tarde sem saber por quê.',
    ],
    compromisso: 'Se você tivesse um plano de 30 dias, um hábito por vez, dizendo o que fazer em cada dia e com um check para marcar, você faria?',
    causa: { nome: 'Os 6 Hábitos', kicker: 'O que rouba a sua energia', texto: 'Na maioria dos homens jovens, o cansaço que não passa não é genética nem falta de suplemento: é o dia a dia. Dormir pouco, pouca luz de manhã, treino sem carga, prato sem proteína, barriga e álcool, e estresse o tempo todo. Um puxa o outro, e dá para ajustar um por vez.' },
    solucao: {
      nome: 'Protocolo T-6',
      kicker: 'Como ajustar',
      fases: [
        { n: '1', nome: 'Sono', dias: 'Dias 1 a 5', texto: '7 a 9 horas, hora fixa para acordar e 30 minutos sem tela antes de deitar.' },
        { n: '2', nome: 'Luz e passos', dias: 'Dias 6 a 10', texto: 'Luz natural de manhã e 8 mil passos por dia.' },
        { n: '3', nome: 'Força', dias: 'Dias 11 a 15', texto: '3 treinos por semana com exercícios grandes e carga de verdade.' },
        { n: '4', nome: 'Prato', dias: 'Dias 16 a 20', texto: 'Proteína na medida e gordura boa no prato, sem dieta de fome.' },
        { n: '5', nome: 'Cintura e álcool', dias: 'Dias 21 a 25', texto: 'Cintura medida e 5 dias de álcool zero.' },
        { n: '6', nome: 'Estresse', dias: 'Dias 26 a 30', texto: '10 minutos por dia sem celular e o diagnóstico refeito no dia 30.' },
      ],
      aviso: 'Nada aqui é hormônio, remédio ou suplemento. Hábito não substitui exame: cansaço o tempo todo, por meses, pede médico.',
    },
    beneficios: [
      'Dormir 7 horas ou mais, com hora fixa para acordar',
      'Pegar luz de manhã e bater 8 mil passos',
      'Treinar força 3 vezes por semana, com carga de verdade',
      'Bater a proteína sem passar fome',
      'Medir a cintura e cortar o álcool por 5 dias',
      'Comparar o diagnóstico do dia 0 com o do dia 30',
    ],
    telas: [
      { src: '/p/t6/telas.webp', legenda: 'Os 6 blocos, com a próxima etapa sempre na frente' },
      { src: '/p/t6/telas.webp', legenda: 'Cada dia com o passo a passo e o checklist' },
      { src: '/p/t6/telas.webp', legenda: 'Dia 0: o diagnóstico que você compara no dia 30' },
    ],
    pilha: [
      { nome: 'Protocolo T-6', valor: 47, nota: '6 blocos de 5 dias, do Dia 0 ao Dia 30' },
      { nome: 'Bônus: O Exame Certo, se Precisar', valor: 14.9, nota: 'quando procurar o médico e o que pedir' },
    ],
    parcela: '12x de R$ 2,79',
    quem: 'Mewers (@mewersoficial) é uma comunidade de mewing e looksmaxxing masculino. A gente trabalha com hábito, treino e rotina, sem hormônio, sem remédio e sem promessa de milagre.',
    opcao1: 'Continuar dormindo pouco, treinando sem carga e procurando o próximo suplemento.',
    opcao2: 'Por R$ 27, seguir os 6 hábitos por 30 dias, um check por dia, e comparar o diagnóstico do dia 0 com o do dia 30.',
    faq: [
      { p: 'Como eu recebo?', r: 'Depois do pagamento, você cria o acesso com o mesmo e-mail da compra e o Protocolo T-6 abre na hora, dentro do app da Mewers.' },
      { p: 'Funciona no celular?', r: 'Foi feito para o celular. Abre no navegador e dá para salvar na tela inicial como app.' },
      { p: 'Quanto tempo por dia?', r: 'A etapa do dia leva até 10 minutos para ler e marcar. O treino de força, a partir do dia 11, leva uns 50 minutos, 3 vezes por semana.' },
      { p: 'Tem hormônio ou suplemento?', r: 'Não. É só hábito: sono, luz, treino, comida, cintura e estresse.' },
      { p: 'Isso substitui o médico?', r: 'Não. Se o cansaço continuar com sono e treino em dia, o bônus mostra o exame que se pede e quando procurar o médico.' },
      { p: 'E se eu não gostar?', r: 'Você tem 7 dias para pedir o reembolso pela Ticto, sem precisar explicar.' },
    ],
    img: {
      logo: '/p/t6/logo.webp',
      logoH: 436,
      avatar: '/p/t6/avatar.webp',
      avatarAlt: 'Rapaz cansado sentado no banco da academia, pensando: cadê minha energia?',
      antesDepois: '/p/t6/antes-depois.webp',
      beneficios: '/p/t6/beneficios.webp',
      beneficiosAlt: 'Dormir 7 horas ou mais. Luz de manhã e 8 mil passos. 3 treinos de força por semana. Proteína certa, sem passar fome. Cintura medida, menos álcool. 10 minutos por dia sem celular.',
      metodo: '/p/t6/mockup-metodo.webp',
      bonus: '/p/t6/mockup-bonus.webp',
      telas: '/p/t6/telas.webp',
      caixa: '/p/t6/caixa.webp',
      opcoes: '/p/t6/opcoes.webp',
      opcoesAlt: 'Opção 1: continuar igual. Opção 2: 30 dias, um hábito por vez.',
    },
  },
  {
    slug: 'ritual-desliga',
    produtoId: 'ritual-desliga',
    capa: '/produtos/ritual.webp',
    marca: ['Ritual Desliga', '7 Noites'],
    dor: 'Deita cansado e a cabeça não desliga?',
    headline: { antes: 'Desligue a cabeça e durma fundo em ', destaque1: '7 noites', meio: ', com um ritual de ', destaque2: '10 minutos', depois: '.' },
    sub: 'Uma noite por vez: soltar o dia, escurecer, o corpo, sem telas, a hora de acordar, as noites difíceis e o seu ritual. Guiado no app, com um check para marcar.',
    pilula: '10 minutos por noite, no celular',
    antesDepois: [
      { rotulo: 'Minutos sem tela antes de deitar', hoje: '0', hojeNota: 'celular até pegar no sono', depois: '30', depoisNota: 'o teste da Noite 4' },
      { rotulo: 'Passos do ritual por noite', hoje: '0', hojeNota: 'deita e torce', depois: '4', depoisNota: 'papel, respiração, corpo e deitar' },
      { rotulo: 'Noites anotadas', hoje: '0', hojeNota: 'só o "dormi mal"', depois: '7', depoisNota: 'hora de deitar, de acordar e como acordou' },
    ],
    antesDepoisNota: 'O lado verde é o que o ritual faz você fazer. Como você dorme depende de você e da sua rotina.',
    cta: 'Quero o meu Ritual Desliga',
    euSei: [
      'Você já deitou cansado e ficou no celular até 1 da manhã.',
      'Já acordou com o rosto inchado e sem vontade de treinar.',
      'Já tentou "dormir mais cedo" e a cabeça não deixou.',
    ],
    compromisso: 'Se você tivesse 7 noites, 10 minutos cada, dizendo o que fazer antes de deitar e com um check para marcar, você faria?',
    causa: { nome: 'A Noite Curta', kicker: 'O que não deixa você dormir', texto: 'Não é falta de cansaço. É a cabeça ligada: o dia que ficou pendente, luz forte até tarde, o celular na cama e um horário diferente a cada dia. A noite fica curta, o rosto amanhece inchado e o treino não rende.' },
    solucao: {
      nome: 'O Sono que Seca o Rosto',
      kicker: 'Como desligar',
      fases: [
        { n: '1', nome: 'Soltar o dia', dias: 'Noite 1', texto: 'O que ficou pendente vai para o papel, a respiração 4-6 desacelera e a mandíbula solta.' },
        { n: '2', nome: 'O quarto e o corpo', dias: 'Noites 2 e 3', texto: 'Luz baixa como sinal de desligar, quarto escuro e fresco, roupa e posição.' },
        { n: '3', nome: 'Tela e horário', dias: 'Noites 4 e 5', texto: '30 minutos sem tela antes de deitar e uma hora fixa para acordar.' },
        { n: '4', nome: 'O seu ritual', dias: 'Noites 6 e 7', texto: 'O que fazer quando a cabeça não para e o ritual montado do seu jeito.' },
      ],
      aviso: 'Insônia que dura meses, ronco alto ou parar de respirar dormindo são caso de médico. O ritual é hábito, não tratamento.',
    },
    beneficios: [
      'Tirar o dia da cabeça antes de deitar',
      'Desacelerar com a respiração 4-6',
      'Deixar o quarto escuro e fresco',
      'Ficar 30 minutos sem tela',
      'Acordar sempre na mesma hora',
      'Ter um plano para a noite difícil',
    ],
    telas: [
      { src: '/p/ritual-desliga/telas.webp', legenda: 'A próxima noite sempre na frente, com o progresso' },
      { src: '/p/ritual-desliga/telas.webp', legenda: 'Cada noite com o guia em 4 passos' },
      { src: '/p/ritual-desliga/telas.webp', legenda: 'E um checklist para marcar antes de dormir' },
    ],
    pilha: [
      { nome: 'Ritual Desliga', valor: 47, nota: 'Comece Aqui + 7 noites de 10 minutos' },
    ],
    parcela: '12x de R$ 2,79',
    quem: 'Mewers (@mewersoficial) é uma comunidade de mewing e looksmaxxing masculino. A gente trabalha com hábito, sono e rotina, sem remédio e sem promessa de milagre.',
    opcao1: 'Continuar deitando com o celular na mão e acordando inchado e cansado.',
    opcao2: 'Por R$ 27, fazer as 7 noites, 10 minutos cada, e ver nas suas anotações como você acordou.',
    faq: [
      { p: 'Como eu recebo?', r: 'Depois do pagamento, você cria o acesso com o mesmo e-mail da compra e o Ritual Desliga abre na hora, dentro do app da Mewers.' },
      { p: 'Funciona no celular?', r: 'Foi feito para o celular. Abre no navegador e dá para salvar na tela inicial como app.' },
      { p: 'Quanto tempo por noite?', r: '10 minutos, de 30 a 60 minutos antes de deitar.' },
      { p: 'E se eu perder uma noite?', r: 'Não recomece do zero: faça a próxima noite no dia seguinte.' },
      { p: 'Tem remédio ou suplemento?', r: 'Não. É rotina: papel, respiração, luz, quarto e horário.' },
      { p: 'E se eu não gostar?', r: 'Você tem 7 dias para pedir o reembolso pela Ticto, sem precisar explicar.' },
    ],
    img: {
      logo: '/p/ritual-desliga/logo.webp',
      logoH: 437,
      avatar: '/p/ritual-desliga/avatar.webp',
      avatarAlt: 'Rapaz deitado na cama de madrugada com o celular, pensando: por que não desliga?',
      antesDepois: '/p/ritual-desliga/antes-depois.webp',
      beneficios: '/p/ritual-desliga/beneficios.webp',
      beneficiosAlt: 'O dia no papel, fora da cabeça. Respiração 4-6 antes de deitar. Quarto escuro e fresco. 30 minutos sem tela. Hora fixa para acordar. Plano para a noite difícil.',
      metodo: '/p/ritual-desliga/mockup-metodo.webp',
      telas: '/p/ritual-desliga/telas.webp',
      caixa: '/p/ritual-desliga/caixa.webp',
      opcoes: '/p/ritual-desliga/opcoes.webp',
      opcoesAlt: 'Opção 1: continuar igual. Opção 2: 7 noites, 10 minutos cada.',
    },
  },
];

export function getPagina(slug: string) {
  const pg = PAGINAS.find((p) => p.slug === slug);
  if (!pg) return null;
  const produto = ALL_PRODUCTS.find((p) => p.id === pg.produtoId)!;
  // O Ritual Desliga não é um "programa": as etapas dele são as noites.
  const programa = getProgram(pg.produtoId) ?? {
    modules: [START_HERE, ...NIGHTS].map((n) => ({
      tag: n.id === 0 ? 'Comece' : `Noite ${n.id}`,
      title: n.title.replace(/^Noite \d+ — /, ''),
      subtitle: n.subtitle,
      minutes: n.durationMin,
      checklist: n.checklist,
    })),
  };
  return { pg, produto, programa };
}
