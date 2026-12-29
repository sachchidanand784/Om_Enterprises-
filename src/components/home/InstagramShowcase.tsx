import { ArrowUpRight, Instagram } from 'lucide-react';
import { LOOKBOOK_POSTS, STORE_CONFIG } from '../../data/store';
import { Reveal } from '../ui/Reveal';

export function InstagramShowcase() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
            05 · Lookbook Journal
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.06] text-ink">
            From the Feed
          </h2>
        </div>

        <a
          href={STORE_CONFIG.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2.5 border border-ink px-6 py-3 text-[11px] font-medium uppercase tracking-editorial text-ink transition-colors hover:bg-ink hover:text-bone"
        >
          <Instagram className="h-4 w-4" strokeWidth={1.5} />
          Follow {STORE_CONFIG.instagramHandle}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
        {LOOKBOOK_POSTS.map((post, index) => (
          <Reveal key={post.id} delay={index * 0.05}>
            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative block aspect-[3/4] overflow-hidden bg-paper"
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/75 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-[11px] leading-snug text-bone">{post.caption}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
