"""Put the latest app build inside the host frames page, so the frames work as one file.

    .venv/bin/python scripts/embed_host.py [partner-file-name]

Reads dist/<name>_App.html and src/host/host_frames.html (the frames page with an empty appsrc block),
writes dist/<name>_Host_Frames.html. Run after every build (npm run build does both).
"""
import base64, io, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAME = sys.argv[1] if len(sys.argv) > 1 else 'EazyDiner_Shop_and_Earn'
OUT = os.path.abspath(os.environ.get('OUT_DIR') or os.path.join(ROOT, 'dist'))
app = io.open(os.path.join(OUT, NAME + '_App.html'), encoding='utf-8').read()
host = io.open(os.path.join(ROOT, 'src', 'host', 'host_frames.html'), encoding='utf-8').read()
# kit fonts referenced by the frames page as url(fonts/...) are inlined from the partner folder
FONTS = os.path.join(ROOT, 'src', 'partners', os.environ.get('PARTNER', 'eazydiner'), 'fonts')
def _font(m):
    fp = os.path.join(FONTS, m.group(1))
    if not os.path.isfile(fp): raise SystemExit('EMBED FAILED - font missing: ' + fp)
    return 'url(data:font/woff2;base64,%s)' % base64.b64encode(io.open(fp, 'rb').read()).decode()
host = re.sub(r"url\(fonts/([^)]+)\)", _font, host)
# partner images referenced as src="logos/..." (e.g. the Credit Cards block) are inlined too
PART = os.path.dirname(FONTS)
def _img(m):
    fp = os.path.join(PART, m.group(1))
    if not os.path.isfile(fp): raise SystemExit('EMBED FAILED - image missing: ' + fp)
    mime = {'.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg'}[os.path.splitext(fp)[1].lower()]
    return 'src="data:%s;base64,%s"' % (mime, base64.b64encode(io.open(fp, 'rb').read()).decode())
host = re.sub(r'src="(logos/[^"]+)"', _img, host)
b64 = base64.b64encode(app.encode('utf-8')).decode()
new, n = re.subn(r'(<script type="text/plain" id="appsrc">)[^<]*(</script>)', lambda m: m.group(1) + b64 + m.group(2), host)
if n != 1: raise SystemExit('EMBED FAILED - expected one appsrc block in the host page, found %d' % n)
p = os.path.join(OUT, NAME.split('_Shop')[0] + '_Host_Frames.html')
io.open(p, 'w', encoding='utf-8').write(new)
print('embedded', len(app), 'bytes of app into', p)
