'use strict';
// Local dev server.
//   /                 -> host frames (the file to present)
//   /app              -> the Shop & Earn app on its own
//   /api/health              -> whether the Great.Cards key is set (never the key)
//   /api/greatcards/health   -> Great.Cards upstream uptime
//   /api/cards/*             -> Great.Cards /cardgenius/*  (partner-token added server-side)
//   /api/loans/*             -> Great.Cards loans          (partner-token + user's Authorization)
// Rebuilds on any change under src/ and live-reloads open tabs.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { loadEnv, config, ENV_FILE } = require('./config');
const { createApiHandler, send } = require('./proxy');
const { GreatCards } = require('./greatcards');
const { build } = require('./build');

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon' };
const ROUTES = { '/': 'EazyDiner_Host_Frames.html', '/app': 'EazyDiner_Shop_and_Earn_App.html' };
const RELOAD = '<script>(()=>{const e=new EventSource("/__reload");e.onmessage=()=>location.reload();})();</script>';

function createServer(cfg, { live = false, gc = new GreatCards(cfg.greatcards) } = {}) {
  const clients = new Set();
  const api = createApiHandler(gc, { initBundleTtlMs: cfg.greatcards.initBundleTtlMs });

  const server = http.createServer(async (req, res) => {
    const { pathname } = new URL(req.url, 'http://local');
    try {
      if (pathname === '/api/health') {
        return send(res, 200, { ok: true, greatcards: { env: cfg.greatcards.env, base: cfg.greatcards.base, configured: gc.configured } });
      }
      if (pathname.startsWith('/api/')) {
        if ((await api.handle(req, res, pathname)) === false) send(res, 404, { error: 'not_found' });
        return;
      }

      if (live && pathname === '/__reload') {
        res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive' });
        res.write(': connected\n\n'); clients.add(res); req.on('close', () => clients.delete(res));
        return;
      }

      if (!['GET', 'HEAD'].includes(req.method)) return send(res, 405, { error: 'method_not_allowed' });
      const rel = ROUTES[pathname] || decodeURIComponent(pathname).replace(/^\/+/, '');
      const file = path.resolve(cfg.dist, rel);
      if (!file.startsWith(cfg.dist + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found. Run `npm run build` if dist/ is empty.');
      }
      const ext = path.extname(file).toLowerCase();
      let body = fs.readFileSync(file);
      if (live && ext === '.html') {
        const html = body.toString('utf8'); const i = html.lastIndexOf('</body>');
        body = Buffer.from(i < 0 ? html + RELOAD : html.slice(0, i) + RELOAD + html.slice(i));
      }
      res.writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream', 'cache-control': 'no-store' });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch (e) {
      console.error(e);
      if (!res.headersSent) send(res, 500, { error: 'internal_error' });
    }
  });

  server.warm = () => api.warm();
  server.reloadClients = () => { for (const c of clients) c.write('data: reload\n\n'); };
  return server;
}

module.exports = { createServer };

if (require.main === module) {
  loadEnv();
  const cfg = config();
  const first = build(cfg.partner);
  console.log(first.out);
  if (!first.ok) console.error('\nInitial build failed; serving whatever is in dist/.');

  const server = createServer(cfg, { live: true });
  server.listen(cfg.port, cfg.host, () => {
    const base = `http://${cfg.host === '0.0.0.0' ? 'localhost' : cfg.host}:${cfg.port}`;
    console.log(`\nEazyDiner Shop & Earn dev server`);
    console.log(`  Host frames : ${base}/`);
    console.log(`  App only    : ${base}/app`);
    console.log(`  API health  : ${base}/api/health`);
    console.log(`  Env file    : ${fs.existsSync(ENV_FILE) ? ENV_FILE : ENV_FILE + ' (missing — copy env/.env.example)'}`);
    console.log(`  Great.Cards : ${cfg.greatcards.env.toUpperCase()} ${cfg.greatcards.base} — ${cfg.greatcards.apiKey ? 'key set' : 'GREATCARDS_API_KEY not set'}`);
    server.warm();
    console.log('\nWatching src/ — edits rebuild and reload the browser.');
  });

  let timer = null;
  fs.watch(cfg.src, { recursive: true }, (_e, f) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const r = build(cfg.partner);
      if (r.ok) { console.log(`[build] ${f} changed — rebuilt in ${r.ms} ms`); server.reloadClients(); }
      else console.error(`[build] FAILED after ${f} changed:\n${r.out}`);
    }, 150);
  });
}
