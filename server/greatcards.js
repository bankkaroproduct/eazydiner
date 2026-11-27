'use strict';
// Great.Cards Partner API client (server-only).
// POST /token { "x-api-key": <secret> } -> partner-token, cached and refreshed on expiry or a 401/403.
// Tokens and the secret are never logged or returned to the browser.

const TOKEN_KEYS = ['jwttoken', 'jwtToken', 'partner-token', 'partner_token', 'partnerToken', 'token', 'access_token', 'accessToken'];
const EXPIRY_KEYS = ['expiresAt', 'expires_at', 'expiry', 'exp'];
const TTL_KEYS = ['expires_in', 'expiresIn', 'ttl'];
const SKEW_MS = 60 * 1000;

function pick(obj, keys) {
  for (const scope of [obj, obj && obj.data, obj && obj.result]) {
    if (!scope || typeof scope !== 'object') continue;
    for (const k of keys) if (scope[k] != null && scope[k] !== '') return scope[k];
  }
  return undefined;
}

function expiryFrom(json, now, fallbackMs) {
  const at = pick(json, EXPIRY_KEYS);
  if (at != null) {
    const n = Number(at);
    const ms = Number.isFinite(n) ? (n < 1e12 ? n * 1000 : n) : Date.parse(at);
    if (Number.isFinite(ms) && ms > now) return ms;
  }
  const ttl = Number(pick(json, TTL_KEYS));
  if (Number.isFinite(ttl) && ttl > 0) return now + ttl * 1000;
  return now + fallbackMs;
}

class GreatCards {
  constructor({ base, apiKey, timeoutMs = 35000, tokenTtlMs = 3000e3, fetchImpl = fetch, now = Date.now }) {
    Object.assign(this, { base, apiKey, timeoutMs, tokenTtlMs, fetchImpl, now });
    this._token = null; this._exp = 0; this._pending = null;
  }

  get configured() { return Boolean(this.base && this.apiKey); }

  async token(force = false) {
    if (!force && this._token && this.now() < this._exp - SKEW_MS) return this._token;
    if (!this._pending) {
      this._pending = this._fetchToken().finally(() => { this._pending = null; });
    }
    return this._pending;
  }

  async _fetchToken() {
    const r = await this.fetchImpl(`${this.base}/token`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ 'x-api-key': this.apiKey }),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    let json = null; try { json = await r.json(); } catch { /* non-JSON */ }
    const tok = r.ok ? pick(json, TOKEN_KEYS) : undefined;
    if (!tok || typeof tok !== 'string') {
      const shape = json && typeof json === 'object' ? Object.keys(json.data && typeof json.data === 'object' ? { ...json, ...json.data } : json).join(',') : typeof json;
      const msg = json && typeof json.message === 'string' ? json.message : '';
      throw Object.assign(new Error(`token request failed (HTTP ${r.status}${msg ? `: ${msg}` : ''}; response keys: ${shape})`), { code: 'token_failed', status: r.status });
    }
    this._token = tok;
    this._exp = expiryFrom(json, this.now(), this.tokenTtlMs);
    return tok;
  }

  // Calls <base><path> with the partner-token. Retries once with a fresh token on 401/403.
  async request(method, path, { headers = {}, body } = {}) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const tok = await this.token(attempt > 0);
      const r = await this.fetchImpl(`${this.base}${path}`, {
        method, body, redirect: 'manual',
        headers: { ...headers, 'partner-token': tok },
        signal: AbortSignal.timeout(this.timeoutMs),
      });
      if ((r.status === 401 || r.status === 403) && attempt === 0) { this._token = null; continue; }
      return r;
    }
  }
}

module.exports = { GreatCards, pick, expiryFrom };
