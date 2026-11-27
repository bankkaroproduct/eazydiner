"""Copy the latest build into site/, the folder Vercel serves (see vercel.json).

    python3 scripts/make_site.py        (run after npm run build)

site/index.html = host frames (the four EazyDiner screens, with the app embedded)
site/app.html   = the Shop & Earn app on its own  ->  /app
"""
import os, shutil, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST, SITE = os.path.join(ROOT, 'dist'), os.path.join(ROOT, 'site')
pairs = [('EazyDiner_Host_Frames.html', 'index.html'), ('EazyDiner_Shop_and_Earn_App.html', 'app.html')]
missing = [s for s, _ in pairs if not os.path.isfile(os.path.join(DIST, s))]
if missing: sys.exit('SITE FAILED - run npm run build first; missing: ' + ', '.join(missing))
os.makedirs(SITE, exist_ok=True)
for src, dst in pairs:
    shutil.copyfile(os.path.join(DIST, src), os.path.join(SITE, dst))
    print('site/' + dst, os.path.getsize(os.path.join(SITE, dst)), 'bytes')
