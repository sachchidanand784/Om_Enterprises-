import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { COLLECTIONS } from '../../data/collections';
import { useUI } from '../../context/UIContext';
import { formatPrice } from '../../utils/format';

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useUI();
  const { products } = useCatalog();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.style.toLowerCase().includes(term) ||
        p.categoryLabel.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.colors.some((c) => c.toLowerCase().includes(term)),
    );
  }, [query, products]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeSearch}
            className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Search catalog"
            className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bone shadow-2xl"
          >
            <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 lg:px-12">
              <div className="flex items-center gap-4 border-b border-ink pb-4">
                <Search className="h-5 w-5 shrink-0 text-ink-soft" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Kids, Girls, Women, brands (Biba, Fabindia, Silpa)..."
                  className="w-full bg-transparent font-serif text-[22px] text-ink placeholder:text-ink-soft focus:outline-none sm:text-[28px]"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-ink"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-2 text-[10px] uppercase tracking-editorial text-ink-soft">
                  Browse
                </span>
                {COLLECTIONS.slice(0, 3).map((col) => (
                  <Link
                    key={col.id}
                    to={col.linkTo}
                    onClick={closeSearch}
                    className="border border-line px-3 py-1 text-[11px] text-ink-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    {col.title}
                  </Link>
                ))}
              </div>

              <div className="mt-8 pb-4">
                <p className="mb-4 text-[10px] font-medium uppercase tracking-editorial text-ink-soft">
                  {query.trim() ? `${results.length} matching pieces` : 'Featured suggestions'}
                </p>

                {results.length === 0 ? (
                  <p className="py-8 text-center text-[14px] text-ink-muted">
                    No pieces found for “{query}”. Try another keyword or browse all collections.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {results.slice(0, 4).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={closeSearch}
                        className="group block"
                      >
                        <div className="aspect-[4/5] overflow-hidden bg-paper">
                          <img
                            src={product.image}
                            alt={product.imageAlt}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2 text-[10px] uppercase tracking-editorial text-accent">
                          {product.brand}
                        </p>
                        <p className="font-serif text-[18px] leading-snug text-ink group-hover:text-accent-dark">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-ink-muted">{formatPrice(product.price)}</p>
                      </Link>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex justify-end">
                  <Link
                    to="/collections"
                    onClick={closeSearch}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-editorial text-ink hover:text-accent-dark"
                  >
                    View Full Catalog
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
