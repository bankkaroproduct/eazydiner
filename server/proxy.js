'use strict';
// Browser-facing routes onto the Great.Cards Partner API.
//   /api/cards/<path>  ->  <base>/cardgenius/<path>     partner-token only (cards are not user-scoped)
//   /api/loans/<path>  ->  <base>/<path>                partner-token + the user's Authorization token (from AutoAuth)
//   /api/greatcards/health -> <base>/health
// The partner secret and partner-token stay on the server. Incoming cookies are dropped.

const FORWARD_HEADERS = ['content-type', 'accept', 'accept-language'];
const MAX_BODY = 1024 * 1024; // 1 MB
const BLOCKED_LOAN_PATHS = new Set(['token']); // /token is server-only

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(Object.assign(new Error('body too large'), { status: 413 })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(chunks.length ? Buffer.concat(chunks) : undefined));
    req.on('error', reject);
  });
}

// '/a/%2e%2e/b' -> 'a/b' : decode, drop empty and dot segments, re-encode
function cleanPath(rest) {
  return rest.split('/').map(decodeURIComponent).filter((s) => s && s !== '.' && s !== '..').map(encodeURIComponent).join('/');
}

function createApiHandler(gc, { initBundleTtlMs = 6 * 3600e3, now = Date.now } = {}) {
  let bundle = null; // { at, status, type, body }

  async function forward(req, res, label, upstreamPath, { passAuth = false } = {}) {
    const search = new URL(req.url, 'http://local').search;
    const headers = {};
    for (const h of FORWARD_HEADERS) if (req.headers[h]) headers[h] = req.headers[h];
    if (passAuth && req.headers.authorization) headers.authorization = req.headers.authorization;

    let body;
    try { body = ['GET', 'HEAD'].includes(req.method) ? undefined : await readBody(req); }
    catch (e) { return send(res, e.status || 400, { error: 'bad_request', message: e.message }); }

    let up;
    try { up = await gc.request(req.method, upstreamPath + search, { headers, body }); }
    catch (e) {
      const timedOut = e.name === 'TimeoutError';
      const code = e.code === 'token_failed' ? 'partner_token_failed' : timedOut ? 'upstream_timeout' : 'upstream_unreachable';
      console.error(`[api:${label}] ${req.method} ${upstreamPath} -> ${code}: ${e.message}`);
      return send(res, e.code === 'token_failed' ? 502 : timedOut ? 504 : 502, { error: code });
    }
    const out = Buffer.from(await up.arrayBuffer());
    const type = up.headers.get('content-type') || 'application/octet-stream';
    console.log(`[api:${label}] ${req.method} ${upstreamPath} -> ${up.status}`);
    res.writeHead(up.status, { 'content-type': type, 'cache-control': 'no-store' });
    res.end(out);
    return { status: up.status, type, body: out };
  }

  async function initBundle(req, res) {
    if (bundle && now() - bundle.at < initBundleTtlMs) {
      res.writeHead(bundle.status, { 'content-type': bundle.type, 'cache-control': 'no-store', 'x-cache': 'hit' });
      return res.end(bundle.body);
    }
    const r = await forward(req, res, 'cards', '/cardgenius/init-bundle');
    if (r && r.status === 200) bundle = { at: now(), ...r };
  }

  async function warm() {
    if (!gc.configured) return;
    try {
      const r = await gc.request('GET', '/cardgenius/init-bundle', { headers: { accept: 'application/json' } });
      const out = Buffer.from(await r.arrayBuffer());
      if (r.status === 200) bundle = { at: now(), status: 200, type: r.headers.get('content-type') || 'application/json', body: out };
      console.log(`[api:cards] init-bundle warm -> ${r.status}`);
    } catch (e) { console.error(`[api:cards] init-bundle warm failed: ${e.message}`); }
  }

  async function handle(req, res, pathname) {
    if (pathname === '/api/greatcards/health') {
      try {
        const r = await gc.fetchImpl(`${gc.base}/health`, { signal: AbortSignal.timeout(gc.timeoutMs) });
        return send(res, r.ok ? 200 : 502, { upstream: r.status });
      } catch (e) { return send(res, 502, { error: 'upstream_unreachable' }); }
    }
    const m = pathname.match(/^\/api\/(cards|loans)(\/.*)?$/);
    if (!m) return false;
    const [, kind, rest = ''] = m;
    if (!gc.configured) {
      return send(res, 503, { error: 'greatcards_not_configured', hint: 'Set GREATCARDS_API_KEY in env/.env, then restart npm run dev.' });
    }
    let sub;
    try { sub = cleanPath(rest); } catch { return send(res, 400, { error: 'bad_path' }); }

    if (kind === 'cards') {
      if (sub === 'init-bundle' && req.method === 'GET') return initBundle(req, res);
      return forward(req, res, 'cards', `/cardgenius/${sub}`.replace(/\/$/, ''));
    }
    if (!sub || BLOCKED_LOAN_PATHS.has(sub.split('/')[0])) return send(res, 404, { error: 'not_found' });
    return forward(req, res, 'loans', `/${sub}`, { passAuth: true });
  }

  return { handle, warm, cleanPath };
}

module.exports = { createApiHandler, send, cleanPath };
