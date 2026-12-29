import { STORE_CONFIG } from '../data/store';
import type { CartItem } from '../types/store';

export function formatPrice(price: number | null): string {
  if (price === null || Number.isNaN(price)) {
    return 'Price on Request';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: STORE_CONFIG.currencyCode,
    maximumFractionDigits: 0,
  }).format(price);
}

export function calculateSubtotal(items: CartItem[]): {
  amount: number;
  hasUnpricedItems: boolean;
  pricedCount: number;
} {
  let amount = 0;
  let hasUnpricedItems = false;
  let pricedCount = 0;

  for (const item of items) {
    if (item.price === null) {
      hasUnpricedItems = true;
    } else {
      amount += item.price * item.quantity;
      pricedCount += 1;
    }
  }

  return { amount, hasUnpricedItems, pricedCount };
}

export function hasWhatsAppConfigured(): boolean {
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return digits.length >= 10;
}

export function buildWhatsAppOrderUrl(items: CartItem[]): string | null {
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (digits.length < 10) return null;

  const lines: string[] = [
    `Hello ${STORE_CONFIG.name}, I would like to enquire about:`,
    '',
  ];

  items.forEach((item, index) => {
    const linePrice =
      item.price === null
        ? 'Price on Request'
        : `${formatPrice(item.price)} × ${item.quantity} = ${formatPrice(item.price * item.quantity)}`;
    lines.push(
      `${index + 1}. ${item.name} (${item.brand}) | Size: ${item.size} | Qty: ${item.quantity} | ${linePrice}`,
    );
  });

  const { amount, hasUnpricedItems, pricedCount } = calculateSubtotal(items);
  lines.push('');

  if (pricedCount > 0) {
    lines.push(
      `Estimated Total: ${formatPrice(amount)}${hasUnpricedItems ? ' (+ items priced on request)' : ''}`,
    );
  } else {
    lines.push('Estimated Total: Price on Request');
  }

  lines.push('', 'Please confirm availability and final details. Thank you!');

  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildSingleProductWhatsAppUrl(params: {
  name: string;
  brand: string;
  size: string;
  quantity: number;
  price: number | null;
}): string | null {
  return buildWhatsAppOrderUrl([
    {
      productId: 'direct',
      slug: 'direct',
      name: params.name,
      brand: params.brand,
      image: '',
      price: params.price,
      size: params.size,
      quantity: params.quantity,
    },
  ]);
}
