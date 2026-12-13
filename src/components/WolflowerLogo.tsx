import React from 'react';

interface WolflowerLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Logotipo tipográfico provisório isolado em Fraunces 600.
 * Todas as cores via variáveis CSS para alternância automática entre tema claro e escuro.
 */
export const WolflowerLogo: React.FC<WolflowerLogoProps> = ({
  variant = 'light',
  className = '',
}) => {
  const baseColor =
    variant === 'dark' ? 'text-[var(--logo-hero-base)]' : 'text-[var(--logo-base)]';
  const flowColor =
    variant === 'dark' ? 'text-[var(--logo-hero-flow)]' : 'text-[var(--logo-flow)]';

  return (
    <span
      className={`font-display inline-flex items-baseline text-[21px] sm:text-[24px] md:text-[26px] font-semibold tracking-[-0.02em] leading-none whitespace-nowrap select-none ${baseColor} ${className}`}
      aria-label="Wolflower"
    >
      <span>Wol</span>
      <span className={flowColor}>flow</span>
      <span>er</span>
    </span>
  );
};
