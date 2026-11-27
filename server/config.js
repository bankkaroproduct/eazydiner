'use strict';
// Loads env/.env (if present) and exposes typed config. Secrets never leave the server process.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const ENV_FILE = process.env.ENV_FILE || path.join(ROOT, 'env', '.env');
const BASES = {
  uat: 'https://uat-platform.bankkaro.com/partner',
  prod: 'https://platform.bankkaro.com/partner',
};

function loadEnv() {
  if (fs.existsSync(ENV_FILE)) process.loadEnvFile(ENV_FILE);
}

function config() {
  const env = (process.env.GREATCARDS_ENV || 'uat').trim().toLowerCase();
  const base = ((process.env.GREATCARDS_BASE_URL || '').trim() || BASES[env] || BASES.uat).replace(/\/+$/, '');
  return {
    root: ROOT,
    dist: path.join(ROOT, 'dist'),
    src: path.join(ROOT, 'src'),
    port: Number(process.env.PORT) || 5173,
    host: process.env.HOST || '127.0.0.1',
    partner: process.env.PARTNER || 'eazydiner',
    greatcards: {
      env: BASES[env] ? env : 'uat',
      base,
      apiKey: (process.env.GREATCARDS_API_KEY || '').trim(),
      timeoutMs: Number(process.env.API_TIMEOUT_MS) || 35000,
      tokenTtlMs: (Number(process.env.GREATCARDS_TOKEN_TTL_SECONDS) || 3000) * 1000,
      initBundleTtlMs: (Number(process.env.GREATCARDS_INIT_BUNDLE_TTL_SECONDS) || 21600) * 1000,
    },
  };
}

module.exports = { loadEnv, config, ENV_FILE, BASES };
