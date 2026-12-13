import { ExternalLink, MapPin } from 'lucide-react';
import { CompanyLocation } from '@/components/ui/CompanyLocation';
import { DiagnosticoLink } from '@/components/ui/DiagnosticoLink';
import { PageHero } from '@/components/ui/PageHero';
import { PartnerPhotoPlaceholder, PlaceholderText } from '@/components/ui/Placeholder';
import { Reveal } from '@/components/ui/Reveal';
import { about } from '@/content/about';
import type { PartnerProfile } from '@/content/types';
import { isPlaceholder } from '@/lib/placeholder';

export default function SobrePage() {
  return (
    <>
      <PageHero {...about.hero} />
      <NameMeaningSection />
      <StorySection />
      <PartnersSection />
      <ValuesSection />
    </>
  );
}

function NameMeaningSection() {
  const { title, subtitle, layers } = about.nameMeaning;

  return (
    <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="significado-title">
      <div className="wf-container">
        <Reveal>
          <div className="rounded-[8px] border border-[var(--border-hero)] bg-[var(--bg-hero)] p-8 text-[var(--text-on-hero)] md:p-10">
            <p className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              wol·<span className="text-[var(--text-gold-on-hero)]">FLOW</span>·er
            </p>
            <h2 id="significado-title" className="mt-4 text-[var(--text-on-hero)]">
              {title}
            </h2>
            <p className="mt-2 max-w-2xl text-[var(--text-on-hero-secondary)]">{subtitle}</p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {layers.map((layer) => (
                <article key={layer.code} className="wf-card-hero p-6">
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
  );
}

function StorySection() {
  const { title, content, locationLabel } = about.story;

  return (
    <section className="bg-[var(--bg-alt)] py-16 md:py-20" aria-labelledby="historia-title">
      <div className="wf-container">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="historia-title" className="text-[var(--text-heading)]">
                {title}
              </h2>
              <div className="mt-4">
                <PlaceholderText text={content} className="text-base" />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="wf-card p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-heading)]">
                  <MapPin className="h-4 w-4 text-[var(--text-link)]" aria-hidden="true" />
                  <span>{locationLabel}</span>
                </div>
                <div className="mt-3 text-sm text-[var(--text-primary)]">
                  <CompanyLocation />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PartnersSection() {
  const { title, subtitle, items } = about.partners;

  return (
    <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="socios-title">
      <div className="wf-container">
        <Reveal>
          <div className="max-w-2xl">
            <h2 id="socios-title" className="text-[var(--text-heading)]">
              {title}
            </h2>
            <p className="mt-3 text-[var(--text-secondary)]">{subtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {items.map((partner, index) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                photoLabel={`Espaço reservado para foto do(a) sócio(a) ${index + 1}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

interface PartnerCardProps {
  partner: PartnerProfile;
  photoLabel: string;
}

function PartnerCard({ partner, photoLabel }: PartnerCardProps) {
  return (
    <article className="wf-card flex flex-col justify-between p-6">
      <div>
        <PartnerPhotoPlaceholder label={photoLabel} orientation="portrait" />

        <div className="mt-5 space-y-2">
          <div>
            <PlaceholderText text={partner.frontLead} className="text-xs" />
          </div>
          <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
            <PlaceholderText text={partner.name} />
          </h3>
          <p className="text-sm font-semibold text-[var(--text-link)]">
            <PlaceholderText text={partner.role} />
          </p>
          <div className="pt-2 text-sm text-[var(--text-secondary)]">
            <PlaceholderText text={partner.bio} />
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        {isPlaceholder(partner.linkedin) ? (
          <PlaceholderText text={partner.linkedin} />
        ) : (
          <a
            href={partner.linkedin}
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
  );
}

function ValuesSection() {
  return (
    <section className="bg-[var(--bg-alt)] py-16 md:py-20" aria-labelledby="valores-title">
      <div className="wf-container">
        <div className="wf-card flex flex-col justify-between gap-8 p-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 id="valores-title" className="text-[var(--text-heading)]">
              {about.values.title}
            </h2>
            <div className="mt-3">
              <PlaceholderText text={about.values.content} />
            </div>
          </div>

          <DiagnosticoLink size="lg" className="shrink-0">
            Agendar Diagnóstico Flow
          </DiagnosticoLink>
        </div>
      </div>
    </section>
  );
}
