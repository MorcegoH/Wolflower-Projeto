import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  ClipboardList,
  Compass,
  GitBranch,
  HeartHandshake,
  MessageCircle,
  Ship,
  ShoppingBag,
  TrendingUp,
  UserCheck,
  UserMinus,
} from 'lucide-react';
import { CaseStudiesSection } from '../components/CaseStudiesSection';
import { HeroBrandDiagram } from '../components/HeroBrandDiagram';
import { OperationalImage } from '../components/OperationalImage';
import { PartnerPhotoPlaceholder, PlaceholderText } from '../components/PlaceholderMarker';
import { Reveal } from '../components/Reveal';
import { buildWhatsAppHref, siteContent } from '../content/siteContent';
import { trackEvent } from '../lib/analytics';
import { appHref, useRouter } from '../lib/router';

const warningIcons = [
  ShoppingBag,
  Ship,
  UserCheck,
  ClipboardList,
  UserMinus,
  TrendingUp,
];

const frontIcons = [Compass, GitBranch, HeartHandshake];

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();
  const {
    hero,
    warningSigns,
    threeFronts,
    methodFlow,
    whyWolflower,
    experience,
    academyPreview,
    aboutSummary,
    finalCta,
  } = siteContent.home;

  const whatsappHref = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    siteContent.contact.whatsappMessage
  );

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isHeroCta = false) => {
    e.preventDefault();
    if (isHeroCta) {
      trackEvent('clique_cta_hero', { destino: href });
    }
    navigate(href);
  };

  return (
    <div>
      {/* 8.1 HERO — Compactado para exibir o topo de "Sinais de alerta" em 1366x768 */}
      <section
        id="home-hero"
        className="relative overflow-hidden bg-[var(--bg-hero)] text-[var(--text-on-hero)]"
      >
        <div className="wf-container relative pt-7 pb-10 md:pt-9 md:pb-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold-on-hero)] uppercase">
                {hero.eyebrow}
              </p>

              <h1 className="mt-2.5 text-[var(--text-on-hero)]">{hero.h1}</h1>

              <p className="mt-3.5 max-w-2xl text-[17px] leading-[1.55] text-[var(--text-on-hero-secondary)] md:text-[18px]">
                {hero.subtitle}
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href={appHref('/diagnostico')}
                  onClick={(e) => handleNav(e, '/diagnostico', true)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-5 sm:px-6 py-2.5 text-center text-[15px] font-bold text-[var(--btn-primary-text)] transition-colors duration-200 hover:bg-[var(--btn-primary-hover)] sm:whitespace-nowrap"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('clique_whatsapp', { origem: 'hero' })}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[8px] border border-[var(--border-hero-outline)] px-5 sm:px-6 py-2.5 text-center text-[15px] font-bold text-[var(--text-on-hero)] transition-colors duration-200 hover:bg-[var(--bg-hero-card)] sm:whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>{hero.secondaryCta}</span>
                </a>
              </div>

              <p className="mt-2.5 text-sm text-[var(--text-gold-on-hero)]">{hero.supportLine}</p>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <HeroBrandDiagram />
            </div>
          </div>
        </div>

        {/* Início contínuo do Fio do Flow na base do Hero */}
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 hidden h-7 w-[1.5px] -translate-x-1/2 bg-[var(--flow-line)] lg:block"
          aria-hidden="true"
        />
      </section>

      {/* 8.2 SINAIS DE ALERTA */}
      <section
        className="relative bg-[var(--bg-page)] pt-10 pb-16 md:pt-12 md:pb-24"
        aria-labelledby="sinais-title"
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1.5px] -translate-x-1/2 bg-[var(--flow-line-soft)] lg:block"
          aria-hidden="true"
        />

        <div className="wf-container relative z-10">
          <Reveal>
            <div className="mx-auto max-w-2xl bg-[var(--bg-page)] py-2 text-center">
              <h2 id="sinais-title" className="text-[var(--text-heading)]">
                {warningSigns.title}
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {warningSigns.items.map((item, idx) => {
                const Icon = warningIcons[idx] || ClipboardList;
                return (
                  <article
                    key={item.id}
                    className="relative z-10 flex flex-col rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors duration-200 hover:border-[var(--text-link)]"
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] text-[var(--text-link)]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-[20px] font-semibold text-[var(--text-heading)]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="relative z-10 mt-10 flex flex-col items-center justify-between gap-4 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-6 py-5 sm:flex-row">
              <p className="text-base font-medium text-[var(--text-heading)]">
                {warningSigns.closing}
              </p>
              <a
                href="#metodo-flow"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('metodo-flow')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[var(--text-link)] hover:text-[var(--text-link-hover)] whitespace-nowrap shrink-0"
              >
                <span>{warningSigns.closingLinkLabel}</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8.3 AS TRÊS FRENTES */}
      <section
        id="as-tres-frentes"
        className="relative scroll-mt-24 bg-[var(--bg-alt)] py-16 md:py-24"
        aria-labelledby="frentes-title"
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1.5px] -translate-x-1/2 bg-[var(--flow-line-soft)] lg:block"
          aria-hidden="true"
        />

        <div className="wf-container relative z-10">
          <Reveal>
            <div className="mx-auto max-w-2xl bg-[var(--bg-alt)] py-2 text-center">
              <h2 id="frentes-title" className="text-[var(--text-heading)]">
                {threeFronts.title}
              </h2>
              <p className="mt-3 text-[var(--text-secondary)]">{threeFronts.subtitle}</p>
            </div>

            <div className="relative mt-10">
              <div
                className="pointer-events-none absolute top-[52px] right-[16%] left-[16%] hidden h-[1.5px] bg-[var(--flow-line)] lg:block"
                aria-hidden="true"
              />

              <div className="grid gap-6 lg:grid-cols-3">
                {threeFronts.cards.map((card, idx) => {
                  const Icon = frontIcons[idx] || Compass;
                  return (
                    <article
                      key={card.id}
                      className="relative z-10 flex flex-col justify-between rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7"
                    >
                      <div>
                        <div className="flex items-center gap-3.5">
                          <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-gold-accent)] bg-[var(--bg-card)] text-[var(--text-link)]">
                            <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                          </div>
                          <span className="text-xs font-bold tracking-[0.08em] text-[var(--text-gold)] uppercase">
                            {card.badge}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-[22px] font-semibold text-[var(--text-heading)]">
                          {card.title}
                        </h3>

                        <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5 text-[15px] text-[var(--text-primary)]">
                          {card.deliverables.map((deliv) => (
                            <li key={deliv} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--flow-accent)]"
                                aria-hidden="true"
                              />
                              <span>{deliv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 pt-2">
                        <a
                          href={appHref(card.href)}
                          onClick={(e) => handleNav(e, card.href)}
                          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[var(--text-link)] transition-colors hover:text-[var(--text-link-hover)]"
                        >
                          <span>{card.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-10 flex justify-center">
              <a
                href={appHref('/diagnostico')}
                onClick={(e) => handleNav(e, '/diagnostico')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                <span>Avaliar minha operação no Diagnóstico Flow</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8.4 MÉTODO FLOW */}
      <section
        id="metodo-flow"
        className="relative scroll-mt-24 bg-[var(--bg-page)] py-16 md:py-24"
        aria-labelledby="metodo-title"
      >
        <div
          className="pointer-events-none absolute top-0 left-1/2 hidden h-[212px] w-[1.5px] -translate-x-1/2 bg-[var(--flow-line-soft)] lg:block"
          aria-hidden="true"
        />

        <div className="wf-container relative z-10">
          <Reveal>
            <div className="mx-auto max-w-2xl bg-[var(--bg-page)] py-2 text-center">
              <h2 id="metodo-title" className="text-[var(--text-heading)]">
                {methodFlow.title}
              </h2>
              <p className="mt-3 text-[var(--text-secondary)]">{methodFlow.subtitle}</p>
            </div>

            <div className="relative mt-12">
              <div
                className="pointer-events-none absolute top-6 right-[10%] left-[4%] hidden h-[1.5px] bg-[var(--flow-line)] lg:block"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-4 bottom-4 left-6 w-[1.5px] bg-[var(--flow-line)] lg:hidden"
                aria-hidden="true"
              />

              <ol className="grid gap-8 lg:grid-cols-4 lg:gap-6">
                {methodFlow.steps.map((step) => (
                  <li key={step.number} className="relative flex gap-5 lg:block">
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-gold-accent)] bg-[var(--bg-page)] font-display text-lg font-semibold text-[var(--text-heading)] tabular-nums">
                      {step.number}
                    </div>
                    <div className="lg:mt-5">
                      <h3 className="font-display text-[21px] font-semibold text-[var(--text-heading)]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={appHref('/diagnostico')}
                onClick={(e) => handleNav(e, '/diagnostico')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                <span>Começar pela etapa 01: Diagnóstico Flow</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8.5 POR QUE A WOLFLOWER */}
      <section
        className="bg-[var(--bg-hero)] py-16 text-[var(--text-on-hero)] md:py-24"
        aria-labelledby="porque-title"
      >
        <div className="wf-container">
          <Reveal>
            <div className="max-w-2xl">
              <h2 id="porque-title" className="text-[var(--text-on-hero)]">
                {whyWolflower.title}
              </h2>
              <p className="mt-3 text-[var(--text-on-hero-secondary)]">{whyWolflower.subtitle}</p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {whyWolflower.differentials.map((item) => (
                <article
                  key={item.index}
                  className="rounded-[8px] border border-[var(--border-hero)] bg-[var(--bg-hero-card)] p-7"
                >
                  <span className="font-display text-sm font-semibold text-[var(--text-gold-on-hero)] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-display text-[22px] font-semibold text-[var(--text-on-hero)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-on-hero-secondary)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10">
              <a
                href={appHref('/solucoes')}
                onClick={(e) => handleNav(e, '/solucoes')}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[var(--text-gold-on-hero)] underline underline-offset-4 hover:text-[var(--text-on-hero)]"
              >
                <span>Explorar soluções e formatos de contratação</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8.6 EXPERIÊNCIA NA OPERAÇÃO */}
      <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="experiencia-title">
        <div className="wf-container">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 id="experiencia-title" className="text-[var(--text-heading)]">
                  {experience.title}
                </h2>
                <p className="mt-3 text-[var(--text-secondary)]">{experience.subtitle}</p>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <p className="inline-block rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-4 py-2 text-sm font-semibold text-[var(--text-heading)]">
                  {experience.caption}
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {experience.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
                >
                  <div className="font-display text-xl font-semibold text-[var(--text-heading)] tabular-nums">
                    <PlaceholderText text={item.metric} tone="light" />
                  </div>
                  <p className="mt-4 text-sm leading-snug text-[var(--text-secondary)]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm font-medium text-[var(--text-link)]">{experience.caption}</p>

            <div className="mt-8">
              <a
                href={appHref('/diagnostico')}
                onClick={(e) => handleNav(e, '/diagnostico')}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[var(--text-link)] hover:text-[var(--text-link-hover)]"
              >
                <span>Conversar com nossos sócios no Diagnóstico Flow</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CaseStudiesSection />

      {/* 8.7 WOLFLOWER ACADEMY */}
      <section className="bg-[var(--bg-alt)] py-16 md:py-24" aria-labelledby="academy-title">
        <div className="wf-container">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <h2 id="academy-title" className="text-[var(--text-heading)]">
                  {academyPreview.title}
                </h2>
                <p className="mt-3 text-[var(--text-secondary)]">{academyPreview.subtitle}</p>
                <p className="mt-3 text-sm font-bold text-[var(--text-gold)]">
                  {academyPreview.modalitiesLabel}
                </p>

                <div className="mt-7">
                  <a
                    href={appHref('/treinamentos')}
                    onClick={(e) => handleNav(e, '/treinamentos')}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                  >
                    <span>{academyPreview.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <OperationalImage
                  src={siteContent.media.trainingRoom.src}
                  alt={siteContent.media.trainingRoom.alt}
                  className="aspect-[16/9]"
                />
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {siteContent.courses.map((course) => (
                <a
                  key={course.id}
                  href={appHref('/treinamentos')}
                  onClick={(e) => handleNav(e, '/treinamentos')}
                  className="flex flex-col justify-between rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[var(--text-link)]"
                >
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[var(--text-gold)] uppercase">
                      {course.frontLabel}
                    </span>
                    <h3 className="mt-2 font-display text-[19px] font-semibold text-[var(--text-heading)]">
                      {course.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs font-medium text-[var(--text-link)]">
                    {course.modalities.join(' · ')}
                  </p>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8.8 QUEM SOMOS (RESUMO) */}
      <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="quemsomos-title">
        <div className="wf-container">
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <PartnerPhotoPlaceholder
                  label={aboutSummary.photoPlaceholderLabel}
                  aspect="landscape"
                  tone="light"
                />
              </div>
              <div className="lg:col-span-7">
                <h2 id="quemsomos-title" className="text-[var(--text-heading)]">
                  {aboutSummary.title}
                </h2>
                <p className="mt-4 text-[17px] leading-[1.6] text-[var(--text-primary)] md:text-[18px]">
                  {aboutSummary.text}
                </p>
                <div className="mt-7">
                  <a
                    href={appHref('/sobre')}
                    onClick={(e) => handleNav(e, '/sobre')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--text-link)] px-5 py-2.5 text-sm font-bold text-[var(--text-link)] transition-colors hover:bg-[var(--bg-alt)]"
                  >
                    <span>{aboutSummary.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8.9 CHAMADA FINAL */}
      <section
        className="bg-[var(--bg-hero)] py-16 text-[var(--text-on-hero)] md:py-20"
        aria-labelledby="cta-final-title"
      >
        <div className="wf-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="cta-final-title" className="text-[var(--text-on-hero)]">
              {finalCta.title}
            </h2>
            <p className="mt-4 text-[17px] text-[var(--text-on-hero-secondary)] md:text-[18px]">
              {finalCta.subtitle}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={appHref('/diagnostico')}
                onClick={(e) => handleNav(e, '/diagnostico')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-5 sm:px-6 py-3 text-center text-[15px] font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] sm:whitespace-nowrap"
              >
                <span>{finalCta.primaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('clique_whatsapp', { origem: 'chamada_final_home' })}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] border border-[var(--border-hero-outline)] px-5 sm:px-6 py-3 text-center text-[15px] font-bold text-[var(--text-on-hero)] transition-colors hover:bg-[var(--bg-hero-card)] sm:whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span>{finalCta.secondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
