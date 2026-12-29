import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { ProductCard } from '../ui/ProductCard';
import { Reveal } from '../ui/Reveal';

export function NewArrivals() {
  const { products, loading } = useCatalog();
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 8);

  return (
    <section
      id="new-arrivals"
      className="border-t border-line bg-paper/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
              02 · Latest Drop
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.06] text-ink">
              New Arrivals
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-sm text-[13px] leading-relaxed text-ink-muted md:text-right">
              Seeded live from SQLite across Kids, Girls & Women’s clothing. Demo pricing/stock is
              editable anytime inside the Admin Dashboard.
            </p>
            <Link
              to="/collections?filter=new"
              className="editorial-underline inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-editorial text-ink"
            >
              Browse Full Catalog
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="animate-pulse">
                <div className="aspect-[4/5] bg-line/60" />
                <div className="mt-4 h-4 w-1/2 bg-line/60" />
                <div className="mt-2 h-5 w-3/4 bg-line/60" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product, index) => (
              <Reveal key={product.id} delay={(index % 4) * 0.05}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
