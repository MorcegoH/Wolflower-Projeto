import { DiagnosticoLink } from '@/components/ui/DiagnosticoLink';
import { about } from '@/content/about';
import { AmandaSection } from './AmandaSection';
import { BrandOriginSection } from './BrandOriginSection';
import { DuoHero } from './DuoHero';
import { HederSection } from './HederSection';

export default function SobrePage() {
  return (
    <>
      <DuoHero />
      <BrandOriginSection />
      <AmandaSection />
      <HederSection />
      <FinalCta />
    </>
  );
}

function FinalCta() {
  const { title, text, ctaLabel } = about.finalCta;

  return (
    <section
      className="bg-[var(--bg-hero)] py-16 text-center text-[var(--text-on-hero)] md:py-20"
      aria-labelledby="cta-quem-somos-title"
    >
      <div className="wf-container">
        <div className="mx-auto max-w-3xl">
          <h2 id="cta-quem-somos-title" className="text-[var(--text-on-hero)]">
            {title}
          </h2>
          <p className="mt-4 text-[17px] text-[var(--text-on-hero-secondary)] md:text-[18px]">
            {text}
          </p>
          <DiagnosticoLink size="cta" className="mt-8">
            {ctaLabel}
          </DiagnosticoLink>
        </div>
      </div>
    </section>
  );
}
