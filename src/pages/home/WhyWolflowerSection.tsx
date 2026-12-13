import { AppLink } from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { Reveal } from '@/components/ui/Reveal';
import { home } from '@/content/home';

export function WhyWolflowerSection() {
  const { title, subtitle, differentials } = home.whyWolflower;

  return (
    <section
      className="bg-[var(--bg-hero)] py-16 text-[var(--text-on-hero)] md:py-24"
      aria-labelledby="porque-title"
    >
      <div className="wf-container">
        <Reveal>
          <div className="max-w-2xl">
            <h2 id="porque-title" className="text-[var(--text-on-hero)]">
              {title}
            </h2>
            <p className="mt-3 text-[var(--text-on-hero-secondary)]">{subtitle}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {differentials.map((item) => (
              <article key={item.index} className="wf-card-hero p-7">
                <span className="font-display text-sm font-semibold text-[var(--text-gold-on-hero)] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-[22px] font-semibold text-[var(--text-on-hero)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-on-hero-secondary)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <AppLink
              to="/solucoes"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[var(--text-gold-on-hero)] underline underline-offset-4 hover:text-[var(--text-on-hero)]"
            >
              <span>Explorar soluções e formatos de contratação</span>
              <ArrowIcon />
            </AppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
