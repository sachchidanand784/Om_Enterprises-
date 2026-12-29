import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, ProductItem } from '../types/store';
import { calculateSubtotal } from '../utils/format';

const CART_STORAGE_KEY = 'om_enterprises_cart_v1';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  hasUnpricedItems: boolean;
  pricedCount: number;
  addItem: (product: ProductItem, size: string, quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  updateSize: (productId: string, oldSize: string, newSize: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readStoredCart());

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota / privacy mode errors cleanly.
    }
  }, [items]);

  const addItem = useCallback((product: ProductItem, size: string, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (entry) => entry.productId === product.id && entry.size === size,
      );
      if (idx !== -1) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, quantity: entry.quantity + quantity } : entry,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          image: product.image,
          price: product.price,
          size,
          quantity,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((productId: string, size: string) => {
    setItems((prev) =>
      prev.filter((entry) => !(entry.productId === productId && entry.size === size)),
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, size: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId, size);
        return;
      }
      setItems((prev) =>
        prev.map((entry) =>
          entry.productId === productId && entry.size === size
            ? { ...entry, quantity }
            : entry,
        ),
      );
    },
    [removeItem],
  );

  const updateSize = useCallback(
    (productId: string, oldSize: string, newSize: string) => {
      if (oldSize === newSize) return;
      setItems((prev) => {
        const current = prev.find(
          (entry) => entry.productId === productId && entry.size === oldSize,
        );
        if (!current) return prev;
        const target = prev.find(
          (entry) => entry.productId === productId && entry.size === newSize,
        );
        if (target) {
          return prev
            .filter(
              (entry) => !(entry.productId === productId && entry.size === oldSize),
            )
            .map((entry) =>
              entry.productId === productId && entry.size === newSize
                ? { ...entry, quantity: entry.quantity + current.quantity }
                : entry,
            );
        }
        return prev.map((entry) =>
          entry.productId === productId && entry.size === oldSize
            ? { ...entry, size: newSize }
            : entry,
        );
      });
    },
    [],
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const { amount, hasUnpricedItems, pricedCount } = calculateSubtotal(items);
    return {
      items,
      totalItems,
      subtotal: amount,
      hasUnpricedItems,
      pricedCount,
      addItem,
      removeItem,
      updateQuantity,
      updateSize,
      clearCart,
    };
  }, [items, addItem, removeItem, updateQuantity, updateSize, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
