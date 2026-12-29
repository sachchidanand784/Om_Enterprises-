import crypto from 'node:crypto';
import { findProductBySlugOrId } from '../models/productModel.mjs';
import { countOrders, createOrderRecord, getOrderWithItems } from '../models/orderModel.mjs';
import { getSettingsMap } from '../models/settingsModel.mjs';
import { dispatchWhatsAppNotification } from '../services/whatsappService.mjs';
import { readJsonBody, sendJson } from '../middleware/http.mjs';

function generateOrderId(db) {
  const year = new Date().getFullYear();
  const nextNum = countOrders(db) + 1;
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `OM-${year}-${String(nextNum).padStart(4, '0')}-${suffix.slice(0, 2)}`;
}

export async function handleCreateOrder(req, res, db, startTime) {
  const body = await readJsonBody(req);
  const customerName = String(body.customerName || '').trim();
  const mobileNumber = String(body.mobileNumber || '').replace(/\D/g, '');
  const addressLine = String(body.addressLine || '').trim();
  const city = String(body.city || '').trim();
  const state = String(body.state || '').trim();
  const pinCode = String(body.pinCode || '').replace(/\D/g, '');
  const notes = String(body.notes || '').trim();
  const rawItems = Array.isArray(body.items) ? body.items : [];

  if (customerName.length < 2) {
    return sendJson(req, res, 400, { error: 'Please enter a valid full name.' }, startTime);
  }
  if (!/^\d{10}$/.test(mobileNumber)) {
    return sendJson(req, res, 400, { error: 'Please enter a valid 10-digit mobile number.' }, startTime);
  }
  if (addressLine.length < 5) {
    return sendJson(req, res, 400, { error: 'Please enter your complete delivery address.' }, startTime);
  }
  if (city.length < 2 || state.length < 2) {
    return sendJson(req, res, 400, { error: 'Please enter both city and state.' }, startTime);
  }
  if (!/^\d{6}$/.test(pinCode)) {
    return sendJson(req, res, 400, { error: 'Please enter a valid 6-digit PIN code.' }, startTime);
  }
  if (rawItems.length === 0) {
    return sendJson(req, res, 400, { error: 'Your cart is empty.' }, startTime);
  }

  const verifiedItems = [];
  let totalAmount = 0;

  for (const entry of rawItems) {
    const productId = String(entry.productId || '');
    const qty = Number.parseInt(String(entry.quantity || 0), 10);
    const size = String(entry.size || 'Free Size').trim();

    if (!Number.isFinite(qty) || qty < 1 || qty > 50) {
      return sendJson(req, res, 400, { error: 'Invalid item quantity.' }, startTime);
    }

    const product = findProductBySlugOrId(db, productId);
    if (!product) {
      return sendJson(req, res, 400, { error: `Product not found: ${productId}` }, startTime);
    }

    totalAmount += product.price * qty;
    verifiedItems.push({
      productId: product.id,
      productName: product.name,
      brand: product.brand,
      size,
      quantity: qty,
      unitPrice: product.price,
    });
  }

  const orderId = generateOrderId(db);
  const settings = getSettingsMap(db);
  const ownerWhatsApp = settings.owner_whatsapp || '917755871143';

  const draftOrder = {
    orderId,
    customerName,
    mobileNumber,
    addressLine,
    city,
    state,
    pinCode,
    notes,
    totalAmount,
    status: 'Pending',
    items: verifiedItems,
  };

  const notification = await dispatchWhatsAppNotification({
    order: draftOrder,
    ownerWhatsAppNumber: ownerWhatsApp,
  });

  const savedOrder = createOrderRecord(db, draftOrder, notification);
  return sendJson(req, res, 201, { order: savedOrder, notification }, startTime);
}

export function handleGetOrder(req, res, db, orderId, startTime) {
  const order = getOrderWithItems(db, orderId);
  if (!order) {
    return sendJson(req, res, 404, { error: 'Order not found' }, startTime);
  }
  return sendJson(req, res, 200, { order }, startTime);
}
