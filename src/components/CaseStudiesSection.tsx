import React from 'react';
import { CaseStudy, siteContent } from '../content/siteContent';

interface CaseStudiesSectionProps {
  cases?: CaseStudy[];
}

/**
 * Componente estruturado para exibição futura de cases reais (desafio, ação, resultado e depoimento autorizado).
 * Permanece oculto automaticamente enquanto não houver cases publicados.
 */
export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  cases = siteContent.cases,
}) => {
  if (!cases || cases.length === 0) {
    return null;
  }

  return (
    <section
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-20"
      aria-labelledby="cases-title"
    >
      <div className="wf-container">
        <div className="max-w-2xl">
          <h2 id="cases-title" className="text-[var(--text-heading)]">
            Cases reais da Wolflower
          </h2>
          <p className="mt-3 text-[var(--text-secondary)]">
            Resultados concretos conduzidos com nossos clientes de ponta a ponta.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cases.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
            >
              <div>
                <p className="text-xs font-bold tracking-wider text-[var(--text-gold)] uppercase">
                  {item.front} · {item.clientLabel}
                </p>
                <p className="mt-3 font-display text-2xl font-semibold text-[var(--text-heading)] tabular-nums">
                  {item.resultMetric}
                </p>
                <div className="mt-4 space-y-3 text-sm text-[var(--text-primary)]">
                  <div>
                    <strong className="text-[var(--text-heading)]">Desafio: </strong>
                    <span>{item.challenge}</span>
                  </div>
                  <div>
                    <strong className="text-[var(--text-heading)]">O que fizemos: </strong>
                    <span>{item.action}</span>
                  </div>
                </div>
              </div>

              {item.authorizedQuote && (
                <blockquote className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-primary)]">
                  <p>“{item.authorizedQuote}”</p>
                  <footer className="mt-2 font-semibold text-[var(--text-heading)]">
                    {item.authorName} · {item.authorRole}
                  </footer>
                </blockquote>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
