import CheckoutSheet from '@/components/CheckoutSheet';

/** Área de membros: o checkout da Ticto abre numa folha por cima, sem sair do app. */
export default function AreaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <CheckoutSheet />
    </>
  );
}
