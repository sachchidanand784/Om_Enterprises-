-- Canonical relational schema for OM ENTERPRISES
-- Active engine: SQLite (node:sqlite)
-- Compatible with PostgreSQL / MySQL migrations with minimal type adjustments
-- (e.g., INTEGER -> SERIAL/INT, datetime('now') -> CURRENT_TIMESTAMP).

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
