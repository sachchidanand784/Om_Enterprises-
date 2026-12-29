import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { NAV_LINKS, STORE_CONFIG } from '../../data/store';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';
import { BrandMark } from '../ui/BrandMark';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const { count: wishlistCount } = useWishlist();
  const {
    isMobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
    openCart,
    openWishlist,
    openSearch,
  } = useUI();

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (to: string) => {
    closeMobileMenu();
    if (to.startsWith('/#')) {
      const hash = to.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        window.setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-nav border-b border-line py-3.5 text-ink'
            : location.pathname === '/'
              ? 'border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent py-5 text-bone'
              : 'glass-nav border-b border-line py-4 text-ink'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openMobileMenu}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center transition-colors hover:text-accent lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3"
            >
              <BrandMark className="h-7 w-7 shrink-0" />
              <span className="font-serif text-[21px] font-bold tracking-[0.06em] sm:text-[23px]">
                {STORE_CONFIG.name}
              </span>
            </Link>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === '/'
                  ? location.pathname === '/'
                  : !link.to.startsWith('/#') && location.pathname.startsWith(link.to);
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link.to)}
                  className={`editorial-underline text-[11px] font-semibold uppercase tracking-editorial transition-colors ${
                    isActive ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search catalog"
              className="flex h-10 w-10 items-center justify-center transition-colors hover:text-accent"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Open wishlist (${wishlistCount} saved)`}
              className="relative flex h-10 w-10 items-center justify-center transition-colors hover:text-accent"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-ink px-1 text-[9px] font-semibold text-bone">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag (${totalItems} items)`}
              className="relative flex h-10 w-10 items-center justify-center transition-colors hover:text-accent"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[9px] font-semibold text-bone">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile menu"
              className="fixed inset-y-0 left-0 z-50 flex w-[84%] max-w-sm flex-col bg-bone p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-line pb-5">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="h-6 w-6" />
                  <span className="font-serif text-[20px] tracking-[0.06em]">
                    {STORE_CONFIG.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center text-ink"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleNavClick(link.to)}
                    className="text-left font-serif text-[28px] leading-tight text-ink transition-colors hover:text-accent-dark"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="mt-auto border-t border-line pt-6 text-[12px] text-ink-muted">
                <p className="uppercase tracking-editorial text-ink-soft">Follow</p>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block font-medium text-ink underline underline-offset-4"
                >
                  {STORE_CONFIG.instagramHandle}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
