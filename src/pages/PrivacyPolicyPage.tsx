import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { STORE_CONFIG } from '../data/store';

export function PrivacyPolicyPage() {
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
        Privacy Policy
      </h1>
      <p className="mt-3 text-[12px] uppercase tracking-editorial text-ink-soft">
        {STORE_CONFIG.name} · Draft template awaiting store-owner review
      </p>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-muted">
        <section>
          <h2 className="font-serif text-[26px] text-ink">1. Local Browser Storage</h2>
          <p className="mt-2">
            This storefront uses your browser’s <code>localStorage</code> solely to keep your
            Shopping Bag and Wishlist saved between visits. No account registration or remote
            tracking database is active on this site.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-[26px] text-ink">2. WhatsApp Enquiries</h2>
          <p className="mt-2">
            When you tap “Order on WhatsApp,” the site generates a pre-filled text message
            containing your selected items, sizes, and quantities. Sending that message opens
            WhatsApp and is governed by WhatsApp’s own privacy terms.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-[26px] text-ink">3. Contact Updates</h2>
          <p className="mt-2">
            Questions regarding this policy can be directed to {STORE_CONFIG.name} once contact
            details are finalized in <code>src/data/store.ts</code>.
          </p>
        </section>
      </div>
    </main>
  );
}
