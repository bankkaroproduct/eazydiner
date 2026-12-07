// Dev server: serves the built pages and nothing outside dist/.
//   node --test tests/server.test.js
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createServer } = require('../server/index');

async function setup() {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'ed-dist-'));
  fs.writeFileSync(path.join(dist, 'EazyDiner_Host_Frames.html'), '<html><body>frames</body></html>');
  fs.writeFileSync(path.join(dist, 'EazyDiner_Shop_and_Earn_App.html'), '<html><body>app</body></html>');
  const srv = createServer({ dist, src: dist, port: 0, host: '127.0.0.1' });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  return { base: `http://127.0.0.1:${srv.address().port}`, close: () => srv.close() };
}

test('/ serves the host frames and /app the app', async () => {
  const t = await setup();
  try {
    assert.match(await (await fetch(`${t.base}/`)).text(), /frames/);
    assert.match(await (await fetch(`${t.base}/app`)).text(), /app/);
  } finally { t.close(); }
});

test('static files cannot escape dist/', async () => {
  const t = await setup();
  try { assert.equal((await fetch(`${t.base}/..%2fenv%2f.env.example`)).status, 404); } finally { t.close(); }
});

test('there is no API: /api paths are not found', async () => {
  const t = await setup();
  try { assert.equal((await fetch(`${t.base}/api/cards/cards`)).status, 404); } finally { t.close(); }
});

test('only GET and HEAD are served', async () => {
  const t = await setup();
  try { assert.equal((await fetch(`${t.base}/`, { method: 'POST' })).status, 405); } finally { t.close(); }
});
