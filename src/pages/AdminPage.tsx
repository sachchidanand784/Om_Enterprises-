import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Lock, LogOut, Plus, Save, Tag, Trash2, Upload, X } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import type { CategoryKey, OrderRecord, ProductItem } from '../types/store';
import { formatPrice } from '../utils/format';

interface AdminStats {
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  productCount: number;
  sampleCount: number;
}

type AdminTab = 'orders' | 'add' | 'products' | 'settings';

const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Packed',
  'Dispatched',
  'Delivered',
  'Cancelled',
];

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

function ProductEditorRow({
  product,
  token,
  onChanged,
  onMessage,
}: {
  product: ProductItem;
  token: string;
  onChanged: () => void;
  onMessage: (msg: string) => void;
}) {
  const [price, setPrice] = useState(String(product.price ?? ''));
  const [compareAt, setCompareAt] = useState(
    product.compareAtPrice ? String(product.compareAtPrice) : '',
  );
  const [offerBadge, setOfferBadge] = useState(product.offerBadge ?? '');
  const [stock, setStock] = useState(String(product.stock));
  const [isNewArrival, setIsNewArrival] = useState(product.isNewArrival);
  const [isTrending, setIsTrending] = useState(product.isTrending);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(product.id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          price: Number.parseInt(price, 10),
          compareAtPrice: compareAt.trim() ? Number.parseInt(compareAt, 10) : null,
          offerBadge: offerBadge.trim(),
          stock: Number.parseInt(stock, 10),
          isNewArrival,
          isTrending,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onMessage(data.error || 'Update failed.');
      } else {
        onMessage(`Saved "${product.name}" (₹${price}${offerBadge ? ` · ${offerBadge}` : ''}).`);
        onChanged();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${product.name}" from the catalog?`)) return;
    const res = await fetch(`/api/admin/products/${encodeURIComponent(product.id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      onMessage(`Deleted "${product.name}".`);
      onChanged();
    }
  };

  return (
    <tr className="bg-bone align-middle">
      <td className="px-3 py-3">
        <div className="flex items-center gap-3">
          <img
            src={product.image}
            alt={product.name}
            className="h-14 w-11 shrink-0 object-cover bg-paper"
          />
          <div>
            <Link
              to={`/product/${product.slug}`}
              className="font-serif text-[17px] font-bold text-ink hover:text-accent-dark"
            >
              {product.name}
            </Link>
            <p className="text-[11px] font-semibold uppercase tracking-editorial text-accent">
              {product.brand} · {product.categoryLabel}
            </p>
          </div>
        </div>
      </td>
      <td className="px-3 py-3">
        <input
          type="number"
          min={1}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-24 border border-line bg-bone px-2.5 py-1.5 text-[13px] font-semibold text-ink focus:border-ink focus:outline-none"
        />
      </td>
      <td className="px-3 py-3">
        <input
          type="number"
          min={0}
          placeholder="MRP"
          value={compareAt}
          onChange={(e) => setCompareAt(e.target.value)}
          className="w-24 border border-line bg-bone px-2.5 py-1.5 text-[13px] text-ink focus:border-ink focus:outline-none"
        />
      </td>
      <td className="px-3 py-3">
        <input
          type="text"
          placeholder="e.g. 20% Off"
          value={offerBadge}
          onChange={(e) => setOfferBadge(e.target.value)}
          className="w-28 border border-line bg-bone px-2.5 py-1.5 text-[12px] text-ink focus:border-ink focus:outline-none"
        />
      </td>
      <td className="px-3 py-3">
        <input
          type="number"
          min={0}
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="w-16 border border-line bg-bone px-2 py-1.5 text-[13px] text-ink focus:border-ink focus:outline-none"
        />
      </td>
      <td className="px-3 py-3">
        <div className="flex flex-col gap-1 text-[11px] text-ink-muted">
          <label className="inline-flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={isNewArrival}
              onChange={(e) => setIsNewArrival(e.target.checked)}
            />
            New
          </label>
          <label className="inline-flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={isTrending}
              onChange={(e) => setIsTrending(e.target.checked)}
            />
            Trending
          </label>
        </div>
      </td>
      <td className="px-3 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="inline-flex items-center gap-1 bg-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-editorial text-bone hover:bg-accent-dark disabled:opacity-50"
          >
            <Save className="h-3 w-3" />
            Save
          </button>
          <button
            type="button"
            onClick={() => void handleDelete()}
            aria-label={`Delete ${product.name}`}
            className="border border-line p-1.5 text-ink-soft hover:border-red-700 hover:text-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

export function AdminPage() {
  const { products, reload: reloadCatalog } = useCatalog();
  const [token, setToken] = useState<string>(
    () => window.sessionStorage.getItem('om_admin_token') || '',
  );
  const [activeTab, setActiveTab] = useState<AdminTab>('add');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [ownerWhatsApp, setOwnerWhatsApp] = useState('');
  const [hours, setHours] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [productFilter, setProductFilter] = useState<'all' | CategoryKey>('all');

  // New Collection Form state
  const [newName, setNewName] = useState('');
  const [newBrand, setNewBrand] = useState('OM Enterprises');
  const [newCategory, setNewCategory] = useState<CategoryKey>('kids');
  const [newStyle, setNewStyle] = useState('New Collection');
  const [newPrice, setNewPrice] = useState('');
  const [newCompareAt, setNewCompareAt] = useState('');
  const [newOfferBadge, setNewOfferBadge] = useState('New Drop');
  const [newSizes, setNewSizes] = useState('2-3Y, 4-5Y, 6-7Y, 8-9Y');
  const [newColors, setNewColors] = useState('Standard');
  const [newStock, setNewStock] = useState('15');
  const [newDescription, setNewDescription] = useState('');
  const [newIsNew, setNewIsNew] = useState(true);
  const [newIsTrending, setNewIsTrending] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [creating, setCreating] = useState(false);

  const loadOverview = useCallback(async (activeToken: string) => {
    const res = await fetch('/api/admin/overview', {
      headers: { Authorization: `Bearer ${activeToken}` },
    });
    if (res.status === 401) {
      window.sessionStorage.removeItem('om_admin_token');
      setToken('');
      return;
    }
    if (!res.ok) return;
    const data = (await res.json()) as {
      stats: AdminStats;
      orders: OrderRecord[];
      settings: Record<string, string>;
    };
    setStats(data.stats);
    setOrders(data.orders);
    setOwnerWhatsApp(data.settings.owner_whatsapp || '');
    setHours(data.settings.hours || '');
  }, []);

  useEffect(() => {
    if (token) void loadOverview(token);
  }, [token, loadOverview]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json()) as { token?: string; error?: string };
    if (!res.ok || !data.token) {
      setAuthError(data.error || 'Login failed');
      return;
    }
    window.sessionStorage.setItem('om_admin_token', data.token);
    setToken(data.token);
    setPassword('');
  };

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    setStatusMessage(null);
    try {
      const nextUrls: string[] = [];
      for (const file of files.slice(0, 5)) {
        const dataUrl = await fileToDataUrl(file);
        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ filename: file.name, dataUrl }),
        });
        const data = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !data.url) {
          throw new Error(data.error || 'Upload failed.');
        }
        nextUrls.push(data.url);
      }
      setUploadedImages((prev) => [...prev, ...nextUrls]);
      setStatusMessage(`Uploaded ${nextUrls.length} photo(s) successfully.`);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Photo upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddCollection = async (e: FormEvent) => {
    e.preventDefault();
    if (uploadedImages.length === 0) {
      setStatusMessage('Please upload at least 1 cloth/item photo first.');
      return;
    }
    setCreating(true);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: newName,
          brand: newBrand,
          category: newCategory,
          style: newStyle,
          price: Number.parseInt(newPrice, 10),
          compareAtPrice: newCompareAt.trim() ? Number.parseInt(newCompareAt, 10) : null,
          offerBadge: newOfferBadge.trim(),
          sizes: newSizes,
          colors: newColors,
          stock: Number.parseInt(newStock, 10),
          description: newDescription,
          isNewArrival: newIsNew,
          isTrending: newIsTrending,
          image: uploadedImages[0],
          gallery: uploadedImages,
        }),
      });
      const data = (await res.json()) as { product?: ProductItem; error?: string };
      if (!res.ok || !data.product) {
        setStatusMessage(data.error || 'Could not add item.');
        return;
      }

      setStatusMessage(
        `Added new collection item "${data.product.name}" (₹${data.product.price}) live on the storefront!`,
      );
      setNewName('');
      setNewPrice('');
      setNewCompareAt('');
      setNewDescription('');
      setUploadedImages([]);
      await Promise.all([reloadCatalog(), loadOverview(token)]);
      setActiveTab('products');
    } finally {
      setCreating(false);
    }
  };

  const handleOrderStatus = async (orderId: string, nextStatus: string) => {
    const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setStatusMessage(`Updated ${orderId} → ${nextStatus}`);
      void loadOverview(token);
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ owner_whatsapp: ownerWhatsApp, hours }),
    });
    if (res.ok) {
      setStatusMessage('Store settings saved to SQLite database.');
      void loadOverview(token);
    }
  };

  if (!token) {
    return (
      <main className="mx-auto flex min-h-[75svh] max-w-md flex-col justify-center px-5 pb-20 pt-28">
        <div className="border border-line bg-paper/70 p-8">
          <div className="flex items-center gap-2 text-accent">
            <Lock className="h-4 w-4" />
            <span className="text-[11px] font-bold uppercase tracking-editorial">
              Store Owner Access
            </span>
          </div>
          <h1 className="mt-3 font-serif text-[32px] font-bold text-ink">Admin Dashboard</h1>
          <p className="mt-2 text-[13px] text-ink-muted">
            Sign in with your <code>ADMIN_PASSWORD</code> from <code>.env</code> (default local dev:{' '}
            <code>om-admin-2026</code>).
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {authError && (
              <p className="border border-red-700/40 bg-red-50 px-3 py-2 text-[12px] text-red-900">
                {authError}
              </p>
            )}
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className="w-full border border-line bg-bone px-4 py-3 text-[14px] text-ink focus:border-ink focus:outline-none"
            />
            <button
              type="submit"
              className="w-full bg-ink px-6 py-3.5 text-[11px] font-bold uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
            >
              Sign In
            </button>
          </form>
        </div>
      </main>
    );
  }

  const visibleProducts =
    productFilter === 'all'
      ? products
      : products.filter((p) => p.category === productFilter);

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:px-12">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-brand text-accent">
            SQLite-Backed Console
          </p>
          <h1 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-tight text-ink">
            OM ENTERPRISES Admin
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            window.sessionStorage.removeItem('om_admin_token');
            setToken('');
          }}
          className="inline-flex w-fit items-center gap-2 border border-line px-4 py-2 text-[11px] font-semibold uppercase tracking-editorial text-ink-muted hover:border-ink hover:text-ink"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="mt-6 flex items-center justify-between border border-accent/50 bg-paper px-4 py-3 text-[13px] font-medium text-ink"
        >
          <span>{statusMessage}</span>
          <button type="button" onClick={() => setStatusMessage(null)} aria-label="Dismiss">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {stats && (
        <div className="mt-8 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
          <div className="bg-bone p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
              Total Orders
            </p>
            <p className="mt-1 font-serif text-[34px] font-bold text-ink">{stats.totalOrders}</p>
          </div>
          <div className="bg-bone p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
              Pending
            </p>
            <p className="mt-1 font-serif text-[34px] font-bold text-accent">
              {stats.pendingOrders}
            </p>
          </div>
          <div className="bg-bone p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
              Order Value
            </p>
            <p className="mt-1 font-serif text-[34px] font-bold text-ink">
              {formatPrice(stats.totalRevenue)}
            </p>
          </div>
          <div className="bg-bone p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
              Catalog Products
            </p>
            <p className="mt-1 font-serif text-[34px] font-bold text-ink">
              {stats.productCount}
            </p>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-line pb-4">
        <button
          type="button"
          onClick={() => setActiveTab('add')}
          className={`inline-flex items-center gap-2 border px-5 py-2.5 text-[11px] font-bold uppercase tracking-editorial transition-colors ${
            activeTab === 'add'
              ? 'border-ink bg-ink text-bone'
              : 'border-line text-ink hover:border-ink'
          }`}
        >
          <Plus className="h-3.5 w-3.5" />
          Add New Collection
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('products')}
          className={`inline-flex items-center gap-2 border px-5 py-2.5 text-[11px] font-bold uppercase tracking-editorial transition-colors ${
            activeTab === 'products'
              ? 'border-ink bg-ink text-bone'
              : 'border-line text-ink hover:border-ink'
          }`}
        >
          <Tag className="h-3.5 w-3.5" />
          Edit Prices & Offers ({products.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`border px-5 py-2.5 text-[11px] font-bold uppercase tracking-editorial transition-colors ${
            activeTab === 'orders'
              ? 'border-ink bg-ink text-bone'
              : 'border-line text-ink hover:border-ink'
          }`}
        >
          Orders ({orders.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('settings')}
          className={`border px-5 py-2.5 text-[11px] font-bold uppercase tracking-editorial transition-colors ${
            activeTab === 'settings'
              ? 'border-ink bg-ink text-bone'
              : 'border-line text-ink hover:border-ink'
          }`}
        >
          Store Settings
        </button>
      </div>

      {/* TAB 1: ADD NEW COLLECTION WITH DIRECT PHOTO UPLOAD */}
      {activeTab === 'add' && (
        <section className="mt-8 border border-line bg-paper/55 p-6 sm:p-8">
          <h2 className="font-serif text-[30px] font-bold text-ink">
            Add New Collection Item
          </h2>
          <p className="mt-1 text-[13px] text-ink-muted">
            Direct phone/PC se cloth ki photos upload karein, price aur offer set karein — item
            turant live website par aa jayega.
          </p>

          <form onSubmit={handleAddCollection} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Direct Photo Upload Column */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-editorial text-ink-muted">
                Upload Photos (JPG / PNG / WEBP — max 5) *
              </p>
              <label className="mt-2 flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-ink/35 bg-bone px-6 py-10 text-center transition-colors hover:border-ink">
                <Upload className="h-8 w-8 text-accent" />
                <span className="mt-3 text-[13px] font-bold text-ink">
                  {uploading ? 'Uploading photos...' : 'Tap to Choose Photos from Phone / PC'}
                </span>
                <span className="mt-1 text-[11px] text-ink-soft">
                  First photo becomes the main card image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploading}
                  onChange={(e) => void handlePhotoUpload(e)}
                  className="sr-only"
                />
              </label>

              {uploadedImages.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {uploadedImages.map((url, idx) => (
                    <div key={url} className="relative aspect-[4/5] overflow-hidden border border-line bg-bone">
                      <img src={url} alt={`Upload ${idx + 1}`} className="h-full w-full object-cover" />
                      {idx === 0 && (
                        <span className="absolute left-1.5 top-1.5 bg-ink px-1.5 py-0.5 text-[9px] font-bold uppercase text-bone">
                          Main
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setUploadedImages((prev) => prev.filter((item) => item !== url))
                        }
                        aria-label="Remove uploaded photo"
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center bg-ink/80 text-bone"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details Column */}
            <div className="space-y-5 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    Category (Department) *
                  </span>
                  <select
                    value={newCategory}
                    onChange={(e) => {
                      const cat = e.target.value as CategoryKey;
                      setNewCategory(cat);
                      if (cat === 'women') setNewSizes('S, M, L, XL, XXL');
                      else setNewSizes('2-3Y, 4-5Y, 6-7Y, 8-9Y');
                    }}
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[14px] font-semibold text-ink focus:border-ink focus:outline-none"
                  >
                    <option value="kids">Kids Clothing (Bache)</option>
                    <option value="girls">Girls' Clothing</option>
                    <option value="women">Women's Clothing</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    Item Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Kids Party Kurta Set"
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[14px] text-ink focus:border-ink focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    Price (₹) *
                  </span>
                  <input
                    type="number"
                    min={1}
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="999"
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[14px] font-bold text-ink focus:border-ink focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    MRP / Cut Price (₹)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={newCompareAt}
                    onChange={(e) => setNewCompareAt(e.target.value)}
                    placeholder="1299"
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[14px] text-ink focus:border-ink focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    Offer Badge
                  </span>
                  <input
                    type="text"
                    value={newOfferBadge}
                    onChange={(e) => setNewOfferBadge(e.target.value)}
                    placeholder="e.g. 25% Off / Festive"
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[14px] text-ink focus:border-ink focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    Brand
                  </span>
                  <input
                    type="text"
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[13px] text-ink focus:border-ink focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    Style
                  </span>
                  <input
                    type="text"
                    value={newStyle}
                    onChange={(e) => setNewStyle(e.target.value)}
                    placeholder="Kurta / Frock / Set"
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[13px] text-ink focus:border-ink focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    Stock Qty
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[13px] text-ink focus:border-ink focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    Sizes (comma separated)
                  </span>
                  <input
                    type="text"
                    value={newSizes}
                    onChange={(e) => setNewSizes(e.target.value)}
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[13px] text-ink focus:border-ink focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                    Colors (comma separated)
                  </span>
                  <input
                    type="text"
                    value={newColors}
                    onChange={(e) => setNewColors(e.target.value)}
                    className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[13px] text-ink focus:border-ink focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                  Short Description
                </span>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Fabric quality, occasion, comfort note..."
                  className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[13px] text-ink focus:border-ink focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-6 text-[13px] font-semibold text-ink">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newIsNew}
                    onChange={(e) => setNewIsNew(e.target.checked)}
                  />
                  Show in New Arrivals
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newIsTrending}
                    onChange={(e) => setNewIsTrending(e.target.checked)}
                  />
                  Show in Trending Styles
                </label>
              </div>

              <button
                type="submit"
                disabled={creating || uploading}
                className="inline-flex items-center gap-2 bg-ink px-8 py-4 text-[11px] font-bold uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                {creating ? 'Publishing...' : 'Publish New Collection Item'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* TAB 2: MANAGE / EDIT EXISTING PRICES, OFFERS & STOCK */}
      {activeTab === 'products' && (
        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-[28px] font-bold text-ink">
              Edit Prices, Offers & Stock
            </h2>
            <div className="flex flex-wrap gap-2">
              {(['all', 'kids', 'girls', 'women'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProductFilter(cat)}
                  className={`border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-editorial ${
                    productFilter === cat
                      ? 'border-ink bg-ink text-bone'
                      : 'border-line text-ink-muted hover:border-ink'
                  }`}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-line">
            <table className="w-full min-w-[820px] text-left text-[13px]">
              <thead className="border-b border-line bg-paper/80 text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                <tr>
                  <th className="px-3 py-3">Item</th>
                  <th className="px-3 py-3">Price (₹)</th>
                  <th className="px-3 py-3">MRP (₹)</th>
                  <th className="px-3 py-3">Offer Badge</th>
                  <th className="px-3 py-3">Stock</th>
                  <th className="px-3 py-3">Show In</th>
                  <th className="px-3 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {visibleProducts.map((product) => (
                  <ProductEditorRow
                    key={product.id}
                    product={product}
                    token={token}
                    onChanged={() => {
                      void reloadCatalog();
                      void loadOverview(token);
                    }}
                    onMessage={setStatusMessage}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 3: ORDERS */}
      {activeTab === 'orders' && (
        <section className="mt-8">
          <h2 className="font-serif text-[28px] font-bold text-ink">Customer Orders</h2>
          {orders.length === 0 ? (
            <p className="mt-4 border border-line bg-paper/40 p-8 text-[14px] text-ink-muted">
              No orders have been booked yet. Place a test order from Checkout to see it persist
              here in SQLite.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto border border-line">
              <table className="w-full min-w-[680px] text-left text-[13px]">
                <thead className="border-b border-line bg-paper/70 text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                  <tr>
                    <th className="px-4 py-3">Order ID</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Items</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {orders.map((order) => (
                    <tr key={order.orderId} className="bg-bone">
                      <td className="px-4 py-3 font-mono text-[12px] font-semibold text-ink">
                        {order.orderId}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-bold text-ink">{order.customerName}</p>
                        <p className="text-[11px] text-ink-muted">{order.mobileNumber}</p>
                      </td>
                      <td className="px-4 py-3 text-ink-muted">
                        {order.items.reduce((sum, item) => sum + item.quantity, 0)} pcs
                      </td>
                      <td className="px-4 py-3 font-bold text-ink">
                        {formatPrice(order.totalAmount)}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={order.status}
                          onChange={(e) => void handleOrderStatus(order.orderId, e.target.value)}
                          className="border border-line bg-bone px-2.5 py-1.5 text-[12px] font-semibold text-ink focus:border-ink focus:outline-none"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 4: SETTINGS */}
      {activeTab === 'settings' && (
        <section className="mt-8 max-w-lg">
          <form
            onSubmit={handleSaveSettings}
            className="space-y-4 border border-line bg-paper/60 p-6"
          >
            <h2 className="font-serif text-[28px] font-bold text-ink">Store Settings</h2>
            <label className="block">
              <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                Owner WhatsApp Number (digits only)
              </span>
              <input
                type="text"
                value={ownerWhatsApp}
                onChange={(e) => setOwnerWhatsApp(e.target.value.replace(/\D/g, ''))}
                placeholder="917755871143"
                className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[13px] font-semibold text-ink focus:border-ink focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-bold uppercase tracking-editorial text-ink-soft">
                Store Hours
              </span>
              <input
                type="text"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="e.g. Mon–Sun, 10 AM – 9 PM"
                className="mt-1.5 w-full border border-line bg-bone px-3.5 py-2.5 text-[13px] text-ink focus:border-ink focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 bg-ink px-5 py-3 text-[11px] font-bold uppercase tracking-editorial text-bone transition-colors hover:bg-accent-dark"
            >
              <Save className="h-3.5 w-3.5" />
              Save Settings
            </button>
          </form>
        </section>
      )}
    </main>
  );
}
