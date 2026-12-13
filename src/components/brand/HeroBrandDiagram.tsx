import { useEffect, useState } from 'react';
import { AppLink } from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { usePrefersReducedMotion } from '@/lib/motion';

const LETTERS = [...'Wolflower'];
const ROTATION_INTERVAL_MS = 3200;
const COLOR_TRANSITION =
  'motion-safe:transition-colors motion-safe:duration-[450ms] motion-safe:ease-out';

/** litRange: primeira e última letra acesas em "Wolflower" (índices a partir de 0). */
const FRONTS = [
  {
    word: 'wolf',
    label: 'Operações',
    litRange: [0, 3],
    sentence:
      'Força e estratégia na operação: Supply Chain, Compras Estratégicas e Comércio Exterior.',
  },
  {
    word: 'flow',
    label: 'Processos e Projetos',
    litRange: [3, 6],
    sentence:
      'Processos e projetos que andam sem depender de heróis: PMO, KPIs e gestão de mudanças.',
  },
  {
    word: 'flower',
    label: 'Clientes',
    litRange: [3, 8],
    sentence: 'Cuidado que faz o cliente voltar: Customer Success e Customer Experience.',
  },
] as const;

const FLOW_INDEX = 1;

/**
 * Mostra as três frentes escondidas no nome da marca. Alterna sozinho, pausa com o mouse em cima
 * e para de vez quando o visitante escolhe uma aba ou prefere movimento reduzido.
 */
export function HeroBrandDiagram() {
  const [activeIndex, setActiveIndex] = useState(FLOW_INDEX);
  const [hasChosen, setHasChosen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isRotating = !hasChosen && !isHovered && !prefersReducedMotion;

  useEffect(() => {
    if (!isRotating) return;
    const timer = window.setInterval(
      () => setActiveIndex((index) => (index + 1) % FRONTS.length),
      ROTATION_INTERVAL_MS
    );
    return () => window.clearInterval(timer);
  }, [isRotating]);

  const { litRange, sentence } = FRONTS[activeIndex];
  const [firstLit, lastLit] = litRange;

  const chooseFront = (index: number) => {
    setActiveIndex(index);
    setHasChosen(true);
  };

  return (
    <div
      className="text-left"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <p className="text-[12px] font-bold tracking-[0.16em] text-[var(--hero-diagram-kicker)] uppercase">
        UM NOME, TRÊS FRENTES
      </p>

      <p
        aria-label="Wolflower"
        className="mt-2 font-display text-[clamp(40px,12.5vw,56px)] leading-[1.06] font-semibold tracking-[-0.02em] whitespace-nowrap select-none sm:text-[68px] lg:text-[74px] xl:text-[88px]"
      >
        {LETTERS.map((letter, index) => {
          const isLit = index >= firstLit && index <= lastLit;
          return (
            <span
              key={index}
              aria-hidden="true"
              className={`inline-block border-b-[3px] pb-1 ${COLOR_TRANSITION} ${
                isLit
                  ? 'border-[var(--hero-diagram-underline)] text-[var(--hero-diagram-lit)]'
                  : 'border-transparent text-[var(--hero-diagram-dim)]'
              }`}
            >
              {letter}
            </span>
          );
        })}
      </p>

      <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-5">
        {FRONTS.map((front, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={front.word}
              type="button"
              aria-pressed={isActive}
              onClick={() => chooseFront(index)}
              className={`group flex min-h-[44px] flex-col items-start border-t-2 pt-3 text-left ${COLOR_TRANSITION} ${
                isActive
                  ? 'border-[var(--hero-diagram-underline)]'
                  : 'border-[var(--hero-diagram-tab-inactive-line)] hover:border-[var(--hero-diagram-lit)]'
              }`}
            >
              <span
                className={`font-display text-[19px] sm:text-[22px] leading-tight font-semibold italic ${COLOR_TRANSITION} ${
                  isActive
                    ? 'text-[var(--hero-diagram-lit)]'
                    : 'text-[var(--hero-diagram-tab-inactive-text)] group-hover:text-[var(--hero-diagram-copy)]'
                }`}
              >
                {front.word}
              </span>
              <span
                className={`mt-1 text-[12px] sm:text-[13px] leading-snug font-semibold ${COLOR_TRANSITION} ${
                  isActive
                    ? 'text-[var(--hero-diagram-tab-active-label)]'
                    : 'text-[var(--hero-diagram-tab-inactive-text)] group-hover:text-[var(--hero-diagram-copy)]'
                }`}
              >
                {front.label}
              </span>
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-5 min-h-[78px] sm:min-h-[54px] text-[16px] sm:text-[17px] leading-[1.5] text-[var(--hero-diagram-copy)]"
      >
        {sentence}
      </p>

      <div className="mt-2">
        <AppLink
          to="#as-tres-frentes"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[var(--hero-diagram-lit)] underline-offset-4 hover:underline"
        >
          <span>Conheça as três frentes</span>
          <ArrowIcon />
        </AppLink>
      </div>
    </div>
  );
}
