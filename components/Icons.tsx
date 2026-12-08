// Ícones de linha do app (SVG, 24x24, herdam a cor do texto).
type P = { size?: number; className?: string };
const base = (size = 22) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
});

export const IconHome = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20h5v-6h4v6h5V9.5" /></svg>
);
export const IconFeed = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M8 9h8M8 13h8M8 17h5" /></svg>
);
export const IconLock = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><rect x="4.5" y="10.5" width="15" height="10" rx="3" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" /></svg>
);
export const IconUnlock = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><rect x="4.5" y="10.5" width="15" height="10" rx="3" /><path d="M8 10.5V7.5a4 4 0 0 1 7.7-1.5" /></svg>
);
export const IconProgresso = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 20h16" /><rect x="5.5" y="12" width="3.2" height="5.5" rx="1" /><rect x="10.4" y="8" width="3.2" height="9.5" rx="1" /><rect x="15.3" y="4" width="3.2" height="13.5" rx="1" /></svg>
);
export const IconUser = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="8" r="4" /><path d="M4 20.5c1.5-3.6 4.5-5.5 8-5.5s6.5 1.9 8 5.5" /></svg>
);
export const IconBell = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></svg>
);
export const IconPlay = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
);
export const IconCheck = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const IconChevron = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="m9 5 7 7-7 7" /></svg>
);
export const IconBack = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="m15 5-7 7 7 7" /></svg>
);
export const IconHeart = ({ size, className, filled }: P & { filled?: boolean }) => (
  <svg {...base(size)} className={className}><path d="M12 20s-7.5-4.4-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.6 12 20 12 20z" fill={filled ? 'currentColor' : 'none'} /></svg>
);
export const IconComment = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4.5 18.5 5.8 15A7.5 7.5 0 1 1 9 18.6z" /></svg>
);
export const IconBolt = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z" fill="currentColor" /></svg>
);
export const IconClock = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
);
export const IconLogout = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M14 4.5h4.5v15H14" /><path d="M10 8 6 12l4 4M6 12h9" /></svg>
);
export const IconWhats = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.3 18.6z" /><path d="M9.2 9.3c.3 2.2 2.6 4.5 5 5l1-1.1-1.6-.9-.8.7c-.9-.4-1.9-1.4-2.3-2.3l.7-.8-.9-1.6z" fill="currentColor" stroke="none" /></svg>
);
