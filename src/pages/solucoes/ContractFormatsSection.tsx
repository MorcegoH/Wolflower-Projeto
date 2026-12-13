import { MessageCircle } from 'lucide-react';
import { DiagnosticoLink } from '@/components/ui/DiagnosticoLink';
import { Reveal } from '@/components/ui/Reveal';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { solutions } from '@/content/solutions';

export function ContractFormatsSection() {
  const { title, subtitle, items } = solutions.contractFormats;

  return (
    <section
      className="bg-[var(--bg-hero)] py-16 text-[var(--text-on-hero)] md:py-24"
      aria-labelledby="formatos-title"
    >
      <div className="wf-container">
        <Reveal>
          <div className="max-w-2xl">
            <h2 id="formatos-title" className="text-[var(--text-on-hero)]">
              {title}
            </h2>
            <p className="mt-3 text-[var(--text-on-hero-secondary)]">{subtitle}</p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((format) => (
              <article key={format.title} className="wf-card-hero p-6">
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
            <DiagnosticoLink size="lg">Agendar Diagnóstico Flow gratuito</DiagnosticoLink>
            <WhatsAppLink
              origin="solucoes"
              className={buttonStyles({ variant: 'outlineOnHero', size: 'lg' })}
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Tirar dúvidas no WhatsApp</span>
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
