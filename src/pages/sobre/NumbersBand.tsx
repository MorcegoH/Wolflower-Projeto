import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/motion';

const DURATION_MS = 1200;
const NUMBER = /\d+(?:,\d+)?/g;

/** Escala cada número do texto ("5,66% → 3,60%") mantendo sinais, unidades e casas decimais. */
function scaleNumbers(value: string, progress: number): string {
  return value.replace(NUMBER, (match) => {
    const decimals = match.split(',')[1]?.length ?? 0;
    return (Number(match.replace(',', '.')) * progress).toFixed(decimals).replace('.', ',');
  });
}

/** Avança de 0 a 1 a partir do momento em que o elemento entra na tela. */
function useCountProgress() {
  const ref = useRef<HTMLUListElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node || reducedMotion) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        let start: number | undefined;
        const step = (time: number) => {
          start ??= time;
          const elapsed = Math.min((time - start) / DURATION_MS, 1);
          setProgress(1 - (1 - elapsed) ** 3);
          if (elapsed < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return { ref, progress: reducedMotion ? 1 : progress };
}

interface NumbersBandProps {
  items: { value: string; label: string }[];
  size: 'lg' | 'sm';
  className: string;
}

export function NumbersBand({ items, size, className }: NumbersBandProps) {
  const { ref, progress } = useCountProgress();
  const valueSize = size === 'lg' ? 'text-3xl' : 'text-2xl';

  return (
    <ul ref={ref} className={`grid gap-x-6 gap-y-8 ${className}`}>
      {items.map(({ value, label }) => (
        <li key={label} className="border-t-2 border-[var(--flow-accent)] pt-4">
          <p className={`font-display font-semibold tabular-nums ${valueSize}`}>
            <span className="sr-only">{value}</span>
            <span aria-hidden="true">{scaleNumbers(value, progress)}</span>
          </p>
          <p className="mt-2 text-sm leading-snug opacity-90">{label}</p>
        </li>
      ))}
    </ul>
  );
}
