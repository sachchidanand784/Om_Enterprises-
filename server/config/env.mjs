import fs from 'node:fs';
import path from 'node:path';

/**
 * Zero-dependency .env loader.
 * Does not overwrite variables already injected by the hosting platform.
 */
export function loadEnv(envFilePath = path.resolve(process.cwd(), '.env')) {
  if (!fs.existsSync(envFilePath)) return;
  const content = fs.readFileSync(envFilePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnv();

const isProduction = process.env.NODE_ENV === 'production';

const defaultCors = isProduction
  ? ''
  : 'http://localhost:5173,http://localhost:4000,http://127.0.0.1:5173,http://127.0.0.1:4000';

export const CONFIG = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction,
  port: Number(process.env.PORT || 4000),
  dbProvider: (process.env.DATABASE_PROVIDER || 'sqlite').toLowerCase(),
  dbPath: process.env.DB_PATH || './data/om-enterprises.db',
  databaseUrl: process.env.DATABASE_URL || '',
  adminPassword: process.env.ADMIN_PASSWORD || '',
  adminTokenTtlMs: Number(process.env.ADMIN_TOKEN_TTL_HOURS || 12) * 60 * 60 * 1000,
  corsOrigins: (process.env.CORS_ORIGINS ?? defaultCors)
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  whatsapp: {
    cloudToken: (process.env.WHATSAPP_CLOUD_TOKEN || '').trim(),
    phoneNumberId: (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim(),
    apiVersion: (process.env.WHATSAPP_API_VERSION || 'v21.0').trim(),
  },
  paths: {
    distDir: path.resolve(process.cwd(), 'dist'),
    uploadsDir: path.resolve(process.cwd(), 'public', 'media', 'uploads'),
  },
};

if (!CONFIG.adminPassword) {
  if (CONFIG.isProduction) {
    console.warn(
      '[SECURITY] ADMIN_PASSWORD is not set in production. Admin login is disabled until configured.',
    );
  } else {
    console.warn(
      '[DEV NOTICE] ADMIN_PASSWORD is not set in .env. Set ADMIN_PASSWORD in .env before deploying.',
    );
  }
}
