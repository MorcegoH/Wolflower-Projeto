import { AppLink } from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { OperationalImage } from '@/components/ui/OperationalImage';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { academy } from '@/content/academy';
import { media } from '@/content/media';
import { scrollToSection } from '@/lib/motion';
import { CourseCatalog } from './CourseCatalog';
import { InCompanyForm, useInCompanyForm } from './InCompanyForm';
import { WaitlistForm } from './WaitlistForm';

const IN_COMPANY_SECTION_ID = 'in-company-form';

export default function TreinamentosPage() {
  const { hero, inCompany } = academy;
  const inCompanyForm = useInCompanyForm();

  const requestCourse = (courseTitle: string) => {
    inCompanyForm.reopen();
    inCompanyForm.setValue('topic', courseTitle);
    scrollToSection(IN_COMPANY_SECTION_ID);
  };

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        media={<OperationalImage image={media.trainingRoom} className="aspect-[16/9]" priority />}
        actions={
          <AppLink to={`#${IN_COMPANY_SECTION_ID}`} className={buttonStyles({ size: 'lg' })}>
            <span>{hero.ctaLabel}</span>
            <ArrowIcon />
          </AppLink>
        }
      />

      <CourseCatalog onRequestCourse={requestCourse} />

      <section
        id={IN_COMPANY_SECTION_ID}
        className="scroll-mt-24 bg-[var(--bg-alt)] py-16 md:py-24"
        aria-labelledby="in-company-title"
      >
        <div className="wf-container">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold tracking-[0.12em] text-[var(--text-gold)] uppercase">
                  {inCompany.eyebrow}
                </span>
                <h2 id="in-company-title" className="mt-2 text-[var(--text-heading)]">
                  {inCompany.title}
                </h2>
                <p className="mt-4 text-[var(--text-secondary)]">{inCompany.subtitle}</p>
                <WaitlistForm />
              </div>

              <div className="lg:col-span-7">
                <InCompanyForm form={inCompanyForm} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
