import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

/** Revela o conteúdo suavemente quando ele entra na tela. O CSS desliga o efeito em movimento reduzido. */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`wf-reveal ${visible ? 'wf-visible' : ''}`}>
      {children}
    </div>
  );
}
