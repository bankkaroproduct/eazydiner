'use strict';
// Runs the Python build (scripts/build.py + scripts/embed_host.py). Used by `npm run build` and the dev server.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function python() {
  if (process.env.PYTHON) return process.env.PYTHON;
  const venv = path.join(ROOT, '.venv', 'bin', 'python');
  return fs.existsSync(venv) ? venv : 'python3';
}

function run(args) {
  const r = spawnSync(python(), args, { cwd: ROOT, encoding: 'utf8' });
  const out = `${r.stdout || ''}${r.stderr || ''}`.trim();
  if (r.error) return { ok: false, out: r.error.message };
  return { ok: r.status === 0, out };
}

function build(partner = process.env.PARTNER || 'eazydiner') {
  const t = Date.now();
  const a = run(['scripts/build.py', partner]);
  if (!a.ok) return { ok: false, out: a.out };
  const b = run(['scripts/embed_host.py']);
  return { ok: b.ok, out: `${a.out}\n${b.out}`, ms: Date.now() - t };
}

module.exports = { build };

if (require.main === module) {
  const r = build(process.argv[2]);
  console.log(r.out);
  if (!r.ok) process.exit(1);
}
