import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { STORE_CONFIG } from '../data/store';

export function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-editorial text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </Link>

      <h1 className="font-serif text-[clamp(2.4rem,5vw,3.5rem)] leading-tight text-ink">
        Terms of Service
      </h1>
      <p className="mt-3 text-[12px] uppercase tracking-editorial text-ink-soft">
        {STORE_CONFIG.name} · Draft template awaiting store-owner review
      </p>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-muted">
        <section>
          <h2 className="font-serif text-[26px] text-ink">1. Catalog & Pricing</h2>
          <p className="mt-2">
            Items marked “Price on Request” or flagged as placeholders are awaiting confirmation
            from {STORE_CONFIG.name}. Final price, fabric details, and availability are confirmed
            directly via WhatsApp or in store prior to order acceptance.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-[26px] text-ink">2. Orders & Payments</h2>
          <p className="mt-2">
            This website does not collect online card or UPI payments. Submitting an enquiry via
            WhatsApp creates a request only and does not bind an order until confirmed by the
            store.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-[26px] text-ink">3. Returns & Exchanges</h2>
          <p className="mt-2">
            Please add verified return, exchange, and local pickup terms here before launching
            publicly (tracked in <code>docs/MISSING_INFO.md</code>).
          </p>
        </section>
      </div>
    </main>
  );
}
