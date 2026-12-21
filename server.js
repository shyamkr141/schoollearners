const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const db = require('./db');
const { buildSsrView } = require('./ssr');
const {
  INDEXNOW_KEY,
  buildMcpServerCard,
  handleMcpRpcRequest,
  buildLlmsTxt,
  renderMarkdownView,
  buildRssFeedXml,
  submitUrlsToIndexNow
} = require('./ai-ready');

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
  '.md': 'text/markdown; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.json', '.xml', '.txt', '.md', '.svg', '.webmanifest']);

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

function trimMeta(str, max = 158) {
  const clean = String(str || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).trimEnd() + '…';
}

const rateHits = new Map();
function parseValidatedImageDataUrl(raw) {
  if (!raw) return null;
  const str = String(raw).trim();
  const m = str.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/i);
  if (!m) throw new Error('Invalid image format. Please upload a JPEG, PNG, or WebP photo.');
  const mime = m[1].toLowerCase();
  const buf = Buffer.from(m[2], 'base64');
  if (!buf.length || buf.length > 750 * 1024) {
    throw new Error('Photo must be under 750 KB.');
  }
  const isJpeg = mime === 'image/jpeg' && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isPng = mime === 'image/png' && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  const isWebp =
    mime === 'image/webp' &&
    buf.slice(0, 4).toString('ascii') === 'RIFF' &&
    buf.slice(8, 12).toString('ascii') === 'WEBP';
  if (!isJpeg && !isPng && !isWebp) {
    throw new Error('Invalid image data.');
  }
  return { buffer: buf, mime };
}

function allowWriteRequest(req, maxPerMin = 15) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'anon').split(',')[0].trim();
  const now = Date.now();
  const rec = rateHits.get(ip) || [];
  const recent = rec.filter((t) => now - t < 60000);
  if (recent.length >= maxPerMin) {
    rateHits.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateHits.set(ip, recent);
  return true;
}

function injectSeoAndPayload(html, cleanPath, medium, queryMedium = null) {
  let meta = seoRoutes[cleanPath] || (cleanPath === '/' || cleanPath === '/index.html' ? seoRoutes['/'] : null);
  const doubtDetailMatch = cleanPath.match(/^\/doubts\/([^/]+)$/);
  const matchedDoubt = doubtDetailMatch ? db.getDoubtByIdOrSlug(doubtDetailMatch[1]) : null;
  if (matchedDoubt) {
    const scopeLabel = [matchedDoubt.className, matchedDoubt.subjectName].filter(Boolean).join(' ') || 'CBSE Class 6–10';
    meta = {
      title: trimMeta(`${matchedDoubt.title} | ${scopeLabel} Q&A`, 64),
      description: trimMeta(
        matchedDoubt.acceptedAnswer?.answerText ||
          matchedDoubt.details ||
          `Student doubt & verified answer for ${scopeLabel}: ${matchedDoubt.title}`,
        158
      ),
      keywords: `${matchedDoubt.title}, ${scopeLabel} Doubt, NCERT Q&A, School Learners`,
      ogImage: matchedDoubt.imageUrl ? `${SITE_URL}${matchedDoubt.imageUrl}` : `${SITE_URL}/images/og-banner.jpg`
    };
  }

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

  // Inject unified Schema.org JSON-LD (@graph combining Organization, WebSite, and route schemas)
  if (ssr.schemas && ssr.schemas.length) {
    const ldMatch = out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    let baseGraph = [];
    if (ldMatch) {
      try {
        const parsedBase = JSON.parse(ldMatch[1]);
        baseGraph = Array.isArray(parsedBase['@graph']) ? parsedBase['@graph'] : [parsedBase];
      } catch {
        baseGraph = [];
      }
    }
    const routeNodes = [];
    for (const s of ssr.schemas) {
      if (s && Array.isArray(s['@graph'])) routeNodes.push(...s['@graph']);
      else if (s) routeNodes.push(s);
    }
    const unified = {
      '@context': 'https://schema.org',
      '@graph': [...baseGraph, ...routeNodes]
    };
    const unifiedTag = `<script type="application/ld+json">${JSON.stringify(unified).replace(/</g, '\\u003c')}</script>`;
    if (ldMatch) {
      out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => unifiedTag);
    } else {
      out = out.replace('</head>', `  ${unifiedTag}\n</head>`);
    }
  }

  // Embed initial route data directly in HTML so zero secondary loading spinner is needed
  const parts = cleanPath.split('/').filter(Boolean);
  let initialPayload = { medium, stats: db.getStatus() };
  if (cleanPath === '/doubts') {
    initialPayload = {
      medium,
      type: 'doubts',
      doubts: db.getDoubts({ limit: 120 }),
      data: db.getCatalogPayload(medium)
    };
  } else if (matchedDoubt) {
    initialPayload = {
      medium,
      type: 'doubt-detail',
      doubt: matchedDoubt,
      data: db.getCatalogPayload(medium)
    };
  } else if (parts[0] === 'class' && parts[1] && parts[2] && parts[3]) {
    const chapterData = db.getChapterPayload(parts[1], parts[2], parts[3], medium);
    if (chapterData) {
      initialPayload = {
        medium,
        type: 'chapter',
        key: `${medium}:${parts[1]}/${parts[2]}/${parts[3]}`,
        stats: db.getStatus(),
        data: chapterData,
        chapterDoubts: db.getDoubts({ classId: parts[1], subjectId: parts[2], chapterId: parts[3] })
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

  const reqHost = String(req.headers.host || '').toLowerCase();
  if (reqHost.startsWith('www.')) {
    const cleanHost = reqHost.replace(/^www\./, '');
    res.writeHead(301, {
      Location: `https://${cleanHost}${req.url || '/'}`,
      'Cache-Control': 'public, max-age=86400'
    });
    res.end();
    return;
  }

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

  // Agent & AI Readiness Endpoints (SEP-1649 MCP Server Card, MCP JSON-RPC, llms.txt, Markdown negotiation)
  if ((cleanPath === '/.well-known/mcp/server-card.json' || cleanPath === '/.well-known/mcp.json') && (req.method === 'GET' || req.method === 'HEAD')) {
    return sendJson(req, res, 200, buildMcpServerCard(), 'public, max-age=3600');
  }

  if (cleanPath === '/mcp') {
    if (req.method === 'GET') {
      return sendJson(req, res, 200, buildMcpServerCard(), 'no-cache');
    }
    if (req.method === 'POST') {
      try {
        const rpc = await readJsonBody(req);
        const rpcOut = handleMcpRpcRequest(rpc, db);
        return sendJson(req, res, rpcOut.statusCode, rpcOut.payload, 'no-store');
      } catch (err) {
        return sendJson(req, res, 400, {
          jsonrpc: '2.0',
          id: null,
          error: { code: -32700, message: err.message || 'Parse error' }
        });
      }
    }
  }

  if (cleanPath === `/${INDEXNOW_KEY}.txt`) {
    const buf = Buffer.from(INDEXNOW_KEY, 'utf8');
    return sendCompressedOrRaw(
      req,
      res,
      200,
      {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=86400'
      },
      buf,
      '.txt'
    );
  }

  if (cleanPath === '/feed.xml' || cleanPath === '/rss.xml') {
    const rss = buildRssFeedXml(db);
    const buf = Buffer.from(rss, 'utf8');
    return sendCompressedOrRaw(
      req,
      res,
      200,
      {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-cache, must-revalidate'
      },
      buf,
      '.xml'
    );
  }

  if (cleanPath === '/api/indexnow/ping' && req.method === 'POST') {
    if (!allowWriteRequest(req, 3)) {
      return sendJson(req, res, 429, { error: 'IndexNow ping rate-limited. Please wait a minute before retrying.' });
    }
    try {
      const staticUrls = Object.keys(seoRoutes)
        .filter((p) => !seoRoutes[p]?.noindex)
        .map((p) => `${SITE_URL}${p === '/' ? '/' : p}`);
      const doubtUrls = db.getDynamicDoubtSitemapEntries().map((e) => `${SITE_URL}${e.loc}`);
      const result = await submitUrlsToIndexNow([...staticUrls, ...doubtUrls]);
      return sendJson(req, res, result.ok ? 200 : 502, result);
    } catch (err) {
      return sendJson(req, res, 500, { ok: false, error: err.message });
    }
  }

  if (cleanPath === '/llms.txt' || cleanPath === '/llms-full.txt') {
    const txt = buildLlmsTxt(db);
    const buf = Buffer.from(txt, 'utf8');
    return sendCompressedOrRaw(
      req,
      res,
      200,
      {
        'Content-Type': MIME_TYPES['.md'],
        'X-Content-Type-Options': 'nosniff',
        'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
        'Cache-Control': 'no-cache, must-revalidate'
      },
      buf,
      '.md'
    );
  }

  if (cleanPath === '/sitemap.xml') {
    let baseXml = '';
    try {
      baseXml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
    } catch {
      baseXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n</urlset>';
    }
    const entries = db.getDynamicDoubtSitemapEntries();
    if (entries.length) {
      const extraXml = entries
        .filter((e) => !baseXml.includes(`${SITE_URL}${e.loc}<`))
        .map(
          (e) =>
            `  <url>\n    <loc>${SITE_URL}${escapeHtmlAttr(e.loc)}</loc>\n    <lastmod>${escapeHtmlAttr(e.lastmod)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>`
        )
        .join('\n');
      if (extraXml) {
        baseXml = baseXml.replace('</urlset>', `${extraXml}\n</urlset>`);
      }
    }
    const buf = Buffer.from(baseXml, 'utf8');
    return sendCompressedOrRaw(
      req,
      res,
      200,
      {
        'Content-Type': MIME_TYPES['.xml'],
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-cache, must-revalidate'
      },
      buf,
      '.xml'
    );
  }

  const doubtImgMatch = cleanPath.match(/^\/doubts\/image\/(\d+)(?:\.[a-z0-9]+)?$/i);
  if (doubtImgMatch && (req.method === 'GET' || req.method === 'HEAD')) {
    const img = await db.getDoubtImage(doubtImgMatch[1]);
    if (!img || !img.buffer) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Image Not Found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': img.mime,
      'Content-Length': img.buffer.length,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=604800'
    });
    res.end(req.method === 'HEAD' ? undefined : img.buffer);
    return;
  }

  if (cleanPath === '/api/doubts' && req.method === 'GET') {
    const classId = urlObj.searchParams.get('classId') || '';
    const subjectId = urlObj.searchParams.get('subjectId') || '';
    const chapterId = urlObj.searchParams.get('chapterId') || '';
    const q = urlObj.searchParams.get('q') || '';
    return sendJson(req, res, 200, { doubts: db.getDoubts({ classId, subjectId, chapterId, q }) }, 'no-cache, must-revalidate');
  }

  if (cleanPath === '/api/doubts' && req.method === 'POST') {
    if (!allowWriteRequest(req, 12)) {
      return sendJson(req, res, 429, { error: 'Too many requests. Please wait a minute before asking another question.' });
    }
    try {
      const data = await readJsonBody(req, 1250000);
      const studentName = String(data.studentName || '').trim();
      let title = String(data.title || '').trim();
      const details = String(data.details || '').trim();
      const parsedImg = parseValidatedImageDataUrl(data.imageData);
      if (studentName.length < 2) {
        return sendJson(req, res, 400, { error: 'Please enter your name (at least 2 characters).' });
      }
      if (!parsedImg && title.length < 8) {
        return sendJson(req, res, 400, { error: 'Please write a clear question (at least 8 characters) or attach a photo.' });
      }
      if (parsedImg && title.length < 3) {
        title = data.medium === 'hi' ? 'फोटो से पूछा गया प्रश्न' : 'Question from uploaded photo';
      }
      const created = await db.createDoubt({
        studentName,
        title,
        details,
        classId: data.classId || null,
        subjectId: data.subjectId || null,
        chapterId: data.chapterId || null,
        medium: data.medium === 'hi' ? 'hi' : 'en',
        imageBuffer: parsedImg?.buffer || null,
        imageMime: parsedImg?.mime || null
      });
      if (String(req.headers.host || '').includes('schoollearners.in') && created?.slug) {
        submitUrlsToIndexNow([`${SITE_URL}/doubts/${created.slug}`, `${SITE_URL}/doubts`]).catch(() => {});
      }
      return sendJson(req, res, 201, { ok: true, doubt: created });
    } catch (err) {
      return sendJson(req, res, 400, { error: err.message });
    }
  }

  const doubtAnsMatch = cleanPath.match(/^\/api\/doubts\/([^/]+)\/answers$/);
  if (doubtAnsMatch && req.method === 'POST') {
    if (!allowWriteRequest(req, 20)) {
      return sendJson(req, res, 429, { error: 'Too many requests. Please wait a moment.' });
    }
    try {
      const data = await readJsonBody(req);
      const authorName = String(data.authorName || '').trim();
      const answerText = String(data.answerText || '').trim();
      if (authorName.length < 2) {
        return sendJson(req, res, 400, { error: 'Please enter your name.' });
      }
      if (answerText.length < 5) {
        return sendJson(req, res, 400, { error: 'Please write a helpful answer (at least 5 characters).' });
      }
      const updated = await db.addDoubtAnswer(doubtAnsMatch[1], {
        authorName,
        authorRole: data.authorRole === 'teacher' ? 'teacher' : 'student',
        answerText,
        isAccepted: Boolean(data.isAccepted)
      });
      if (!updated) return sendJson(req, res, 404, { error: 'Question not found.' });
      if (String(req.headers.host || '').includes('schoollearners.in') && updated?.slug) {
        submitUrlsToIndexNow([`${SITE_URL}/doubts/${updated.slug}`, `${SITE_URL}/doubts`]).catch(() => {});
      }
      return sendJson(req, res, 201, { ok: true, doubt: updated });
    } catch (err) {
      return sendJson(req, res, 400, { error: err.message });
    }
  }

  const doubtVoteMatch = cleanPath.match(/^\/api\/doubts\/([^/]+)\/upvote$/);
  if (doubtVoteMatch && req.method === 'POST') {
    if (!allowWriteRequest(req, 40)) {
      return sendJson(req, res, 429, { error: 'Too many votes in a short time.' });
    }
    const updated = await db.upvoteDoubt(doubtVoteMatch[1]);
    if (!updated) return sendJson(req, res, 404, { error: 'Question not found.' });
    return sendJson(req, res, 200, { ok: true, doubt: updated });
  }

  const doubtGetMatch = cleanPath.match(/^\/api\/doubts\/([^/]+)$/);
  if (doubtGetMatch && req.method === 'GET') {
    const found = db.getDoubtByIdOrSlug(doubtGetMatch[1]);
    if (!found) return sendJson(req, res, 404, { error: 'Question not found.' });
    return sendJson(req, res, 200, { doubt: found }, 'no-cache, must-revalidate');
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

    const mdRequested =
      urlObj.searchParams.get('format') === 'md' ||
      String(req.headers.accept || '').toLowerCase().includes('text/markdown');
    const mdHref = cleanPath === '/' ? '/?format=md' : `${cleanPath}?format=md`;
    const linkHeader = [
      '</llms.txt>; rel="alternate"; type="text/markdown"; title="llms.txt"',
      `<${mdHref}>; rel="alternate"; type="text/markdown"`,
      '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"'
    ].join(', ');

    if (mdRequested) {
      const mdRes = renderMarkdownView(cleanPath, db, medium);
      const mdBuf = Buffer.from(mdRes.markdown, 'utf8');
      const approxTokens = Math.max(1, Math.ceil(mdRes.markdown.length / 4));
      return sendCompressedOrRaw(
        req,
        res,
        mdRes.status,
        {
          'Content-Type': MIME_TYPES['.md'],
          'X-Content-Type-Options': 'nosniff',
          'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
          'Link': linkHeader,
          'Vary': 'Accept, Accept-Encoding',
          'x-markdown-tokens': String(approxTokens),
          'Cache-Control': 'no-cache, must-revalidate'
        },
        mdBuf,
        '.md'
      );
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
          'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
          'Link': linkHeader,
          'Vary': 'Accept, Accept-Encoding',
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
