import { getCorsHeaders, getSecurityHeaders, logRequest } from './security.mjs';

export function sendJson(req, res, status, payload, startTime = Date.now()) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...getSecurityHeaders(),
    ...getCorsHeaders(req),
  });
  res.end(JSON.stringify(payload));
  logRequest(req, status, Date.now() - startTime);
}

export function readJsonBody(req, maxBytes = 12 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}
