import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { buildSingleProductWhatsAppUrl, formatPrice } from '../../utils/format';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, openCart, showToast } = useUI();
  const { addItem } = useCart();
  const { hasItem, toggleItem } = useWishlist();
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0] ?? 'Free Size');
    }
  }, [quickViewProduct]);

  const saved = quickViewProduct ? hasItem(quickViewProduct.id) : false;
  const whatsappUrl = quickViewProduct
    ? buildSingleProductWhatsAppUrl({
        name: quickViewProduct.name,
        brand: quickViewProduct.brand,
        size: selectedSize,
        quantity: 1,
        price: quickViewProduct.price,
      })
    : null;

  const handleAdd = () => {
    if (!quickViewProduct) return;
    addItem(quickViewProduct, selectedSize, 1);
    showToast(`Added ${quickViewProduct.name} (${selectedSize}) to bag`);
    closeQuickView();
    openCart();
  };

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeQuickView}
            className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm"
          />
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={quickViewProduct.name}
              className="pointer-events-auto relative grid max-h-[90svh] w-full max-w-3xl grid-cols-1 overflow-y-auto bg-bone shadow-2xl md:grid-cols-2"
            >
              <button
                type="button"
                onClick={closeQuickView}
                aria-label="Close quick view"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-bone/90 text-ink transition-colors hover:bg-ink hover:text-bone"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <div className="aspect-[4/5] bg-paper md:aspect-auto md:h-full">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-editorial text-accent">
                    {quickViewProduct.categoryLabel}
                  </p>
                  <h2 className="mt-2 font-serif text-[30px] leading-tight text-ink">
                    {quickViewProduct.name}
                  </h2>
                  <p className="mt-2 text-[14px] font-medium text-ink-muted">
                    {formatPrice(quickViewProduct.price)}
                  </p>
                  <p className="mt-4 text-[13px] leading-relaxed text-ink-muted">
                    {quickViewProduct.description}
                  </p>

                  <div className="mt-6">
                    <p className="text-[10px] font-medium uppercase tracking-editorial text-ink-soft">
                      Select Size
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {quickViewProduct.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`min-w-[40px] border px-3 py-2 text-[12px] transition-colors ${
                            selectedSize === size
                              ? 'border-ink bg-ink text-bone'
                              : 'border-line text-ink hover:border-ink'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-2.5">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleAdd}
                      className="flex flex-1 items-center justify-center gap-2 bg-ink px-5 py-3 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        toggleItem(quickViewProduct.id);
                        showToast(
                          saved
                            ? `Removed from wishlist`
                            : `Saved ${quickViewProduct.name} to wishlist`,
                        );
                      }}
                      aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                      className="flex h-[42px] w-[42px] items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-bone"
                    >
                      <Heart
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        fill={saved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2 border border-line bg-paper px-5 py-2.5 text-[11px] font-medium uppercase tracking-editorial text-ink transition-colors hover:border-ink"
                    >
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
                      Enquire on WhatsApp
                    </a>
                  )}

                  <Link
                    to={`/product/${quickViewProduct.slug}`}
                    onClick={closeQuickView}
                    className="inline-flex w-full items-center justify-center gap-1.5 pt-2 text-[11px] font-medium uppercase tracking-editorial text-ink-muted hover:text-ink"
                  >
                    View Full Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
