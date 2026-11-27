// Drives every screen for every cardholder; reports JS errors; writes screenshots to out/.
const path=require('path'), fs=require('fs');
let pw; try{ pw=require('playwright'); }catch(e){ pw=require(path.join(require('child_process').execSync('npm root -g').toString().trim(),'playwright')); }
const FILE='file://'+path.resolve(__dirname, process.env.APP || '../../dist/EazyDiner_Shop_and_Earn_App.html');
const OUT=process.argv[2]||path.resolve(__dirname,'../../out'); fs.mkdirSync(OUT,{recursive:true});
(async()=>{
  const br=await pw.chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  const errors=[]; let shots=0;
  const pg=await br.newPage({viewport:{width:430,height:900}});
  pg.on('pageerror',e=>errors.push('PAGEERROR '+e.message)); pg.on('console',m=>{ if(m.type()==='error') errors.push('CONSOLE '+m.text()); });
  await pg.addInitScript(()=>{ window.open=()=>null; });
  await pg.goto(FILE); await pg.waitForTimeout(200);
  const shot=async(name)=>{ await pg.waitForTimeout(420); await pg.screenshot({path:path.join(OUT,name+'.png')}); shots++; };
  const ev=async(js)=>pg.evaluate(js);
  await shot('00-splash'); await pg.waitForTimeout(1500); await shot('01-signin');
  const users=await ev('USERS.map(u=>u.id)');
  const texts={};
  for(const u of users){
    await ev(`signIn('${u}')`); await pg.waitForTimeout(400); await shot(`${u}-02-otp`); await pg.waitForTimeout(2200); await shot(`${u}-03-found`);
    await ev('enterApp()'); await shot(`${u}-04-first-or-home`);
    
    const seq=[['ob1',`obNext()`],['ob2',`obNext()`],['ob3',`obNext()`],['ob-start',`startEarning()`],
      ['home',`tab('home')`],['brands',`tab('brands')`],['cat',`go('cat',{c:'Beauty'})`],['brand',`go('brand',{b:RANK[S.user][0]})`],
      ['sheet-track',`shop(RANK[S.user][0])`],['sheet-placed',`placed()`],['order',`(function(){const id=S.sheet.id;S.sheet=null;go('order',{id})})()`],['order-adv',`advance(S.ctx.id);advance(S.ctx.id)`],
      ['help',`go('help',{id:S.ctx.id})`],['helpDone',`S.help[S.ctx.id]=true;go('helpDone',{id:S.ctx.id},true)`],
      ['near',`tab('near')`],['store',`go('store',{s:cityStores()[0].id})`],['qr',`claim(cityStores()[0].id)`],['redeemed',`scanned(cityStores()[0].id)`],
      ['bills',`go('bills')`],['bill',`go('bill',{b:BILLS[0].id})`],['paid',`payBill(BILLS[0].id)`],['travel',`go('cat',{c:'Travel'})`],
      ['travel',`go('travel')`],['tsearch',`tSearch()`],['twait',`WAIT`],['tpick',`pickFare(TR.results[0].i)`],['tbook',`bookHere()`],['tdone',`tPay()`],['thotels',`go('travel');tTab('hotels');tSearch()`],['twait2',`WAIT`],['tstay',`pickStay(TR.results[0].i)`],['tpartnerpts',`bookHere('pts')`],['points',`tab('points')`],['profile',`go('profile')`],['how',`go('how')`],['search',`tab('brands');setQ('ny')`],
    ];
    let i=10;
    for(const [n,js] of seq){ try{ if(js==='WAIT') await pg.waitForTimeout(2200); else await ev(js); }catch(e){ errors.push(`${u} ${n}: ${e.message.split('\n')[0]}`); } await shot(`${u}-${String(i++).padStart(2,'0')}-${n}`);
      const t=await ev('document.querySelector("#screen").innerText'); texts[`${u}/${n}`]=t; }
    await ev('signOut()');
  }
  fs.writeFileSync(path.join(OUT,'texts.json'),JSON.stringify(texts,null,1));
  // mobile viewport check
  const m=await br.newPage({viewport:{width:390,height:844}}); await m.goto(FILE); await m.waitForTimeout(1800); await m.evaluate(`signIn('burg')`); await m.waitForTimeout(3000); await m.evaluate('enterApp()'); await m.waitForTimeout(200);
  const ov=await m.evaluate('document.documentElement.scrollWidth>document.documentElement.clientWidth'); if(ov) errors.push('mobile horizontal overflow'); await m.screenshot({path:path.join(OUT,'zz-mobile-home.png')});
  const d=await br.newPage({viewport:{width:1440,height:900}}); await d.goto(FILE); await d.waitForTimeout(1800); await d.evaluate(`signIn('metro')`); await d.waitForTimeout(3000); await d.evaluate('enterApp()'); await d.waitForTimeout(200); await d.screenshot({path:path.join(OUT,'zz-desktop-home.png')});
  await br.close();
  console.log('shots',shots,'errors',errors.length); errors.forEach(e=>console.log(' -',e));
})();
