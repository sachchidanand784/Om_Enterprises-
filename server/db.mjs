import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { DEFAULT_SETTINGS, SEED_PRODUCTS } from './seedData.mjs';

let dbInstance = null;

export function getDb() {
  if (dbInstance) return dbInstance;

  const configuredPath = process.env.DB_PATH || './data/om-enterprises.db';
  const dbPath = path.resolve(process.cwd(), configuredPath);
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  initSchema(db);
  seedIfEmpty(db);

  dbInstance = db;
  return db;
}

function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      brand TEXT NOT NULL,
      category TEXT NOT NULL CHECK (category IN ('kids', 'girls', 'women')),
      style TEXT NOT NULL,
      price INTEGER NOT NULL,
      compare_at_price INTEGER,
      sizes_json TEXT NOT NULL,
      colors_json TEXT NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      is_new_arrival INTEGER NOT NULL DEFAULT 0,
      is_trending INTEGER NOT NULL DEFAULT 0,
      offer_badge TEXT,
      description TEXT NOT NULL,
      fabric_note TEXT NOT NULL,
      care_note TEXT NOT NULL,
      image TEXT NOT NULL,
      gallery_json TEXT NOT NULL,
      is_sample_data INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS orders (
      order_id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      mobile_number TEXT NOT NULL,
      address_line TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      pin_code TEXT NOT NULL,
      notes TEXT,
      total_amount INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending',
      whatsapp_mode TEXT NOT NULL DEFAULT 'click_to_chat',
      whatsapp_status TEXT NOT NULL DEFAULT 'ready',
      whatsapp_url TEXT,
      whatsapp_error TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      product_id TEXT NOT NULL,
      product_name TEXT NOT NULL,
      brand TEXT NOT NULL,
      size TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unit_price INTEGER NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notification_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      channel TEXT NOT NULL,
      mode TEXT NOT NULL,
      status TEXT NOT NULL,
      message_preview TEXT,
      response_meta TEXT,
      error TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

function seedIfEmpty(db) {
  const countRow = db.prepare('SELECT COUNT(*) as count FROM products').get();
  if (!countRow || countRow.count === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (
        id, slug, name, brand, category, style, price, compare_at_price,
        sizes_json, colors_json, stock, is_new_arrival, is_trending, offer_badge,
        description, fabric_note, care_note, image, gallery_json, is_sample_data
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of SEED_PRODUCTS) {
      insertProduct.run(
        p.id,
        p.slug,
        p.name,
        p.brand,
        p.category,
        p.style,
        p.price,
        p.compareAtPrice ?? null,
        JSON.stringify(p.sizes),
        JSON.stringify(p.colors),
        p.stock,
        p.isNewArrival ? 1 : 0,
        p.isTrending ? 1 : 0,
        p.offerBadge ?? null,
        p.description,
        p.fabricNote,
        p.careNote,
        p.image,
        JSON.stringify(p.gallery),
        p.isSampleData ? 1 : 0,
      );
    }
  }

  const insertSetting = db.prepare(`
    INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)
  `);
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    insertSetting.run(key, String(value));
  }
}

export function mapProductRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    category: row.category,
    collectionSlug:
      row.category === 'women'
        ? 'womens-wear'
        : row.category === 'girls'
          ? 'girls-wear'
          : 'kids-wear',
    categoryLabel:
      row.category === 'women'
        ? "Women's Clothing"
        : row.category === 'girls'
          ? "Girls' Clothing"
          : 'Kids Clothing',
    style: row.style,
    price: row.price,
    compareAtPrice: row.compare_at_price ?? null,
    sizes: JSON.parse(row.sizes_json || '[]'),
    colors: JSON.parse(row.colors_json || '[]'),
    stock: row.stock,
    isNewArrival: Boolean(row.is_new_arrival),
    isTrending: Boolean(row.is_trending),
    isCuratedPick: Boolean(row.is_trending),
    offerBadge: row.offer_badge ?? null,
    description: row.description,
    fabricNote: row.fabric_note,
    careNote: row.care_note,
    image: row.image,
    gallery: JSON.parse(row.gallery_json || '[]'),
    imageAlt: `${row.name} — ${row.brand}`,
    isPlaceholder: Boolean(row.is_sample_data),
    isSampleData: Boolean(row.is_sample_data),
  };
}

export function getSettingsMap(db) {
  const rows = db.prepare('SELECT key, value FROM settings').all();
  const map = {};
  for (const r of rows) {
    map[r.key] = r.value;
  }
  return map;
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
