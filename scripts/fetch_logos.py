"""Fetch every brand mark referenced by src/engine/app.js (DOMAINS) into src/assets/logos/ as PNG, then rebuild.

    .venv/bin/python scripts/fetch_logos.py && npm run build

Run from a machine with internet (the sandbox cannot reach favicon services). Existing files are kept;
an SVG for the same brand always beats a fetched PNG. Failures are listed at the end — nothing is drawn by hand.
"""
import io,os,re,urllib.request,time
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); LD=os.path.join(H,'src','assets','logos'); os.makedirs(LD,exist_ok=True)
src=io.open(os.path.join(H,'src','engine','app.js'),encoding='utf-8').read()
m=re.search(r"const DOMAINS = \{(.*?)\};",src,re.S)
dom=dict(re.findall(r"(\w+):'([^']+)'",m.group(1)))
# store marks and billers are keyed by their lk / id too
dom.update({'ax':'armaniexchange.com','coach':'coach.com','hb':'hugoboss.com','ethos':'ethoswatches.com','social':'socialoffline.in','trends':'reliancetrends.com','hamleys':'hamleys.in',
            'airtelb':'airtel.in','jiob':'jio.com','vi':'myvi.in','tatapower':'tatapower.com','act':'actcorp.in','gas':'iocl.com','elec':None})
have={os.path.splitext(f)[0] for f in os.listdir(LD)}
fail=[]
for k,d in sorted(dom.items()):
    if not d or k in have: continue
    host=d.split('/')[0]
    for url in (f'https://www.google.com/s2/favicons?domain={host}&sz=128', f'https://{host}/apple-touch-icon.png', f'https://icons.duckduckgo.com/ip3/{host}.ico'):
        try:
            req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
            b=urllib.request.urlopen(req,timeout=12).read()
            if len(b)<400: raise ValueError('too small')
            ext='.png' if b[:4]==b'\x89PNG' else '.ico' if url.endswith('.ico') else '.png'
            io.open(os.path.join(LD,k+ext),'wb').write(b); print('ok',k,url); break
        except Exception as e:
            time.sleep(0.4); err=e
    else:
        fail.append((k,host,str(err)))
print('\nfailed:' if fail else '\nall fetched'); [print(' ',k,h,e) for k,h,e in fail]
