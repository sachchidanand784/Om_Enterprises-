import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUI } from '../context/UIContext';
import { buildSingleProductWhatsAppUrl, formatPrice } from '../utils/format';
import { ProductCard } from '../components/ui/ProductCard';
import { Reveal } from '../components/ui/Reveal';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, loading, getBySlug } = useCatalog();
  const product = slug ? getBySlug(slug) : undefined;

  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { addItem } = useCart();
  const { hasItem, toggleItem } = useWishlist();
  const { openCart, showToast } = useUI();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (product) {
      setSelectedSize(product.sizes[0] ?? 'Free Size');
      setQuantity(1);
      setActiveImage(product.gallery[0] ?? product.image);
      setLightboxOpen(false);
    }
  }, [product]);

  if (loading && !product) {
    return (
      <main className="mx-auto max-w-[1440px] px-5 pb-28 pt-36 text-center text-ink-muted">
        Loading product details...
      </main>
    );
  }

  if (!product) {
    return (
      <main className="mx-auto max-w-[1440px] px-5 pb-28 pt-36 text-center sm:px-8">
        <h1 className="font-serif text-[40px] text-ink">Piece not found</h1>
        <p className="mt-3 text-[14px] text-ink-muted">
          The product you are looking for may have moved or been updated.
        </p>
        <Link
          to="/collections"
          className="mt-8 inline-block bg-ink px-7 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-bone"
        >
          Back to Collections
        </Link>
      </main>
    );
  }

  const saved = hasItem(product.id);
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const whatsappUrl = buildSingleProductWhatsAppUrl({
    name: product.name,
    brand: product.brand,
    size: selectedSize,
    quantity,
    price: product.price,
  });

  const handleAdd = () => {
    addItem(product, selectedSize, quantity);
    showToast(`Added ${product.name} (${selectedSize}) to bag`);
    openCart();
  };

  const handleBuyNow = () => {
    addItem(product, selectedSize, quantity);
    navigate('/checkout');
  };

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-24 sm:px-8 sm:pt-32 lg:px-12">
      <Link
        to={`/collections/${product.collectionSlug}`}
        className="mb-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-editorial text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to {product.categoryLabel}
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="group relative aspect-[4/5] w-full overflow-hidden bg-paper">
            <img
              src={activeImage || product.image}
              alt={product.imageAlt}
              className="h-full w-full cursor-zoom-in object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              onClick={() => setLightboxOpen(true)}
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open zoom preview"
              className="absolute bottom-4 right-4 flex items-center gap-2 bg-bone/90 px-3.5 py-2 text-[10px] font-medium uppercase tracking-editorial text-ink backdrop-blur-sm transition-colors hover:bg-ink hover:text-bone"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Zoom
            </button>
          </div>

          {gallery.length > 1 && (
            <div className="mt-4 flex gap-3">
              {gallery.map((imgUrl, index) => (
                <button
                  key={`${imgUrl}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  aria-label={`View angle ${index + 1} of ${product.name}`}
                  className={`aspect-[4/5] w-24 overflow-hidden border-2 transition-all ${
                    activeImage === imgUrl
                      ? 'border-ink opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
              {product.brand} · {product.style}
            </p>
            {product.offerBadge && (
              <span className="bg-emerald-700 px-3 py-1 text-[10px] font-bold uppercase tracking-editorial text-white shadow-sm">
                {product.offerBadge}
              </span>
            )}
          </div>

          <h1 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.3rem)] font-normal leading-[1.06] text-ink">
            {product.name}
          </h1>

          <div className="mt-3 flex items-baseline gap-3">
            <p className="text-[22px] font-semibold text-ink">{formatPrice(product.price)}</p>
            {product.compareAtPrice &&
              product.price !== null &&
              product.compareAtPrice > product.price && (
                <p className="text-[15px] text-ink-soft line-through">
                  {formatPrice(product.compareAtPrice)}
                </p>
              )}
          </div>

          <p className="mt-5 text-[14px] leading-relaxed text-ink-muted">
            {product.description}
          </p>

          {product.isSampleData && (
            <div className="mt-5 border border-accent/40 bg-paper/70 px-4 py-3 text-[12px] text-ink-muted">
              Sample pricing & stock — update anytime inside the{' '}
              <Link to="/admin" className="font-medium text-ink underline underline-offset-2">
                Admin Dashboard
              </Link>
              . Brand reference is descriptive only.
            </div>
          )}

          <div className="mt-7">
            <p className="text-[10px] font-medium uppercase tracking-editorial text-ink-soft">
              Select Size
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[46px] border px-4 py-2.5 text-[12px] transition-colors ${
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

          <div className="mt-6">
            <p className="text-[10px] font-medium uppercase tracking-editorial text-ink-soft">
              Quantity
            </p>
            <div className="mt-3 inline-flex items-center border border-line">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-10 w-10 items-center justify-center text-ink hover:bg-paper"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[38px] text-center text-[13px] text-ink">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-10 w-10 items-center justify-center text-ink hover:bg-paper"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex flex-1 items-center justify-center gap-2 bg-ink px-6 py-4 text-[11px] font-semibold uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
              >
                Buy Now
              </button>
              <button
                type="button"
                onClick={handleAdd}
                className="flex flex-1 items-center justify-center gap-2 border border-ink px-5 py-4 text-[11px] font-medium uppercase tracking-editorial text-ink transition-colors hover:bg-ink hover:text-bone"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleItem(product.id);
                  showToast(
                    saved ? 'Removed from wishlist' : `Saved ${product.name} to wishlist`,
                  );
                }}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className="flex h-[50px] w-[50px] shrink-0 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-bone"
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
                className="flex w-full items-center justify-center gap-2 border border-line bg-paper px-6 py-3.5 text-[11px] font-medium uppercase tracking-editorial text-ink transition-colors hover:border-ink"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                Enquire on WhatsApp
              </a>
            )}
          </div>

          <div className="mt-10 divide-y divide-line border-y border-line text-[13px]">
            <div className="flex justify-between gap-4 py-3.5">
              <span className="text-ink-soft">Category</span>
              <span className="text-ink">{product.categoryLabel}</span>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <span className="text-ink-soft">Colours</span>
              <span className="text-ink">{product.colors.join(' / ')}</span>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <span className="text-ink-soft">Stock</span>
              <span className="text-ink">{product.stock} available (sample)</span>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <span className="text-ink-soft">Fabric</span>
              <span className="text-right text-ink-muted">{product.fabricNote}</span>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <span className="text-ink-soft">Care</span>
              <span className="text-right text-ink-muted">{product.careNote}</span>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-line pt-16">
          <Reveal className="mb-10">
            <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
              More in {product.categoryLabel}
            </p>
            <h2 className="mt-2 font-serif text-[34px] text-ink">You May Also Like</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed image preview"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom preview"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center bg-bone text-ink"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={activeImage || product.image}
            alt={product.imageAlt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88svh] max-w-[92vw] object-contain"
          />
        </div>
      )}
    </main>
  );
}
