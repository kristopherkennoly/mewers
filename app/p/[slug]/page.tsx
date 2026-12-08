import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PAGINAS, getPagina } from '@/lib/paginas';
import { Vista, NumeroVisto, Carimbo } from '@/components/Venda';
import { IconCheck, IconChevron } from '@/components/Icons';
import Rastreio from '@/components/Rastreio';
import '../venda.css';

/** Página de venda de um front (molde MOLDE-PAGINA-DE-VENDA.md, 21 blocos, sem VSL). */
export function generateStaticParams() {
  return PAGINAS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = getPagina(params.slug);
  if (!d) return {};
  return { title: `${d.produto.name} · Mewers`, description: d.pg.sub };
}

/** Peça-imagem da página: abaixo da dobra é lazy. */
function Peca({ src, alt, w, h, topo, className = '' }: { src: string; alt: string; w: number; h: number; topo?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`v-peca ${className}`} src={src} alt={alt} width={w} height={h}
      {...(topo ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const, decoding: 'async' as const })} />
  );
}

const reais = (v: number) => `R$ ${v.toFixed(2).replace('.', ',').replace(',00', '')}`;

function Botao({ href, texto, nota }: { href: string; texto: string; nota?: string }) {
  return (
    <div className="v-cta">
      <a className="btn big mv-chama" href={href}>{texto} <IconChevron size={20} /></a>
      {nota && <span className="v-cta-nota">{nota}</span>}
    </div>
  );
}

export default function PaginaVenda({ params }: { params: { slug: string } }) {
  const d = getPagina(params.slug);
  if (!d) notFound();
  const { pg, produto, programa } = d;
  const total = pg.pilha.reduce((s, i) => s + i.valor, 0);
  const etapas = programa.modules;
  const href = produto.checkoutUrl;

  return (
    <main className="venda">
      <Rastreio conteudo={produto.name} valor={Number(produto.price.replace(/[^\d,]/g, '').replace(',', '.')) || 0} />
      {/* 1 · Logo-título (arte) */}
      <header className="v-topo">
        <Peca src={pg.img.logo} alt={`${pg.marca[0]} · ${pg.marca[1]}`} w={900} h={pg.img.logoH ?? 459} topo className="v-logo mv-revela" />
      </header>

      {/* 2 · Dor · 3 · Headline · 4 · Pílula */}
      <section className="v-hero">
        <p className="v-dor mv-entra" style={{ ['--i' as string]: 3 }}>{pg.dor}</p>
        <h1 className="v-h1 mv-entra" style={{ ['--i' as string]: 4 }}>
          {pg.headline.antes}<b>{pg.headline.destaque1}</b>{pg.headline.meio}<b>{pg.headline.destaque2}</b>{pg.headline.depois}
        </h1>
        <p className="v-sub mv-entra" style={{ ['--i' as string]: 5 }}>{pg.sub}</p>
        <span className="v-pilula mv-entra" style={{ ['--i' as string]: 6 }}><IconCheck size={15} /> {pg.pilula}</span>
      </section>

      {/* 5 · Antes e depois em números de uso (arte) */}
      <section className="v-ad">
        <Peca src={pg.img.antesDepois} w={800} h={1000}
          alt={`Hoje contra com o ${pg.marca[0]}: ` + pg.antesDepois.map((l) => `${l.rotulo}, ${l.hoje} para ${l.depois} (${l.depoisNota})`).join('; ')} />
        <p className="v-nota">{pg.antesDepoisNota}</p>
      </section>

      {/* 6 · Botão 1 (versão A: botão no topo) */}
      <Botao href={href} texto={pg.cta} nota={`${pg.parcela} ou ${produto.price} à vista`} />

      {/* 7 · Agitação */}
      <Vista as="section" className="v-bloco">
        <h2 className="v-h2">Eu sei.</h2>
        <Peca src={pg.img.avatar} w={800} h={1000} alt={pg.img.avatarAlt ?? 'Rapaz tirando selfie de perfil no espelho, frustrado, pensando: cadê meu maxilar?'} className="v-foto" />
        <ul className="v-pensa">{pg.euSei.map((t) => <li key={t}>{t}</li>)}</ul>
      </Vista>

      {/* 8 · Compromisso */}
      <Vista as="section" className="v-bloco v-comp">
        <p>{pg.compromisso}</p>
        <strong>Se a resposta é SIM, o {pg.marca[0]} é pra você.</strong>
      </Vista>

      {/* 9 · Mecanismo: causa e solução com nome */}
      <section className="v-bloco">
        <Vista><span className="v-kicker">{pg.causa.kicker ?? 'O que esconde o seu maxilar'}</span><h2 className="v-h2">{pg.causa.nome}</h2><p className="v-txt">{pg.causa.texto}</p></Vista>
        <Vista><span className="v-kicker">{pg.solucao.kicker ?? 'Como tirar'}</span><h2 className="v-h2">{pg.solucao.nome}</h2></Vista>
        <Peca src={pg.img.metodo} w={800} h={800} alt={`Mockup do ${pg.pilha[0].nome} no celular e no tablet, feito por Mewers`} className="v-foto" />
        <ol className="v-fases">
          {pg.solucao.fases.map((f, i) => (
            <Vista as="li" key={f.n} i={i}>
              <span className="v-fase-n">{f.n}</span>
              <span><strong>{f.nome}</strong> <em>{f.dias}</em><br />{f.texto}</span>
            </Vista>
          ))}
        </ol>
        <p className="v-nota">{pg.solucao.aviso}</p>
      </section>

      {/* 10 · Benefícios (grade de ícones) */}
      <section className="v-bloco">
        <h2 className="v-h2">Com o {pg.marca[0]} você vai:</h2>
        <Peca src={pg.img.beneficios} w={800} h={800} alt={pg.img.beneficiosAlt} />
      </section>

      {/* 11 · O que você recebe (as etapas reais do app) */}
      <section className="v-bloco">
        <h2 className="v-h2">O que você recebe</h2>
        <p className="v-txt">{etapas.length} etapas no app, cada uma com passo a passo e checklist.</p>
        <ul className="v-etapas">
          {etapas.map((m, i) => (
            <Vista as="li" key={m.tag} i={Math.min(i, 5)}>
              <span className="v-etapa-tag">{m.tag}</span>
              <span><strong>{m.title}</strong><small>{m.subtitle} · {m.minutes} min · {m.checklist.length} checks</small></span>
            </Vista>
          ))}
        </ul>
        {pg.img.bonus && (
          <div className="v-bonus">
            <span className="v-kicker">De bônus</span>
            <h3 className="v-h3">{pg.pilha[1]?.nome.replace(/^Bônus: /, '')}</h3>
            <Peca src={pg.img.bonus} w={800} h={800} alt={`Mockup do ${pg.pilha[1]?.nome}, feito por Mewers`} />
          </div>
        )}
      </section>

      {/* 13 · Prova do produto (telas reais; sem depoimento até haver um de verdade) */}
      <section className="v-bloco">
        <h2 className="v-h2">É assim dentro do app</h2>
        <Peca src={pg.img.telas} w={1000} h={1013} alt={pg.telas.map((t) => t.legenda).join('. ')} className="v-telas" />
        <ul className="v-legendas">{pg.telas.map((t) => <li key={t.legenda}>{t.legenda}</li>)}</ul>
      </section>

      {/* 14 · Pilha de valor · 15 · Carimbo e preço · 16 · Botão 2 */}
      <section className="v-bloco v-oferta">
        <h2 className="v-h2">Recapitulando</h2>
        {pg.img.caixa && <Peca src={pg.img.caixa} w={800} h={800} alt={`Tudo o que vem no ${pg.marca[0]}: liberado`} />}
        <ul className="v-pilha">
          {pg.pilha.map((it, i) => (
            <Vista as="li" key={it.nome} i={i}>
              <span><strong>{it.nome}</strong><small>{it.nota}</small></span>
              <span className="v-pilha-v">{reais(it.valor)}</span>
            </Vista>
          ))}
          <Vista as="li" i={pg.pilha.length}>
            <span><strong>Checklist e progresso salvos no app</strong><small>marca cada dia e vê a barra subir</small></span>
            <span className="v-pilha-v inc">incluso</span>
          </Vista>
        </ul>
        <p className="v-total">Deveria custar <s>R$ <NumeroVisto para={Math.floor(total)} />{total % 1 ? `,${Math.round((total % 1) * 100)}` : ''}</s></p>
        <div className="v-preco">
          <Carimbo texto="Liberado" />
          <span className="v-de">De {reais(total)} por</span>
          <span className="v-parcela">{pg.parcela}</span>
          <span className="v-vista">ou {produto.price} à vista</span>
        </div>
        <Botao href={href} texto={pg.cta} nota="Acesso na hora, no app." />
      </section>

      {/* 17 · Como você recebe */}
      <section className="v-bloco">
        <h2 className="v-h2">Como você recebe</h2>
        <ol className="v-passos">
          {['Você paga na Ticto, no Pix ou no cartão.', 'Cria o seu acesso com o mesmo e-mail da compra.', `O ${pg.marca[0]} abre na hora, dentro do app.`].map((t, i) => (
            <Vista as="li" key={t} i={i}><span className="v-fase-n">{i + 1}</span>{t}</Vista>
          ))}
        </ol>
      </section>

      {/* 18 · Garantia · 19 · Quem está por trás */}
      <section className="v-bloco v-garantia">
        <span className="v-selo7">7<small>dias</small></span>
        <div><strong>Garantia de 7 dias</strong><p>Não gostou? Pelo Código de Defesa do Consumidor você pede o reembolso pela Ticto em até 7 dias, sem precisar explicar.</p></div>
      </section>
      <section className="v-bloco v-quem">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/marca/simbolo-mewers-t.png" alt="" width={44} height={44} loading="lazy" />
        <p>{pg.quem}</p>
      </section>

      {/* 20 · Duas opções */}
      <section className="v-bloco">
        <h2 className="v-h2">Agora são duas opções</h2>
        {pg.img.opcoes && <Peca src={pg.img.opcoes} w={900} h={506} alt={pg.img.opcoesAlt ?? 'Opção 1: continuar igual. Opção 2: 21 dias, um check por dia.'} />}
        <div className="v-opcao ruim"><strong>Opção 1</strong><p>{pg.opcao1}</p></div>
        <div className="v-opcao boa"><strong>Opção 2</strong><p>{pg.opcao2}</p></div>
      </section>

      {/* 21 · Botão 3, FAQ e rodapé */}
      <Botao href={href} texto={pg.cta} nota={`${pg.parcela} ou ${produto.price} à vista · acesso na hora`} />
      <section className="v-bloco">
        <h2 className="v-h2">Perguntas</h2>
        {pg.faq.map((f) => (
          <details key={f.p} className="v-faq"><summary>{f.p}</summary><p>{f.r}</p></details>
        ))}
      </section>
      <footer className="v-rodape">
        <p>Mewers Comunidade · @mewersoficial</p>
        <p>Este site não é afiliado ao Facebook nem à Meta. O conteúdo é de hábito e rotina e não substitui médico ou dentista. Os resultados variam de pessoa para pessoa.</p>
      </footer>
    </main>
  );
}
