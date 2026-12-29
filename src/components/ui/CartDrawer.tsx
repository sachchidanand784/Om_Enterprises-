import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCatalog } from '../../context/CatalogContext';
import { useUI } from '../../context/UIContext';
import { formatPrice } from '../../utils/format';

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    pricedCount,
    removeItem,
    updateQuantity,
    updateSize,
  } = useCart();
  const { getBySlug } = useCatalog();
  const { isCartOpen, closeCart } = useUI();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-bone shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <h2 className="font-serif text-[26px] leading-none text-ink">
                  Shopping Bag
                </h2>
                <p className="mt-1 text-[11px] uppercase tracking-editorial text-ink-soft">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-accent-dark"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <ShoppingBag className="h-10 w-10 text-ink-soft" strokeWidth={1.2} />
                <h3 className="mt-5 font-serif text-[26px] text-ink">Your bag is empty</h3>
                <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-ink-muted">
                  Explore Kids, Girls & Women’s clothing and add items to book your order.
                </p>
                <Link
                  to="/collections"
                  onClick={closeCart}
                  className="mt-7 bg-ink px-7 py-3 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
                >
                  Explore Collections
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  <ul className="divide-y divide-line">
                    {items.map((item) => {
                      const product = getBySlug(item.slug);
                      const sizes = product?.sizes ?? [item.size];

                      return (
                        <li
                          key={`${item.productId}-${item.size}`}
                          className="flex gap-4 py-5 first:pt-0"
                        >
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={closeCart}
                            className="h-28 w-20 shrink-0 overflow-hidden bg-paper"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          </Link>

                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <p className="text-[10px] uppercase tracking-editorial text-accent">
                                    {item.brand}
                                  </p>
                                  <Link
                                    to={`/product/${item.slug}`}
                                    onClick={closeCart}
                                    className="font-serif text-[19px] leading-snug text-ink hover:text-accent-dark"
                                  >
                                    {item.name}
                                  </Link>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.productId, item.size)}
                                  aria-label={`Remove ${item.name}`}
                                  className="p-1 text-ink-soft transition-colors hover:text-ink"
                                >
                                  <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                                </button>
                              </div>
                              <p className="mt-0.5 text-[12px] text-ink-muted">
                                {formatPrice(item.price)}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-3">
                              <label className="flex items-center gap-1.5 text-[11px] text-ink-muted">
                                <span>Size</span>
                                <select
                                  value={item.size}
                                  onChange={(e) =>
                                    updateSize(item.productId, item.size, e.target.value)
                                  }
                                  className="border border-line bg-bone px-2 py-1 text-[11px] text-ink focus:border-ink focus:outline-none"
                                >
                                  {sizes.map((sz) => (
                                    <option key={sz} value={sz}>
                                      {sz}
                                    </option>
                                  ))}
                                </select>
                              </label>

                              <div className="flex items-center border border-line">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      item.size,
                                      item.quantity - 1,
                                    )
                                  }
                                  aria-label="Decrease quantity"
                                  className="flex h-7 w-7 items-center justify-center text-ink hover:bg-paper"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[26px] text-center text-[12px] text-ink">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      item.size,
                                      item.quantity + 1,
                                    )
                                  }
                                  aria-label="Increase quantity"
                                  className="flex h-7 w-7 items-center justify-center text-ink hover:bg-paper"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="border-t border-line bg-paper/60 px-6 py-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] uppercase tracking-editorial text-ink-muted">
                      Subtotal
                    </span>
                    <span className="font-serif text-[24px] text-ink">
                      {pricedCount > 0 ? formatPrice(subtotal) : 'Price on Request'}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <Link
                      to="/checkout"
                      onClick={closeCart}
                      className="flex w-full items-center justify-center gap-2 bg-ink px-6 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
                    >
                      Proceed to Checkout
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/cart"
                      onClick={closeCart}
                      className="flex w-full items-center justify-center border border-ink px-6 py-2.5 text-[11px] font-medium uppercase tracking-editorial text-ink transition-colors hover:bg-ink hover:text-bone"
                    >
                      View Full Cart
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
