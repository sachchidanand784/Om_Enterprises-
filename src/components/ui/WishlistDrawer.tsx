import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { formatPrice } from '../../utils/format';

export function WishlistDrawer() {
  const { ids, removeItem } = useWishlist();
  const { products } = useCatalog();
  const { addItem } = useCart();
  const { isWishlistOpen, closeWishlist, openCart, showToast } = useUI();

  const savedProducts = products.filter((p) => ids.includes(p.id));

  const moveToBag = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const size = product.sizes[0] ?? 'Free Size';
    addItem(product, size, 1);
    removeItem(productId);
    showToast(`Moved ${product.name} to bag`);
    openCart();
  };

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeWishlist}
            className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Saved Wishlist"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-bone shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <h2 className="font-serif text-[26px] leading-none text-ink">Wishlist</h2>
                <p className="mt-1 text-[11px] uppercase tracking-editorial text-ink-soft">
                  {savedProducts.length} saved
                </p>
              </div>
              <button
                type="button"
                onClick={closeWishlist}
                aria-label="Close wishlist"
                className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-accent-dark"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {savedProducts.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <Heart className="h-10 w-10 text-ink-soft" strokeWidth={1.2} />
                <h3 className="mt-5 font-serif text-[26px] text-ink">No saved pieces yet</h3>
                <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-ink-muted">
                  Tap the heart icon on any style to build your personal shortlist.
                </p>
                <Link
                  to="/collections"
                  onClick={closeWishlist}
                  className="mt-7 bg-ink px-7 py-3 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
                >
                  Browse Catalog
                </Link>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <ul className="divide-y divide-line">
                  {savedProducts.map((product) => (
                    <li key={product.id} className="flex gap-4 py-5 first:pt-0">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={closeWishlist}
                        className="h-28 w-20 shrink-0 overflow-hidden bg-paper"
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[10px] uppercase tracking-editorial text-accent">
                                {product.brand}
                              </p>
                              <Link
                                to={`/product/${product.slug}`}
                                onClick={closeWishlist}
                                className="font-serif text-[19px] leading-snug text-ink hover:text-accent-dark"
                              >
                                {product.name}
                              </Link>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(product.id)}
                              aria-label={`Remove ${product.name} from wishlist`}
                              className="p-1 text-ink-soft hover:text-ink"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="mt-0.5 text-[12px] text-ink-muted">
                            {formatPrice(product.price)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => moveToBag(product.id)}
                          className="mt-3 inline-flex w-fit items-center gap-2 border border-ink px-3.5 py-2 text-[10px] font-medium uppercase tracking-editorial text-ink transition-colors hover:bg-ink hover:text-bone"
                        >
                          <ShoppingBag className="h-3 w-3" strokeWidth={1.5} />
                          Move to Bag
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
