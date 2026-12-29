import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../../data/store';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-ink pt-24"
    >
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={STORE_CONFIG.heroImage}
          alt={STORE_CONFIG.heroImageAlt}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/40" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 inline-block border border-bone/45 bg-ink/50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-brand text-bone backdrop-blur-sm"
            >
              {STORE_CONFIG.tagline}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3.1rem,8vw,6.8rem)] font-bold leading-[0.94] tracking-[0.02em] text-bone"
            >
              {STORE_CONFIG.heroHeadline}
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-6 lg:col-span-4 lg:pb-2"
          >
            <p className="max-w-md text-[14px] font-medium leading-relaxed text-bone sm:text-[15px]">
              {STORE_CONFIG.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/collections"
                className="group inline-flex items-center gap-2.5 bg-bone px-7 py-3.5 text-[11px] font-bold uppercase tracking-editorial text-ink transition-colors hover:bg-accent hover:text-bone"
              >
                Shop Now
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href="#collections"
                className="inline-flex items-center gap-2 border border-bone/60 bg-ink/45 px-6 py-3.5 text-[11px] font-bold uppercase tracking-editorial text-bone backdrop-blur-sm transition-colors hover:bg-bone hover:text-ink"
              >
                Explore Collection
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
