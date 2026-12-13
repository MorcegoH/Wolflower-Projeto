import { DiagnosticoLink } from '@/components/ui/DiagnosticoLink';
import { Reveal } from '@/components/ui/Reveal';
import { methodFlow } from '@/content/methodFlow';
import { FlowLine } from './FlowLine';

export function MethodSection() {
  return (
    <section
      id="metodo-flow"
      className="relative scroll-mt-24 bg-[var(--bg-page)] py-16 md:py-24"
      aria-labelledby="metodo-title"
    >
      <FlowLine className="top-0 h-[212px] bg-[var(--flow-line-soft)]" />

      <div className="wf-container relative z-10">
        <Reveal>
          <div className="mx-auto max-w-2xl bg-[var(--bg-page)] py-2 text-center">
            <h2 id="metodo-title" className="text-[var(--text-heading)]">
              {methodFlow.title}
            </h2>
            <p className="mt-3 text-[var(--text-secondary)]">{methodFlow.subtitle}</p>
          </div>

          <div className="relative mt-12">
            {/* Linha que une as etapas: horizontal no desktop, vertical no celular */}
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

          <div className="mt-10">
            <DiagnosticoLink>Começar pela etapa 01: Diagnóstico Flow</DiagnosticoLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
