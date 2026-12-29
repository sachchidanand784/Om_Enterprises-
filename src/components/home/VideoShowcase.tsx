import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { STORE_VIDEOS, LOOKBOOK_POSTS } from '../../data/store';
import { Reveal } from '../ui/Reveal';

function LookbookVideoCard({
  src,
  title,
  subtitle,
  playbackRate,
  isPrimary = false,
}: {
  src: string;
  title: string;
  subtitle: string;
  playbackRate: number;
  isPrimary?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const applyRate = () => {
      el.playbackRate = playbackRate;
    };
    el.addEventListener('loadedmetadata', applyRate);
    if (el.readyState >= 1) {
      applyRate();
    }
    return () => el.removeEventListener('loadedmetadata', applyRate);
  }, [playbackRate, src]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  return (
    <div
      className={`group relative overflow-hidden bg-ink ${
        isPrimary ? 'aspect-[9/14] sm:aspect-[16/10] lg:aspect-[9/13]' : 'aspect-[9/14]'
      }`}
    >
      <video
        ref={videoRef}
        src={src}
        muted={muted}
        playsInline
        loop
        autoPlay
        preload={isPrimary ? 'metadata' : 'none'}
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />

      <div className="absolute right-3 top-3 flex items-center gap-1.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? `Play ${title}` : `Pause ${title}`}
          className="flex h-8 w-8 items-center justify-center bg-ink/60 text-bone backdrop-blur-sm transition-colors hover:bg-bone hover:text-ink"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
          className="flex h-8 w-8 items-center justify-center bg-ink/60 text-bone backdrop-blur-sm transition-colors hover:bg-bone hover:text-ink"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4 text-bone">
        <p className="text-[10px] font-medium uppercase tracking-editorial text-bone/75">
          {playbackRate.toFixed(1)}× · Real Store Reel
        </p>
        <h3 className="mt-1 font-serif text-[22px] font-bold leading-tight">{title}</h3>
        <p className="mt-0.5 text-[12px] text-bone/80">{subtitle}</p>
      </div>
    </div>
  );
}

export function VideoShowcase() {
  const [page, setPage] = useState(0);
  const perPage = 4;
  const totalPages = Math.ceil(STORE_VIDEOS.length / perPage);
  const visibleVideos = STORE_VIDEOS.slice(page * perPage, page * perPage + perPage);

  return (
    <section
      id="showcase"
      className="border-b border-line bg-ink py-20 text-bone sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 flex flex-col justify-between gap-6 border-b border-bone/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-brand text-accent">
              Inside OM ENTERPRISES · {STORE_VIDEOS.length} Reels & Photos
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.06] text-bone">
              Real Store Lookbook
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-editorial text-bone/70">
              Page {page + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
              aria-label="Previous store reels"
              className="flex h-10 w-10 items-center justify-center border border-bone/30 text-bone transition-colors hover:bg-bone hover:text-ink"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => (p + 1) % totalPages)}
              aria-label="Next store reels"
              className="flex h-10 w-10 items-center justify-center border border-bone/30 text-bone transition-colors hover:bg-bone hover:text-ink"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleVideos.map((video, idx) => (
            <LookbookVideoCard
              key={video.id}
              src={video.src}
              title={video.title}
              subtitle={video.subtitle}
              playbackRate={video.playbackRate}
              isPrimary={idx === 0}
            />
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {LOOKBOOK_POSTS.map((post) => (
            <figure key={post.id} className="group overflow-hidden bg-bone/5">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
              </div>
              <figcaption className="px-3 py-2.5 text-[11px] uppercase tracking-editorial text-bone/75">
                {post.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
