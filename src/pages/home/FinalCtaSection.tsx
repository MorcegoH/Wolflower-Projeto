import { MessageCircle } from 'lucide-react';
import { DiagnosticoLink } from '@/components/ui/DiagnosticoLink';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { home } from '@/content/home';

export function FinalCtaSection() {
  const { title, subtitle, primaryCta, secondaryCta } = home.finalCta;

  return (
    <section
      className="bg-[var(--bg-hero)] py-16 text-[var(--text-on-hero)] md:py-20"
      aria-labelledby="cta-final-title"
    >
      <div className="wf-container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="cta-final-title" className="text-[var(--text-on-hero)]">
            {title}
          </h2>
          <p className="mt-4 text-[17px] text-[var(--text-on-hero-secondary)] md:text-[18px]">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <DiagnosticoLink size="cta">{primaryCta}</DiagnosticoLink>
            <WhatsAppLink
              origin="chamada_final_home"
              className={buttonStyles({ variant: 'outlineOnHero', size: 'cta' })}
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>{secondaryCta}</span>
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
