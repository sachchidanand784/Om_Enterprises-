import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../../data/collections';
import { Reveal } from '../ui/Reveal';

export function FeaturedCollections() {
  const [women, girls, kids, newArrivals, trending] = COLLECTIONS;

  return (
    <section
      id="collections"
      className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <Reveal className="mb-12 flex flex-col justify-between gap-6 border-b border-line pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-brand text-accent">
            01 · Departments
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.06] text-ink">
            Featured Collections
          </h2>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <p className="max-w-sm text-[13px] leading-relaxed text-ink-muted md:text-right">
            Exclusively curated for <span className="text-ink">Kids, Girls & Women</span> — tap
            any collection to browse the full SQLite-backed catalogue.
          </p>
          <Link
            to="/collections"
            className="editorial-underline inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-editorial text-ink"
          >
            View All 24 Products
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {women && (
          <Reveal className="md:col-span-5" delay={0.05}>
            <Link
              to={women.linkTo}
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-paper md:h-full md:min-h-[540px]"
            >
              <img
                src={women.image}
                alt={women.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-bone sm:p-8">
                <div>
                  <p className="text-[10px] uppercase tracking-editorial text-bone/80">
                    {women.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-[32px] font-bold leading-none sm:text-[36px]">
                    {women.title}
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center border border-bone/50 transition-colors duration-300 group-hover:bg-bone group-hover:text-ink">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-6 md:col-span-7 md:grid-cols-2">
          {girls && (
            <Reveal delay={0.1}>
              <Link
                to={girls.linkTo}
                className="group relative block aspect-[4/4.3] w-full overflow-hidden bg-paper"
              >
                <img
                  src={girls.image}
                  alt={girls.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-bone">
                  <div>
                    <p className="text-[10px] uppercase tracking-editorial text-bone/80">
                      {girls.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-[28px] font-bold leading-none">{girls.title}</h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </div>
              </Link>
            </Reveal>
          )}

          {kids && (
            <Reveal delay={0.14}>
              <Link
                to={kids.linkTo}
                className="group relative block aspect-[4/4.3] w-full overflow-hidden bg-paper"
              >
                <img
                  src={kids.image}
                  alt={kids.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-bone">
                  <div>
                    <p className="text-[10px] uppercase tracking-editorial text-bone/80">
                      {kids.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-[28px] font-bold leading-none">{kids.title}</h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </div>
              </Link>
            </Reveal>
          )}

          {newArrivals && (
            <Reveal delay={0.18}>
              <Link
                to={newArrivals.linkTo}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-paper"
              >
                <img
                  src={newArrivals.image}
                  alt={newArrivals.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-bone">
                  <div>
                    <p className="text-[10px] uppercase tracking-editorial text-bone/80">
                      {newArrivals.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-[24px] leading-none">
                      {newArrivals.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </div>
              </Link>
            </Reveal>
          )}

          {trending && (
            <Reveal delay={0.22}>
              <Link
                to={trending.linkTo}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-paper"
              >
                <img
                  src={trending.image}
                  alt={trending.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-bone">
                  <div>
                    <p className="text-[10px] uppercase tracking-editorial text-bone/80">
                      {trending.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-[24px] leading-none">
                      {trending.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </div>
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
