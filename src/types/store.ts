export type CategoryKey = 'kids' | 'girls' | 'women';

export interface StoreConfig {
  name: string;
  tagline: string;
  heroHeadline: string;
  heroIntro: string;
  heroImage: string;
  heroImageAlt: string;
  instagramHandle: string;
  instagramUrl: string;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  mapUrl: string;
  currencySymbol: string;
  currencyCode: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  aboutImage: string;
  aboutImageAlt: string;
  storefrontVerticalImage: string;
  storefrontWideImage: string;
  aboutValues: { label: string; detail: string }[];
  isPlaceholder: boolean;
}

export interface CollectionItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  linkTo: string;
  layoutSpan?: 'tall' | 'wide' | 'standard';
  isPlaceholder: boolean;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryKey;
  collectionSlug: string;
  categoryLabel: string;
  style: string;
  price: number | null;
  compareAtPrice?: number | null;
  sizes: string[];
  colors: string[];
  stock: number;
  image: string;
  gallery: string[];
  imageAlt: string;
  description: string;
  fabricNote: string;
  careNote: string;
  offerBadge?: string | null;
  isNewArrival: boolean;
  isTrending: boolean;
  isCuratedPick: boolean;
  isVerifiedBestSeller?: boolean;
  isSampleData: boolean;
  isPlaceholder: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  price: number | null;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  customerName: string;
  mobileNumber: string;
  addressLine: string;
  city: string;
  state: string;
  pinCode: string;
  notes: string;
  totalAmount: number;
  status: string;
  whatsappMode: string;
  whatsappStatus: string;
  whatsappUrl: string | null;
  whatsappError: string | null;
  createdAt: string;
  items: {
    productId: string;
    productName: string;
    brand: string;
    size: string;
    quantity: number;
    unitPrice: number;
  }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StoreHighlight {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface LookbookPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export interface StoreVideoItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  playbackRate: number;
}
