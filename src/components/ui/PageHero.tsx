import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Botões ou links exibidos abaixo do subtítulo. */
  actions?: ReactNode;
  /** Imagem ao lado do texto em telas grandes. */
  media?: ReactNode;
}

/** Cabeçalho azul-marinho das páginas internas. */
export function PageHero({ eyebrow, title, subtitle, actions, media }: PageHeroProps) {
  const text = (
    <>
      <p className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold-on-hero)] uppercase">
        {eyebrow}
      </p>
      <h1 className="mt-4 max-w-3xl text-[var(--text-on-hero)]">{title}</h1>
      <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--text-on-hero-secondary)] md:text-[18px]">
        {subtitle}
      </p>
      {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
    </>
  );

  return (
    <section className="bg-[var(--bg-hero)] py-14 text-[var(--text-on-hero)] md:py-20">
      <div className="wf-container">
        {media ? (
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">{text}</div>
            <div className="lg:col-span-5">{media}</div>
          </div>
        ) : (
          text
        )}
      </div>
    </section>
  );
}
