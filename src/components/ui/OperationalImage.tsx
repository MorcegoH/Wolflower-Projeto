import { useState } from 'react';
import { Layers } from 'lucide-react';
import type { SiteImage } from '@/content/types';

interface OperationalImageProps {
  image: SiteImage;
  /** Proporção da moldura, ex.: "aspect-[16/9]". */
  className: string;
  /** Use em imagens do topo da página, que não devem esperar a rolagem para carregar. */
  priority?: boolean;
}

export function OperationalImage({ image, className, priority = false }: OperationalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-hero)] ${className}`}
    >
      {hasError ? (
        <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-[var(--bg-hero-card)] p-6 text-center">
          <Layers
            className="mb-2 h-8 w-8 text-[var(--text-gold-on-hero)]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <p className="max-w-xs text-sm text-[var(--text-on-hero-secondary)]">{image.alt}</p>
        </div>
      ) : (
        <>
          <img
            src={image.src}
            alt={image.alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            onError={() => setHasError(true)}
            className="wf-photo h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg-hero)]/55 via-transparent to-transparent"
            aria-hidden="true"
          />
        </>
      )}
    </div>
  );
}
