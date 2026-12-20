import { ChartColumn, Filter, Network, Repeat, Star, Target } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { Reveal } from '@/components/ui/Reveal';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { about } from '@/content/about';
import { media } from '@/content/media';
import { NumbersBand } from './NumbersBand';

const ICONS = {
  star: Star,
  repeat: Repeat,
  funnel: Filter,
  target: Target,
  chart: ChartColumn,
  leadership: Network,
};

export function HederSection() {
  const { id, badge, name, subtitle, quote, journey, solves, numbers, education } =
    about.heder;

  return (
    <section
      id={id}
      className="scroll-mt-16 bg-[var(--bg-alt)] py-14 md:py-20"
      aria-labelledby="heder-title"
    >
      <div className="wf-container">
        <Reveal>
          <div className="mx-auto max-w-4xl">
            <div className="grid items-center gap-8 md:grid-cols-[220px_1fr]">
              <div className="w-full max-w-[220px]">
                <img
                  src={media.hederPhoto.src}
                  alt={media.hederPhoto.alt}
                  width={720}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="wf-photo h-auto w-full rounded-[8px] border border-[var(--border-subtle)]"
                />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold)] uppercase">
                  {badge}
                </p>
                <h2 id="heder-title" className="mt-3 text-[var(--text-heading)]">
                  {name}
                </h2>
                <p className="mt-3 text-[var(--text-secondary)]">{subtitle}</p>
                <blockquote className="mt-5 font-display text-xl leading-snug text-[var(--text-heading)] italic">
                  <p>“{quote}”</p>
                </blockquote>
              </div>
            </div>

            <h3 className="mt-12 text-[var(--text-heading)]">{journey.title}</h3>
            <div className="mt-4 space-y-4 text-[var(--text-primary)]">
              {journey.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-12 text-[var(--text-heading)]">{solves.title}</h3>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {solves.items.map(({ icon, topic, text }) => {
                const Icon = ICONS[icon as keyof typeof ICONS];
                return (
                  <li key={topic} className="flex items-start gap-3 text-[15px]">
                    <Icon
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-link)]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <p className="text-[var(--text-secondary)]">
                      <strong className="font-bold text-[var(--text-heading)]">{topic}:</strong>{' '}
                      {text}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-12 text-[var(--text-heading)]">
              <NumbersBand items={numbers} size="sm" className="grid-cols-2 lg:grid-cols-4" />
            </div>

            <h3 className="mt-12 text-[var(--text-heading)]">{education.title}</h3>
            <p className="mt-3 text-[15px] text-[var(--text-secondary)]">{education.text}</p>

            <AppLink
              to="/contato"
              className={buttonStyles({
                variant: 'surface',
                size: 'lg',
                className: 'mt-8 text-center',
              })}
            >
              <span>{about.heder.ctaLabel}</span>
              <ArrowIcon />
            </AppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
