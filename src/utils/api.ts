import type { OrderRecord, ProductItem } from '../types/store';

export interface CreateOrderPayload {
  customerName: string;
  mobileNumber: string;
  addressLine: string;
  city: string;
  state: string;
  pinCode: string;
  notes?: string;
  items: { productId: string; size: string; quantity: number }[];
}

export interface CreateOrderResponse {
  order: OrderRecord;
  notification: {
    mode: string;
    status: string;
    clickToChatUrl: string | null;
    error: string | null;
  };
}

export async function fetchProducts(params?: {
  category?: string;
  filter?: string;
  q?: string;
}): Promise<ProductItem[]> {
  const qs = new URLSearchParams();
  if (params?.category) qs.set('category', params.category);
  if (params?.filter) qs.set('filter', params.filter);
  if (params?.q) qs.set('q', params.q);
  const query = qs.toString();
  const res = await fetch(`/api/products${query ? `?${query}` : ''}`);
  if (!res.ok) throw new Error('Failed to load products');
  const data = (await res.json()) as { products: ProductItem[] };
  return data.products;
}

export async function fetchProductBySlug(slug: string): Promise<ProductItem | null> {
  const res = await fetch(`/api/products/${encodeURIComponent(slug)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Failed to load product');
  const data = (await res.json()) as { product: ProductItem };
  return data.product;
}

export async function submitOrder(payload: CreateOrderPayload): Promise<CreateOrderResponse> {
  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as CreateOrderResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Unable to confirm order right now.');
  }
  return data;
}

export async function fetchOrderById(orderId: string): Promise<OrderRecord | null> {
  const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Failed to load order');
  const data = (await res.json()) as { order: OrderRecord };
  return data.order;
}

export async function fetchStoreSettings(): Promise<Record<string, string>> {
  const res = await fetch('/api/settings');
  if (!res.ok) return {};
  return (await res.json()) as Record<string, string>;
}
