import { useSyncExternalStore } from 'react';

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function subscribe(onChange: () => void) {
  reducedMotionQuery.addEventListener('change', onChange);
  return () => reducedMotionQuery.removeEventListener('change', onChange);
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, () => reducedMotionQuery.matches);
}

/** Rola até o elemento com o id informado. Retorna false se ele não existir na página. */
export function scrollToSection(id: string): boolean {
  const section = document.getElementById(id);
  if (!section) return false;

  section.scrollIntoView({
    behavior: reducedMotionQuery.matches ? 'instant' : 'smooth',
    block: 'start',
  });
  return true;
}
