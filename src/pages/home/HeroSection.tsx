import { MessageCircle } from 'lucide-react';
import { HeroBrandDiagram } from '@/components/brand/HeroBrandDiagram';
import { DiagnosticoLink } from '@/components/ui/DiagnosticoLink';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { home } from '@/content/home';
import { trackEvent } from '@/lib/analytics';
import { FlowLine } from './FlowLine';

/** Compacto de propósito: em telas 1366x768, o início da seção seguinte já aparece. */
export function HeroSection() {
  const { eyebrow, h1, subtitle, primaryCta, secondaryCta, supportLine } = home.hero;

  return (
    <section
      id="home-hero"
      className="relative overflow-hidden bg-[var(--bg-hero)] text-[var(--text-on-hero)]"
    >
      <div className="wf-container relative pt-7 pb-10 md:pt-9 md:pb-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold-on-hero)] uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-2.5 text-[var(--text-on-hero)]">{h1}</h1>
            <p className="mt-3.5 max-w-2xl text-[17px] leading-[1.55] text-[var(--text-on-hero-secondary)] md:text-[18px]">
              {subtitle}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <DiagnosticoLink
                size="hero"
                onClick={() => trackEvent('clique_cta_hero', { destino: '/diagnostico' })}
              >
                {primaryCta}
              </DiagnosticoLink>
              <WhatsAppLink
                origin="hero"
                className={buttonStyles({ variant: 'outlineOnHero', size: 'hero' })}
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span>{secondaryCta}</span>
              </WhatsAppLink>
            </div>

            <p className="mt-2.5 text-sm text-[var(--text-gold-on-hero)]">{supportLine}</p>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <HeroBrandDiagram />
          </div>
        </div>
      </div>

      <FlowLine className="bottom-0 h-7 bg-[var(--flow-line)]" />
    </section>
  );
}
