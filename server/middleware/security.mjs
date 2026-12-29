import { CONFIG } from '../config/env.mjs';

export function getSecurityHeaders() {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  };
}

export function getCorsHeaders(req) {
  const origin = req.headers.origin;
  const headers = {
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    Vary: 'Origin',
  };

  if (origin && (CONFIG.corsOrigins.includes('*') || CONFIG.corsOrigins.includes(origin))) {
    headers['Access-Control-Allow-Origin'] = origin;
  } else if (!CONFIG.isProduction && origin) {
    // Allow local dev origins cleanly without opening production
    if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      headers['Access-Control-Allow-Origin'] = origin;
    }
  }

  return headers;
}

export function logRequest(req, statusCode, durationMs) {
  if (req.url === '/api/health') return;
  const ts = new Date().toISOString();
  console.log(`[${ts}] ${req.method} ${req.url} -> ${statusCode} (${durationMs}ms)`);
}
