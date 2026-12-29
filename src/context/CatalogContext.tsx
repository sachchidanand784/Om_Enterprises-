import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ProductItem } from '../types/store';
import { fetchProducts } from '../utils/api';

interface CatalogContextValue {
  products: ProductItem[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  getBySlug: (slug: string) => ProductItem | undefined;
}

const CatalogContext = createContext<CatalogContextValue | undefined>(undefined);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchProducts();
      setProducts(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach store API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const getBySlug = useCallback(
    (slug: string) => products.find((p) => p.slug === slug || p.id === slug),
    [products],
  );

  const value = useMemo(
    () => ({ products, loading, error, reload, getBySlug }),
    [products, loading, error, reload, getBySlug],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used within a CatalogProvider');
  return ctx;
}
