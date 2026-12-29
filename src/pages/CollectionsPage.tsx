import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { COLLECTIONS, getCollectionBySlug } from '../data/collections';
import { useCatalog } from '../context/CatalogContext';
import { ProductCard } from '../components/ui/ProductCard';
import { Reveal } from '../components/ui/Reveal';

type SortMode = 'newest' | 'price-asc' | 'price-desc' | 'name';

export function CollectionsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const filterParam = searchParams.get('filter');
  const [sortBy, setSortBy] = useState<SortMode>('newest');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const { products, loading } = useCatalog();

  const activeCollection = slug ? getCollectionBySlug(slug) : undefined;

  const availableBrands = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => set.add(p.brand));
    return ['all', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let base = slug
      ? products.filter((product) => product.collectionSlug === slug)
      : [...products];

    if (filterParam === 'new') base = base.filter((p) => p.isNewArrival);
    if (filterParam === 'trending') base = base.filter((p) => p.isTrending);
    if (filterParam === 'offers')
      base = base.filter((p) => Boolean(p.offerBadge || p.compareAtPrice));
    if (brandFilter !== 'all') base = base.filter((p) => p.brand === brandFilter);

    switch (sortBy) {
      case 'price-asc':
        return base.sort(
          (a, b) =>
            (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER),
        );
      case 'price-desc':
        return base.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
      case 'name':
        return base.sort((a, b) => a.name.localeCompare(b.name));
      case 'newest':
      default:
        return base.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }
  }, [slug, filterParam, brandFilter, sortBy, products]);

  const heading = activeCollection
    ? activeCollection.title
    : filterParam === 'new'
      ? 'New Arrivals'
      : filterParam === 'trending'
        ? 'Trending Styles'
        : filterParam === 'offers'
          ? 'Offers & Value Picks'
          : 'All Collections';

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:px-12">
      <Reveal className="border-b border-line pb-8">
        <p className="text-[11px] font-medium uppercase tracking-brand text-accent">
          Catalog · {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.04] text-ink">
          {heading}
        </h1>
        <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink-muted">
          {activeCollection
            ? activeCollection.description
            : 'Browse Kids, Girls & Women’s clothing seeded live from SQLite. Sample prices and stock can be updated anytime in Admin Settings.'}
        </p>
      </Reveal>

      <div className="flex flex-col gap-4 border-b border-line py-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <Link
            to="/collections"
            className={`border px-4 py-2 text-[11px] font-medium uppercase tracking-editorial transition-colors ${
              !slug && !filterParam
                ? 'border-ink bg-ink text-bone'
                : 'border-line text-ink-muted hover:border-ink hover:text-ink'
            }`}
          >
            All
          </Link>
          {COLLECTIONS.slice(0, 3).map((col) => (
            <Link
              key={col.id}
              to={col.linkTo}
              className={`border px-4 py-2 text-[11px] font-medium uppercase tracking-editorial transition-colors ${
                slug === col.slug
                  ? 'border-ink bg-ink text-bone'
                  : 'border-line text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              {col.title}
            </Link>
          ))}
          <Link
            to="/collections?filter=new"
            className={`border px-4 py-2 text-[11px] font-medium uppercase tracking-editorial transition-colors ${
              filterParam === 'new'
                ? 'border-ink bg-ink text-bone'
                : 'border-line text-ink-muted hover:border-ink hover:text-ink'
            }`}
          >
            New Arrivals
          </Link>
          <Link
            to="/collections?filter=offers"
            className={`border px-4 py-2 text-[11px] font-medium uppercase tracking-editorial transition-colors ${
              filterParam === 'offers'
                ? 'border-ink bg-ink text-bone'
                : 'border-line text-ink-muted hover:border-ink hover:text-ink'
            }`}
          >
            Offers
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-[11px] uppercase tracking-editorial text-ink-soft">
            <span>Brand</span>
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="border border-line bg-bone px-3 py-2 text-[12px] normal-case tracking-normal text-ink focus:border-ink focus:outline-none"
            >
              {availableBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand === 'all' ? 'All Brands' : brand}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-[11px] uppercase tracking-editorial text-ink-soft">
            <span>Sort</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="border border-line bg-bone px-3 py-2 text-[12px] normal-case tracking-normal text-ink focus:border-ink focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </label>
        </div>
      </div>

      {loading ? (
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="animate-pulse">
              <div className="aspect-[4/5] bg-line/60" />
              <div className="mt-4 h-4 w-1/2 bg-line/60" />
              <div className="mt-2 h-5 w-3/4 bg-line/60" />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-24 text-center">
          <h2 className="font-serif text-[28px] text-ink">No matching items found</h2>
          <Link
            to="/collections"
            onClick={() => setBrandFilter('all')}
            className="mt-6 inline-block bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-editorial text-bone"
          >
            View All Pieces
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 0.04}>
              <ProductCard product={product} showQuickBadge={product.isTrending} />
            </Reveal>
          ))}
        </div>
      )}
    </main>
  );
}
