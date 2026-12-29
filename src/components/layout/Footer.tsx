import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { COLLECTIONS } from '../../data/collections';
import { NAV_LINKS, STORE_CONFIG } from '../../data/store';
import { BrandMark } from '../ui/BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink text-bone">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 text-bone">
              <BrandMark className="h-7 w-7" />
              <span className="font-serif text-[24px] tracking-[0.06em]">
                {STORE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-bone/70">
              {STORE_CONFIG.heroIntro}
            </p>
            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[12px] text-bone/85 transition-colors hover:text-bone"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
              {STORE_CONFIG.instagramHandle}
            </a>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-medium uppercase tracking-editorial text-bone/50">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-bone/80">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-editorial text-bone/50">
              Collections
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-bone/80">
              {COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <Link
                    to={col.linkTo}
                    className="transition-colors hover:text-bone"
                  >
                    {col.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-editorial text-bone/50">
              Contact
            </p>
            <div className="mt-4 space-y-2.5 text-[13px] text-bone/75">
              <p>{STORE_CONFIG.address}</p>
              <p>{STORE_CONFIG.phone}</p>
              <p>{STORE_CONFIG.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-bone/15 pt-8 text-[12px] text-bone/60 sm:flex-row sm:items-center">
          <p>© {year} {STORE_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/admin" className="transition-colors hover:text-bone">
              Admin
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-bone">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-bone">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
