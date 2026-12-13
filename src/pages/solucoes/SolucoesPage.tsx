import { OperationalImage } from '@/components/ui/OperationalImage';
import { AppLink } from '@/components/ui/AppLink';
import { PageHero } from '@/components/ui/PageHero';
import { media } from '@/content/media';
import { solutions } from '@/content/solutions';
import { ContractFormatsSection } from './ContractFormatsSection';
import { PillarSection } from './PillarSection';

export default function SolucoesPage() {
  const { hero, pillars } = solutions;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        media={
          <OperationalImage image={media.portLogistics} className="aspect-[16/9]" priority />
        }
        actions={pillars.map((pillar) => (
          <AppLink
            key={pillar.anchor}
            to={`#${pillar.anchor}`}
            className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--border-hero-outline)] px-4 py-2 text-sm font-semibold text-[var(--text-gold-on-hero)] transition-colors hover:bg-[var(--bg-hero-card)]"
          >
            {pillar.badge}
          </AppLink>
        ))}
      />

      {pillars.map((pillar, index) => (
        <PillarSection key={pillar.anchor} pillar={pillar} tinted={index % 2 === 1} />
      ))}

      <ContractFormatsSection />
    </>
  );
}
