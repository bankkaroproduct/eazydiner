// Tests for the backend API layer and token handoff (LIVE builds). Runs the real code, cut from the engine source or
// from a built page, against a stubbed window, location, history, storage and fetch.
//   node --test tests/api.test.js                                  (engine source)
//   HUB_FILE=path/to/hub/index.html node --test tests/api.test.js  (the shipped file)
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const FILE = process.env.HUB_FILE ? path.resolve(process.env.HUB_FILE) : path.join(__dirname, '..', 'src', 'engine', 'app.js');
const raw = fs.readFileSync(FILE, 'utf8');
const js = FILE.endsWith('.html') ? [...raw.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1] : raw;
const a = js.indexOf('const API = BANK.api'), b = js.indexOf('/* ================= AUTH FLOW');
assert.ok(a > 0 && b > a, 'API section not found in ' + FILE);
const SEGMENT = js.slice(a, b);

const ORIGIN = 'https://idfc-staging.cashkaro.com';
const SID = 'S'.repeat(43);
const TOKEN = 'eyJhbGciOiJSUzI1NiJ9.test-token-payload.signature';

function harness({ hash = '', stored = null, waitMs = 40, replies = [], fields } = {}) {
  const calls = [], logs = [], listeners = new Set(), replaced = [], store = new Map(), local = new Map();
  if (stored != null) store.set('hub.entry-token', stored);
  const location = { hash, pathname: '/hub/', search: '', origin: ORIGIN, href: ORIGIN + '/hub/' + hash };
  const history = { state: null, replaceState(s, t, url) { replaced.push(url); location.hash = url.includes('#') ? url.slice(url.indexOf('#')) : ''; location.href = ORIGIN + url; } };
  const sessionStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
  const localStorage = { getItem: (k) => local.get(k) ?? null, setItem: (k, v) => local.set(k, String(v)), removeItem: (k) => local.delete(k) };
  const window = { addEventListener: (t, f) => t === 'message' && listeners.add(f), removeEventListener: (t, f) => listeners.delete(f) };
  const post = (data, { origin = ORIGIN, source = window } = {}) => [...listeners].forEach((f) => f({ data, origin, source }));
  const fetch = async (url, o) => {
    calls.push({ url, ...o, body: o.body });
    const [status, body] = replies.shift() || [404, { code: 'not_found' }];
    if (status === 0) throw new TypeError('network down');
    return { status, ok: status >= 200 && status < 300, json: async () => body };
  };
  const console = new Proxy({}, { get: () => (...args) => logs.push(args.map(String).join(' ')) });
  const S = { hist: [], sheet: null, screen: 'splash', ctx: {} };
  const BANK = { api: '/ck-idfc/api', tokenFrom: { waitMs }, fields, short: 'BANK', bank: 'The Bank', product: 'Rewards', palette: { ax: '#000' }, currency: { key: 'rp' } };
  const screens = [];
  const go = (s, ctx) => { S.screen = s; S.ctx = ctx || {}; screens.push(s); };
  const env = {
    BANK, S, window, location, history, sessionStorage, localStorage, fetch, console, setTimeout, clearTimeout, URLSearchParams,
    paint: () => screens.push(S.screen), clearT: () => {}, go, tab: (s) => go(s), toast: (m) => logs.push('toast ' + m),
    ALL: () => [], CARDS: [{ id: 'wealth', n: 'Wealth' }], PHASES: null, PH_DEF: {}, fmtD: () => '', fmtN: String, money: String,
    esc: String, unit: () => ({ unit: 'pts' }), ANCHORS: {}, USERS: [],
  };
  const names = Object.keys(env);
  const mod = new Function(...names, SEGMENT + '\nreturn { API, noEntry, takeEntryToken, liveEntry, liveConsent, liveBrand, liveRow, liveActivity, LV, HANDOFF };')(...names.map((k) => env[k]));
  return { ...mod, env, S, calls, logs, replaced, store, local, location, post, screens, listeners };
}
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const sessionOk = (user = {}) => [200, { token: SID, expires_in: 3600, user: { consent_required: false, consent_withdrawn: false, consent_version: 'v1', ...user } }];

// ---------- token source priority ----------
test('a postMessage token wins over the fragment and the storage key', async () => {
  const h = harness({ hash: '#token=FRAGTOKEN', stored: 'STORETOKEN' });
  const p = h.takeEntryToken();
  h.post({ type: 'hub.entry-token', token: 'MSGTOKEN' });
  assert.equal(await p, 'MSGTOKEN');
});
test('the fragment wins over the storage key when no message arrives', async () => {
  const h = harness({ hash: '#token=FRAGTOKEN', stored: 'STORETOKEN' });
  assert.equal(await h.takeEntryToken(), 'FRAGTOKEN');
});
test('the storage key is used when there is no message and no fragment', async () => {
  const h = harness({ stored: 'STORETOKEN' });
  assert.equal(await h.takeEntryToken(), 'STORETOKEN');
});
test('no source at all resolves null after the wait', async () => {
  const h = harness();
  assert.equal(await h.takeEntryToken(), null);
  assert.equal(h.listeners.size, 0, 'message listener removed');
});
test('a message accepts a JSON string from the native bridge', async () => {
  const h = harness();
  const p = h.takeEntryToken();
  h.post(JSON.stringify({ type: 'hub.entry-token', token: 'MSGTOKEN' }), { origin: '' });
  assert.equal(await p, 'MSGTOKEN');
});
test('messages from another window, another origin or of another type are ignored', async () => {
  const h = harness({ hash: '#token=FRAGTOKEN' });
  const p = h.takeEntryToken();
  h.post({ type: 'hub.entry-token', token: 'FROMFRAME' }, { source: {} });
  h.post({ type: 'hub.entry-token', token: 'FROMEVIL' }, { origin: 'https://evil.example' });
  h.post({ type: 'something-else', token: 'WRONGTYPE' });
  h.post({ type: 'hub.entry-token', token: '' });
  assert.equal(await p, 'FRAGTOKEN');
});

// ---------- wipe on read ----------
test('the fragment is cleared with replaceState, with nothing left after the path', async () => {
  const h = harness({ hash: '#token=FRAGTOKEN' });
  await h.takeEntryToken();
  assert.deepEqual(h.replaced, ['/hub/']);
  assert.equal(h.location.hash, '');
  assert.ok(!h.location.href.includes('FRAGTOKEN'));
});
test('a token among other fragment values is still found and the whole fragment is cleared', async () => {
  const h = harness({ hash: '#from=app&token=FRAGTOKEN' });
  assert.equal(await h.takeEntryToken(), 'FRAGTOKEN');
  assert.equal(h.location.hash, '');
});
test('the storage key is removed on read even when another source wins', async () => {
  const h = harness({ hash: '#token=FRAGTOKEN', stored: 'STORETOKEN' });
  await h.takeEntryToken();
  assert.equal(h.store.size, 0);
});
test('a page without a token fragment does not touch history', async () => {
  const h = harness({ hash: '#section' });
  await h.takeEntryToken();
  assert.deepEqual(h.replaced, []);
});

// ---------- entry ----------
test('entry posts the token in the body once, keeps the session in memory only, and never logs either', async () => {
  const h = harness({ hash: '#token=' + TOKEN, replies: [sessionOk({ consent_required: true }), [200, {}], [200, { success: 1, data: [] }]] });
  await h.liveEntry();
  const entry = h.calls[0];
  assert.equal(entry.url, '/ck-idfc/api/entry/session');
  assert.equal(entry.method, 'POST');
  assert.equal(JSON.parse(entry.body).token, TOKEN);
  assert.equal(entry.credentials, 'omit');
  assert.equal(entry.headers.Authorization, undefined);
  assert.equal(h.calls.filter((c) => c.url.includes('/entry/session')).length, 1);
  for (const c of h.calls) assert.ok(!c.url.includes(TOKEN) && !c.url.includes(SID), 'nothing secret in a URL: ' + c.url);
  for (const c of h.calls.slice(1)) assert.equal(c.headers.Authorization, 'Bearer ' + SID);
  assert.ok(h.API.live);
  assert.equal(h.store.size + h.local.size, 0, 'nothing written to storage');
  const state = JSON.stringify({ S: h.S, LV: h.LV });
  assert.ok(!state.includes(TOKEN) && !state.includes(SID), 'neither token nor session id in app state');
  assert.ok(!h.logs.join('\n').includes(TOKEN) && !h.logs.join('\n').includes(SID));
  assert.equal(h.S.screen, 'first', 'consent required shows the welcome and consent screen');
});
test('consent withdrawn shows the withdrawn screen and loads nothing else', async () => {
  const h = harness({ hash: '#token=' + TOKEN, replies: [sessionOk({ consent_withdrawn: true })] });
  await h.liveEntry();
  assert.equal(h.S.screen, 'withdrawn');
  assert.equal(h.calls.length, 1);
});
test('no token at all shows the open-from-the-app screen without calling the API', async () => {
  const h = harness();
  await h.liveEntry();
  assert.equal(h.S.screen, 'noentry');
  assert.equal(h.calls.length, 0);
});

// ---------- 401 handling ----------
test('401 invalid_token on entry shows the open-from-the-app screen', async () => {
  const h = harness({ hash: '#token=' + TOKEN, replies: [[401, { code: 'invalid_token' }]] });
  await h.liveEntry();
  assert.equal(h.S.screen, 'noentry');
  assert.equal(h.S.ctx.err, false);
  assert.ok(!h.API.live);
});
test('401 session_expired on any later call drops the session and shows the same screen', async () => {
  const h = harness({ replies: [sessionOk(), [401, { code: 'session_expired' }], [200, {}]] });
  await h.API.session(TOKEN);
  await assert.rejects(h.API.me(), (e) => e.status === 401);
  assert.equal(h.S.screen, 'noentry');
  assert.ok(!h.API.live);
  await h.API.me().catch(() => {});
  assert.equal(h.calls[2].headers.Authorization, undefined, 'the dropped session is not sent again');
});
test('a 403 or a 500 does not end the session', async () => {
  const h = harness({ replies: [sessionOk(), [403, { code: 'consent_required' }], [500, { code: 'internal' }]] });
  await h.API.session(TOKEN);
  await assert.rejects(h.API.activity(), (e) => e.code === 'consent_required');
  await assert.rejects(h.API.me(), (e) => e.status === 500);
  assert.ok(h.API.live);
  assert.notEqual(h.S.screen, 'noentry');
});
test('a backend or network failure on entry shows the could-not-open screen, not the token screen', async () => {
  for (const reply of [[502, { code: 'upstream_error' }], [0]]) {
    const h = harness({ hash: '#token=' + TOKEN, replies: [reply] });
    await h.liveEntry();
    assert.equal(h.S.screen, 'noentry');
    assert.equal(h.S.ctx.err, true);
  }
});
test('the session token is not handed back to the caller of API.session', async () => {
  const h = harness({ replies: [sessionOk()] });
  const r = await h.API.session(TOKEN);
  assert.equal(r.token, undefined);
  assert.ok(h.API.live);
});
test('logout ends the session even if the call fails', async () => {
  const h = harness({ replies: [sessionOk(), [0]] });
  await h.API.session(TOKEN);
  await h.API.logout().catch(() => {});
  assert.ok(!h.API.live);
});

// ---------- API data is never trusted into markup ----------
const FIELDS = { offerName: ['name'], offerLogo: ['image_url'] };
test('with no logo field configured, no logo is taken from the API', () => {
  const h = harness();
  assert.equal(h.liveBrand({ id: 'brand-1', attributes: { name: 'Brand', image_url: 'https://cdn.example/a.png' } }), null, 'no name field either: dropped');
});
test('logo URLs are kept only as re-serialised https URLs, so quotes cannot break out of src', () => {
  const h = harness({ fields: FIELDS });
  const b = h.liveBrand({ id: 'brand-1', attributes: { name: 'Brand', image_url: 'https://cdn.example/a" onerror="alert(1)' } });
  assert.ok(b.img.startsWith('https://cdn.example/'));
  assert.ok(!/["'<> ]/.test(b.img), b.img);
  for (const bad of ['javascript:alert(1)', 'http://cdn.example/a.png', 'https://x" onerror="a', 'data:image/svg+xml,<svg onload=alert(1)>'])
    assert.equal(h.liveBrand({ id: 'b2', attributes: { name: 'B', image_url: bad } }).img, null, bad);
});
test('offer ids that could break an inline handler are dropped', () => {
  const h = harness({ fields: FIELDS });
  for (const id of ["a');alert(1);//", 'a b', '<x>', '', 'x'.repeat(65)]) assert.equal(h.liveBrand({ id, attributes: { name: 'B' } }), null, id);
  assert.ok(h.liveBrand({ id: 'amazon-in_2', attributes: { name: 'B' } }));
});
test('order rows are opened by a key the page assigns, not by an id from the API', async () => {
  const h = harness({ replies: [sessionOk(), [200, { data: [{ id: "x');alert(1);//", attributes: { order_id: "y');//" }, points: 10, programme_status: 'PENDING' }] }]] });
  await h.API.session(TOKEN);
  await h.liveActivity(1);
  assert.equal(h.LV.rows[0].key, 'r0');
});
test('a status the programme does not know is not shown as pending', () => {
  const h = harness();
  assert.equal(h.liveRow({ id: 'o1', attributes: {}, points: 5, programme_status: 'DECLINED' }).st, 'OTHER');
  assert.equal(h.liveRow({ id: 'o1', attributes: {}, points: 5, programme_status: 'CREDITED' }).st, 'CREDITED');
});
test('a blocked account sees the blocked screen, not home', async () => {
  const h = harness({ hash: '#token=' + TOKEN, replies: [sessionOk(), [200, { status: 'BLOCKED' }], [200, { data: [] }]] });
  await h.liveEntry();
  assert.equal(h.S.screen, 'blocked');
});
test('a blocked answer on activity is not covered by the home screen', async () => {
  const h = harness({ hash: '#token=' + TOKEN, replies: [sessionOk(), [200, {}], [200, { data: [] }], [403, { code: 'blocked' }]] });
  await h.liveEntry();
  assert.equal(h.S.screen, 'blocked');
});
