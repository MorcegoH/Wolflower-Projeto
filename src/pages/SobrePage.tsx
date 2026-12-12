import React from 'react';
import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { PartnerPhotoPlaceholder, PlaceholderText } from '../components/PlaceholderMarker';
import { Reveal } from '../components/Reveal';
import { isPlaceholder, siteContent } from '../content/siteContent';
import { appHref, useRouter } from '../lib/router';

export const SobrePage: React.FC = () => {
  const { navigate } = useRouter();
  const { hero, story, nameMeaning, partners, values } = siteContent.aboutPage;

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <div>
      {/* Hero Sobre */}
      <section className="bg-[var(--bg-hero)] py-14 text-[var(--text-on-hero)] md:py-20">
        <div className="wf-container">
          <p className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold-on-hero)] uppercase">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-[var(--text-on-hero)]">{hero.title}</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--text-on-hero-secondary)] md:text-[18px]">
            {hero.subtitle}
          </p>
        </div>
      </section>

      {/* O significado de wol·FLOW·er */}
      <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="significado-title">
        <div className="wf-container">
          <Reveal>
            <div className="rounded-[8px] border border-[var(--border-hero)] bg-[var(--bg-hero)] p-8 text-[var(--text-on-hero)] md:p-10">
              <p className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                wol·<span className="text-[var(--text-gold-on-hero)]">FLOW</span>·er
              </p>
              <h2 id="significado-title" className="mt-4 text-[var(--text-on-hero)]">
                {nameMeaning.title}
              </h2>
              <p className="mt-2 max-w-2xl text-[var(--text-on-hero-secondary)]">
                {nameMeaning.subtitle}
              </p>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {nameMeaning.layers.map((layer) => (
                  <article
                    key={layer.code}
                    className="rounded-[8px] border border-[var(--border-hero)] bg-[var(--bg-hero-card)] p-6"
                  >
                    <p className="font-display text-xl font-semibold text-[var(--text-gold-on-hero)]">
                      {layer.code}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[var(--text-on-hero)]">
                      {layer.highlight}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[var(--text-gold-on-hero)]">
                      {layer.front}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-on-hero-secondary)]">
                      {layer.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* História e Sede */}
      <section className="bg-[var(--bg-alt)] py-16 md:py-20" aria-labelledby="historia-title">
        <div className="wf-container">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 id="historia-title" className="text-[var(--text-heading)]">
                  {story.title}
                </h2>
                <div className="mt-4">
                  <PlaceholderText text={story.content} tone="light" className="text-base" />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-heading)]">
                    <MapPin className="h-4 w-4 text-[var(--text-link)]" aria-hidden="true" />
                    <span>{story.locationLabel}</span>
                  </div>
                  <div className="mt-3">
                    <PlaceholderText text={story.locationValue} tone="light" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sócios */}
      <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="socios-title">
        <div className="wf-container">
          <Reveal>
            <div className="max-w-2xl">
              <h2 id="socios-title" className="text-[var(--text-heading)]">
                {partners.title}
              </h2>
              <p className="mt-3 text-[var(--text-secondary)]">{partners.subtitle}</p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {partners.items.map((partner, idx) => (
                <article
                  key={partner.id}
                  className="flex flex-col justify-between rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
                >
                  <div>
                    <PartnerPhotoPlaceholder
                      label={`Espaço reservado para foto do(a) sócio(a) ${idx + 1}`}
                      aspect="portrait"
                      tone="light"
                    />

                    <div className="mt-5 space-y-2">
                      <div>
                        <PlaceholderText
                          text={partner.frontLead.placeholder}
                          tone="light"
                          className="text-xs"
                        />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
                        <PlaceholderText text={partner.name.placeholder} tone="light" />
                      </h3>
                      <p className="text-sm font-semibold text-[var(--text-link)]">
                        <PlaceholderText text={partner.role.placeholder} tone="light" />
                      </p>
                      <div className="pt-2 text-sm text-[var(--text-secondary)]">
                        <PlaceholderText text={partner.bio.placeholder} tone="light" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                    {isPlaceholder(partner.linkedin.placeholder) ? (
                      <PlaceholderText text={partner.linkedin.placeholder} tone="light" />
                    ) : (
                      <a
                        href={partner.linkedin.placeholder}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[var(--text-link)] hover:text-[var(--text-link-hover)]"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Valores e próximo passo */}
      <section className="bg-[var(--bg-alt)] py-16 md:py-20" aria-labelledby="valores-title">
        <div className="wf-container">
          <div className="flex flex-col justify-between gap-8 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 id="valores-title" className="text-[var(--text-heading)]">
                {values.title}
              </h2>
              <div className="mt-3">
                <PlaceholderText text={values.content} tone="light" />
              </div>
            </div>

            <a
              href={appHref('/diagnostico')}
              onClick={(e) => handleNav(e, '/diagnostico')}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              <span>Agendar Diagnóstico Flow</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
