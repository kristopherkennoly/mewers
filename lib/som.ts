'use client';
/*
 * Kit de som + momentos dos apps low ticket · v2 (07/12/2026)
 * Mesma gramática em todos os apps; cada casa só troca o PERFIL (qual som e volume em cada momento).
 * Ver ../HARMONIA.md. Arquivos de som: kit-som/public/som/* → public/som/ do app.
 *
 * Uso:
 *   iniciarSom()                      → no layout raiz (clique em todo botão/link)
 *   momento('concluir')               → marcou dia/item como feito
 *   momento('desbloquear')            → liberou algo pago (obrigada, 1ª abertura)  [= tocarCaixa()]
 *   momento('abrir')                  → abriu folha/kit/capítulo
 *   momento('conquista')              → sequência, nível, fase nova, 100%
 */

export type Momento = 'toque' | 'concluir' | 'desbloquear' | 'abrir' | 'conquista';
export type Casa = 'cozinha' | 'maeempaz' | 'mewers' | 'liriuns' | 'lapis';

/* varia: desvio aleatório de altura (0.03 = ±3%), para não soar sempre igual.
   sobe: repetido em até 8 s, sobe meio tom a cada vez (até 4), como combo de jogo. */
type Passo = { arq: string; vol: number; atraso?: number; varia?: number; sobe?: boolean };
type Perfil = Record<Momento, Passo[]> & { vibra: Record<Momento, number | number[]> };

const V = { leve: 10, sucesso: [12, 30, 18], caixa: [18, 40, 28], nada: 0 };

/* O mesmo clique em todos. A personalidade aparece nos outros 4 momentos. */
export const PERFIS: Record<Casa, Perfil> = {
  // quente, caseira: estalo de panela/pop e caixa cheia
  cozinha: {
    toque: [{ arq: 'clique', vol: 0.6 }],
    concluir: [{ arq: 'pop', vol: 0.7 }],
    desbloquear: [{ arq: 'destrava', vol: 0.5 }, { arq: 'cash3', vol: 0.8, atraso: 180 }],
    abrir: [{ arq: 'papel', vol: 0.45 }],
    conquista: [{ arq: 'brilho', vol: 0.5 }, { arq: 'cash3', vol: 0.5, atraso: 250 }],
    vibra: { toque: V.leve, concluir: V.sucesso, desbloquear: V.caixa, abrir: V.nada, conquista: V.caixa },
  },
  // noite, calma: tudo mais baixo e macio; caixa baixa, brilho na frente
  maeempaz: {
    toque: [{ arq: 'clique', vol: 0.4 }],
    concluir: [{ arq: 'brilho', vol: 0.4 }],
    desbloquear: [{ arq: 'brilho', vol: 0.45 }, { arq: 'cash3', vol: 0.45, atraso: 220 }],
    abrir: [{ arq: 'papel', vol: 0.3 }],
    conquista: [{ arq: 'brilho', vol: 0.55 }],
    vibra: { toque: 6, concluir: 10, desbloquear: [10, 40, 14], abrir: V.nada, conquista: [10, 40, 14] },
  },
  // maduro, cinema: metal, trava mecânica e grave de trailer (Mixkit, ver public/som/FONTES-mewers.md).
  // Cada momento é uma mixagem pronta, sincronizada com a animação: a trava toca no tremor do
  // cadeado (0–300 ms) e o impacto grave cai em 300 ms, quando ele abre e o produto aparece.
  mewers: {
    toque: [{ arq: 'clique', vol: 0.6 }],
    concluir: [{ arq: 'mw-concluir', vol: 0.75, varia: 0.02, sobe: true }],
    desbloquear: [{ arq: 'mw-desbloquear', vol: 1 }],
    abrir: [{ arq: 'mw-abrir', vol: 0.45, varia: 0.04 }],
    conquista: [{ arq: 'mw-conquista', vol: 1 }],
    vibra: { toque: 10, concluir: [12, 30, 28], desbloquear: [30, 270, 60, 40, 30], abrir: 8, conquista: [10, 60, 10, 60, 10, 760, 80] },
  },
  // reverente: sem dinheiro no ouvido; brilho (luz) e virar de página
  liriuns: {
    toque: [{ arq: 'clique', vol: 0.4 }],
    concluir: [{ arq: 'brilho', vol: 0.45 }],
    desbloquear: [{ arq: 'brilho', vol: 0.6 }],
    abrir: [{ arq: 'papel', vol: 0.4 }],
    conquista: [{ arq: 'brilho', vol: 0.6 }],
    vibra: { toque: 6, concluir: 10, desbloquear: [10, 40, 14], abrir: V.nada, conquista: [10, 40, 14] },
  },
  // lúdico, papel: risco de lápis ao concluir, caixa no desbloqueio
  lapis: {
    toque: [{ arq: 'clique', vol: 0.6 }],
    concluir: [{ arq: 'lapis', vol: 0.7 }, { arq: 'pop', vol: 0.5, atraso: 260 }],
    desbloquear: [{ arq: 'destrava', vol: 0.5 }, { arq: 'cash3', vol: 0.8, atraso: 180 }],
    abrir: [{ arq: 'papel', vol: 0.5 }],
    conquista: [{ arq: 'subida', vol: 0.6 }, { arq: 'pop', vol: 0.6, atraso: 450 }],
    vibra: { toque: V.leve, concluir: V.sucesso, desbloquear: V.caixa, abrir: V.nada, conquista: V.caixa },
  },
};

const CHAVE = 'lt-som';
let casa: Casa = 'cozinha';
let ctx: AudioContext | null = null;
const buffers: Record<string, AudioBuffer> = {};
let destravado = false;

export function somLigado(): boolean { try { return localStorage.getItem(CHAVE) !== '0'; } catch { return true; } }
export function setSom(ligado: boolean) { try { localStorage.setItem(CHAVE, ligado ? '1' : '0'); } catch {} }

function carregar(arq: string) {
  if (!ctx || buffers[arq]) return;
  fetch(`/som/${arq}.mp3`).then(r => r.arrayBuffer()).then(a => ctx!.decodeAudioData(a, b => { buffers[arq] = b; })).catch(() => {});
}
/* Cria o contexto e decodifica os sons antes do primeiro toque (o contexto nasce suspenso e só
   destrava no gesto). Assim o som do primeiro toque, como "Liberar meu acesso", sai no mesmo
   quadro da animação, sem esperar download. */
function preparar() {
  if (ctx || typeof window === 'undefined') return;
  try {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    ctx = new AC();
    const usados = new Set<string>();
    Object.values(PERFIS[casa]).forEach(v => Array.isArray(v) && v.forEach((p: Passo) => usados.add(p.arq)));
    usados.forEach(carregar);
  } catch {}
}
function destravar() {
  if (destravado || typeof window === 'undefined') return;
  destravado = true;
  preparar();
  try { if (ctx && ctx.state === 'suspended') ctx.resume(); } catch {}
}
function tocarArq(arq: string, vol: number, rate = 1) {
  try {
    if (ctx && ctx.state === 'suspended') ctx.resume();
    const b = buffers[arq];
    if (ctx && b) {
      const s = ctx.createBufferSource(), g = ctx.createGain();
      g.gain.value = vol; s.buffer = b; s.playbackRate.value = rate; s.connect(g); g.connect(ctx.destination); s.start(0); return;
    }
    const a = new Audio(`/som/${arq}.mp3`); a.volume = vol; a.playbackRate = rate; (a as any).preservesPitch = false; a.play().catch(() => {});
  } catch {}
}
let ultimoSobe = 0, degrau = 0;
function altura(p: Passo): number {
  let r = 1;
  if (p.sobe) {
    const agora = Date.now();
    degrau = agora - ultimoSobe < 8000 ? Math.min(degrau + 1, 4) : 0;
    ultimoSobe = agora;
    r *= Math.pow(2, degrau / 12);
  }
  if (p.varia) r *= 1 + (Math.random() * 2 - 1) * p.varia;
  return r;
}
function vibrar(p: number | number[]) { try { if (p && navigator.vibrate) navigator.vibrate(p); } catch {} }

/** Toca um momento da gramática com o perfil da casa. */
export function momento(m: Momento) {
  destravar();
  const perfil = PERFIS[casa];
  vibrar(perfil.vibra[m]);
  if (!somLigado()) return;
  perfil[m].forEach(p => { const r = altura(p); p.atraso ? setTimeout(() => tocarArq(p.arq, p.vol, r), p.atraso) : tocarArq(p.arq, p.vol, r); });
}

/** Compatível com a v1. */
export const tocarCaixa = () => momento('desbloquear');

/** Chamar uma vez no layout raiz: iniciarSom('lapis'). */
export function iniciarSom(c: Casa = 'cozinha'): () => void {
  casa = c;
  if (typeof window === 'undefined') return () => {};
  const onFirst = () => destravar();
  const onClick = (e: MouseEvent) => {
    const alvo = (e.target as Element | null)?.closest?.('button, a, summary, [role="button"], [data-som]');
    if (!alvo || alvo.closest('[data-sem-som]')) return;
    momento('toque');
  };
  const ric = (window as any).requestIdleCallback || ((f: () => void) => setTimeout(f, 300));
  ric(preparar);
  addEventListener('pointerdown', onFirst, { once: true, capture: true });
  addEventListener('keydown', onFirst, { once: true, capture: true });
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
