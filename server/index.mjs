import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { CONFIG } from './config/env.mjs';
import { getDatabase } from './config/database.mjs';
import { routeApiRequest } from './routes/apiRouter.mjs';
import { getCorsHeaders, getSecurityHeaders } from './middleware/security.mjs';
import { sendJson } from './middleware/http.mjs';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
};

function serveStaticFile(req, res, pathname) {
  if (!fs.existsSync(CONFIG.paths.distDir)) {
    return sendJson(req, res, 404, {
      error: 'Frontend dist/ not built yet. Run npm run build.',
    });
  }

  let decodedPath = '/';
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    decodedPath = pathname;
  }

  const safePath = path.normalize(decodedPath).replace(/^(\.\.(\/|\\|$))+/, '');
  let filePath;

  // Serve freshly uploaded admin images straight from public/media/uploads/ without rebuilding dist/
  if (
    safePath.startsWith(`${path.sep}media${path.sep}uploads${path.sep}`) ||
    safePath.startsWith(`media${path.sep}uploads${path.sep}`)
  ) {
    const fileName = path.basename(safePath);
    const candidate = path.join(CONFIG.paths.uploadsDir, fileName);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      filePath = candidate;
    }
  }

  if (!filePath) {
    filePath = path.join(CONFIG.paths.distDir, safePath === '/' ? 'index.html' : safePath);
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(CONFIG.paths.distDir, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const stat = fs.statSync(filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const baseHeaders = {
    'Content-Type': contentType,
    ...getSecurityHeaders(),
  };

  // HTTP Range support for smooth MP4 streaming
  const range = req.headers.range;
  if (ext === '.mp4' && range) {
    const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
    const start = Number.parseInt(startStr, 10);
    const end = endStr ? Number.parseInt(endStr, 10) : stat.size - 1;
    const chunkSize = end - start + 1;
    res.writeHead(206, {
      ...baseHeaders,
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    ...baseHeaders,
    'Content-Length': stat.size,
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const startTime = Date.now();
  const url = new URL(req.url || '/', `http://localhost:${CONFIG.port}`);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, { ...getSecurityHeaders(), ...getCorsHeaders(req) });
    return res.end();
  }

  const db = getDatabase();

  try {
    if (url.pathname.startsWith('/api/')) {
      return await routeApiRequest(req, res, db, url, startTime);
    }
    return serveStaticFile(req, res, url.pathname);
  } catch (err) {
    console.error('[OM Server Error]', err);
    return sendJson(
      req,
      res,
      500,
      { error: err instanceof Error ? err.message : 'Internal server error' },
      startTime,
    );
  }
});

// Initialize database connection & schema on boot
getDatabase();

server.listen(CONFIG.port, () => {
  console.log(
    `OM ENTERPRISES server running (${CONFIG.nodeEnv}) on http://localhost:${CONFIG.port} [db: ${CONFIG.dbProvider}]`,
  );
});
