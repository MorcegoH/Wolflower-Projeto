import type { ReactNode } from 'react';
import { CheckList } from '@/components/ui/CheckList';
import { DiagnosticoLink } from '@/components/ui/DiagnosticoLink';
import { OperationalImage } from '@/components/ui/OperationalImage';
import { Reveal } from '@/components/ui/Reveal';
import { media } from '@/content/media';
import { methodFlow } from '@/content/methodFlow';
import { solutions } from '@/content/solutions';
import type { SiteImage } from '@/content/types';

type Pillar = (typeof solutions.pillars)[number];

const IMAGES: Record<string, SiteImage> = {
  operacoes: media.warehouseSupply,
  'processos-projetos': media.projectBoard,
  clientes: media.trainingRoom,
};

interface PillarSectionProps {
  pillar: Pillar;
  /** Fundo cinza; alterna com o branco entre uma frente e outra. */
  tinted: boolean;
}

export function PillarSection({ pillar, tinted }: PillarSectionProps) {
  const sectionBackground = tinted ? 'bg-[var(--bg-alt)]' : 'bg-[var(--bg-page)]';
  const cardBackground = tinted ? 'bg-[var(--bg-page)]' : 'bg-[var(--bg-alt)]';
  const titleId = `title-${pillar.anchor}`;
  const image = IMAGES[pillar.anchor];

  return (
    <section
      id={pillar.anchor}
      className={`scroll-mt-24 border-t border-[var(--border-subtle)] py-16 md:py-24 ${sectionBackground}`}
      aria-labelledby={titleId}
    >
      <div className="wf-container">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold tracking-[0.12em] text-[var(--text-gold)] uppercase">
                {pillar.badge}
              </span>
              <h2 id={titleId} className="mt-2 text-[var(--text-heading)]">
                {pillar.title}
              </h2>

              <div className="mt-6 space-y-5">
                <PillarTopic title="O problema que resolve">{pillar.problem}</PillarTopic>
                <PillarTopic title="Para quem é">{pillar.whoIsItFor}</PillarTopic>
              </div>
            </div>

            <div className="lg:col-span-5">
              {image && <OperationalImage image={image} className="aspect-[4/3]" />}
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pillar.areas.map((area) => (
              <article
                key={area.name}
                className={`rounded-[8px] border border-[var(--border-subtle)] p-6 ${cardBackground}`}
              >
                <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
                  {area.name}
                </h3>
                <CheckList items={area.deliverables} className="mt-4 space-y-2.5" />
              </article>
            ))}
          </div>

          <PillarMethod pillar={pillar} />
        </Reveal>
      </div>
    </section>
  );
}

function PillarTopic({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-lg font-semibold text-[var(--text-heading)]">{title}</h3>
      <p className="mt-2 text-[var(--text-primary)]">{children}</p>
    </div>
  );
}

function PillarMethod({ pillar }: { pillar: Pillar }) {
  const frontName = pillar.badge.split('·')[0].trim();

  return (
    <div className="wf-card mt-10 p-6 md:p-8">
      <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
        Como funciona o projeto (Método Flow)
      </h3>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {methodFlow.steps.map((step, index) => (
          <div key={step.number} className="border-t-2 border-[var(--flow-line)] pt-3">
            <span className="text-xs font-bold text-[var(--text-gold)] tabular-nums">
              {step.number} · {step.title}
            </span>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {pillar.methodSteps[index]}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
        <DiagnosticoLink>Agendar Diagnóstico Flow para {frontName}</DiagnosticoLink>
      </div>
    </div>
  );
}
