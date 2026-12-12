import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface OperationalImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const OperationalImage: React.FC<OperationalImageProps> = ({
  src,
  alt,
  className = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-hero)] ${className}`}
    >
      {!hasError ? (
        <>
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="wf-photo h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg-hero)]/55 via-transparent to-transparent"
            aria-hidden="true"
          />
        </>
      ) : (
        <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-[var(--bg-hero-card)] p-6 text-center text-[var(--text-on-hero)]">
          <Layers
            className="mb-2 h-8 w-8 text-[var(--text-gold-on-hero)]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <p className="max-w-xs text-sm text-[var(--text-on-hero-secondary)]">{alt}</p>
        </div>
      )}
    </div>
  );
};
