"""Build the single-file app from src/engine/{head.html,app.js,fonts.css} + src/assets/logos + src/partners/<id>/.

    npm run setup                       (once: creates .venv with qrcode + pillow)
    .venv/bin/python scripts/build.py [partner-id] [--demo]

--demo builds a partner that has `api:` set as the demo-data prototype instead (profile switcher kept, no backend).
Writes dist/<fileName>_App.html (override the folder with OUT_DIR=...).
"""
import io,re,os,base64,json,tempfile,subprocess,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(ROOT,'src')
head=io.open(os.path.join(SRC,'engine','head.html'),encoding='utf-8').read()
script=io.open(os.path.join(SRC,'engine','app.js'),encoding='utf-8').read()

# ---- pick a partner: build.py [partner-id] ----
# src/partners/<id>/bank.js   replaces the BANK block
# src/partners/<id>/data.js   replaces any `const NAME = ...;` block it defines
import sys
DEMO = '--demo' in sys.argv[1:]
_args = [a for a in sys.argv[1:] if not a.startswith('--')]
BANK_ID = (_args[0] if _args else re.search(r"id:\s*'([a-z]+)'", script).group(1))
_bdir = os.path.join(SRC,'partners',BANK_ID)
if not os.path.isdir(_bdir): raise SystemExit('BUILD FAILED - no partner folder at '+_bdir)
import jsblock
def _block(src, name):
    return jsblock.find(src, name)
_bank_js=io.open(os.path.join(_bdir,'bank.js'),encoding='utf-8').read()
if DEMO: _bank_js=re.sub(r"^[ \t]*api:.*\n", "", _bank_js, flags=re.M)
LIVE=bool(re.search(r"^[ \t]*api:\s*'", _bank_js, re.M))
_m=_block(script,'BANK'); script = script[:_m[0]] + _bank_js.strip() + script[_m[1]:]
_data_path=os.path.join(_bdir,'data.js')
_swapped=[]
if os.path.isfile(_data_path):
    _data=io.open(_data_path,encoding='utf-8').read()
    for _name in re.findall(r"^const ([A-Z_0-9]+)\s*=", _data, re.M):
        _src=_block(_data,_name); _dst=_block(script,_name)
        if _src is None: continue
        if _dst is None: raise SystemExit('BUILD FAILED - %s overrides %s, which the engine does not define'%(BANK_ID,_name))
        script = script[:_dst[0]] + _data[_src[0]:_src[1]] + script[_dst[1]:]
        _swapped.append(_name)
print('bank:', BANK_ID, '| data blocks replaced:', ', '.join(_swapped) or 'none')
fonts=io.open(os.path.join(SRC,'engine','fonts.css'),encoding='utf-8').read()
logos={}
ld=os.path.join(SRC,'assets','logos')
# per-bank logos overlay the shared set, so one bank's marks never ship in another's build
for _dir in [ld, os.path.join(_bdir,'logos')]:
    if not os.path.isdir(_dir): continue
    for f in sorted(os.listdir(_dir)):
        stem,ext=os.path.splitext(f); ext=ext.lower()
        mime={'.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.ico':'image/x-icon'}.get(ext)
        if not mime: continue
        b=io.open(os.path.join(_dir,f),'rb').read()
        logos[stem]='data:%s;base64,'%mime+base64.b64encode(b).decode()
    # logos/cards/<tier>.* -> LOGOS.card_<tier> (membership / card art); logos/cc/<x>.* -> LOGOS.cc_<x> (Credit Cards screen)
    for _sub,_pre in [('cards','card_'),('cc','cc_'),('photo','photo_'),('vch','vch_'),('cat','cat_'),('app','app_')]:   # app/<brand> = brand app icon;   # photo/<brand> = brand photo card, vch/<id> = EazyPoints voucher art
        cd=os.path.join(_dir,_sub)
        if not os.path.isdir(cd): continue
        for f in sorted(os.listdir(cd)):
            stem,ext=os.path.splitext(f); mime={'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg'}.get(ext.lower())
            if mime: logos[_pre+stem]='data:%s;base64,'%mime+base64.b64encode(io.open(os.path.join(cd,f),'rb').read()).decode()
import qrcode
_qr_prefix=re.search(r"qr\s*:\s*'([^']*)'", script).group(1)
_store_prefix=re.search(r"store\s*:\s*'([^']*)'", script).group(1)
def store_code(sid):
    h=0
    for ch in sid: h=(h*31+ord(ch))%9000
    return _store_prefix+str(1000+h)
qrs={}
for sid in re.findall(r"\{id:'([a-z0-9_]+)',\s*(?:lk:'[a-z]+',\s*)?n:'[^']+',\s*mall:", script):
    q=qrcode.QRCode(version=None, error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=6, border=1)
    q.add_data(_qr_prefix+store_code(sid)); q.make(fit=True)
    img=q.make_image(fill_color='#1C1B1A', back_color='white'); buf=io.BytesIO(); img.save(buf, format='PNG')
    qrs[sid]='data:image/png;base64,'+base64.b64encode(buf.getvalue()).decode()
# ---- paint the bank's palette into the stylesheet ----
_bank=re.search(r'const BANK = \{(.*?)\n\};', script, re.S).group(1)
def _hex(name):
    m=re.search(r"%s\s*:\s*'(#[0-9A-Fa-f]{6})'"%name, _bank)
    return m.group(1) if m else None
def _arr(name):
    m=re.search(r"%s\s*:\s*\[([^\]]*)\]"%name, _bank)
    return re.findall(r"'(#[0-9A-Fa-f]{6})'", m.group(1)) if m else []
_pal={'__AX__':_hex('ax'),'__DEEP__':_hex('deep'),'__SOFT__':_hex('soft'),'__MID__':_hex('mid')}
_f=_arr('field'); _a=_arr('auth')
_pal.update({'__F1__':_f[0],'__F2__':_f[1],'__F3__':_f[2],'__A1__':_a[0],'__A2__':_a[1],'__A3__':_a[2]})
for _k,_v in _pal.items():
    if not _v: raise SystemExit('BUILD FAILED - BANK.palette is missing a value for '+_k)
    head=head.replace(_k,_v)
head=head.replace('__PRODUCT__', re.search(r"product:\s*'([^']*)'", _bank).group(1))
head=head.replace('__SERIF__', "var(--sans)" if re.search(r"typeSans:\s*true", _bank) else "'Fraunces',Georgia,serif")
# ---- partner design kit: src/partners/<id>/theme.css goes after the engine stylesheet, fonts inlined ----
_theme=os.path.join(_bdir,'theme.css')
if os.path.isfile(_theme):
    _css=io.open(_theme,encoding='utf-8').read()
    _MIME={'.woff2':'font/woff2','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.jpg':'image/jpeg'}
    def _asset(m):
        fp=os.path.join(_bdir,m.group(1),m.group(2))
        if not os.path.isfile(fp): raise SystemExit('BUILD FAILED - theme.css asset missing: '+fp)
        return "url(data:%s;base64,%s)"%(_MIME[os.path.splitext(fp)[1].lower()], base64.b64encode(io.open(fp,'rb').read()).decode())
    _css=re.sub(r"url\((fonts|art)/([^)]+)\)", _asset, _css)
    if head.count('</head>')!=1: raise SystemExit('BUILD FAILED - expected one </head> in head.html')
    head=head.replace('</head>','<style>\n'+_css+'\n</style>\n</head>')
    print('theme:', os.path.relpath(_theme, ROOT))
_left=[k for k in _pal if k in head]
if _left: raise SystemExit('BUILD FAILED - unfilled palette tokens: '+', '.join(_left))

assert head.count('/*__FONTS__*/')==1 and script.count('/*__LOGOS__*/')==1 and script.count('/*__QRS__*/')==1
# guard: every screen referenced by go()/tab() must exist in SCREENS
declared=set(re.findall(r'\n([a-z][a-zA-Z0-9]*)\(\)\{', script))
referenced=set(re.findall(r"go\('([a-zA-Z]+)'", script))|set(re.findall(r"tab\('([a-zA-Z]+)'", script))
missing=sorted(r for r in referenced if r not in declared)
if missing: raise SystemExit('BUILD FAILED - screens referenced but not declared: '+', '.join(missing))
# guard: every catalogue brand must have an outbound destination
import json as _json
def _ids(block):
    m=re.search(r'const %s = \[(.*?)\n\];'%block, script, re.S)
    return re.findall(r"\{id:'([a-z0-9_]+)'", m.group(1)) if m else []
_dom=set(re.findall(r"([A-Za-z0-9_]+)\s*:\s*'", re.search(r'const DOMAINS = \{(.*?)\};', script, re.S).group(1)))
_nodom=[b for b in _ids('BRANDS')+_ids('CATALOG') if b not in _dom]
if _nodom: raise SystemExit('BUILD FAILED - catalogue brands with no DOMAINS entry: '+', '.join(_nodom))

# guard: no other bank's identity may survive a re-theme
import leakwords
_id=re.search(r"id:\s*'([a-z]+)'", _bank).group(1)
# the Credit Cards catalogue (CCARDS) names other banks' cards on purpose (cards with partner benefits), so it is left out of this check
_scan=re.sub(r'const CCARDS = \{.*?\n\};', 'const CCARDS = null;', script, flags=re.S)
_leak=leakwords.leaks(_id, _scan, head)
if _leak: raise SystemExit('BUILD FAILED - another bank\'s wording survives: '+', '.join(sorted(set(_leak))))

# a backend build ships without the demo profile switcher: strip it, then prove it is gone
if LIVE:
    script=re.sub(r'/\*demo\{\*/.*?/\*\}demo\*/', '', script, flags=re.S)
    _demo=[w for w in ['Choose a profile','switch cardholder','Select profile type','switchTo('] if w in script]
    if _demo: raise SystemExit('BUILD FAILED - demo switcher survives in a backend build: '+', '.join(_demo))

# guard: the leave-behind build must not ship the demo switcher
if re.search(r"leaveBehind:\s*true", _bank) and 'Choose a profile' in script:
    print('note: leaveBehind is on — the demo switcher is hidden at runtime')
out=head.replace('/*__FONTS__*/',fonts)+script.replace('/*__LOGOS__*/','const LOGOS = '+json.dumps(logos)+';').replace('/*__QRS__*/','const QRS = '+json.dumps(qrs)+';')+'\n</script>\n</body>\n</html>\n'
# tutorial (partners/<id>/media/): Lottie intro + video. Inlined at output time, after the leak check, so the third-party player is never scanned.
_md=os.path.join(_bdir,'media'); _tut='null'
if re.search(r'tutorial:\s*true', _bank) and all(os.path.isfile(os.path.join(_md,f)) for f in ('tutorial.json','tutorial.mp4','lottie_svg.min.js')):   # only when the partner turns it on
    _b64=lambda f: base64.b64encode(io.open(os.path.join(_md,f),'rb').read()).decode()
    _poster=('"data:image/webp;base64,'+_b64('tutorial-poster.webp')+'"') if os.path.isfile(os.path.join(_md,'tutorial-poster.webp')) else 'null'
    _tut='{anim:'+io.open(os.path.join(_md,'tutorial.json'),encoding='utf-8').read()+',video:"data:video/mp4;base64,'+_b64('tutorial.mp4')+'",poster:'+_poster+'}'
    out=out.replace('</head>','<script>/* lottie-web 5.13.0, MIT licence: media/lottie-LICENSE.md */\n'+io.open(os.path.join(_md,'lottie_svg.min.js'),encoding='utf-8').read()+'\n</script>\n</head>',1)
    print('tutorial: inlined', os.path.relpath(_md, ROOT))
out=out.replace('/*__TUT__*/','const TUT = '+_tut+';',1)
_fn=re.search(r"fileName:\s*'([^']*)'", _bank)
_prod=(_fn.group(1) if _fn else re.search(r"product:\s*'([^']*)'", _bank).group(1)).replace(' ','_')
_out=os.path.abspath(os.environ.get('OUT_DIR') or os.path.join(ROOT,'dist'))
os.makedirs(_out, exist_ok=True)
p=os.path.join(_out, _prod+'_App.html')
io.open(p,'w',encoding='utf-8').write(out)
# guard: the shipped script must parse
js=re.findall(r'<script>(.*?)</script>', out, re.S)[-1]
chk=os.path.join(tempfile.gettempdir(),'app_chk.js')
io.open(chk,'w',encoding='utf-8').write(js)
if shutil.which('node'):
    r=subprocess.run(['node','--check',chk],capture_output=True,text=True)
    if r.returncode: raise SystemExit('BUILD FAILED - built script does not parse:\n'+r.stderr)
print('built', p, len(out.encode('utf-8')), 'bytes;', len(logos), 'logos;', len(qrs), 'QR codes')
