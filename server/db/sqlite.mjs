import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { CONFIG } from '../config/env.mjs';
import { DEFAULT_SETTINGS, SEED_PRODUCTS } from '../seedData.mjs';

let dbInstance = null;

export function getSqliteDb() {
  if (dbInstance) return dbInstance;

  const dbPath = path.resolve(process.cwd(), CONFIG.dbPath);
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  const schemaSql = fs.readFileSync(
    path.resolve(process.cwd(), 'server', 'db', 'schema.sql'),
    'utf8',
  );
  db.exec(schemaSql);

  seedIfEmpty(db);

  dbInstance = db;
  return db;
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

  const insertSetting = db.prepare(
    'INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)',
  );
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    insertSetting.run(key, String(value));
  }
}
