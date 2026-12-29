import crypto from 'node:crypto';
import { CONFIG } from '../config/env.mjs';

/**
 * In-memory expiring session store for admin Bearer tokens.
 * Note: For multi-instance horizontal scaling, swap this Map for Redis or DB sessions.
 */
const sessions = new Map();

function safeCompare(a, b) {
  const bufA = Buffer.from(String(a), 'utf8');
  const bufB = Buffer.from(String(b), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminPassword(candidate) {
  if (!CONFIG.adminPassword) return false;
  return safeCompare(candidate, CONFIG.adminPassword);
}

export function issueAdminToken() {
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, { expiresAt: Date.now() + CONFIG.adminTokenTtlMs });
  return token;
}

export function isAuthorizedAdmin(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return false;
  const token = auth.slice(7).trim();
  const session = sessions.get(token);
  if (!session) return false;
  if (Date.now() > session.expiresAt) {
    sessions.delete(token);
    return false;
  }
  return true;
}

export function revokeAdminToken(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) {
    sessions.delete(auth.slice(7).trim());
  }
}
