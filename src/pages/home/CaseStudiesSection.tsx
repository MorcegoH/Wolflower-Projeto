import { cases } from '@/content/cases';
import type { CaseStudy } from '@/content/types';

/** Aparece automaticamente quando houver cases publicados em src/content/cases.ts. */
export function CaseStudiesSection() {
  if (cases.length === 0) return null;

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
          {cases.map((caseStudy) => (
            <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <article className="wf-card flex flex-col justify-between p-6">
      <div>
        <p className="text-xs font-bold tracking-wider text-[var(--text-gold)] uppercase">
          {caseStudy.front} · {caseStudy.clientLabel}
        </p>
        <p className="mt-3 font-display text-2xl font-semibold text-[var(--text-heading)] tabular-nums">
          {caseStudy.resultMetric}
        </p>
        <div className="mt-4 space-y-3 text-sm text-[var(--text-primary)]">
          <p>
            <strong className="text-[var(--text-heading)]">Desafio: </strong>
            {caseStudy.challenge}
          </p>
          <p>
            <strong className="text-[var(--text-heading)]">O que fizemos: </strong>
            {caseStudy.action}
          </p>
        </div>
      </div>

      {caseStudy.authorizedQuote && (
        <blockquote className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-primary)]">
          <p>“{caseStudy.authorizedQuote}”</p>
          <footer className="mt-2 font-semibold text-[var(--text-heading)]">
            {caseStudy.authorName} · {caseStudy.authorRole}
          </footer>
        </blockquote>
      )}
    </article>
  );
}
