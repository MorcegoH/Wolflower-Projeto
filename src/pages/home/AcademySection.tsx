import { AppLink } from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { OperationalImage } from '@/components/ui/OperationalImage';
import { Reveal } from '@/components/ui/Reveal';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { courses } from '@/content/courses';
import { home } from '@/content/home';
import { media } from '@/content/media';

export function AcademySection() {
  const { title, subtitle, modalitiesLabel, ctaLabel } = home.academyPreview;

  return (
    <section className="bg-[var(--bg-alt)] py-16 md:py-24" aria-labelledby="academy-title">
      <div className="wf-container">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 id="academy-title" className="text-[var(--text-heading)]">
                {title}
              </h2>
              <p className="mt-3 text-[var(--text-secondary)]">{subtitle}</p>
              <p className="mt-3 text-sm font-bold text-[var(--text-gold)]">{modalitiesLabel}</p>

              <div className="mt-7">
                <AppLink to="/treinamentos" className={buttonStyles({ size: 'lg' })}>
                  <span>{ctaLabel}</span>
                  <ArrowIcon />
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <OperationalImage image={media.trainingRoom} className="aspect-[16/9]" />
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <AppLink
                key={course.id}
                to="/treinamentos"
                className="wf-card flex flex-col justify-between p-5 transition-colors hover:border-[var(--text-link)]"
              >
                <div>
                  <span className="text-xs font-bold tracking-wider text-[var(--text-gold)] uppercase">
                    {course.frontLabel}
                  </span>
                  <h3 className="mt-2 font-display text-[19px] font-semibold text-[var(--text-heading)]">
                    {course.title}
                  </h3>
                </div>
                <p className="mt-4 text-xs font-medium text-[var(--text-link)]">
                  {course.modalities.join(' · ')}
                </p>
              </AppLink>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
