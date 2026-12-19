const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const db = require('./db');
const { buildSsrView } = require('./ssr');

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
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.json', '.xml', '.txt', '.svg', '.webmanifest']);

let seoRoutes = {};
try {
  seoRoutes = JSON.parse(fs.readFileSync(path.join(ROOT, 'seo-routes.json'), 'utf8'));
} catch {
  seoRoutes = {};
}

let cachedIndexHtml = null;
function getIndexTemplate() {
  if (!cachedIndexHtml) {
    cachedIndexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  }
  return cachedIndexHtml;
}

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseCookies(req) {
  const out = {};
  const raw = req.headers.cookie || '';
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

function getMediumFromReq(req, queryParams) {
  const qMed = queryParams.get('medium');
  if (qMed === 'hi' || qMed === 'en') return qMed;
  const cookies = parseCookies(req);
  return cookies.sl_medium === 'hi' ? 'hi' : 'en';
}

function injectSeoAndPayload(html, cleanPath, medium, queryMedium = null) {
  const meta = seoRoutes[cleanPath] || (cleanPath === '/' || cleanPath === '/index.html' ? seoRoutes['/'] : null);
  const ssr = buildSsrView(cleanPath, db, medium);
  let out = html;

  if (medium === 'hi') {
    out = out
      .replace('<html lang="en"', '<html lang="hi"')
      .replace(/(<meta property="og:locale" content=")[^"]*(" \/>)/, '$1hi_IN$2')
      .replace(/(<meta property="og:locale:alternate" content=")[^"]*(" \/>)/, '$1en_IN$2');
  }

  if (meta) {
    const activeMeta = medium === 'hi' && meta.hi ? { ...meta, ...meta.hi } : meta;
    const baseCleanPath = cleanPath === '/index.html' ? '/' : cleanPath;
    const baseUrl = `${SITE_URL}${baseCleanPath === '/' ? '/' : baseCleanPath}`;
    const canonicalUrl = queryMedium === 'hi' ? `${baseUrl}?medium=hi` : baseUrl;
    const safeTitle = escapeHtmlAttr(activeMeta.title);
    const safeDesc = escapeHtmlAttr(activeMeta.description);

    out = out
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
      .replace(/(<meta name="description" content=")[^"]*(" \/>)/, `$1${safeDesc}$2`)
      .replace(/(<link rel="canonical" href=")[^"]*(" \/>)/, `$1${escapeHtmlAttr(canonicalUrl)}$2`)
      .replace(/(<meta property="og:title" content=")[^"]*(" \/>)/, `$1${safeTitle}$2`)
      .replace(/(<meta property="og:description" content=")[^"]*(" \/>)/, `$1${safeDesc}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(" \/>)/, `$1${escapeHtmlAttr(canonicalUrl)}$2`)
      .replace(/(<meta name="twitter:title" content=")[^"]*(" \/>)/, `$1${safeTitle}$2`)
      .replace(/(<meta name="twitter:description" content=")[^"]*(" \/>)/, `$1${safeDesc}$2`);

    if (activeMeta.keywords) {
      out = out.replace(/(<meta name="keywords" content=")[^"]*(" \/>)/, `$1${escapeHtmlAttr(activeMeta.keywords)}$2`);
    }
    if (meta.noindex || ssr.status === 404) {
      out = out.replace(
        /(<meta name="robots" content=")[^"]*(" \/>)/,
        '$1noindex, follow$2'
      );
    } else {
      const hiUrl = `${baseUrl}?medium=hi`;
      const hreflangTags = [
        `<link rel="alternate" hreflang="en-IN" href="${escapeHtmlAttr(baseUrl)}" />`,
        `<link rel="alternate" hreflang="hi-IN" href="${escapeHtmlAttr(hiUrl)}" />`,
        `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(baseUrl)}" />`
      ].join('\n  ');
      out = out.replace('</head>', `  ${hreflangTags}\n</head>`);
    }
    if (activeMeta.ogImage) {
      const safeImg = escapeHtmlAttr(activeMeta.ogImage);
      out = out
        .replace(/(<meta name="twitter:card" content=")[^"]*(" \/>)/, '$1summary_large_image$2')
        .replace(/(<meta property="og:image" content=")[^"]*(" \/>)/, `$1${safeImg}$2`)
        .replace(/(<meta name="twitter:image" content=")[^"]*(" \/>)/, `$1${safeImg}$2`);
    }
  } else if (cleanPath === '/admin/seo') {
    out = out
      .replace(/<title>[\s\S]*?<\/title>/, '<title>SEO Admin &amp; SERP Inspector — School Learners</title>')
      .replace(/(<meta name="robots" content=")[^"]*(" \/>)/, '$1noindex, nofollow$2');
  } else if (ssr.status === 404) {
    out = out
      .replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found — School Learners</title>')
      .replace(/(<meta name="robots" content=")[^"]*(" \/>)/, '$1noindex, follow$2');
  }

  // Inject crawlable Server-Side Rendered HTML inside <main id="app">
  out = out.replace(
    /(<main id="app"[^>]*>)[\s\S]*?(<\/main>)/,
    `$1\n${ssr.html}\n  $2`
  );

  // Inject route-specific Schema.org JSON-LD (Breadcrumbs, FAQPage, Article)
  if (ssr.schemas && ssr.schemas.length) {
    const schemaTags = ssr.schemas
      .map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`)
      .join('\n  ');
    out = out.replace('</head>', `  ${schemaTags}\n</head>`);
  }

  // Embed initial route data directly in HTML so zero secondary loading spinner is needed
  const parts = cleanPath.split('/').filter(Boolean);
  let initialPayload = { medium, stats: db.getStatus() };
  if (parts[0] === 'class' && parts[1] && parts[2] && parts[3]) {
    const chapterData = db.getChapterPayload(parts[1], parts[2], parts[3], medium);
    if (chapterData) {
      initialPayload = {
        medium,
        type: 'chapter',
        key: `${medium}:${parts[1]}/${parts[2]}/${parts[3]}`,
        stats: db.getStatus(),
        data: chapterData
      };
    }
  } else {
    initialPayload = {
      medium,
      type: 'catalog',
      data: db.getCatalogPayload(medium)
    };
  }

  const safeJson = JSON.stringify(initialPayload).replace(/</g, '\\u003c');
  const scriptTag = `<script id="initialPayload" type="application/json">${safeJson}</script>\n</body>`;
  return {
    statusCode: ssr.status || 200,
    html: out.replace('</body>', scriptTag)
  };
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

function sendJson(req, res, statusCode, obj, cacheControl = 'no-cache') {
  const buf = Buffer.from(JSON.stringify(obj), 'utf8');
  sendCompressedOrRaw(
    req,
    res,
    statusCode,
    {
      'Content-Type': MIME_TYPES['.json'],
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': cacheControl
    },
    buf,
    '.json'
  );
}

function readJsonBody(req, limitBytes = 32768) {
  return new Promise((resolve, reject) => {
    let body = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      body += chunk.toString('utf8');
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function handleRequest(req, res) {
  await db.initDataStore();

  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const rawUrl = urlObj.pathname;
  const rawQuery = urlObj.search ? urlObj.search.slice(1) : '';
  const cleanPath = rawUrl === '/' ? '/' : rawUrl.replace(/\/+$/, '');
  const medium = getMediumFromReq(req, urlObj.searchParams);

  // Redirect legacy /notes URLs on English & Hindi chapters to /summary
  if (/^\/class\/[^/]+\/(english|hindi)\/[^/]+\/notes$/.test(cleanPath)) {
    const target = `${cleanPath.replace(/\/notes$/, '/summary')}${urlObj.search || ''}`;
    res.writeHead(301, { Location: target, 'Cache-Control': 'public, max-age=86400' });
    res.end();
    return;
  }

  // API Routes
  if (cleanPath === '/api/health') {
    return sendJson(req, res, 200, db.getStatus());
  }

  if (cleanPath === '/api/catalog') {
    return sendJson(req, res, 200, db.getCatalogPayload(medium), 'no-cache, must-revalidate');
  }

  if (cleanPath.startsWith('/api/chapter/')) {
    const segs = cleanPath.replace('/api/chapter/', '').split('/').filter(Boolean);
    if (segs.length === 3) {
      const payload = db.getChapterPayload(segs[0], segs[1], segs[2], medium);
      if (!payload) return sendJson(req, res, 404, { error: 'Chapter not found' });
      return sendJson(req, res, 200, payload, 'no-cache, must-revalidate');
    }
    return sendJson(req, res, 400, { error: 'Invalid chapter path' });
  }

  if (cleanPath === '/api/seo-routes') {
    return sendJson(
      req,
      res,
      200,
      { total: Object.keys(seoRoutes).length, routes: seoRoutes },
      'no-cache, must-revalidate'
    );
  }

  if (cleanPath === '/api/search') {
    const q = urlObj.searchParams.get('q') || '';
    const classId = urlObj.searchParams.get('classId') || 'all';
    const results = db.searchContent(q, classId, medium);
    return sendJson(req, res, 200, { results });
  }

  if (cleanPath === '/api/contact' && req.method === 'POST') {
    try {
      const data = await readJsonBody(req);
      const name = String(data.name || '').trim();
      const subject = String(data.subject || '').trim();
      const message = String(data.message || '').trim();
      if (!name || !subject || !message) {
        return sendJson(req, res, 400, { error: 'Name, subject, and message are required.' });
      }
      const saved = await db.saveContactMessage({ name, subject, message });
      return sendJson(req, res, 200, saved);
    } catch (err) {
      return sendJson(req, res, 400, { error: err.message });
    }
  }

  // Static Files
  const filePath = path.join(ROOT, cleanPath === '/' ? 'index.html' : cleanPath);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile() && cleanPath !== '/') {
      const ext = path.extname(filePath).toLowerCase();
      const isVersioned = /\bv=/.test(rawQuery);
      const isStaticImage = ext === '.jpg' || ext === '.jpeg' || ext === '.png' || ext === '.webp' || ext === '.svg';
      const cacheControl =
        ext === '.html'
          ? 'no-cache, must-revalidate'
          : isVersioned || isStaticImage
          ? 'public, max-age=604800, immutable'
          : 'no-cache, must-revalidate';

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

    if (path.extname(cleanPath) && cleanPath !== '/index.html') {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    try {
      const html = getIndexTemplate();
      const rendered = injectSeoAndPayload(html, cleanPath, medium, urlObj.searchParams.get('medium'));
      const out = Buffer.from(rendered.html, 'utf8');
      sendCompressedOrRaw(
        req,
        res,
        rendered.statusCode,
        {
          'Content-Type': MIME_TYPES['.html'],
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'no-cache, must-revalidate'
        },
        out,
        '.html'
      );
    } catch {
      res.writeHead(500);
      res.end('Server Error');
    }
  });
}

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch((err) => {
    console.error('Request error:', err);
    if (!res.headersSent) {
      res.writeHead(500);
      res.end('Internal Server Error');
    }
  });
});

db.initDataStore()
  .catch((err) => console.error('Initial data load warning:', err))
  .finally(() => {
    server.listen(PORT, '0.0.0.0', () => {
      console.log(`School Learners running on port ${PORT}`);
    });
  });
