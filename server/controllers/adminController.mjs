import crypto from 'node:crypto';
import {
  countProducts,
  deleteProductById,
  findProductBySlugOrId,
  insertProduct,
  updateProductById,
} from '../models/productModel.mjs';
import {
  listRecentOrders,
  updateOrderStatus,
  VALID_ORDER_STATUSES,
} from '../models/orderModel.mjs';
import { getSettingsMap, upsertSettings } from '../models/settingsModel.mjs';
import { saveUploadedImage } from '../services/uploadService.mjs';
import {
  isAuthorizedAdmin,
  issueAdminToken,
  revokeAdminToken,
  verifyAdminPassword,
} from '../middleware/auth.mjs';
import { readJsonBody, sendJson } from '../middleware/http.mjs';

function requireAdmin(req, res, startTime) {
  if (!isAuthorizedAdmin(req)) {
    sendJson(req, res, 401, { error: 'Unauthorized' }, startTime);
    return false;
  }
  return true;
}

export async function handleAdminLogin(req, res, startTime) {
  const body = await readJsonBody(req);
  if (!verifyAdminPassword(String(body.password || ''))) {
    return sendJson(req, res, 401, { error: 'Invalid admin password.' }, startTime);
  }
  const token = issueAdminToken();
  return sendJson(req, res, 200, { token }, startTime);
}

export function handleAdminLogout(req, res, startTime) {
  revokeAdminToken(req);
  return sendJson(req, res, 200, { ok: true }, startTime);
}

export function handleAdminOverview(req, res, db, startTime) {
  if (!requireAdmin(req, res, startTime)) return;
  const orders = listRecentOrders(db, 100);
  const totalRevenue = orders
    .filter((o) => o && o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter((o) => o && o.status === 'Pending').length;
  const { total: productCount, sample: sampleCount } = countProducts(db);

  return sendJson(
    req,
    res,
    200,
    {
      stats: { totalOrders: orders.length, pendingOrders, totalRevenue, productCount, sampleCount },
      orders,
      settings: getSettingsMap(db),
    },
    startTime,
  );
}

export async function handleAdminOrderStatus(req, res, db, orderId, startTime) {
  if (!requireAdmin(req, res, startTime)) return;
  const body = await readJsonBody(req);
  const status = String(body.status || '');
  if (!VALID_ORDER_STATUSES.includes(status)) {
    return sendJson(req, res, 400, { error: 'Invalid status value.' }, startTime);
  }
  const updated = updateOrderStatus(db, orderId, status);
  if (!updated) return sendJson(req, res, 404, { error: 'Order not found' }, startTime);
  return sendJson(req, res, 200, { order: updated }, startTime);
}

export async function handleAdminUpdateSettings(req, res, db, startTime) {
  if (!requireAdmin(req, res, startTime)) return;
  const body = await readJsonBody(req);
  const settings = upsertSettings(db, body);
  return sendJson(req, res, 200, { settings }, startTime);
}

export async function handleAdminUpload(req, res, startTime) {
  if (!requireAdmin(req, res, startTime)) return;
  const body = await readJsonBody(req);
  try {
    const url = saveUploadedImage(body.dataUrl);
    return sendJson(req, res, 201, { url }, startTime);
  } catch (err) {
    return sendJson(
      req,
      res,
      400,
      { error: err instanceof Error ? err.message : 'Upload failed.' },
      startTime,
    );
  }
}

export async function handleAdminCreateProduct(req, res, db, startTime) {
  if (!requireAdmin(req, res, startTime)) return;
  const body = await readJsonBody(req);
  const name = String(body.name || '').trim();
  const brand = String(body.brand || 'OM Enterprises').trim();
  const category = String(body.category || 'kids').toLowerCase();
  const style = String(body.style || 'New Collection').trim();
  const price = Number.parseInt(String(body.price || 0), 10);
  const compareAtPriceRaw =
    body.compareAtPrice !== '' && body.compareAtPrice !== null && body.compareAtPrice !== undefined
      ? Number.parseInt(String(body.compareAtPrice), 10)
      : null;
  const stock = Number.parseInt(String(body.stock ?? 10), 10);
  const offerBadge = String(body.offerBadge || '').trim() || null;
  const description =
    String(body.description || '').trim() || 'Fresh new arrival at OM ENTERPRISES Dildarnagar.';
  const fabricNote = String(body.fabricNote || '').trim() || 'Confirm in store / WhatsApp';
  const careNote = String(body.careNote || '').trim() || 'Gentle wash recommended';

  const sizes = Array.isArray(body.sizes)
    ? body.sizes.map((s) => String(s).trim()).filter(Boolean)
    : String(body.sizes || 'S, M, L, XL')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
  const colors = Array.isArray(body.colors)
    ? body.colors.map((c) => String(c).trim()).filter(Boolean)
    : String(body.colors || 'Standard')
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);
  const gallery = Array.isArray(body.gallery)
    ? body.gallery.map((u) => String(u).trim()).filter(Boolean)
    : [];
  const primaryImage = String(body.image || gallery[0] || '').trim();

  if (name.length < 2) {
    return sendJson(req, res, 400, { error: 'Please enter a valid item name.' }, startTime);
  }
  if (!['kids', 'girls', 'women'].includes(category)) {
    return sendJson(req, res, 400, { error: 'Category must be kids, girls, or women.' }, startTime);
  }
  if (!Number.isFinite(price) || price < 1) {
    return sendJson(req, res, 400, { error: 'Please enter a valid price in INR.' }, startTime);
  }
  if (!primaryImage) {
    return sendJson(req, res, 400, { error: 'Please upload at least one product photo.' }, startTime);
  }

  const id = `prod-${category.charAt(0)}-${Date.now()}`;
  const baseSlug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const slug = `${baseSlug || 'item'}-${crypto.randomBytes(2).toString('hex')}`;

  const created = insertProduct(db, {
    id,
    slug,
    name,
    brand,
    category,
    style,
    price,
    compareAtPrice:
      compareAtPriceRaw && Number.isFinite(compareAtPriceRaw) && compareAtPriceRaw > price
        ? compareAtPriceRaw
        : null,
    sizes: sizes.length > 0 ? sizes : ['Free Size'],
    colors: colors.length > 0 ? colors : ['Standard'],
    stock: Number.isFinite(stock) && stock >= 0 ? stock : 0,
    isNewArrival: body.isNewArrival !== false,
    isTrending: Boolean(body.isTrending),
    offerBadge,
    description,
    fabricNote,
    careNote,
    image: primaryImage,
    gallery: gallery.length > 0 ? gallery : [primaryImage],
  });

  return sendJson(req, res, 201, { product: created }, startTime);
}

export async function handleAdminUpdateProduct(req, res, db, id, startTime) {
  if (!requireAdmin(req, res, startTime)) return;
  const existing = findProductBySlugOrId(db, id);
  if (!existing) return sendJson(req, res, 404, { error: 'Product not found' }, startTime);

  const body = await readJsonBody(req);
  const nextPrice =
    body.price !== undefined ? Number.parseInt(String(body.price), 10) : existing.price;
  const nextStock =
    body.stock !== undefined ? Number.parseInt(String(body.stock), 10) : existing.stock;
  const nextCompareAt =
    body.compareAtPrice === '' || body.compareAtPrice === null
      ? null
      : body.compareAtPrice !== undefined
        ? Number.parseInt(String(body.compareAtPrice), 10)
        : existing.compareAtPrice;
  const nextOfferBadge =
    body.offerBadge !== undefined
      ? String(body.offerBadge || '').trim() || null
      : existing.offerBadge;

  if (!Number.isFinite(nextPrice) || nextPrice < 1) {
    return sendJson(req, res, 400, { error: 'Price must be a positive integer.' }, startTime);
  }
  if (!Number.isFinite(nextStock) || nextStock < 0) {
    return sendJson(req, res, 400, { error: 'Stock must be 0 or greater.' }, startTime);
  }

  const updated = updateProductById(db, existing.id, {
    price: nextPrice,
    compareAtPrice: nextCompareAt && Number.isFinite(nextCompareAt) ? nextCompareAt : null,
    offerBadge: nextOfferBadge,
    stock: nextStock,
    isNewArrival: body.isNewArrival !== undefined ? Boolean(body.isNewArrival) : existing.isNewArrival,
    isTrending: body.isTrending !== undefined ? Boolean(body.isTrending) : existing.isTrending,
  });

  return sendJson(req, res, 200, { product: updated }, startTime);
}

export function handleAdminDeleteProduct(req, res, db, id, startTime) {
  if (!requireAdmin(req, res, startTime)) return;
  const deleted = deleteProductById(db, id);
  if (!deleted) return sendJson(req, res, 404, { error: 'Product not found' }, startTime);
  return sendJson(req, res, 200, { deleted: true, id }, startTime);
}
