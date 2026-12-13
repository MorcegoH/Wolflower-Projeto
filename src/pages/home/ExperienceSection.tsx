import { AppLink } from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { PlaceholderText } from '@/components/ui/Placeholder';
import { Reveal } from '@/components/ui/Reveal';
import { TEXT_LINK_STYLES } from '@/components/ui/buttonStyles';
import { home } from '@/content/home';

export function ExperienceSection() {
  const { title, subtitle, caption, highlights } = home.experience;

  return (
    <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="experiencia-title">
      <div className="wf-container">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 id="experiencia-title" className="text-[var(--text-heading)]">
                {title}
              </h2>
              <p className="mt-3 text-[var(--text-secondary)]">{subtitle}</p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="inline-block rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-4 py-2 text-sm font-semibold text-[var(--text-heading)]">
                {caption}
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {highlights.map((item) => (
              <div key={item.label} className="wf-card flex flex-col justify-between p-5">
                <div className="font-display text-xl font-semibold text-[var(--text-heading)] tabular-nums">
                  <PlaceholderText text={item.metric} />
                </div>
                <p className="mt-4 text-sm leading-snug text-[var(--text-secondary)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm font-medium text-[var(--text-link)]">{caption}</p>

          <div className="mt-8">
            <AppLink to="/diagnostico" className={TEXT_LINK_STYLES}>
              <span>Conversar com nossos sócios no Diagnóstico Flow</span>
              <ArrowIcon />
            </AppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
