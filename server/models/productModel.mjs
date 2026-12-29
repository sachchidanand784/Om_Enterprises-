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

export function listProducts(db, { category, filter, search } = {}) {
  const conditions = [];
  const params = [];

  if (category && ['kids', 'girls', 'women'].includes(category)) {
    conditions.push('category = ?');
    params.push(category);
  }
  if (filter === 'new') conditions.push('is_new_arrival = 1');
  if (filter === 'trending') conditions.push('is_trending = 1');
  if (filter === 'offers') {
    conditions.push('(offer_badge IS NOT NULL OR compare_at_price IS NOT NULL)');
  }

  let sql = 'SELECT * FROM products';
  if (conditions.length > 0) sql += ` WHERE ${conditions.join(' AND ')}`;
  sql += ' ORDER BY is_new_arrival DESC, is_trending DESC, name ASC';

  let rows = db.prepare(sql).all(...params).map(mapProductRow);

  if (search) {
    const term = search.trim().toLowerCase();
    rows = rows.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.style.toLowerCase().includes(term) ||
        p.categoryLabel.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term),
    );
  }

  return rows;
}

export function findProductBySlugOrId(db, slugOrId) {
  const row = db
    .prepare('SELECT * FROM products WHERE slug = ? OR id = ?')
    .get(slugOrId, slugOrId);
  return mapProductRow(row);
}

export function countProducts(db) {
  const total = db.prepare('SELECT COUNT(*) as count FROM products').get().count;
  const sample = db
    .prepare('SELECT COUNT(*) as count FROM products WHERE is_sample_data = 1')
    .get().count;
  return { total, sample };
}

export function insertProduct(db, p) {
  db.prepare(`
    INSERT INTO products (
      id, slug, name, brand, category, style, price, compare_at_price,
      sizes_json, colors_json, stock, is_new_arrival, is_trending, offer_badge,
      description, fabric_note, care_note, image, gallery_json, is_sample_data
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
  `).run(
    p.id,
    p.slug,
    p.name,
    p.brand,
    p.category,
    p.style,
    p.price,
    p.compareAtPrice,
    JSON.stringify(p.sizes),
    JSON.stringify(p.colors),
    p.stock,
    p.isNewArrival ? 1 : 0,
    p.isTrending ? 1 : 0,
    p.offerBadge,
    p.description,
    p.fabricNote,
    p.careNote,
    p.image,
    JSON.stringify(p.gallery),
  );
  return findProductBySlugOrId(db, p.id);
}

export function updateProductById(db, id, patch) {
  db.prepare(
    "UPDATE products SET price = ?, compare_at_price = ?, offer_badge = ?, stock = ?, is_new_arrival = ?, is_trending = ?, is_sample_data = 0, updated_at = datetime('now') WHERE id = ?",
  ).run(
    patch.price,
    patch.compareAtPrice,
    patch.offerBadge,
    patch.stock,
    patch.isNewArrival ? 1 : 0,
    patch.isTrending ? 1 : 0,
    id,
  );
  return findProductBySlugOrId(db, id);
}

export function deleteProductById(db, id) {
  const result = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  return result.changes > 0;
}
