import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-[1440px] flex-col items-center justify-center px-5 text-center">
      <p className="text-[11px] font-medium uppercase tracking-brand text-accent">404</p>
      <h1 className="mt-3 font-serif text-[clamp(2.6rem,5vw,4rem)] text-ink">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-[14px] text-ink-muted">
        The page you requested could not be found. Return to the storefront or explore our latest
        collections.
      </p>
      <Link
        to="/"
        className="mt-8 bg-ink px-7 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
      >
        Return Home
      </Link>
    </main>
  );
}
