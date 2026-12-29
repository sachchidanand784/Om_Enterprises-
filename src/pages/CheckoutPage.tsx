import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { submitOrder } from '../utils/api';
import { formatPrice } from '../utils/format';

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('Dildarnagar');
  const [state, setState] = useState('Uttar Pradesh');
  const [pinCode, setPinCode] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-5 pb-24 pt-36 text-center">
        <h1 className="font-serif text-[36px] text-ink">No items to check out</h1>
        <p className="mt-3 text-[14px] text-ink-muted">
          Add clothing items to your bag before placing an order.
        </p>
        <Link
          to="/collections"
          className="mt-8 inline-block bg-ink px-7 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-bone"
        >
          Browse Collections
        </Link>
      </main>
    );
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const digits = mobileNumber.replace(/\D/g, '');
    const pin = pinCode.replace(/\D/g, '');

    if (customerName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^\d{10}$/.test(digits)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (addressLine.trim().length < 5) {
      setError('Please enter your complete delivery address.');
      return;
    }
    if (city.trim().length < 2 || state.trim().length < 2) {
      setError('Please enter both city and state.');
      return;
    }
    if (!/^\d{6}$/.test(pin)) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitOrder({
        customerName: customerName.trim(),
        mobileNumber: digits,
        addressLine: addressLine.trim(),
        city: city.trim(),
        state: state.trim(),
        pinCode: pin,
        notes: notes.trim(),
        items: items.map((item) => ({
          productId: item.productId,
          size: item.size,
          quantity: item.quantity,
        })),
      });

      clearCart();
      navigate(`/order-confirmation/${encodeURIComponent(response.order.orderId)}`, {
        state: { order: response.order, notification: response.notification },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to place order right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:px-12">
      <Link
        to="/cart"
        className="mb-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-editorial text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Cart
      </Link>

      <div className="border-b border-line pb-6">
        <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
          Order Booking · Database Verified
        </p>
        <h1 className="mt-2 font-serif text-[clamp(2.4rem,4.5vw,3.6rem)] font-normal leading-tight text-ink">
          Customer Checkout
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12"
      >
        <div className="space-y-6 lg:col-span-7">
          {error && (
            <div
              role="alert"
              className="border border-red-700/40 bg-red-50 px-4 py-3 text-[13px] text-red-900"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
                Full Name *
              </span>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your full name"
                className="mt-2 w-full border border-line bg-bone px-4 py-3 text-[14px] text-ink focus:border-ink focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
                10-Digit Mobile Number *
              </span>
              <input
                type="tel"
                required
                maxLength={10}
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="98XXXXXXXX"
                className="mt-2 w-full border border-line bg-bone px-4 py-3 text-[14px] text-ink focus:border-ink focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
              Complete Delivery Address *
            </span>
            <textarea
              required
              rows={3}
              value={addressLine}
              onChange={(e) => setAddressLine(e.target.value)}
              placeholder="House / street / landmark"
              className="mt-2 w-full border border-line bg-bone px-4 py-3 text-[14px] text-ink focus:border-ink focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
                City *
              </span>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-2 w-full border border-line bg-bone px-4 py-3 text-[14px] text-ink focus:border-ink focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
                State *
              </span>
              <input
                type="text"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="mt-2 w-full border border-line bg-bone px-4 py-3 text-[14px] text-ink focus:border-ink focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
                6-Digit PIN Code *
              </span>
              <input
                type="text"
                required
                maxLength={6}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="232326"
                className="mt-2 w-full border border-line bg-bone px-4 py-3 text-[14px] text-ink focus:border-ink focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
              Delivery Instructions (Optional)
            </span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Preferred call time, gift note, or pickup request"
              className="mt-2 w-full border border-line bg-bone px-4 py-3 text-[14px] text-ink focus:border-ink focus:outline-none"
            />
          </label>
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-line bg-paper/65 p-6 sm:p-8">
            <h2 className="font-serif text-[26px] text-ink">Order Summary</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex items-start justify-between gap-4 py-3.5 text-[13px]"
                >
                  <div>
                    <p className="font-medium text-ink">
                      {item.name} <span className="text-ink-soft">({item.brand})</span>
                    </p>
                    <p className="text-[12px] text-ink-muted">
                      Size: {item.size} · Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 font-medium text-ink">
                    {formatPrice(item.price !== null ? item.price * item.quantity : null)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-baseline justify-between pt-5">
              <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
                Total Payable
              </span>
              <span className="font-serif text-[32px] text-ink">{formatPrice(subtotal)}</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-ink px-6 py-4 text-[11px] font-semibold uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Lock className="h-3.5 w-3.5" />
              {submitting ? 'Saving Order...' : 'Confirm Order'}
            </button>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-soft">
              Your order is saved to our SQLite database with status <strong>Pending</strong> and
              generates an instant WhatsApp order summary.
            </p>
          </div>
        </aside>
      </form>
    </main>
  );
}
