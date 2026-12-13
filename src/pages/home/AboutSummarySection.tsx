import { AppLink } from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { PartnerPhotoPlaceholder } from '@/components/ui/Placeholder';
import { Reveal } from '@/components/ui/Reveal';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { home } from '@/content/home';

export function AboutSummarySection() {
  const { title, text, ctaLabel, photoPlaceholderLabel } = home.aboutSummary;

  return (
    <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="quemsomos-title">
      <div className="wf-container">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PartnerPhotoPlaceholder label={photoPlaceholderLabel} orientation="landscape" />
            </div>
            <div className="lg:col-span-7">
              <h2 id="quemsomos-title" className="text-[var(--text-heading)]">
                {title}
              </h2>
              <p className="mt-4 text-[17px] leading-[1.6] text-[var(--text-primary)] md:text-[18px]">
                {text}
              </p>
              <div className="mt-7">
                <AppLink to="/sobre" className={buttonStyles({ variant: 'outlineLink' })}>
                  <span>{ctaLabel}</span>
                  <ArrowIcon />
                </AppLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
