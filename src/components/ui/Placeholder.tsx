import { Camera } from 'lucide-react';
import { isPlaceholder } from '@/lib/placeholder';

interface PlaceholderTextProps {
  text: string;
  tone?: 'light' | 'dark';
  className?: string;
}

const TEXT_TONES = {
  light:
    'bg-[var(--bg-placeholder)] text-[var(--text-gold)] border-[var(--border-gold-accent)]',
  dark: 'bg-[var(--bg-placeholder-hero)] text-[var(--text-gold-on-hero)] border-[var(--border-hero)]',
};

/** Exibe o texto; se ainda for um [PREENCHER: ...], destaca-o para ser localizado antes da publicação. */
export function PlaceholderText({ text, tone = 'light', className = '' }: PlaceholderTextProps) {
  if (!isPlaceholder(text)) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      className={`inline-block max-w-full break-words rounded border px-2 py-0.5 text-[0.9em] font-medium leading-snug ${TEXT_TONES[tone]} ${className}`}
    >
      {text}
    </span>
  );
}

interface PartnerPhotoPlaceholderProps {
  label: string;
  orientation: 'portrait' | 'landscape';
}

/** Espaço reservado para as fotos reais dos sócios. */
export function PartnerPhotoPlaceholder({ label, orientation }: PartnerPhotoPlaceholderProps) {
  const aspect = orientation === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]';

  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-[8px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-alt)] p-6 text-center text-[var(--text-heading)] ${aspect}`}
      role="img"
      aria-label={label}
    >
      <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-link)]">
        <Camera className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <span className="mb-2 inline-block rounded border border-[var(--border-gold-accent)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-semibold text-[var(--text-gold)]">
        [PLACEHOLDER: Foto real]
      </span>
      <p className="max-w-[28ch] text-sm leading-relaxed opacity-90">{label}</p>
    </div>
  );
}
