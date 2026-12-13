interface WolflowerLogoProps {
  /** Use "dark" sobre o fundo azul-marinho. */
  variant?: 'light' | 'dark';
}

const COLORS = {
  light: { base: 'text-[var(--logo-base)]', flow: 'text-[var(--logo-flow)]' },
  dark: { base: 'text-[var(--logo-hero-base)]', flow: 'text-[var(--logo-hero-flow)]' },
};

/** Logotipo tipográfico provisório. */
export function WolflowerLogo({ variant = 'light' }: WolflowerLogoProps) {
  const { base, flow } = COLORS[variant];

  return (
    <span
      className={`font-display inline-flex items-baseline text-[21px] sm:text-[24px] md:text-[26px] font-semibold tracking-[-0.02em] leading-none whitespace-nowrap select-none ${base}`}
      aria-label="Wolflower"
    >
      <span>Wol</span>
      <span className={flow}>flow</span>
      <span>er</span>
    </span>
  );
}
