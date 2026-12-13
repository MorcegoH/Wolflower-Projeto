import { isPlaceholder } from '@/lib/placeholder';
import { PlaceholderText } from './Placeholder';

interface ContactLinkProps {
  /** E-mail ou URL vindos de src/content. */
  value: string;
  kind: 'email' | 'url';
  /** Texto do link. Por padrão, o próprio valor. */
  label?: string;
  tone?: 'light' | 'dark';
  className: string;
}

/** Link de contato que, enquanto o dado não for preenchido, mostra o marcador de pendência. */
export function ContactLink({ value, kind, label = value, tone, className }: ContactLinkProps) {
  if (isPlaceholder(value)) {
    return <PlaceholderText text={value} tone={tone} className="mt-1" />;
  }
  if (kind === 'email') {
    return (
      <a href={`mailto:${value}`} className={className}>
        {label}
      </a>
    );
  }
  return (
    <a href={value} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
    </a>
  );
}
