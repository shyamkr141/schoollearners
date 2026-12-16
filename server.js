const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PORT = process.env.PORT || 4173;
const ROOT = __dirname;
const SITE_URL = 'https://schoollearners.in';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.json', '.xml', '.txt', '.svg', '.webmanifest']);

let seoRoutes = {};
try {
  seoRoutes = JSON.parse(fs.readFileSync(path.join(ROOT, 'seo-routes.json'), 'utf8'));
} catch {
  seoRoutes = {};
}

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectSeoMeta(html, cleanPath) {
  const meta = seoRoutes[cleanPath] || seoRoutes['/'];
  if (!meta) return html;
  const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(" \/>)/, `$1${safeDesc}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(" \/>)/, `$1${escapeHtmlAttr(canonicalUrl)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(" \/>)/, `$1${safeTitle}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(" \/>)/, `$1${safeDesc}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(" \/>)/, `$1${escapeHtmlAttr(canonicalUrl)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(" \/>)/, `$1${safeTitle}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(" \/>)/, `$1${escapeHtmlAttr(safeDesc)}$2`);
}

function sendCompressedOrRaw(req, res, statusCode, headers, buffer, ext) {
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (COMPRESSIBLE_EXTS.has(ext) && /\bgzip\b/i.test(acceptEncoding) && buffer.length > 512) {
    zlib.gzip(buffer, (err, gz) => {
      if (err) {
        res.writeHead(statusCode, headers);
        res.end(buffer);
        return;
      }
      res.writeHead(statusCode, {
        ...headers,
        'Content-Encoding': 'gzip',
        Vary: 'Accept-Encoding'
      });
      res.end(gz);
    });
    return;
  }
  res.writeHead(statusCode, headers);
  res.end(buffer);
}

const server = http.createServer((req, res) => {
  const [rawUrl, rawQuery = ''] = (req.url || '/').split('?');
  const cleanPath = rawUrl === '/' ? '/' : rawUrl.replace(/\/+$/, '');
  const filePath = path.join(ROOT, cleanPath === '/' ? 'index.html' : cleanPath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      const isVersioned = /\bv=/.test(rawQuery);
      const cacheControl =
        ext === '.html'
          ? 'no-cache, must-revalidate'
          : isVersioned
          ? 'public, max-age=604800, immutable'
          : ext === '.js' || ext === '.css'
          ? 'public, max-age=3600'
          : 'public, max-age=3600';

      fs.readFile(filePath, (readErr, buf) => {
        if (readErr) {
          res.writeHead(500);
          res.end('Server Error');
          return;
        }
        sendCompressedOrRaw(
          req,
          res,
          200,
          {
            'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': cacheControl
          },
          buf,
          ext
        );
      });
      return;
    }

    if (path.extname(cleanPath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    fs.readFile(path.join(ROOT, 'index.html'), 'utf8', (readErr, html) => {
      if (readErr) {
        res.writeHead(500);
        res.end('Server Error');
        return;
      }
      const out = Buffer.from(injectSeoMeta(html, cleanPath), 'utf8');
      sendCompressedOrRaw(
        req,
        res,
        200,
        {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'no-cache, must-revalidate'
        },
        out,
        '.html'
      );
    });
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`School Learners running on port ${PORT}`);
});
