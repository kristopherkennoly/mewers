import type { EcosystemProduct } from '@/lib/content';

/**
 * Selo do método, embaixo do título. Some quando o nome já carrega o método
 * (ex.: "Rotina 21 Dias · Relógio Travado"), para não repetir.
 */
export default function Selo({ p, className = '' }: { p: Pick<EcosystemProduct, 'name' | 'metodo'>; className?: string }) {
  if (!p.metodo || p.name.toLowerCase().includes(p.metodo.toLowerCase())) return null;
  return <span className={`selo ${className}`.trim()}>{p.metodo}</span>;
}
