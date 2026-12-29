import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCatalog } from '../context/CatalogContext';
import { formatPrice } from '../utils/format';

export function CartPage() {
  const { items, subtotal, totalItems, removeItem, updateQuantity, updateSize } = useCart();
  const { getBySlug } = useCatalog();

  if (items.length === 0) {
    return (
      <main className="mx-auto flex min-h-[70svh] max-w-[1440px] flex-col items-center justify-center px-5 pb-24 pt-32 text-center">
        <ShoppingBag className="h-12 w-12 text-ink-soft" strokeWidth={1.2} />
        <h1 className="mt-6 font-serif text-[40px] text-ink">Your Shopping Cart is Empty</h1>
        <p className="mt-3 max-w-md text-[14px] text-ink-muted">
          Explore Kids, Girls & Women’s clothing at OM ENTERPRISES to start booking your order.
        </p>
        <Link
          to="/collections"
          className="mt-8 bg-ink px-8 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
        >
          Shop Collections
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:px-12">
      <div className="border-b border-line pb-6">
        <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
          {totalItems} {totalItems === 1 ? 'Item' : 'Items'} Selected
        </p>
        <h1 className="mt-2 font-serif text-[clamp(2.4rem,4.5vw,3.6rem)] font-normal leading-tight text-ink">
          Shopping Cart
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ul className="divide-y divide-line border-b border-line">
            {items.map((item) => {
              const product = getBySlug(item.slug);
              const sizes = product?.sizes ?? [item.size];
              const lineTotal = item.price !== null ? item.price * item.quantity : null;

              return (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="h-36 w-28 shrink-0 overflow-hidden bg-paper"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-editorial text-accent">
                        {item.brand}
                      </p>
                      <Link
                        to={`/product/${item.slug}`}
                        className="font-serif text-[24px] leading-snug text-ink hover:text-accent-dark"
                      >
                        {item.name}
                      </Link>
                      <p className="text-[13px] text-ink-muted">
                        Unit Price: {formatPrice(item.price)}
                      </p>
                      <label className="inline-flex items-center gap-2 pt-1 text-[12px] text-ink-muted">
                        <span>Size</span>
                        <select
                          value={item.size}
                          onChange={(e) =>
                            updateSize(item.productId, item.size, e.target.value)
                          }
                          className="border border-line bg-bone px-2.5 py-1 text-[12px] text-ink focus:border-ink focus:outline-none"
                        >
                          {sizes.map((sz) => (
                            <option key={sz} value={sz}>
                              {sz}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-9 w-9 items-center justify-center text-ink hover:bg-paper"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[34px] text-center text-[13px] text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-9 w-9 items-center justify-center text-ink hover:bg-paper"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="min-w-[84px] text-right">
                        <p className="text-[15px] font-semibold text-ink">
                          {formatPrice(lineTotal)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-ink-soft transition-colors hover:text-ink"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="lg:col-span-4">
          <div className="border border-line bg-paper/65 p-6 sm:p-8">
            <h2 className="font-serif text-[26px] text-ink">Order Summary</h2>
            <div className="mt-6 space-y-3 border-b border-line pb-5 text-[14px]">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal ({totalItems} items)</span>
                <span className="text-ink">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Delivery / Pickup</span>
                <span className="text-ink">Confirmed on Call/WhatsApp</span>
              </div>
            </div>
            <div className="flex items-baseline justify-between pt-5">
              <span className="text-[11px] font-medium uppercase tracking-editorial text-ink-muted">
                Total Amount
              </span>
              <span className="font-serif text-[30px] text-ink">
                {formatPrice(subtotal)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 bg-ink px-6 py-4 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/collections"
              className="mt-3 flex w-full items-center justify-center border border-line py-3 text-[11px] font-medium uppercase tracking-editorial text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
