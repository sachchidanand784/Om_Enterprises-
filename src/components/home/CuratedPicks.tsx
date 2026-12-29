import { useCatalog } from '../../context/CatalogContext';
import { ProductCard } from '../ui/ProductCard';
import { Reveal } from '../ui/Reveal';

export function CuratedPicks() {
  const { products, loading } = useCatalog();
  const curated = products.filter((p) => p.isTrending).slice(0, 4);

  if (loading && products.length === 0) return null;

  return (
    <section className="border-t border-line bg-paper/45 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
              04 · Editorial Selection
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.06] text-ink">
              Trending Styles
            </h2>
          </div>
          <p className="max-w-sm text-[13px] leading-relaxed text-ink-muted md:text-right">
            Highlighted silhouettes across Women’s ethnic wear, Girls’ party styles, and Kids
            everyday essentials.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {curated.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.06}>
              <ProductCard product={product} showQuickBadge />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
