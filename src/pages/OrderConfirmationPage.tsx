import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import type { OrderRecord } from '../types/store';
import { fetchOrderById } from '../utils/api';
import { formatPrice } from '../utils/format';

export function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const location = useLocation();
  const stateData = location.state as { order?: OrderRecord } | null;
  const [order, setOrder] = useState<OrderRecord | null>(stateData?.order ?? null);
  const [loading, setLoading] = useState(!stateData?.order);

  useEffect(() => {
    if (!orderId || order) return;
    let active = true;
    fetchOrderById(orderId)
      .then((res) => {
        if (active) setOrder(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [orderId, order]);

  if (loading) {
    return (
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-36 text-center text-ink-muted">
        Loading your order confirmation...
      </main>
    );
  }

  if (!order) {
    return (
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-36 text-center">
        <h1 className="font-serif text-[36px] text-ink">Order Not Found</h1>
        <p className="mt-3 text-[14px] text-ink-muted">
          We couldn’t locate order ID <span className="font-mono">{orderId}</span>.
        </p>
        <Link
          to="/collections"
          className="mt-8 inline-block bg-ink px-7 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-bone"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
      <div className="border border-line bg-paper/60 p-7 sm:p-10">
        <div className="flex items-center gap-3 text-accent">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} />
          <span className="text-[11px] font-medium uppercase tracking-brand">
            Order Saved · Status: {order.status}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.4rem)] leading-tight text-ink">
          Thank you, {order.customerName}!
        </h1>
        <p className="mt-2 text-[14px] text-ink-muted">
          Your order has been securely recorded in our store database.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 border-y border-line py-5 sm:grid-cols-2">
          <div>
            <p className="text-[10px] uppercase tracking-editorial text-ink-soft">Order ID</p>
            <p className="mt-1 font-mono text-[16px] font-semibold text-ink">{order.orderId}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-editorial text-ink-soft">
              WhatsApp Notification Status
            </p>
            <p className="mt-1 text-[13px] font-medium text-ink">
              {order.whatsappMode === 'cloud_api' && order.whatsappStatus === 'sent'
                ? 'Sent automatically via WhatsApp Cloud API'
                : 'Ready to send via WhatsApp (click-to-chat fallback)'}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-2 text-[13px] text-ink-muted">
          <p>
            <strong className="text-ink">Mobile:</strong> {order.mobileNumber}
          </p>
          <p>
            <strong className="text-ink">Delivery Address:</strong> {order.addressLine},{' '}
            {order.city}, {order.state} - {order.pinCode}
          </p>
          {order.notes && (
            <p>
              <strong className="text-ink">Notes:</strong> {order.notes}
            </p>
          )}
        </div>

        <ul className="mt-6 divide-y divide-line border-y border-line">
          {order.items.map((item, idx) => (
            <li
              key={`${item.productId}-${item.size}-${idx}`}
              className="flex items-start justify-between gap-4 py-3 text-[13px]"
            >
              <div>
                <p className="font-medium text-ink">
                  {item.productName} <span className="text-ink-soft">({item.brand})</span>
                </p>
                <p className="text-[12px] text-ink-muted">
                  Size: {item.size} · Qty: {item.quantity}
                </p>
              </div>
              <span className="font-medium text-ink">
                {formatPrice(item.unitPrice * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-baseline justify-between">
          <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
            Total Amount
          </span>
          <span className="font-serif text-[30px] text-ink">
            {formatPrice(order.totalAmount)}
          </span>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {order.whatsappUrl && (
            <a
              href={order.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-ink px-7 py-3.5 text-[11px] font-semibold uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Send Order on WhatsApp
            </a>
          )}
          <Link
            to="/collections"
            className="inline-flex items-center border border-ink px-6 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-ink transition-colors hover:bg-ink hover:text-bone"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
