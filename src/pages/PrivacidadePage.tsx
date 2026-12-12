import React from 'react';
import { PlaceholderText } from '../components/PlaceholderMarker';
import { siteContent } from '../content/siteContent';

export const PrivacidadePage: React.FC = () => {
  const { title, legalNotice, updatedAt, sections } = siteContent.privacyPage;

  return (
    <section className="bg-[var(--bg-page)] py-14 md:py-20">
      <div className="wf-container max-w-3xl">
        <div className="rounded-[8px] border border-[var(--border-gold-accent)] bg-[var(--bg-placeholder)] p-4 text-sm font-bold text-[var(--text-gold)]">
          Aviso de publicação: {legalNotice}
        </div>

        <h1 className="mt-6 text-[var(--text-heading)]">{title}</h1>

        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          Última atualização: <PlaceholderText text={updatedAt} tone="light" />
        </p>

        <div className="mt-10 space-y-8 border-t border-[var(--border-subtle)] pt-8">
          {sections.map((section) => (
            <article key={section.heading}>
              <h2 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
                {section.heading}
              </h2>
              <p className="mt-3 leading-relaxed text-[var(--text-primary)]">{section.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
