import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, STYLING_HIGHLIGHTS, WHY_CHOOSE_US } from '../../data/faqs';
import { Reveal } from '../ui/Reveal';

export function CustomerExperience() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section className="border-t border-line bg-paper/45 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-14">
          <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
            06 · Experience
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.06] text-ink">
            Why Shop With Us
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 border-y border-line py-10 md:grid-cols-3 md:gap-10">
          {WHY_CHOOSE_US.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <p className="text-[11px] font-medium tracking-editorial text-accent">
                {item.index}
              </p>
              <h3 className="mt-3 font-serif text-[26px] leading-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
              Store Highlights & Styling
            </p>
            <h3 className="mt-3 font-serif text-[32px] leading-tight text-ink">
              Personal guidance, online & in store.
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
              Verified customer testimonials will appear here once supplied. Until then, explore
              how our styling assistance works.
            </p>

            <div className="mt-8 space-y-6">
              {STYLING_HIGHLIGHTS.map((highlight) => (
                <div key={highlight.id} className="border-l border-ink/25 pl-5">
                  <h4 className="font-serif text-[22px] text-ink">{highlight.title}</h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
              Frequently Asked Questions
            </p>
            <div className="mt-5 divide-y divide-line border-y border-line">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-serif text-[22px] leading-snug text-ink sm:text-[24px]">
                        {faq.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-line text-ink">
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" strokeWidth={1.6} />
                        ) : (
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                        )}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pt-3 text-[14px] leading-relaxed text-ink-muted">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
