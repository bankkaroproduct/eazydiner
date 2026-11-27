// Dev server + Great.Cards client: partner-token handled server-side, never leaked; routes map per the partner guide.
//   node --test tests/server.test.js
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('http');
const path = require('path');
const { createServer } = require('../server/index');
const { GreatCards, expiryFrom } = require('../server/greatcards');

const SECRET = 'PARTNER-SECRET';
const listen = (srv) => new Promise((r) => srv.listen(0, '127.0.0.1', () => r(`http://127.0.0.1:${srv.address().port}`)));

// Fake Great.Cards: /token issues tok-1, tok-2, ...; other paths echo what they received.
async function setup({ apiKey = SECRET, tokenReply, rejectFirstToken = false } = {}) {
  const seen = []; let issued = 0;
  const upstream = http.createServer((req, res) => {
    let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => {
      seen.push({ url: req.url, method: req.method, headers: req.headers, body: b });
      res.setHeader('content-type', 'application/json');
      if (req.url === '/partner/token') {
        if (JSON.parse(b)['x-api-key'] !== SECRET) { res.statusCode = 401; return res.end('{"status":"error","message":"Invalid partner secret"}'); }
        issued++;
        return res.end(JSON.stringify(tokenReply || { status: 'success', data: { jwttoken: `tok-${issued}` } }));
      }
      if (req.url === '/partner/health') return res.end('{"ok":true}');
      if (rejectFirstToken && req.headers['partner-token'] === 'tok-1') { res.statusCode = 401; return res.end('{}'); }
      res.end(JSON.stringify({ ok: true, url: req.url }));
    });
  });
  const up = await listen(upstream);
  const gcfg = { env: 'uat', base: up + '/partner', apiKey, timeoutMs: 2000, tokenTtlMs: 3000e3, initBundleTtlMs: 60e3 };
  const srv = createServer({ dist: path.resolve(__dirname, '..', 'dist'), greatcards: gcfg }, { gc: new GreatCards(gcfg) });
  const base = await listen(srv);
  const calls = () => seen.filter((s) => s.url !== '/partner/token');
  return { base, seen, calls, tokens: () => seen.filter((s) => s.url === '/partner/token').length, close: () => { srv.close(); upstream.close(); } };
}

test('cards: exchanges secret for partner-token, maps to /cardgenius, drops browser credentials', async () => {
  const t = await setup();
  try {
    const r = await fetch(`${t.base}/api/cards/eligibility?x=1`, {
      method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer browser', cookie: 'a=b' },
      body: '{"alias":"some-card","pincode":"110001","inhandIncome":50000,"empStatus":"salaried"}',
    });
    assert.equal(r.status, 200);
    const tokenCall = t.seen.find((s) => s.url === '/partner/token');
    assert.deepEqual(JSON.parse(tokenCall.body), { 'x-api-key': SECRET });
    const c = t.calls()[0];
    assert.equal(c.url, '/partner/cardgenius/eligibility?x=1');
    assert.equal(c.headers['partner-token'], 'tok-1');
    assert.equal(c.headers.authorization, undefined);
    assert.equal(c.headers.cookie, undefined);
    const text = JSON.stringify(await r.json()) + (await (await fetch(`${t.base}/api/health`)).text());
    assert.ok(!text.includes(SECRET) && !text.includes('tok-1'));
  } finally { t.close(); }
});

test('partner-token is cached across calls', async () => {
  const t = await setup();
  try {
    await fetch(`${t.base}/api/cards/cards`);
    await fetch(`${t.base}/api/cards/cards/some-alias`);
    assert.equal(t.tokens(), 1);
    assert.deepEqual(t.calls().map((c) => c.url), ['/partner/cardgenius/cards', '/partner/cardgenius/cards/some-alias']);
  } finally { t.close(); }
});

test('a 401 refreshes the token once and retries', async () => {
  const t = await setup({ rejectFirstToken: true });
  try {
    const r = await fetch(`${t.base}/api/cards/cards`);
    assert.equal(r.status, 200);
    assert.equal(t.tokens(), 2);
    assert.equal(t.calls().at(-1).headers['partner-token'], 'tok-2');
  } finally { t.close(); }
});

test('init-bundle is cached', async () => {
  const t = await setup();
  try {
    await fetch(`${t.base}/api/cards/init-bundle`);
    const r = await fetch(`${t.base}/api/cards/init-bundle`);
    assert.equal(r.headers.get('x-cache'), 'hit');
    assert.equal(t.calls().length, 1);
  } finally { t.close(); }
});

test('loans: forwards the user Authorization token with the partner-token; /token is not reachable', async () => {
  const t = await setup();
  try {
    await fetch(`${t.base}/api/loans/offers`, { headers: { authorization: 'user-token' } });
    const c = t.calls()[0];
    assert.equal(c.url, '/partner/offers');
    assert.equal(c.headers.authorization, 'user-token');
    assert.equal(c.headers['partner-token'], 'tok-1');
    assert.equal((await fetch(`${t.base}/api/loans/token`, { method: 'POST' })).status, 404);
  } finally { t.close(); }
});

test('wrong secret -> 502 partner_token_failed, upstream message not leaked as a token', async () => {
  const t = await setup({ apiKey: 'wrong' });
  try {
    const r = await fetch(`${t.base}/api/cards/cards`);
    assert.equal(r.status, 502);
    assert.equal((await r.json()).error, 'partner_token_failed');
    assert.equal(t.calls().length, 0);
  } finally { t.close(); }
});

test('missing key -> 503 and nothing is called', async () => {
  const t = await setup({ apiKey: '' });
  try {
    const r = await fetch(`${t.base}/api/loans/offers`);
    assert.equal(r.status, 503);
    assert.equal((await r.json()).error, 'greatcards_not_configured');
    assert.equal(t.seen.length, 0);
  } finally { t.close(); }
});

test('encoded dot segments cannot climb out of /cardgenius', async () => {
  const t = await setup();
  try {
    const { port } = new URL(t.base);
    await new Promise((r) => http.get({ host: '127.0.0.1', port, path: '/api/cards/%2e%2e/token' }, (res) => { res.resume(); res.on('end', r); }));
    assert.ok(t.calls().every((c) => c.url.startsWith('/partner/cardgenius/')), JSON.stringify(t.calls().map((c) => c.url)));
  } finally { t.close(); }
});

test('upstream health passthrough', async () => {
  const t = await setup();
  try { assert.equal((await fetch(`${t.base}/api/greatcards/health`)).status, 200); } finally { t.close(); }
});

test('static files cannot escape dist/', async () => {
  const t = await setup();
  try { assert.equal((await fetch(`${t.base}/..%2fenv%2f.env.example`)).status, 404); } finally { t.close(); }
});

test('token expiry parsing', () => {
  const now = 1_000_000_000_000;
  assert.equal(expiryFrom({ data: { expires_in: 600 } }, now, 5), now + 600e3);
  assert.equal(expiryFrom({ expiresAt: (now + 7200e3) / 1000 }, now, 5), now + 7200e3);
  assert.equal(expiryFrom({}, now, 5), now + 5);
});

test('GreatCards client reads common token field names', async () => {
  for (const reply of [{ token: 'a' }, { data: { 'partner-token': 'a' } }, { access_token: 'a' }]) {
    const gc = new GreatCards({ base: 'http://x', apiKey: 'k', fetchImpl: async () => ({ ok: true, status: 200, json: async () => reply }) });
    assert.equal(await gc.token(), 'a');
  }
});
