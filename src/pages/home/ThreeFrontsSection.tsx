import { Compass, GitBranch, HeartHandshake } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { BulletList } from '@/components/ui/BulletList';
import { DiagnosticoLink } from '@/components/ui/DiagnosticoLink';
import { Reveal } from '@/components/ui/Reveal';
import { TEXT_LINK_STYLES } from '@/components/ui/buttonStyles';
import { home } from '@/content/home';
import { FlowLine } from './FlowLine';

const ICONS: Record<string, LucideIcon> = {
  wolf: Compass,
  flow: GitBranch,
  flower: HeartHandshake,
};

export function ThreeFrontsSection() {
  const { title, subtitle, cards } = home.threeFronts;

  return (
    <section
      id="as-tres-frentes"
      className="relative scroll-mt-24 bg-[var(--bg-alt)] py-16 md:py-24"
      aria-labelledby="frentes-title"
    >
      <FlowLine className="inset-y-0 bg-[var(--flow-line-soft)]" />

      <div className="wf-container relative z-10">
        <Reveal>
          <div className="mx-auto max-w-2xl bg-[var(--bg-alt)] py-2 text-center">
            <h2 id="frentes-title" className="text-[var(--text-heading)]">
              {title}
            </h2>
            <p className="mt-3 text-[var(--text-secondary)]">{subtitle}</p>
          </div>

          <div className="relative mt-10">
            <div
              className="pointer-events-none absolute top-[52px] right-[16%] left-[16%] hidden h-[1.5px] bg-[var(--flow-line)] lg:block"
              aria-hidden="true"
            />

            <div className="grid gap-6 lg:grid-cols-3">
              {cards.map((card) => {
                const Icon = ICONS[card.id] ?? Compass;
                return (
                  <article
                    key={card.id}
                    className="wf-card relative z-10 flex flex-col justify-between p-7"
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

                      <BulletList
                        items={card.deliverables}
                        className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5"
                      />
                    </div>

                    <div className="mt-7 pt-2">
                      <AppLink to={card.href} className={TEXT_LINK_STYLES}>
                        <span>{card.ctaLabel}</span>
                        <ArrowIcon />
                      </AppLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 mt-10 flex justify-center">
            <DiagnosticoLink>Avaliar minha operação no Diagnóstico Flow</DiagnosticoLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
