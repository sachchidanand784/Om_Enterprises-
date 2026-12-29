import type { CollectionItem } from '../types/store';

/**
 * Editorial collection cards mapping strictly to Kids Wear, Girls' Fashion,
 * Women's Clothing, New Arrivals, and Trending Styles.
 */
export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'col-women',
    slug: 'womens-wear',
    title: "Women's Clothing",
    subtitle: 'Kurtas, sarees, co-ords & more',
    description:
      'Discover printed Anarkalis, embroidered kurtis, silk-blend sarees, blazers, and wide-leg trousers selected for comfort and elegance.',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: "Women's ethnic and contemporary clothing collection",
    linkTo: '/collections/womens-wear',
    layoutSpan: 'tall',
    isPlaceholder: false,
  },
  {
    id: 'col-girls',
    slug: 'girls-wear',
    title: "Girls' Fashion",
    subtitle: 'Party frocks, lehengas & daily sets',
    description:
      'Colorful tulle frocks, festive lehenga sets, sundresses, denim pinafores, and cozy winter jackets designed for girls.',
    image:
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1200&q=85',
    imageAlt: "Girls' party frock and stylish clothing collection",
    linkTo: '/collections/girls-wear',
    layoutSpan: 'wide',
    isPlaceholder: false,
  },
  {
    id: 'col-kids',
    slug: 'kids-wear',
    title: 'Kids Wear',
    subtitle: 'Everyday comfort & festive sets',
    description:
      'Play-ready cotton tees, oxford shirt & chino sets, kurta pajamas, fleece tracksuits, and gift-ready romper packs.',
    image:
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Kids casual and festive wear collection',
    linkTo: '/collections/kids-wear',
    layoutSpan: 'standard',
    isPlaceholder: false,
  },
  {
    id: 'col-new',
    slug: 'new-arrivals',
    title: 'New Arrivals',
    subtitle: 'Freshly stocked seasonal drops',
    description: 'Explore our newest arrivals across Kids, Girls, and Women’s fashion.',
    image: '/media/WhatsApp Image 2026-12-29 at 1.27.29 PM.jpeg',
    imageAlt: 'OM ENTERPRISES Subhash Complex storefront exterior',
    linkTo: '/collections?filter=new',
    layoutSpan: 'standard',
    isPlaceholder: false,
  },
  {
    id: 'col-trending',
    slug: 'trending-styles',
    title: 'Trending Styles',
    subtitle: 'Customer favorites & offers',
    description: 'Most-requested silhouettes across everyday and festive wear.',
    image: '/media/WhatsApp Image 2026-12-29 at 1.27.26 PM.jpeg',
    imageAlt: 'OM ENTERPRISES illuminated storefront sign',
    linkTo: '/collections?filter=trending',
    layoutSpan: 'standard',
    isPlaceholder: false,
  },
];

export function getCollectionBySlug(slug: string): CollectionItem | undefined {
  return COLLECTIONS.find((col) => col.slug === slug);
}
