const BASE =
  'inline-flex items-center justify-center gap-2 rounded-[8px] font-bold transition-colors duration-200';

const VARIANTS = {
  primary:
    'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)]',
  surface:
    'border border-[var(--border-strong)] bg-[var(--btn-surface-bg)] text-[var(--btn-surface-text)] hover:bg-[var(--btn-surface-hover)]',
  /** Contorno discreto, para ações secundárias. */
  outline:
    'border border-[var(--border-strong)] bg-[var(--bg-page)] text-[var(--text-heading)] hover:bg-[var(--bg-alt)]',
  outlineLink:
    'border border-[var(--text-link)] text-[var(--text-link)] hover:bg-[var(--bg-alt)]',
  /** Para uso sobre o fundo azul-marinho. */
  outlineOnHero:
    'border border-[var(--border-hero-outline)] text-[var(--text-on-hero)] hover:bg-[var(--bg-hero-card)]',
} as const;

const SIZES = {
  sm: 'min-h-[44px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-sm',
  /** Chamadas de destaque: texto maior e em uma só linha a partir de telas médias. */
  hero: 'min-h-[46px] px-5 py-2.5 text-center text-[15px] sm:px-6 sm:whitespace-nowrap',
  cta: 'min-h-[48px] px-5 py-3 text-center text-[15px] sm:px-6 sm:whitespace-nowrap',
} as const;

export type ButtonSize = keyof typeof SIZES;

interface ButtonStyleOptions {
  variant?: keyof typeof VARIANTS;
  size?: ButtonSize;
  className?: string;
}

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className = '',
}: ButtonStyleOptions = {}): string {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`.trim();
}

/** Link de ação sem moldura, com a mesma área de toque dos botões. */
export const TEXT_LINK_STYLES =
  'inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[var(--text-link)] transition-colors hover:text-[var(--text-link-hover)]';
