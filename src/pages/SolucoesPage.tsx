import React from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { OperationalImage } from '../components/OperationalImage';
import { Reveal } from '../components/Reveal';
import { buildWhatsAppHref, siteContent } from '../content/siteContent';
import { trackEvent } from '../lib/analytics';
import { appHref, useRouter } from '../lib/router';

export const SolucoesPage: React.FC = () => {
  const { navigate } = useRouter();
  const { hero, pillars, contractFormats } = siteContent.solutionsPage;
  const whatsappHref = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    siteContent.contact.whatsappMessage
  );

  const pillarMedia = [
    siteContent.media.warehouseSupply,
    siteContent.media.projectBoard,
    siteContent.media.trainingRoom,
  ];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <div>
      {/* Hero Soluções */}
      <section className="bg-[var(--bg-hero)] py-14 text-[var(--text-on-hero)] md:py-20">
        <div className="wf-container">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold-on-hero)] uppercase">
                {hero.eyebrow}
              </p>
              <h1 className="mt-4 text-[var(--text-on-hero)]">{hero.title}</h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--text-on-hero-secondary)] md:text-[18px]">
                {hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#operacoes"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('operacoes')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--border-hero-outline)] px-4 py-2 text-sm font-semibold text-[var(--text-gold-on-hero)] transition-colors hover:bg-[var(--bg-hero-card)]"
                >
                  WOLF · Operações
                </a>
                <a
                  href="#processos-projetos"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('processos-projetos')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--border-hero-outline)] px-4 py-2 text-sm font-semibold text-[var(--text-gold-on-hero)] transition-colors hover:bg-[var(--bg-hero-card)]"
                >
                  FLOW · Processos e Projetos
                </a>
                <a
                  href="#clientes"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('clientes')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--border-hero-outline)] px-4 py-2 text-sm font-semibold text-[var(--text-gold-on-hero)] transition-colors hover:bg-[var(--bg-hero-card)]"
                >
                  FLOWER · Clientes
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <OperationalImage
                src={siteContent.media.portLogistics.src}
                alt={siteContent.media.portLogistics.alt}
                className="aspect-[16/9]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seções por Frente */}
      {pillars.map((pillar, index) => {
        const bgClass = index % 2 === 0 ? 'bg-[var(--bg-page)]' : 'bg-[var(--bg-alt)]';
        const cardBgClass = index % 2 === 0 ? 'bg-[var(--bg-alt)]' : 'bg-[var(--bg-page)]';
        const media = pillarMedia[index];

        return (
          <section
            key={pillar.anchor}
            id={pillar.anchor}
            className={`scroll-mt-24 border-t border-[var(--border-subtle)] py-16 md:py-24 ${bgClass}`}
            aria-labelledby={`title-${pillar.anchor}`}
          >
            <div className="wf-container">
              <Reveal>
                <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-7">
                    <span className="text-xs font-bold tracking-[0.12em] text-[var(--text-gold)] uppercase">
                      {pillar.badge}
                    </span>
                    <h2 id={`title-${pillar.anchor}`} className="mt-2 text-[var(--text-heading)]">
                      {pillar.title}
                    </h2>

                    <div className="mt-6 space-y-5">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[var(--text-heading)]">
                          O problema que resolve
                        </h3>
                        <p className="mt-2 text-[var(--text-primary)]">{pillar.problem}</p>
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-semibold text-[var(--text-heading)]">
                          Para quem é
                        </h3>
                        <p className="mt-2 text-[var(--text-primary)]">{pillar.whoIsItFor}</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    {media && (
                      <OperationalImage
                        src={media.src}
                        alt={media.alt}
                        className="aspect-[4/3]"
                      />
                    )}
                  </div>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-3">
                  {pillar.areas.map((area) => (
                    <article
                      key={area.name}
                      className={`rounded-[8px] border border-[var(--border-subtle)] p-6 ${cardBgClass}`}
                    >
                      <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
                        {area.name}
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-[15px] text-[var(--text-primary)]">
                        {area.deliverables.map((deliv) => (
                          <li key={deliv} className="flex items-start gap-2.5">
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-[var(--text-link)]"
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className="mt-10 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 md:p-8">
                  <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
                    Como funciona o projeto (Método Flow)
                  </h3>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {pillar.methodSteps.map((step, sIdx) => (
                      <div key={step} className="border-t-2 border-[var(--flow-line)] pt-3">
                        <span className="text-xs font-bold text-[var(--text-gold)] tabular-nums">
                          0{sIdx + 1} · {siteContent.home.methodFlow.steps[sIdx]?.title}
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-5">
                    <a
                      href={appHref('/diagnostico')}
                      onClick={(e) => handleNav(e, '/diagnostico')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                    >
                      <span>Agendar Diagnóstico Flow para {pillar.badge.split('·')[0].trim()}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* Formatos de contratação */}
      <section
        className="bg-[var(--bg-hero)] py-16 text-[var(--text-on-hero)] md:py-24"
        aria-labelledby="formatos-title"
      >
        <div className="wf-container">
          <Reveal>
            <div className="max-w-2xl">
              <h2 id="formatos-title" className="text-[var(--text-on-hero)]">
                {contractFormats.title}
              </h2>
              <p className="mt-3 text-[var(--text-on-hero-secondary)]">
                {contractFormats.subtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {contractFormats.items.map((format) => (
                <article
                  key={format.title}
                  className="rounded-[8px] border border-[var(--border-hero)] bg-[var(--bg-hero-card)] p-6"
                >
                  <h3 className="font-display text-xl font-semibold text-[var(--text-gold-on-hero)]">
                    {format.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-on-hero-secondary)]">
                    {format.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={appHref('/diagnostico')}
                onClick={(e) => handleNav(e, '/diagnostico')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                <span>Agendar Diagnóstico Flow gratuito</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('clique_whatsapp', { origem: 'solucoes' })}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] border border-[var(--border-hero-outline)] px-6 py-3 text-sm font-bold text-[var(--text-on-hero)] transition-colors hover:bg-[var(--bg-hero-card)]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Tirar dúvidas no WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
