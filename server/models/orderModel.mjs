export const VALID_ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Packed',
  'Dispatched',
  'Delivered',
  'Cancelled',
];

export function countOrders(db) {
  return db.prepare('SELECT COUNT(*) as count FROM orders').get().count;
}

export function getOrderWithItems(db, orderId) {
  const row = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId);
  if (!row) return null;
  const items = db
    .prepare(
      'SELECT product_id as productId, product_name as productName, brand, size, quantity, unit_price as unitPrice FROM order_items WHERE order_id = ? ORDER BY id ASC',
    )
    .all(orderId);

  return {
    orderId: row.order_id,
    customerName: row.customer_name,
    mobileNumber: row.mobile_number,
    addressLine: row.address_line,
    city: row.city,
    state: row.state,
    pinCode: row.pin_code,
    notes: row.notes || '',
    totalAmount: row.total_amount,
    status: row.status,
    whatsappMode: row.whatsapp_mode,
    whatsappStatus: row.whatsapp_status,
    whatsappUrl: row.whatsapp_url,
    whatsappError: row.whatsapp_error,
    createdAt: row.created_at,
    items,
  };
}

export function listRecentOrders(db, limit = 100) {
  const rows = db
    .prepare('SELECT order_id FROM orders ORDER BY created_at DESC LIMIT ?')
    .all(limit);
  return rows.map((r) => getOrderWithItems(db, r.order_id));
}

export function createOrderRecord(db, order, notification) {
  db.prepare(`
    INSERT INTO orders (
      order_id, customer_name, mobile_number, address_line, city, state, pin_code,
      notes, total_amount, status, whatsapp_mode, whatsapp_status, whatsapp_url, whatsapp_error
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    order.orderId,
    order.customerName,
    order.mobileNumber,
    order.addressLine,
    order.city,
    order.state,
    order.pinCode,
    order.notes,
    order.totalAmount,
    'Pending',
    notification.mode,
    notification.status,
    notification.clickToChatUrl,
    notification.error,
  );

  const insertItem = db.prepare(`
    INSERT INTO order_items (order_id, product_id, product_name, brand, size, quantity, unit_price)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  for (const item of order.items) {
    insertItem.run(
      order.orderId,
      item.productId,
      item.productName,
      item.brand,
      item.size,
      item.quantity,
      item.unitPrice,
    );
  }

  db.prepare(`
    INSERT INTO notification_logs (order_id, channel, mode, status, message_preview, response_meta, error)
    VALUES (?, 'whatsapp', ?, ?, ?, ?, ?)
  `).run(
    order.orderId,
    notification.mode,
    notification.status,
    notification.message,
    notification.responseMeta,
    notification.error,
  );

  return getOrderWithItems(db, order.orderId);
}

export function updateOrderStatus(db, orderId, status) {
  const result = db
    .prepare("UPDATE orders SET status = ?, updated_at = datetime('now') WHERE order_id = ?")
    .run(status, orderId);
  if (result.changes === 0) return null;
  return getOrderWithItems(db, orderId);
}
