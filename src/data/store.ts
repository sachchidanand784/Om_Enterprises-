import type { LookbookPost, StoreConfig, StoreVideoItem } from '../types/store';

/**
 * Single source of truth for OM ENTERPRISES Dildarnagar store details.
 * Uses real store photos from content/ mirrored to public/media/.
 */
export const STORE_CONFIG: StoreConfig = {
  name: 'OM ENTERPRISES',
  tagline: 'Dildarnagar · Kids, Girls & Women’s Fashion',
  heroHeadline: 'OM ENTERPRISES',
  heroIntro:
    'Trendy & premium quality Kids Clothing, Girls’ Fashion, and Women’s Clothing — right at Subhash Complex, near Jama Masjid, Dildarnagar.',
  heroImage: '/media/home background.jpeg',
  heroImageAlt: 'Inside OM ENTERPRISES Dildarnagar store with shelves of Kids, Girls, and Women apparel',
  instagramHandle: '@omenterprises_dln',
  instagramUrl: 'https://www.instagram.com/omenterprises_dln/',
  whatsappNumber: '917755871143',
  phone: '+91 77558 71143',
  email: '[Update in Admin Settings]',
  address: 'Subhash Complex, near Jama Masjid, Dildarnagar',
  hours: '[Update store hours in Admin Settings]',
  mapUrl: '',
  currencySymbol: '₹',
  currencyCode: 'INR',
  aboutHeading: 'Real store, real collections — Kids, Girls & Women.',
  aboutParagraphs: [
    'Welcome to OM ENTERPRISES, located at Subhash Complex, near Jama Masjid, Dildarnagar. Our storefront specializes exclusively in Kids Clothing, Girls’ Fashion, and Women’s Clothing.',
    'Explore genuine store reels and photos right here, book your order online with instant Order ID confirmation, and connect directly on WhatsApp (+91 77558 71143) for sizing help and pickup or delivery details.',
  ],
  aboutImage: '/media/WhatsApp Image 2026-12-29 at 1.27.27 PM.jpeg',
  aboutImageAlt: 'OM ENTERPRISES entrance at Subhash Complex Dildarnagar with mannequins on display',
  storefrontVerticalImage: '/media/WhatsApp Image 2026-12-29 at 1.27.26 PM.jpeg',
  storefrontWideImage: '/media/WhatsApp Image 2026-12-29 at 1.27.29 PM.jpeg',
  aboutValues: [
    {
      label: 'Kids, Girls & Women',
      detail: 'Dedicated family collections stocked in store across casual, party, and festive wear.',
    },
    {
      label: 'Direct WhatsApp Care',
      detail: 'Instant order summaries sent straight to +91 77558 71143 with Order ID tracking.',
    },
    {
      label: 'Subhash Complex, Dildarnagar',
      detail: 'Visit us in person near Jama Masjid to browse the latest arrivals.',
    },
  ],
  isPlaceholder: false,
};

export const STORE_VIDEOS: StoreVideoItem[] = [
  {
    id: 'vid-showoff-1',
    src: '/media/showoff.mp4',
    title: 'Inside the Store',
    subtitle: 'Latest arrivals at OM ENTERPRISES',
    playbackRate: 1.2,
  },
  {
    id: 'vid-showoff-2',
    src: '/media/showoff2.mp4',
    title: 'Curated Edit Preview',
    subtitle: 'Kids, Girls & Women picks',
    playbackRate: 1.2,
  },
  {
    id: 'vid-add-1',
    src: '/media/add video1.mp4',
    title: 'Featured Showcase 01',
    subtitle: 'Fresh styles stocked in Dildarnagar',
    playbackRate: 1.2,
  },
  {
    id: 'vid-add-2',
    src: '/media/add video2.mp4',
    title: 'Featured Showcase 02',
    subtitle: 'Premium finish & comfortable fits',
    playbackRate: 1.2,
  },
  {
    id: 'vid-wa-1',
    src: '/media/WhatsApp Video 2026-12-29 at 1.15.50 PM.mp4',
    title: 'Collection Reel 05',
    subtitle: 'Lookbook walk-through',
    playbackRate: 1.2,
  },
  {
    id: 'vid-wa-2',
    src: '/media/WhatsApp Video 2026-12-29 at 1.15.50 PM (1).mp4',
    title: 'Collection Reel 06',
    subtitle: 'Seasonal rack highlights',
    playbackRate: 1.2,
  },
  {
    id: 'vid-wa-3',
    src: '/media/WhatsApp Video 2026-12-29 at 1.15.51 PM (2).mp4',
    title: 'Collection Reel 07',
    subtitle: 'New festive & casual styles',
    playbackRate: 1.2,
  },
  {
    id: 'vid-wa-4',
    src: '/media/WhatsApp Video 2026-12-29 at 1.15.52 PM (1).mp4',
    title: 'Collection Reel 08',
    subtitle: 'Girls & Kids favorites',
    playbackRate: 1.2,
  },
  {
    id: 'vid-wa-5',
    src: '/media/WhatsApp Video 2026-12-29 at 1.15.52 PM (2).mp4',
    title: 'Collection Reel 09',
    subtitle: 'Everyday comfort picks',
    playbackRate: 1.2,
  },
  {
    id: 'vid-wa-6',
    src: '/media/WhatsApp Video 2026-12-29 at 1.15.53 PM.mp4',
    title: 'Collection Reel 10',
    subtitle: 'Closer look at detailing',
    playbackRate: 1.2,
  },
  {
    id: 'vid-wa-7',
    src: '/media/WhatsApp Video 2026-12-29 at 1.27.25 PM.mp4',
    title: 'Store Exterior View',
    subtitle: 'Subhash Complex, Dildarnagar',
    playbackRate: 1.2,
  },
  {
    id: 'vid-wa-8',
    src: '/media/WhatsApp Video 2026-12-29 at 1.27.27 PM.mp4',
    title: 'Display Walkthrough',
    subtitle: 'Front showcase & entry',
    playbackRate: 1.2,
  },
  {
    id: 'vid-wa-9',
    src: '/media/WhatsApp Video 2026-12-29 at 1.27.28 PM.mp4',
    title: 'Store Ambience',
    subtitle: 'Visit near Jama Masjid',
    playbackRate: 1.2,
  },
];

export const PLACEHOLDER_VALUE = '[Update';

export function isConfiguredValue(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.startsWith('[Update');
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Kids', to: '/collections/kids-wear' },
  { label: 'Girls', to: '/collections/girls-wear' },
  { label: 'Women', to: '/collections/womens-wear' },
  { label: 'New Arrivals', to: '/collections?filter=new' },
  { label: 'Offers', to: '/collections?filter=offers' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
] as const;

export const LOOKBOOK_POSTS: LookbookPost[] = [
  {
    id: 'look-1',
    image: '/media/WhatsApp Image 2026-12-29 at 1.27.26 PM.jpeg',
    alt: 'Illuminated Subhash Complex exterior at OM ENTERPRISES Dildarnagar',
    caption: 'Subhash Complex, Dildarnagar',
  },
  {
    id: 'look-2',
    image: '/media/WhatsApp Image 2026-12-29 at 1.27.27 PM.jpeg',
    alt: 'Ground-level storefront entrance with display mannequins',
    caption: 'Front showcase & entry',
  },
  {
    id: 'look-3',
    image: '/media/WhatsApp Image 2026-12-29 at 1.27.29 PM.jpeg',
    alt: 'Evening facade lighting of Subhash Complex',
    caption: 'Evening storefront view',
  },
  {
    id: 'look-4',
    image: '/media/WhatsApp Image 2026-12-29 at 1.27.31 PM (1).jpeg',
    alt: 'Inside OM ENTERPRISES counter surrounded by boxed kids and women apparel',
    caption: 'Box-packed store inventory',
  },
];
