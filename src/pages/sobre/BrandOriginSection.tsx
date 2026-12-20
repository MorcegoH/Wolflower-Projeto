import { ArrowDown, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { about } from '@/content/about';
import { media } from '@/content/media';

/** "Da ideia ao símbolo": a ilustração que deu origem à marca e o símbolo que a resume. */
export function BrandOriginSection() {
  const { eyebrow, title, text, symbolAlt, pairs } = about.brandOrigin;

  return (
    <section
      className="bg-[var(--bg-hero)] py-16 text-[var(--text-on-hero)] md:py-24"
      aria-labelledby="origem-marca-title"
    >
      <div className="wf-container">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold-on-hero)] uppercase">
              {eyebrow}
            </p>
            <h2 id="origem-marca-title" className="mt-4 text-[var(--text-on-hero)]">
              {title}
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-[var(--text-on-hero-secondary)] md:text-[18px]">
              {text}
            </p>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-14">
            {/* Sem OperationalImage: a ilustração não pode receber filtro, recorte nem sobreposição. */}
            <img
              src={media.brandOrigin.src}
              alt={media.brandOrigin.alt}
              width={1024}
              height={1024}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[440px] rounded-[12px]"
            />
            <div className="shrink-0 text-[var(--dourado)]" aria-hidden="true">
              <ArrowDown className="h-14 w-14 lg:hidden" strokeWidth={1} />
              <ArrowRight className="hidden h-20 w-20 lg:block" strokeWidth={0.75} />
            </div>
            <img
              src={`${import.meta.env.BASE_URL}brand/wolflower-simbolo-negativo.svg`}
              alt={symbolAlt}
              width={220}
              height={220}
              loading="lazy"
              decoding="async"
              className="h-[220px] w-[220px] shrink-0"
            />
          </div>

          <ul className="mt-14 grid gap-8 lg:grid-cols-4 lg:gap-6">
            {pairs.map((pair) => (
              <li key={pair.title} className="border-t border-[var(--border-hero)] pt-5">
                <h3 className="text-[18px] text-[var(--text-gold-on-hero)] lg:text-[20px]">
                  {pair.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-on-hero-secondary)]">
                  {pair.text}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
