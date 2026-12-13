import React from 'react';
import { Camera } from 'lucide-react';
import { isPlaceholder } from '../content/siteContent';

interface PlaceholderTextProps {
  text: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Destaca visualmente textos marcados com [PREENCHER: ...] para facilitar localização antes da publicação.
 */
export const PlaceholderText: React.FC<PlaceholderTextProps> = ({
  text,
  tone = 'light',
  className = '',
}) => {
  if (!isPlaceholder(text)) {
    return <span className={className}>{text}</span>;
  }

  const toneStyle =
    tone === 'dark'
      ? 'bg-[var(--bg-placeholder-hero)] text-[var(--text-gold-on-hero)] border border-[var(--border-hero)]'
      : 'bg-[var(--bg-placeholder)] text-[var(--text-gold)] border border-[var(--border-gold-accent)]';

  return (
    <span
      className={`inline-block max-w-full break-words rounded px-2 py-0.5 text-[0.9em] font-medium leading-snug ${toneStyle} ${className}`}
    >
      {text}
    </span>
  );
};

interface PartnerPhotoPlaceholderProps {
  label: string;
  aspect?: 'portrait' | 'landscape';
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Espaço reservado marcado explicitamente para fotos reais dos sócios.
 */
export const PartnerPhotoPlaceholder: React.FC<PartnerPhotoPlaceholderProps> = ({
  label,
  aspect = 'landscape',
  tone = 'light',
  className = '',
}) => {
  const aspectClass = aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]';
  const frameColors =
    tone === 'dark'
      ? 'bg-[var(--bg-hero-card)] border-[var(--border-hero)] text-[var(--text-on-hero)]'
      : 'bg-[var(--bg-alt)] border-[var(--border-subtle)] text-[var(--text-heading)]';
  const badgeColors =
    tone === 'dark'
      ? 'text-[var(--text-gold-on-hero)] border-[var(--border-hero)] bg-[var(--bg-hero)]'
      : 'text-[var(--text-gold)] border-[var(--border-gold-accent)] bg-[var(--bg-card)]';
  const iconBoxColors =
    tone === 'dark'
      ? 'border-[var(--border-hero)] text-[var(--text-gold-on-hero)]'
      : 'border-[var(--border-subtle)] text-[var(--text-link)]';

  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-[8px] border border-dashed p-6 text-center ${aspectClass} ${frameColors} ${className}`}
      role="img"
      aria-label={label}
    >
      <div
        className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-[8px] border ${iconBoxColors}`}
      >
        <Camera className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <span className={`mb-2 inline-block rounded border px-2.5 py-1 text-xs font-semibold ${badgeColors}`}>
        [PLACEHOLDER: Foto real]
      </span>
      <p className="max-w-[28ch] text-sm leading-relaxed opacity-90">{label}</p>
    </div>
  );
};
