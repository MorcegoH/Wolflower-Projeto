import { AppLink } from '@/components/ui/AppLink';
import { RichText } from '@/components/ui/RichText';
import { about } from '@/content/about';

export function DuoHero() {
  const { title, paragraphs } = about.hero;

  return (
    <section className="bg-[var(--bg-hero)] py-14 text-center text-[var(--text-on-hero)] md:py-20">
      <div className="wf-container">
        <h1 className="mx-auto max-w-3xl text-[var(--text-on-hero)]">{title}</h1>
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-[17px] leading-relaxed text-[var(--text-on-hero-secondary)]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>

        <ul className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:gap-5">
          {[about.amanda, about.heder].map(({ id, name, badge }) => (
            <li key={id} className="flex">
              <AppLink
                to={`#${id}`}
                className="wf-card-hero flex w-full flex-col items-center justify-center p-4 transition-colors hover:border-[var(--text-gold-on-hero)] sm:p-5"
              >
                <span className="font-display text-lg font-semibold sm:text-xl">{name}</span>
                <span className="mt-1 text-xs font-medium text-[var(--text-gold-on-hero)] sm:text-sm">
                  {badge}
                </span>
              </AppLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
