'use strict';
// Loads env/.env (if present) and exposes the dev server's settings.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const ENV_FILE = process.env.ENV_FILE || path.join(ROOT, 'env', '.env');
function loadEnv() {
  if (fs.existsSync(ENV_FILE)) process.loadEnvFile(ENV_FILE);
}

function config() {
  return {
    root: ROOT,
    dist: path.join(ROOT, 'dist'),
    src: path.join(ROOT, 'src'),
    port: Number(process.env.PORT) || 5173,
    host: process.env.HOST || '127.0.0.1',
    partner: process.env.PARTNER || 'eazydiner',
  };
}

module.exports = { loadEnv, config, ENV_FILE };
