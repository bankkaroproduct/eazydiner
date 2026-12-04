#!/usr/bin/env bash
# Put this folder on GitHub (bankkaroproduct/eazydiner) and keep it updated.
# Run from Terminal, inside this folder:   bash deploy.sh
# First run sets up git; later runs rebuild, commit and push any changes.
set -e
cd "$(dirname "$0")"

# 1. refresh site/ (what Vercel serves) from the latest source
if ! npm run build; then echo "Build failed - nothing pushed. Fix the error above and run again."; exit 1; fi
python3 scripts/make_site.py

# 2. git: first-time setup
[ -d .git ] || git init -b main
git remote get-url origin >/dev/null 2>&1 || git remote add origin https://github.com/bankkaroproduct/eazydiner.git

# 3. commit and push
git add -A
git commit -m "EazyDiner Shop & Earn prototype" \
  -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" \
  -m "Claude-Session: https://claude.ai/code/session_01X6U1UiJDbA7gkgNu91E2yA" || echo "Nothing new to commit"
git push -u origin main
