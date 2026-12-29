import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, Plus } from 'lucide-react';
import type { ProductItem } from '../../types/store';
import { formatPrice } from '../../utils/format';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';

interface ProductCardProps {
  product: ProductItem;
  showQuickBadge?: boolean;
}

export function ProductCard({ product, showQuickBadge = false }: ProductCardProps) {
  const defaultSize = product.sizes[0] ?? 'Free Size';
  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const { addItem } = useCart();
  const { hasItem, toggleItem } = useWishlist();
  const { openQuickView, openCart, showToast } = useUI();

  const saved = hasItem(product.id);

  const handleAddToCart = () => {
    addItem(product, selectedSize, 1);
    showToast(`Added ${product.name} (${selectedSize}) to bag`);
    openCart();
  };

  const handleToggleWishlist = () => {
    toggleItem(product.id);
    showToast(
      saved ? `Removed ${product.name} from wishlist` : `Saved ${product.name} to wishlist`,
    );
  };

  const badgeLabel = product.offerBadge ?? (showQuickBadge ? 'Trending' : null);

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
          />
        </Link>

        {badgeLabel && (
          <span
            className={`pointer-events-none absolute left-3 top-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-editorial text-white shadow-sm backdrop-blur-sm ${
              product.offerBadge ? 'bg-emerald-700/95' : 'bg-ink/85'
            }`}
          >
            {badgeLabel}
          </span>
        )}

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className="flex h-9 w-9 items-center justify-center bg-bone/90 text-ink backdrop-blur-sm transition-colors hover:bg-ink hover:text-bone"
          >
            <Heart className="h-4 w-4" strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 items-center justify-center bg-bone/90 text-ink backdrop-blur-sm transition-all duration-300 hover:bg-ink hover:text-bone lg:translate-y-1 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
          >
            <Eye className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-bone/95 p-3 backdrop-blur-md transition-transform duration-300 ease-editorial group-hover:translate-y-0 max-lg:hidden">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-editorial text-ink-muted">Size</span>
            <div className="flex flex-wrap justify-end gap-1">
              {product.sizes.slice(0, 5).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[28px] border px-1.5 py-0.5 text-[11px] transition-colors ${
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
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex w-full items-center justify-center gap-2 bg-ink px-4 py-2.5 text-[11px] font-medium uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-editorial">
            <span className="text-accent">{product.brand}</span>
            <span className="text-ink-muted">{product.categoryLabel}</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between gap-3">
            <Link
              to={`/product/${product.slug}`}
              className="font-serif text-[21px] font-bold leading-snug text-ink transition-colors hover:text-accent-dark"
            >
              {product.name}
            </Link>
            <div className="shrink-0 text-right">
              <span className="text-[14px] font-bold text-ink">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && product.price !== null && product.compareAtPrice > product.price && (
                <span className="ml-1.5 text-[11px] text-ink-soft line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
          </div>
          <p className="mt-1 line-clamp-1 text-[12px] text-ink-muted">{product.description}</p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 lg:hidden">
          <div className="flex flex-wrap gap-1">
            {product.sizes.slice(0, 3).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`border px-2 py-1 text-[10px] transition-colors ${
                  selectedSize === size
                    ? 'border-ink bg-ink text-bone'
                    : 'border-line text-ink-muted'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="shrink-0 bg-ink px-3 py-1.5 text-[10px] font-medium uppercase tracking-editorial text-bone"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
