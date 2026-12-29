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

interface UIContextValue {
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  quickViewProduct: ProductItem | null;
  toastMessage: string | null;
  openCart: () => void;
  closeCart: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  openQuickView: (product: ProductItem) => void;
  closeQuickView: () => void;
  showToast: (message: string) => void;
  closeAllOverlays: () => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const closeAllOverlays = useCallback(() => {
    setIsCartOpen(false);
    setIsWishlistOpen(false);
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
    setQuickViewProduct(null);
  }, []);

  const openCart = useCallback(() => {
    closeAllOverlays();
    setIsCartOpen(true);
  }, [closeAllOverlays]);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openWishlist = useCallback(() => {
    closeAllOverlays();
    setIsWishlistOpen(true);
  }, [closeAllOverlays]);

  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);

  const openSearch = useCallback(() => {
    closeAllOverlays();
    setIsSearchOpen(true);
  }, [closeAllOverlays]);

  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openMobileMenu = useCallback(() => {
    closeAllOverlays();
    setIsMobileMenuOpen(true);
  }, [closeAllOverlays]);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const openQuickView = useCallback(
    (product: ProductItem) => {
      closeAllOverlays();
      setQuickViewProduct(product);
    },
    [closeAllOverlays],
  );

  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const anyOpen =
      isCartOpen || isWishlistOpen || isSearchOpen || isMobileMenuOpen || quickViewProduct !== null;
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isWishlistOpen, isSearchOpen, isMobileMenuOpen, quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAllOverlays();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeAllOverlays]);

  const value = useMemo<UIContextValue>(
    () => ({
      isCartOpen,
      isWishlistOpen,
      isSearchOpen,
      isMobileMenuOpen,
      quickViewProduct,
      toastMessage,
      openCart,
      closeCart,
      openWishlist,
      closeWishlist,
      openSearch,
      closeSearch,
      openMobileMenu,
      closeMobileMenu,
      openQuickView,
      closeQuickView,
      showToast,
      closeAllOverlays,
    }),
    [
      isCartOpen,
      isWishlistOpen,
      isSearchOpen,
      isMobileMenuOpen,
      quickViewProduct,
      toastMessage,
      openCart,
      closeCart,
      openWishlist,
      closeWishlist,
      openSearch,
      closeSearch,
      openMobileMenu,
      closeMobileMenu,
      openQuickView,
      closeQuickView,
      showToast,
      closeAllOverlays,
    ],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return ctx;
}
