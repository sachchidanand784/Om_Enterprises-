import { STORE_CONFIG } from '../../data/store';
import { Reveal } from '../ui/Reveal';

export function BrandStory() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <div className="aspect-[4/4.6] w-full overflow-hidden bg-paper">
            <img
              src={STORE_CONFIG.aboutImage}
              alt={STORE_CONFIG.aboutImageAlt}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={0.12}>
          <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
            03 · About {STORE_CONFIG.name}
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.3rem)] font-normal leading-[1.08] text-ink">
            {STORE_CONFIG.aboutHeading}
          </h2>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-muted">
            {STORE_CONFIG.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 divide-y divide-line border-y border-line">
            {STORE_CONFIG.aboutValues.map((value) => (
              <div
                key={value.label}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-serif text-[20px] text-ink">{value.label}</span>
                <span className="max-w-xs text-[13px] leading-relaxed text-ink-muted sm:text-right">
                  {value.detail}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
