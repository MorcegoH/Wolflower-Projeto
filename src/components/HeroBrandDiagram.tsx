import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

type BrandStateKey = 'wolf' | 'flow' | 'flower';

interface BrandStateConfig {
  key: BrandStateKey;
  word: string;
  label: string;
  litRange: [number, number]; // índices inclusivos base 0 nas 9 letras de "Wolflower"
  sentence: string;
}

const LETTERS = ['W', 'o', 'l', 'f', 'l', 'o', 'w', 'e', 'r'] as const;

const CYCLE_ORDER: BrandStateKey[] = ['wolf', 'flow', 'flower'];

const STATES: Record<BrandStateKey, BrandStateConfig> = {
  wolf: {
    key: 'wolf',
    word: 'wolf',
    label: 'Operações',
    litRange: [0, 3], // letras 1 a 4 (W-o-l-f)
    sentence:
      'Força e estratégia na operação: Supply Chain, Compras Estratégicas e Comércio Exterior.',
  },
  flow: {
    key: 'flow',
    word: 'flow',
    label: 'Processos e Projetos',
    litRange: [3, 6], // letras 4 a 7 (f-l-o-w)
    sentence:
      'Processos e projetos que andam sem depender de heróis: PMO, KPIs e gestão de mudanças.',
  },
  flower: {
    key: 'flower',
    word: 'flower',
    label: 'Clientes',
    litRange: [3, 8], // letras 4 a 9 (f-l-o-w-e-r)
    sentence: 'Cuidado que faz o cliente voltar: Customer Success e Customer Experience.',
  },
};

interface HeroBrandDiagramProps {
  className?: string;
}

/**
 * Componente interativo do nome no Hero, isolado para troca futura pela foto dos sócios.
 * Estado inicial: "flow". Alterna a cada 3,2s entre wolf, flow e flower, pausando no hover
 * e parando definitivamente ao clicar em uma aba (ou quando prefers-reduced-motion está ativo).
 */
export const HeroBrandDiagram: React.FC<HeroBrandDiagramProps> = ({ className = '' }) => {
  const [activeState, setActiveState] = useState<BrandStateKey>('flow');
  const [autoStopped, setAutoStopped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (autoStopped || isHovered || reducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveState((current) => {
        const idx = CYCLE_ORDER.indexOf(current);
        return CYCLE_ORDER[(idx + 1) % CYCLE_ORDER.length];
      });
    }, 3200);

    return () => window.clearInterval(timer);
  }, [autoStopped, isHovered, reducedMotion]);

  const currentConfig = STATES[activeState];
  const [litStart, litEnd] = currentConfig.litRange;

  const handleTabClick = (key: BrandStateKey) => {
    setActiveState(key);
    setAutoStopped(true);
  };

  const handleFrontsLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('as-tres-frentes')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div
      className={`text-left ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Rótulo pequeno em caixa alta */}
      <p className="text-[12px] font-bold tracking-[0.16em] text-[var(--hero-diagram-kicker)] uppercase">
        UM NOME, TRÊS FRENTES
      </p>

      {/* 2 & 3. Palavra "Wolflower" com cada letra em span próprio */}
      <p
        aria-label="Wolflower"
        className="mt-2 font-display text-[clamp(40px,12.5vw,56px)] leading-[1.06] font-semibold tracking-[-0.02em] whitespace-nowrap select-none sm:text-[68px] lg:text-[74px] xl:text-[88px]"
      >
        {LETTERS.map((char, index) => {
          const isLit = index >= litStart && index <= litEnd;
          return (
            <span
              key={`${char}-${index}`}
              aria-hidden="true"
              className={`inline-block border-b-[3px] pb-1 ${
                reducedMotion
                  ? ''
                  : 'transition-[color,border-color] duration-[450ms] ease-out'
              } ${
                isLit
                  ? 'border-[var(--hero-diagram-underline)] text-[var(--hero-diagram-lit)]'
                  : 'border-transparent text-[var(--hero-diagram-dim)]'
              }`}
            >
              {char}
            </span>
          );
        })}
      </p>

      {/* 4. Três abas em grade de 3 colunas */}
      <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-5">
        {CYCLE_ORDER.map((key) => {
          const item = STATES[key];
          const isActive = activeState === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleTabClick(key)}
              className={`group flex min-h-[44px] flex-col items-start border-t-2 pt-3 text-left ${
                reducedMotion
                  ? ''
                  : 'transition-colors duration-[450ms] ease-out'
              } ${
                isActive
                  ? 'border-[var(--hero-diagram-underline)]'
                  : 'border-[var(--hero-diagram-tab-inactive-line)] hover:border-[var(--hero-diagram-lit)]'
              }`}
            >
              <span
                className={`font-display text-[19px] sm:text-[22px] leading-tight font-semibold italic ${
                  reducedMotion ? '' : 'transition-colors duration-[450ms] ease-out'
                } ${
                  isActive
                    ? 'text-[var(--hero-diagram-lit)]'
                    : 'text-[var(--hero-diagram-tab-inactive-text)] group-hover:text-[var(--hero-diagram-copy)]'
                }`}
              >
                {item.word}
              </span>
              <span
                className={`mt-1 text-[12px] sm:text-[13px] leading-snug font-semibold ${
                  reducedMotion ? '' : 'transition-colors duration-[450ms] ease-out'
                } ${
                  isActive
                    ? 'text-[var(--hero-diagram-tab-active-label)]'
                    : 'text-[var(--hero-diagram-tab-inactive-text)] group-hover:text-[var(--hero-diagram-copy)]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* 5. Frase que muda conforme o estado */}
      <p
        aria-live="polite"
        className="mt-5 min-h-[78px] sm:min-h-[54px] text-[16px] sm:text-[17px] leading-[1.5] text-[var(--hero-diagram-copy)]"
      >
        {currentConfig.sentence}
      </p>

      {/* 6. Link para a seção das três frentes */}
      <div className="mt-2">
        <a
          href="#as-tres-frentes"
          onClick={handleFrontsLink}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[var(--hero-diagram-lit)] underline-offset-4 hover:underline"
        >
          <span>Conheça as três frentes</span>
          <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
