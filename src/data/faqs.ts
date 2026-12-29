import type { FaqItem, StoreHighlight } from '../types/store';

export const WHY_CHOOSE_US: StoreHighlight[] = [
  {
    id: 'why-1',
    index: '01',
    title: 'Curated, Not Crowded',
    description:
      'Every collection is organized for calm browsing—so you can discover pieces cleanly without visual clutter.',
  },
  {
    id: 'why-2',
    index: '02',
    title: 'Direct WhatsApp Assistance',
    description:
      'Build your bag or shortlist on the site, then send your exact size and style selection directly to the store in one tap.',
  },
  {
    id: 'why-3',
    index: '03',
    title: 'Transparent Product Info',
    description:
      'Unverified prices and stock details are never guessed—confirm live pricing and fabric notes directly with OM Enterprises.',
  },
];

export const STYLING_HIGHLIGHTS: StoreHighlight[] = [
  {
    id: 'style-1',
    index: 'A',
    title: 'Size & Fit Guidance',
    description:
      'Unsure between two sizes? Include your preference in your WhatsApp enquiry for direct measurement help from the store.',
  },
  {
    id: 'style-2',
    index: 'B',
    title: 'Occasion Pairing',
    description:
      'Reach out on Instagram or WhatsApp for matching suggestions across festive outfits, everyday separates, and gifting.',
  },
  {
    id: 'style-3',
    index: 'C',
    title: 'In-Store & Enquiry Ready',
    description:
      'Save pieces to your Wishlist before visiting so your favourites are ready to explore as soon as you arrive.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I place an order on OM Enterprises?',
    answer:
      'Add your preferred styles and sizes to your Bag, then tap “Order on WhatsApp.” A pre-filled message containing your item list, sizes, quantities, and estimated total (when priced) is prepared for you to confirm directly with the store.',
  },
  {
    id: 'faq-2',
    question: 'Why do some items show “Price on Request”?',
    answer:
      'To keep every listing accurate and honest, prices are only displayed once verified by the store owner in src/data/products.ts. Items awaiting confirmation display “Price on Request” so you can enquire directly on WhatsApp.',
  },
  {
    id: 'faq-3',
    question: 'Does the website process online payments directly?',
    answer:
      'No. This storefront is designed for effortless discovery, wishlisting, and direct WhatsApp ordering/enquiry. Final payment and confirmation happen directly with OM Enterprises.',
  },
  {
    id: 'faq-4',
    question: 'Will my Bag and Wishlist stay saved if I refresh the page?',
    answer:
      'Yes. Both your Shopping Bag and Wishlist are stored locally in your browser via localStorage so your shortlist stays ready when you return.',
  },
  {
    id: 'faq-5',
    question: 'Where can I see the latest arrivals and store updates?',
    answer:
      'Follow @omenterprises_dln on Instagram for new drops, reels, and direct updates from the storefront.',
  },
];
