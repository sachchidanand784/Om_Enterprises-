import { Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { isConfiguredValue, STORE_CONFIG } from '../../data/store';
import { hasWhatsAppConfigured } from '../../utils/format';
import { Reveal } from '../ui/Reveal';

export function ContactSection() {
  const whatsappReady = hasWhatsAppConfigured();
  const whatsappDigits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const generalWhatsAppUrl = whatsappReady
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        `Hello ${STORE_CONFIG.name}, I would like to enquire about your clothing collection.`,
      )}`
    : null;

  const details = [
    {
      label: 'Address',
      value: STORE_CONFIG.address,
      icon: MapPin,
      configured: isConfiguredValue(STORE_CONFIG.address),
    },
    {
      label: 'Phone',
      value: STORE_CONFIG.phone,
      icon: Phone,
      configured: isConfiguredValue(STORE_CONFIG.phone),
    },
    {
      label: 'Hours',
      value: STORE_CONFIG.hours,
      icon: Clock,
      configured: isConfiguredValue(STORE_CONFIG.hours),
    },
  ];

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
            07 · Visit & Connect
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.06] text-ink">
            Store Details & Enquiries
          </h2>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-ink-muted">
            Unverified details below are clearly flagged so no fake addresses, numbers, or hours
            are ever displayed. Update them once in{' '}
            <code className="font-mono text-[12px] text-ink">src/data/store.ts</code>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {generalWhatsAppUrl ? (
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                Message on WhatsApp
              </a>
            ) : (
              <div className="border border-accent/40 bg-paper px-4 py-3 text-[12px] text-ink-muted">
                WhatsApp number not configured yet. Add it in{' '}
                <code className="font-mono text-ink">src/data/store.ts</code> to enable direct
                messaging.
              </div>
            )}

            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-ink transition-colors hover:bg-ink hover:text-bone"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.6} />
              {STORE_CONFIG.instagramHandle}
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="bg-bone p-6 sm:p-7">
                  <Icon className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <p className="mt-4 text-[10px] font-medium uppercase tracking-editorial text-ink-soft">
                    {item.label}
                  </p>
                  <p
                    className={`mt-2 text-[13px] leading-relaxed ${
                      item.configured ? 'text-ink' : 'font-mono text-[12px] text-ink-muted'
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 border border-line bg-paper/60 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-editorial text-ink-soft">
                Location Map
              </p>
              <p className="mt-1 text-[13px] text-ink-muted">
                {isConfiguredValue(STORE_CONFIG.mapUrl)
                  ? 'Open verified directions to OM Enterprises in Google Maps.'
                  : '[Update mapUrl in src/data/store.ts once Google Maps pin is verified]'}
              </p>
            </div>
            {isConfiguredValue(STORE_CONFIG.mapUrl) && (
              <a
                href={STORE_CONFIG.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 bg-ink px-5 py-2.5 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
              >
                Open Map
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
