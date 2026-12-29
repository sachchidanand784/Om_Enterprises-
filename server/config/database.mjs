import { CONFIG } from '../config/env.mjs';
import { getSqliteDb } from '../db/sqlite.mjs';

/**
 * Centralized database connector.
 * Currently uses zero-config SQLite persisted on disk.
 * When migrating to a live production database (PostgreSQL / MySQL / Supabase),
 * swap the provider branch here while keeping models and controllers unchanged.
 */
export function getDatabase() {
  switch (CONFIG.dbProvider) {
    case 'sqlite':
      return getSqliteDb();
    default:
      throw new Error(
        `Database provider "${CONFIG.dbProvider}" is not yet installed. ` +
          'Keep DATABASE_PROVIDER=sqlite or wire your driver in server/config/database.mjs.',
      );
  }
}

export function getDatabaseStatus() {
  return {
    provider: CONFIG.dbProvider,
    remoteUrlConfigured: Boolean(CONFIG.databaseUrl),
  };
}
