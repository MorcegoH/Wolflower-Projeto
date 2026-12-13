import type { ReactNode } from 'react';
import { AppLink } from './AppLink';
import { ArrowIcon } from './ArrowIcon';
import { buttonStyles } from './buttonStyles';
import type { ButtonSize } from './buttonStyles';

interface DiagnosticoLinkProps {
  children: ReactNode;
  size?: ButtonSize;
  className?: string;
  onClick?: () => void;
}

/** Principal chamada do site: leva ao agendamento do Diagnóstico Flow. */
export function DiagnosticoLink({ children, size, className, onClick }: DiagnosticoLinkProps) {
  return (
    <AppLink to="/diagnostico" onClick={onClick} className={buttonStyles({ size, className })}>
      <span>{children}</span>
      <ArrowIcon />
    </AppLink>
  );
}
