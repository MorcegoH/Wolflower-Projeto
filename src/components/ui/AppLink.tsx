import type { ComponentProps, MouseEvent } from 'react';
import { scrollToSection } from '@/lib/motion';
import { appHref, useRouter } from '@/lib/router';

interface AppLinkProps extends Omit<ComponentProps<'a'>, 'href'> {
  /** Caminho interno ("/contato", "/solucoes#clientes") ou seção da página atual ("#metodo-flow"). */
  to: string;
}

/** Ctrl, Cmd, Shift ou Alt + clique devem manter o comportamento do navegador (ex.: nova aba). */
function isPlainClick(event: MouseEvent): boolean {
  return !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
}

/** Link interno: navega sem recarregar a página. */
export function AppLink({ to, onClick, ...anchorProps }: AppLinkProps) {
  const { navigate } = useRouter();
  const isSectionLink = to.startsWith('#');

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!isPlainClick(event)) return;

    event.preventDefault();
    if (isSectionLink) scrollToSection(to.slice(1));
    else navigate(to);
  };

  return <a {...anchorProps} href={isSectionLink ? to : appHref(to)} onClick={handleClick} />;
}
