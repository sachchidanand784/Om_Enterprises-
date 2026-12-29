const ALLOWED_SETTING_KEYS = [
  'store_name',
  'tagline',
  'owner_whatsapp',
  'phone',
  'address',
  'hours',
  'instagram_handle',
  'instagram_url',
];

export function getSettingsMap(db) {
  const rows = db.prepare('SELECT key, value FROM settings').all();
  const map = {};
  for (const r of rows) {
    map[r.key] = r.value;
  }
  return map;
}

export function upsertSettings(db, payload) {
  const stmt = db.prepare(`
    INSERT INTO settings (key, value, updated_at)
    VALUES (?, ?, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')
  `);
  for (const key of ALLOWED_SETTING_KEYS) {
    if (key in payload && typeof payload[key] === 'string') {
      stmt.run(key, payload[key].trim());
    }
  }
  return getSettingsMap(db);
}
