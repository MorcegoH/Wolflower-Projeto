import { Handshake, Package, Route, Scale, Settings, Users } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { PartnerPhotoPlaceholder } from '@/components/ui/Placeholder';
import { Reveal } from '@/components/ui/Reveal';
import { RichText } from '@/components/ui/RichText';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { about } from '@/content/about';
import { NumbersBand } from './NumbersBand';

const ICONS = {
  route: Route,
  box: Package,
  scale: Scale,
  gear: Settings,
  people: Users,
  handshake: Handshake,
};

const amanda = about.amanda;

export function AmandaSection() {
  return (
    <section
      id={amanda.id}
      className="scroll-mt-16 bg-[var(--bg-page)]"
      aria-labelledby="amanda-title"
    >
      <Opening />
      <Manifesto />
      <Journey />
      <Solutions />

      <div className="bg-[var(--bg-hero)] py-14 text-[var(--text-on-hero)] md:py-20">
        <div className="wf-container">
          <NumbersBand
            items={amanda.numbers}
            size="lg"
            className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_1.4fr]"
          />
        </div>
      </div>

      <Closing />
    </section>
  );
}

function Opening() {
  return (
    <div className="wf-container py-16 md:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          {/* TODO: inserir foto profissional */}
          <PartnerPhotoPlaceholder label={amanda.photoLabel} orientation="portrait" />
        </div>
        <div className="lg:col-span-7">
          <p className="inline-block border-l-4 border-[var(--flow-accent)] pl-3 text-xs font-bold tracking-[0.14em] text-[var(--text-gold)] uppercase">
            {amanda.badge}
          </p>
          <h2
            id="amanda-title"
            className="mt-5 text-[clamp(36px,10vw,48px)] leading-[1.05] text-[var(--text-heading)] lg:text-[64px]"
          >
            {amanda.name}
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[var(--text-secondary)] md:text-[18px]">
            {amanda.subtitle}
          </p>
          <blockquote className="mt-8 border-t-2 border-[var(--text-heading)] pt-6 font-display text-2xl leading-snug text-[var(--text-heading)] italic md:text-3xl">
            <p>“{amanda.quote}”</p>
          </blockquote>
        </div>
      </div>
    </div>
  );
}

function Manifesto() {
  return (
    <div className="bg-[var(--bg-hero)] py-16 text-[var(--text-on-hero)] md:py-24">
      <div className="wf-container">
        <Reveal>
          <div className="max-w-4xl space-y-8 font-display text-2xl leading-snug md:text-4xl md:leading-tight">
            {amanda.manifesto.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function Journey() {
  const { title, milestones, closing } = amanda.journey;

  return (
    <div className="wf-container py-16 md:py-24">
      <Reveal>
        <h3 className="text-[28px] text-[var(--text-heading)] lg:text-[32px]">{title}</h3>

        <ol className="mt-10 grid lg:grid-cols-4">
          {milestones.map(({ label, text }) => (
            <li
              key={label}
              className="relative border-l-2 border-[var(--border-strong)] pb-10 pl-6 last:pb-0 lg:border-t-2 lg:border-l-0 lg:pt-7 lg:pr-6 lg:pb-0 lg:pl-0"
            >
              <span
                className="absolute top-1.5 -left-[7px] h-3 w-3 bg-[var(--flow-accent)] lg:-top-[7px] lg:left-0"
                aria-hidden="true"
              />
              <h4 className="font-display text-lg font-semibold text-[var(--text-heading)]">
                {label}
              </h4>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                <RichText text={text} />
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-12 max-w-3xl text-[17px] leading-relaxed text-[var(--text-primary)] md:text-[18px]">
          {closing}
        </p>
      </Reveal>
    </div>
  );
}

function Solutions() {
  const { title, items } = amanda.solves;

  return (
    <div className="bg-[var(--bg-alt)] py-16 md:py-24">
      <div className="wf-container">
        <Reveal>
          <h3 className="text-[28px] text-[var(--text-heading)] lg:text-[32px]">{title}</h3>

          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map(({ icon, challenge, action, outcome }) => {
              const Icon = ICONS[icon as keyof typeof ICONS];
              return (
                <li key={challenge} className="wf-card flex flex-col p-6">
                  <Icon
                    className="h-7 w-7 text-[var(--text-link)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h4 className="mt-4 font-display text-lg leading-snug font-semibold text-[var(--text-heading)]">
                    {challenge}
                  </h4>
                  <p className="mt-2 mb-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {action}
                  </p>
                  <p className="mt-auto border-t border-[var(--border-subtle)] pt-4 text-sm font-bold text-[var(--text-gold)]">
                    {outcome}
                  </p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}

function Closing() {
  const { education, closing, ctaLabel } = amanda;

  return (
    <div className="wf-container py-16 md:py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="text-[var(--text-heading)]">{education.title}</h3>
          <p className="mt-4 text-[15px] leading-loose text-[var(--text-secondary)]">
            {education.text}
          </p>
        </div>
        <div className="lg:col-span-7">
          <p className="text-[17px] leading-relaxed text-[var(--text-primary)] md:text-[18px]">
            {closing}
          </p>
          <AppLink to="/contato" className={buttonStyles({ size: 'lg', className: 'mt-7' })}>
            <span>{ctaLabel}</span>
            <ArrowIcon />
          </AppLink>
        </div>
      </div>
    </div>
  );
}
