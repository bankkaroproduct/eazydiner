// quick: a handful of screens for one user → out/quick-*.png + one contact sheet
const path=require('path'), fs=require('fs');
let pw; try{ pw=require('playwright'); }catch(e){ pw=require(path.join(require('child_process').execSync('npm root -g').toString().trim(),'playwright')); }
const FILE='file://'+path.resolve(__dirname,'../../dist/EazyDiner_Shop_and_Earn_App.html');
const OUT=path.resolve(__dirname,'../../out'); fs.mkdirSync(OUT,{recursive:true});
const user=process.argv[2]||'kabir';
const steps=(process.argv[3]||"home;brand;near;store;points;order").split(';');
const JS={ home:`tab('home')`, brands:`tab('brands')`, brand:`go('brand',{b:RANK[S.user][0]})`, near:`tab('near')`, store:`go('store',{s:cityStores()[0].id})`, qr:`claim(cityStores()[0].id)`, redeemed:`scanned(cityStores()[0].id)`,
  points:`tab('points')`, order:`go('order',{id:rows()[0].id})`, profile:`go('profile')`, how:`go('how')`, bills:`go('bills')`, bill:`go('bill',{b:BILLS[0].id})`, help:`go('help',{id:rows()[0].id})`, cat:`go('cat',{c:'Beauty'})`,
  ob0:`S.ob=0;go('first',{},true)`, ob1:`obNext()`, ob2:`obNext()`, ob3:`obNext()`, track:`shop(RANK[S.user][0])`, switch:`S.sheet={kind:'switch'};paint()`, signin:`signOut()`, otp:`signIn('${user}')`, travel:`go('travel')`, tsearch:`tSearch()`, twait:`WAIT1600`, pick:`pickFare(TR.results[0].i)`, here:`bookHere()`, tpay:`tPay()`, hotels:`go('travel');tTab('hotels')`, pickstay:`pickStay(TR.results[0].i)`, zero:`tab('points')` };
(async()=>{
  const br=await pw.chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  const pg=await br.newPage({viewport:{width:430,height:900}}); const errs=[];
  pg.on('pageerror',e=>errs.push(e.message)); await pg.addInitScript(()=>{ window.open=()=>null; });
  await pg.goto(FILE); await pg.waitForTimeout(1600); await pg.evaluate(`signIn('${user}')`); await pg.waitForTimeout(3200); await pg.evaluate('S.welcomed[S.user]=true; enterApp()'); await pg.waitForTimeout(300);
  const files=[];
  for(const st of steps){ const j=JS[st]||st; if(j.startsWith('WAIT')) await pg.waitForTimeout(+j.slice(4)); else await pg.evaluate(j); await pg.waitForTimeout(st==='otp'?1500:500); const f=path.join(OUT,`quick-${user}-${st}.png`); await pg.screenshot({path:f}); files.push(f); }
  await br.close();
  fs.writeFileSync(path.join(OUT,'quick-files.json'),JSON.stringify(files));
  require('child_process').execSync(`python3 -c "import json;from PIL import Image;fs=json.load(open('${OUT}/quick-files.json'));ims=[Image.open(f) for f in fs];w=300;h=int(ims[0].height*w/ims[0].width);S=Image.new('RGB',(len(ims)*w,h),'white');[S.paste(im.resize((w,h)),(i*w,0)) for i,im in enumerate(ims)];S.save('${OUT}/quick-sheet.png')"`);
  console.log('ok', errs);
})();
