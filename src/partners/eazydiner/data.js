/* EazyDiner — data that differs from the engine defaults.
   Each block replaces the engine block of the same name at build time.
   Commercial rates are demo values; the real ones live in _shared/Stores.xlsx. */

/* dine = EazyPoints the member already has from dining on EazyDiner (stand-in values); the app's balance is dine + Shop & Earn points */
const USERS = [
  {id:'kabir', n:'Aarav', card:'member', city:'Bengaluru', last4:'', mob:'99··· ···21', first:true,
   usual:0, bal:0, dine:0, bask:1.4, since:null, count:0, ledger:[],
   sp3:[{b:'amazon',spent:31000,n:14},{b:'croma',spent:22000,n:2},{b:'sky',spent:17000,n:2},{b:'myntra',spent:14000,n:5},{b:'nykaa',spent:6000,n:3},{b:'jio',spent:3000,n:3}],
   up:[{t:'Amazon', b:'amazon', basket:2100},{t:'Jio postpaid', bill:'jio', basket:999},{t:'Flights · Goa', b:'sky', trip:'Goa', basket:18400}]},
  {id:'metro', n:'Neha', card:'member', city:'Delhi NCR', last4:'', mob:'98··· ···59',
   usual:269, bal:2884, dine:2884, bask:1.0, since:'March 2025', count:31,
   sp3:[{b:'amazon',spent:17400,n:9},{b:'croma',spent:12400,n:1},{b:'flipk',spent:9600,n:6},{b:'myntra',spent:7200,n:3},{b:'sky',spent:5000,n:1},{b:'vi',spent:2500,n:3}],
   up:[{t:'Flipkart', b:'flipk', basket:3200},{t:'Myntra', b:'myntra', basket:2400},{t:'Vi postpaid', bill:'vi', basket:849}],
   ledger:[{brand:'Flipkart', b:'flipk', val:96, gmv:3200, ago:2, stage:'pending'}, {brand:'Amazon', b:'amazon', val:105, gmv:2100, ago:2}, {brand:'Myntra', b:'myntra', val:192, gmv:2400}, {brand:'Croma', b:'croma', val:124, gmv:6200}, {brand:'Amazon', b:'amazon', val:98, gmv:1960}]},
  {id:'burg', n:'Meera', card:'prime', holds:['cobrand','prime'], city:'Mumbai', last4:'', mob:'97··· ···88',
   usual:1235, bal:9620, dine:9620, bask:1.6, since:'January 2025', count:52,
   sp3:[{b:'sky',spent:41000,n:3},{b:'book',spent:38000,n:2},{b:'ajio',spent:16600,n:5},{b:'myntra',spent:15400,n:4},{b:'nykaa',spent:12800,n:6}],
   up:[{t:'Flights · London', b:'sky', trip:'London', basket:58400},{t:'Hotel · London', b:'book', trip:'London', basket:24600}],
   ledger:[{brand:'AJIO', b:'ajio', val:211, gmv:3520, ago:2, stage:'pending'}, {brand:'Myntra', b:'myntra', val:307, gmv:3840}, {brand:'Skyscanner', b:'sky', val:1178, gmv:29440}]},
  {id:'saver', n:'Rahul', card:'member', city:'Indore', last4:'', mob:'70··· ···04',
   usual:268, bal:1140, dine:1140, bask:0.7, since:'June 2025', count:14,
   sp3:[{b:'hkv',spent:3900,n:3},{b:'flipk',spent:4500,n:4},{b:'amazon',spent:4400,n:5},{b:'elec',spent:3300,n:3}],
   up:[{t:'Flipkart', b:'flipk', basket:2240},{t:'HK Vitals', b:'hkv', basket:910},{t:'Electricity · MPPKVVCL', bill:'elec', basket:1140}],
   ledger:[{brand:'HK Vitals', b:'hkv', val:182, gmv:910, ago:2, stage:'pending'}, {brand:'Flipkart', b:'flipk', val:67, gmv:2240}, {brand:'Amazon', b:'amazon', val:74, gmv:1470}]},
  {id:'farhan', n:'Vikram', card:'prime', city:'Hyderabad', last4:'', mob:'96··· ···37',
   usual:633, bal:4120, dine:4120, bask:1.5, since:'April 2025', count:22,
   sp3:[{b:'sky',spent:52000,n:4},{b:'book',spent:41000,n:3},{b:'amazon',spent:19000,n:8},{b:'myntra',spent:12000,n:3},{b:'jio',spent:4500,n:3}],
   up:[{t:'Flights · Dubai', b:'sky', trip:'Dubai', basket:18400},{t:'Hotel · Dubai', b:'book', trip:'Dubai', basket:24600},{t:'Jio postpaid', bill:'jio', basket:1499}],
   ledger:[{brand:'Amazon', b:'amazon', val:190, gmv:3150, ago:2, stage:'pending'}, {brand:'Skyscanner', b:'sky', val:1040, gmv:27600}, {brand:'Myntra', b:'myntra', val:480, gmv:3600}, {brand:'Amazon', b:'amazon', val:190, gmv:3150}]},
  {id:'priya', n:'Priya', card:'prime', city:'Pune', last4:'', mob:'95··· ···46',
   usual:180, bal:1620, dine:1620, bask:0.85, since:'May 2025', count:9,
   sp3:[{b:'flipk',spent:16000,n:9},{b:'myntra',spent:9000,n:4},{b:'nykaa',spent:5000,n:3},{b:'derma',spent:3000,n:2},{b:'jio',spent:3000,n:3}],
   up:[{t:'Flipkart', b:'flipk', basket:2720},{t:'Myntra', b:'myntra', basket:2040},{t:'Jio recharge', bill:'jio', basket:899}],
   ledger:[{brand:'Flipkart', b:'flipk', val:160, gmv:2720, ago:2, stage:'pending'}, {brand:'Nykaa', b:'nykaa', val:300, gmv:1360}, {brand:'Flipkart', b:'flipk', val:80, gmv:2720}]},
];

const BRANDS = [
  {id:'amazon',n:'Amazon',       c:'#232F3E',i:'a', r:5,  cat:'Marketplaces',  basket:2100},
  {id:'myntra',n:'Myntra',       c:'#E5197F',i:'M', r:6,  cat:'Fashion',     basket:2400},
  {id:'flipk', n:'Flipkart',     c:'#2874F0',i:'F', r:3,  cat:'Marketplaces',  basket:3200},
  {id:'nykaa', n:'Nykaa',        c:'#E80071',i:'N', r:6,  tiered:true, cat:'Beauty',      basket:1600},
  {id:'ajio',  n:'AJIO',         c:'#2D2D2D',i:'A', r:7,  tiered:true, cat:'Fashion',     basket:2200},
  {id:'derma', n:'The Derma Co', c:'#0F7B6C',i:'D', r:18, tiered:true, cat:'Beauty',      basket:1450},
  {id:'hkv',   n:'HK Vitals',    c:'#1B4F9C',i:'H', r:20, cat:'Pharmacy',    basket:1300},
  {id:'croma', n:'Croma',        c:'#0F9D58',i:'C', r:3,  cat:'Electronics', basket:6200},
  {id:'sky',   n:'Skyscanner',   c:'#0770E3',i:'S', r:4,  cat:'Travel',      basket:18400},
  {id:'book',  n:'Booking.com',  c:'#003580',i:'B', r:6,  cat:'Travel',      basket:24600},
];

const CATALOG = [
  {id:'westside',n:'Westside',      c:'#C8102E',i:'W',r:7, cat:'Fashion',   basket:2600},
  {id:'levis',   n:"Levi's",        c:'#B4131A',i:'L',r:8, cat:'Fashion',   basket:3100},
  {id:'puma',    n:'Puma',          c:'#1A1A1A',i:'P',r:8, cat:'Fashion',   basket:3400},
  {id:'bata',    n:'Bata',          c:'#D2232A',i:'B',r:10,cat:'Fashion',   basket:1900},
  {id:'biba',    n:'Biba',          c:'#9B2242',i:'B',r:12,cat:'Fashion',   basket:2800},
  {id:'fabindia',n:'Fabindia',      c:'#7A5C29',i:'F',r:9, cat:'Fashion',   basket:3200},
  {id:'maxf',    n:'Max Fashion',   c:'#003A70',i:'M',r:11,cat:'Fashion',   basket:1800},
  {id:'snitch',  n:'Snitch',        c:'#111111',i:'S',r:14,cat:'Fashion',   basket:2100},
  {id:'sugar',   n:'Sugar Cosmetics',c:'#E4002B',i:'S',r:16,cat:'Beauty',   basket:1400},
  {id:'mamaearth',n:'Mamaearth',    c:'#3E7A3F',i:'M',r:19,cat:'Beauty',    basket:1300},
  {id:'plum',    n:'Plum',          c:'#6A4C93',i:'P',r:17,cat:'Beauty',    basket:1250},
  {id:'minimalist',n:'Minimalist',  c:'#2B2B2B',i:'M',r:15,cat:'Beauty',    basket:1500},
  {id:'tbs',     n:'The Body Shop', c:'#00623B',i:'B',r:13,cat:'Beauty',    basket:2200},
  {id:'forest',  n:'Forest Essentials',c:'#8A6D3B',i:'F',r:12,cat:'Beauty', basket:3600},
  {id:'reldig',  n:'Reliance Digital',c:'#0A4B9C',i:'R',r:3, cat:'Electronics',basket:8400},
  {id:'boat',    n:'boAt',          c:'#E4002B',i:'b',r:11,cat:'Electronics',basket:2400},
  {id:'noise',   n:'Noise',         c:'#111111',i:'N',r:12,cat:'Electronics',basket:2600},
  {id:'samsung', n:'Samsung Shop',  c:'#1428A0',i:'S',r:3, cat:'Electronics',basket:19500},
  {id:'lenovo',  n:'Lenovo',        c:'#E2231A',i:'L',r:4, cat:'Electronics',basket:47000},
  {id:'mmt',     n:'MakeMyTrip',    c:'#EB2226',i:'M',r:5, cat:'Travel',    basket:16800},
  {id:'yatra',   n:'Yatra',         c:'#EE1C25',i:'Y',r:6, cat:'Travel',    basket:14200},
  {id:'cleartrip',n:'Cleartrip',    c:'#F47B20',i:'C',r:5, cat:'Travel',    basket:15600},
  {id:'agoda',   n:'Agoda',         c:'#5B3CC4',i:'A',r:6, cat:'Travel',    basket:11400},
  {id:'irctc',   n:'IRCTC',         c:'#1B4F9C',i:'I',r:2, cat:'Travel',    basket:2400},
  {id:'zostel',  n:'Zostel',        c:'#F26522',i:'Z',r:9, cat:'Travel',    basket:4200},
  {id:'bigbasket',n:'BigBasket',    c:'#84C225',i:'B',r:4, cat:'Groceries', basket:2800},
  {id:'zepto',   n:'Zepto',         c:'#5B1FA6',i:'Z',r:5, cat:'Groceries', basket:900},
  {id:'licious', n:'Licious',       c:'#D2232A',i:'L',r:8, cat:'Groceries', basket:1300},
  {id:'cdelight',n:'Country Delight',c:'#0F7B3E',i:'C',r:9,cat:'Groceries', basket:1100},
  {id:'jiomart', n:'JioMart',       c:'#0F3CC9',i:'J',r:3, cat:'Groceries', basket:2200},
  {id:'tata1mg', n:'Tata 1mg',      c:'#FF6F00',i:'1',r:14,cat:'Pharmacy',  basket:1600},
  {id:'netmeds', n:'Netmeds',       c:'#00A03E',i:'N',r:16,cat:'Pharmacy',  basket:1500},
  {id:'pharmeasy',n:'PharmEasy',    c:'#10847E',i:'P',r:15,cat:'Pharmacy',  basket:1700},
  {id:'apollo',  n:'Apollo 24|7',   c:'#1B75BB',i:'A',r:13,cat:'Pharmacy',  basket:1900},
  {id:'truemeds',n:'Truemeds',      c:'#0B7285',i:'T',r:22,cat:'Pharmacy',  basket:1400},
  {id:'kama',    n:'Kama Ayurveda', c:'#1F4B3F',i:'K',r:15,cat:'Beauty',    basket:3200},
  {id:'dotkey',  n:'Dot & Key',     c:'#E8467C',i:'D',r:12,cat:'Beauty',    basket:1450},
  {id:'manco',   n:'The Man Company',c:'#1A1A1A',i:'M',r:12,cat:'Beauty',   basket:1600},
  {id:'bliss',   n:'Bliss Club',    c:'#7B3FA0',i:'B',r:12,cat:'Fashion',   basket:2400},
  {id:'dailyobj',n:'Daily Objects', c:'#111111',i:'D',r:10,flat:330,cat:'Fashion',   basket:2900},
  {id:'mokobara',n:'Mokobara',      c:'#0E4F45',i:'M',r:5, cat:'Fashion',   basket:6800},
  {id:'jaypore', n:'Jaypore',       c:'#7A3B2E',i:'J',r:7, cat:'Fashion',   basket:4200},
  {id:'tcliq',   n:'Tata CLiQ',     c:'#B4185E',i:'T',r:3, cat:'Marketplaces',basket:4600},
  {id:'decath',  n:'Decathlon',     c:'#0082C3',i:'D',r:2, cat:'Fashion',   basket:3400},
  {id:'dyson',   n:'Dyson',         c:'#3D3D3D',i:'D',r:2, cat:'Electronics',basket:38000},
  {id:'kohler',  n:'Kohler',        c:'#003DA5',i:'K',r:13,cat:'Electronics',basket:12400},
  {id:'luxcloset',n:'The Luxury Closet',c:'#8A6A3A',i:'L',r:3,cat:'Fashion',basket:64000},
  {id:'gcamazon',n:'Amazon Pay',    c:'#232F3E',i:'A',r:1, cat:'Gift cards',basket:2000},
  {id:'gctanishq',n:'Tanishq',      c:'#8A1538',i:'T',r:2, cat:'Gift cards',basket:25000},
  {id:'gcuber', n:'Uber',           c:'#111111',i:'U',r:2, cat:'Gift cards',basket:1500},
  {id:'gcbms',  n:'BookMyShow',     c:'#C4242B',i:'B',r:3, cat:'Gift cards',basket:1200},
];

const DOMAINS = {amazon:'amazon.in', myntra:'myntra.com', flipk:'flipkart.com', nykaa:'nykaa.com', ajio:'ajio.com', derma:'thedermaco.com', hkv:'hkvitals.com', croma:'croma.com', sky:'skyscanner.co.in', book:'booking.com',
  westside:'westside.com', levis:'levi.in', puma:'in.puma.com', bata:'bata.com', biba:'biba.in', fabindia:'fabindia.com', maxf:'maxfashion.in', snitch:'snitch.co.in', sugar:'sugarcosmetics.com', mamaearth:'mamaearth.in', plum:'plumgoodness.com', minimalist:'beminimalist.co', tbs:'thebodyshop.in', forest:'forestessentialsindia.com',
  reldig:'reliancedigital.in', boat:'boat-lifestyle.com', noise:'gonoise.com', samsung:'samsung.com/in', lenovo:'lenovo.com/in', mmt:'makemytrip.com', yatra:'yatra.com', cleartrip:'cleartrip.com', agoda:'agoda.com', irctc:'irctc.co.in', zostel:'zostel.com',
  bigbasket:'bigbasket.com', zepto:'zeptonow.com', licious:'licious.in', cdelight:'countrydelight.in', jiomart:'jiomart.com', tata1mg:'1mg.com', netmeds:'netmeds.com', pharmeasy:'pharmeasy.in', apollo:'apollopharmacy.in', truemeds:'truemeds.in',
  kama:'kamaayurveda.in', dotkey:'dotandkey.com', manco:'themancompany.com', bliss:'blissclub.com', dailyobj:'dailyobjects.com', mokobara:'mokobara.com', jaypore:'jaypore.com', tcliq:'tatacliq.com', decath:'decathlon.in', dyson:'dyson.in', kohler:'kohler.co.in', luxcloset:'theluxurycloset.com',
  gcamazon:'amazon.in', gctanishq:'tanishq.co.in', gcuber:'uber.com', gcbms:'bookmyshow.com'};

const RANK = {
  kabir: ['amazon','myntra','croma','nykaa','flipk','ajio','dotkey','mmt'],
  metro: ['myntra','amazon','croma','flipk','ajio','nykaa','dotkey','tcliq'],
  burg:  ['forest','kama','agoda','ajio','myntra','nykaa','tcliq','mokobara'],
  saver: ['pharmeasy','tata1mg','flipk','amazon','bigbasket','decath','myntra','nykaa'],
  farhan:['mmt','amazon','agoda','croma','myntra','ajio','bigbasket','flipk'],
  priya: ['myntra','ajio','nykaa','amazon','dotkey','manco','croma','bliss'],
};

const BOOST = { kabir:{id:'amazon', r:8, tag:'Higher rate this week'}, metro:{id:'croma', r:5, tag:'Higher rate this week'}, burg:{id:'forest', r:18, tag:'Higher rate this week'},
                saver:{id:'pharmeasy', r:22, tag:'Welcome rate on your first order'}, farhan:{id:'mmt', r:8, tag:'Higher rate this week'}, priya:{id:'myntra', r:10, tag:'Higher rate this week'} };

const EXCL = {kabir:'dotkey', metro:'manco', burg:'kama', saver:'pharmeasy', farhan:'agoda', priya:'bliss'};

const EXCL_R = {dotkey:18, manco:17, kama:20, pharmeasy:22, agoda:9, bliss:16};

const WEEKLY=['boat','decath','bigbasket','tata1mg','dailyobj','zepto','samsung','jaypore'];

const PROFILE={kabir:'New to Shop & Earn', metro:'Regular shopper', burg:'EazyDiner card holder', saver:'Value shopper', farhan:'Travel & marketplaces', priya:'Fashion & beauty'};

const PROFILE_D={kabir:'Hasn\'t shopped here yet, so the app opens with the welcome screen.', metro:'Shops on Amazon and Flipkart. One order is still being confirmed, the rest are in her balance.', burg:'Prime member with the EazyDiner card, so she earns more on every brand.', saver:'Shops value brands, pharmacy and groceries.', farhan:'Prime member who books travel and shops on marketplaces.', priya:'Prime member who shops fashion and beauty.'};

const SURNAME={kabir:'Mehra', metro:'Rao', burg:'Kapoor', saver:'Verma', farhan:'Siddiqui', priya:'Nair'};

const STORE_RATE = 6;

const RATES = {
  amazon: [['Fashion and beauty',5],['Home and kitchen',4],['Electronics',2],['Everything else',3]],
  myntra: [['Fashion',8],['Footwear',7],['Beauty',5],['Everything else',4]],
  flipk:  [['Fashion',3],['Home',3],['Electronics',1.5],['Everything else',2]],
  nykaa:  [['Beauty and skincare',6],['Fragrance',5],['Appliances',3]],
  ajio:   [['Fashion',6],['Footwear',5],['Everything else',4]],
  derma:  [['Skincare',18],['Haircare',16],['Everything else',14]],
  hkv:    [['Vitamins and supplements',20],['Ayurveda',18],['Everything else',15]],
  croma:  [['Small appliances',2],['Audio and wearables',2],['Large appliances',1],['Phones and laptops',0.5]],
  sky:    [['International flights',4],['Domestic flights',3]],
  book:   [['Hotels',6],['Apartments and villas',5]],
};


/* Anchor slots for the 90-day launch window (one per category) and brands on a launch rate.
   Demo allocation. */
const ANCHORS = {Beauty:'derma', Fashion:'ajio', Marketplaces:'tcliq', Electronics:'croma', Pharmacy:'pharmeasy', Groceries:'bigbasket'};
const LAUNCH = ['derma','dotkey','kama','forest','nykaa','manco','ajio'];

/* Credit Cards screen (design kit screens 24–25). Hero is EazyDiner's real co-brand card, EazyDiner IndusInd Bank Platinum.
   Third-party cards, fees and savings are from Great.cards, as of 26 Nov 2026 (kit). Images: logos/cc/<id>.webp */
const CCARDS = {
  title:'Dine more,<br>earn more EazyPoints',
  sub:'Pay with the EazyDiner card and stack EazyPoints on every restaurant bill and Shop &amp; Earn order.',
  hero:{img:'idb-platinum', k:'EazyDiner × IndusInd Bank', badge:'Lifetime free', n:'EazyDiner IndusInd Bank Platinum Credit Card', s:'Issued by IndusInd Bank · Visa', to:'IndusInd Bank',
        pts:['500 welcome EazyPoints and 3 months of EazyDiner Prime on activation','Extra 20% off up to ₹500 on PayEazy bills, 3 times a month','2X EazyPoints on the EazyDiner app, plus 2× on every Shop &amp; Earn brand<span class="tipi" tabindex="0" role="note" data-tip="A suggestion for this programme: the EazyDiner card earns double on Shop &amp; Earn brands. Not an IndusInd Bank benefit today." onclick="event.stopPropagation()">i</span>'   /* keep the Shop & Earn part in step with mult on the cobrand tier in bank.js */],
        fine:'Card benefits from Great.cards, 26 Nov 2026. *The Shop &amp; Earn 2× is a proposal, not an IndusInd Bank benefit.'},
  /* EazyDiner's own co-brand cards only (Cards tab). Platinum: Great.cards, 26 Nov 2026. Signature: IndusInd Bank benefit guide and card page;
 Signature fee from Great.cards. */
  ed:{ /* Card pages in the EazyDiner app's own layout (Signature/Platinum tabs). Benefit lines and FAQ answers as shown in the EazyDiner app, 3 Dec 2026;
         the Shop & Earn lines are this proposal. calc: Prime at 25% off, then the card's extra off at pct within its caps; rp = reward value per ₹1 spent. */
    pages:{
      'idb-platinum':{dark:false, t:'Platinum Card', sub:'', big:'Extra ₹500 off<br>thrice a month', zero:[['0','Annual fee'],['0','Joining fee'],['0','Hidden charges']],
        slides:[{art:'movie', h:'Free movie ticket<br>every month', s:'Buy 1 get 1, up to ₹200 off the second ticket'},
                {art:'prime', h:'3 months EazyDiner Prime<br>worth ₹1,095', s:'25–50% off at 2,000+ restaurants'},
                {art:'brands', h:'Flat 2% reward points', s:'1 reward point = ₹0.20'},
                {art:'shop', h:'2× EazyPoints on<br>Shop &amp; Earn', s:'On every brand in this app'}],
        calc:{pct:20, visitCap:500, visits:3, monthCap:1500, rp:0.004},
        faq:[['Does this card come with any hidden fees or conditions?','No. The card has no hidden fees or conditions. It is lifetime free.'],
             ['What is the EazyDiner IndusInd Bank Platinum Credit Card?','A dining-first, lifetime free credit card that rewards you every time you eat out.'],
             ['What are the key benefits of the card?','3 months of EazyDiner Prime, renewed when you spend ₹30,000 in a quarter, plus 500 EazyPoints. An extra 20% off up to ₹500 on PayEazy bills, 3 times a month. 2 reward points for every ₹100 spent.'],
             ['What is the EazyDiner Prime membership?','With EazyDiner Prime you get a guaranteed 25% to 50% off at 2,000+ premium bars and restaurants, plus 2X EazyPoints that you can redeem for free hotel stays and meals.'],
             ['What is the difference between EazyPoints and Reward Points?','EazyPoints are used to redeem vouchers from EazyDiner. Reward Points can be used to pay through PayEazy.'],
             ['Do I earn more on Shop &amp; Earn with this card?','Yes. Cardholders earn 2× EazyPoints on every brand in Shop &amp; Earn.'],
             ['Terms and Conditions','Offers, discount limits and benefits are set by IndusInd Bank and EazyDiner and can change without notice. Read the latest terms in the EazyDiner app and on the IndusInd Bank website.']]},
      'idb-signature':{dark:true, t:'Signature Card', sub:'Unlock luxury every day', big:'Extra ₹1,000 off<br>every time you eat out', small:'Monthly cap of ₹2,000, can be upgraded to ₹5,000',
        slides:[{art:'prime', h:'1 year Prime membership<br>worth ₹3,550', s:'Min 25% off at top outlets'},
                {art:'postcard', h:'₹7,500 stay voucher at<br>The Postcard Hotel', s:''},
                {art:'brands', h:'Flat 10% reward points<br>at every swipe', s:'1 reward point = ₹0.10'},
                {art:'shop', h:'2× EazyPoints on<br>Shop &amp; Earn', s:'On every brand in this app'}],
        calc:{pct:20, visitCap:1000, visits:99, monthCap:2000, rp:0.01},
        faq:[['What does the card cost?','₹2,999 + GST a year. Paying the fee renews your EazyDiner Prime for another 12 months.'],
             ['How does the extra ₹1,000 off work?','Pay your restaurant bill with PayEazy in the EazyDiner app and get up to ₹1,000 off each time, up to ₹2,000 a month. The monthly cap can go up to ₹5,000.'],
             ['What is the EazyDiner Prime membership?','With EazyDiner Prime you get a guaranteed 25% to 50% off at 2,000+ premium bars and restaurants, plus 2X EazyPoints that you can redeem for free hotel stays and meals.'],
             ['What is the difference between EazyPoints and Reward Points?','EazyPoints are used to redeem vouchers from EazyDiner. Reward Points can be used to pay through PayEazy.'],
             ['Do I earn more on Shop &amp; Earn with this card?','Yes. Cardholders earn 2× EazyPoints on every brand in Shop &amp; Earn.'],
             ['Terms and Conditions','Offers, discount limits and benefits are set by IndusInd Bank and EazyDiner and can change without notice. Read the latest terms in the EazyDiner app and on the IndusInd Bank website.']]}},
    title:'Eat out more,<br>pay a lot less', sub:'Two cards made with IndusInd Bank. Both come with EazyDiner Prime.', issuer:'Issued by IndusInd Bank',
    cards:[
      {id:'idb-platinum', img:'idb-platinum', short:'Platinum', n:'EazyDiner IndusInd Bank Platinum Credit Card', bank:'IndusInd Bank', fee:'Lifetime free', perk:'3 months of Prime + extra 20% off up to ₹500', meta:'500 welcome EazyPoints · 2X EazyPoints in the app',
       banner:'A free card that pays for dinner', bannerSub:'3 months of Prime + 500 EazyPoints on day one',
       worth:'₹1,095 of Prime + 500 EazyPoints', worthNote:'3 months of EazyDiner Prime and 500 welcome EazyPoints when you activate. No joining or annual fee, ever.',
       bill:{k:'A ₹2,500 dinner with Platinum', rows:[['Bill','₹2,500'],['Prime, 25% off','− ₹625','m'],['Extra 20% off on PayEazy','− ₹375','m'],['You pay','₹1,500','t']]},
       pts:[['25–50% off at 2,000+ restaurants','With the EazyDiner Prime that comes with the card'],['Extra 20% off on PayEazy','Up to ₹500 off a bill, 3 times a month'],['2X EazyPoints on the EazyDiner app','Plus 2× on every Shop &amp; Earn brand<span class="tipi" tabindex="0" role="note" data-tip="A suggestion for this programme: the EazyDiner card earns double on Shop &amp; Earn brands. Not an IndusInd Bank benefit today." onclick="event.stopPropagation()">i</span>'],['Prime renews free','Spend ₹30,000 in 90 days and get 3 more months of Prime']],
       src:'*Illustrative: Prime at its 25% minimum, then the card\'s extra 20% via PayEazy. **Shop &amp; Earn 2× is a proposal, not an IndusInd Bank benefit. Card benefits from Great.cards, 26 Nov 2026.'},
      {id:'idb-signature', img:'idb-signature', short:'Signature', n:'EazyDiner IndusInd Bank Signature Credit Card', bank:'IndusInd Bank', fee:'₹2,999 + GST a year', perk:'12 months of Prime + 2,000 EazyPoints', meta:'Prime renews with the card · The Postcard Hotel voucher',
       banner:'A year of Prime with your card', bannerSub:'12 months of Prime + 2,000 EazyPoints',
       worth:'₹3,550 of Prime + 2,000 EazyPoints', worthNote:'A full year of EazyDiner Prime, 2,000 welcome EazyPoints and a The Postcard Hotel voucher.',
       pts:[['A year of 25–50% off','12 months of EazyDiner Prime at 2,000+ restaurants and bars'],['Prime renews with the card','Pay the annual fee and Prime renews for another 12 months'],['2,000 welcome EazyPoints','Plus a The Postcard Hotel voucher'],['2× on Shop &amp; Earn brands','On every brand in this app']],
       src:'**Shop &amp; Earn 2× is a proposal, not an IndusInd Bank benefit. Prime value from IndusInd Bank\'s Signature benefit guide; fee from Great.cards, 26 Nov 2026.'}]},
  /* Other credit cards with an EazyDiner benefit (not the IndusInd co-brand cards). Checked 26 Nov 2026:
     PayEazy offers from eazydiner.com/payeazy (the page shows no end dates); Axis offer from Axis Bank's Dining Delights T&C, 1 Oct 2026 – 31 Jan 2027;
     Prime benefits from American Express and ICICI Bank card pages. Fees from Great.cards. Art: logos/cc/<img>.webp. Offers change: re-check before launch. */
  more:{
    groups:[
      {k:'prime', t:'Free EazyDiner Prime', s:'25–50% off at 2,000+ restaurants, included with the card', cards:[
        {id:'amex-plat-reserve', img:'amex-plat-reserve', n:'American Express Platinum Reserve Credit Card', bank:'American Express', perk:'Complimentary 12-month EazyDiner Prime', meta:'Enrol by 30 Nov 2026', fee:'₹10,000 + GST a year'},
        {id:'icici-emeralde-pm', img:'icici-emeralde-pm', n:'ICICI Bank Emeralde Private Metal Credit Card', bank:'ICICI Bank', perk:'EazyDiner Prime every year + 2,000 EazyPoints', meta:'Prime renews each year with the card', fee:'₹12,499 + GST a year'},
        {id:'amex-platinum', img:'amex-platinum', n:'American Express Platinum Card', bank:'American Express', perk:'Complimentary EazyDiner Prime', meta:'Charge card · also for supplementary cards', fee:'₹66,000 + GST a year'}]},
      {k:'pay', t:'Extra off when you pay with PayEazy', s:'Book or walk in, then pay the bill in the EazyDiner app', cards:[
        {id:'dbs-vantage', img:'dbs-vantage', n:'DBS Vantage Credit Card', bank:'DBS Bank', perk:'25% off up to ₹2,500', meta:'No minimum bill · once a month', fee:'₹20,000 + GST a year'},
        {id:'hsbc-premier-ed', img:'hsbc-premier-ed', n:'HSBC Premier Credit Card', bank:'HSBC', perk:'30% off up to ₹1,500', meta:'Bills of ₹3,000+ · once a month', fee:'₹12,000 + GST to join, ₹20,000 + GST a year'},
        {id:'hsbc-taj', img:'hsbc-taj', n:'HSBC Taj Credit Card', bank:'HSBC', perk:'30% off up to ₹1,500', meta:'Bills of ₹3,000+ · once a month', fee:'₹1,10,000 + GST a year'},
        {id:'axis-reserve', img:'axis-reserve', n:'Axis Bank Reserve Credit Card', bank:'Axis Bank', perk:'₹1,000 off + 50% off in birthday week', meta:'₹1,000 off bills of ₹5,000+ once a month · birthday 50% up to ₹2,000', fee:'₹50,000 + GST a year'},
        {id:'axis-magnus-burgundy', img:'axis-magnus-burgundy', n:'Axis Bank Magnus for Burgundy Credit Card', bank:'Axis Bank', perk:'₹1,000 off + 50% off in birthday week', meta:'₹1,000 off bills of ₹5,000+ once a month · birthday 50% up to ₹2,000', fee:'₹30,000 + GST a year'},
        {id:'idfc-private', img:'idfc-private', n:'IDFC FIRST Private Credit Card', bank:'IDFC FIRST Bank', perk:'₹1,000 off', meta:'Bills of ₹5,000+ · once a month', fee:'₹50,000 + GST a year'},
        {id:'idfc-gaj', img:'idfc-gaj', n:'IDFC FIRST Gaj Credit Card', bank:'IDFC FIRST Bank', perk:'₹1,000 off', meta:'Bills of ₹5,000+ · once a month', fee:'₹12,500 + GST a year'},
        {id:'hsbc-travelone', img:'hsbc-travelone', n:'HSBC TravelOne Credit Card', bank:'HSBC', perk:'10% off up to ₹1,000', meta:'Bills of ₹3,000+ · once a month', fee:'₹4,999 + GST a year'},
        {id:'idfc-mayura', img:'idfc-mayura', n:'IDFC FIRST Mayura Credit Card', bank:'IDFC FIRST Bank', perk:'₹400 off', meta:'Bills of ₹4,000+ · once a month', fee:'₹5,999 + GST a year'},
        {id:'idfc-indigo', img:'idfc-indigo', n:'IDFC FIRST IndiGo Credit Card', bank:'IDFC FIRST Bank', perk:'₹400 off', meta:'Bills of ₹4,000+ · once a month', fee:'₹4,999 + GST a year'},
        {id:'idfc-ashva', img:'idfc-ashva', n:'IDFC FIRST Ashva Credit Card', bank:'IDFC FIRST Bank', perk:'₹400 off', meta:'Bills of ₹4,000+ · once a month', fee:'₹2,999 + GST a year'},
        {id:'idfc-wow-black', img:'idfc-wow-black', n:'IDFC FIRST WOW! Black Credit Card', bank:'IDFC FIRST Bank', perk:'₹400 off', meta:'Bills of ₹4,000+ · once a month', fee:'₹750 + GST a year'}]}],
    also:[['Standard Chartered Beyond','25% off up to ₹2,500 · twice a month'],['HSBC Privé','30% off up to ₹2,000 · bills of ₹2,500+'],['Axis Bank Olympus','₹1,000 off bills of ₹5,000+ · birthday 50% off'],
      ['IndusInd Bank super-premium cards','Up to ₹3,000 off · once every six months'],['HDFC Bank Times Platinum · Times','15% · 10% off up to ₹1,500'],['Bandhan Bank Lumina · Flare · Ignite','25% up to ₹1,000 · 15% up to ₹750 · 15% up to ₹500'],
      ['IDBI Bank credit cards','15% off up to ₹1,000 · bills of ₹3,000+ · twice a month'],['RBL Bank credit cards','10% off up to ₹1,000 · bills of ₹3,500+'],['DBS Spark','15% off up to ₹500 · bills of ₹5,000+'],
      ['AU Small Finance Bank credit cards','₹500 off bills of ₹6,000+'],['Indian Bank Youth Visa','25% off up to ₹500'],['IDFC FIRST Diamond Reserve · Business Multiplier','₹400 off bills of ₹4,000+']],
    foot:'PayEazy offers as listed on eazydiner.com/payeazy; Axis Bank offer per its Dining Delights terms (1 Oct 2026 – 31 Jan 2027); Prime benefits per American Express and ICICI Bank. Checked 26 Nov 2026. One bank offer per bill; offers change and bank T&Cs apply.'},
  list:'Top cards for diners', by:'Ranked by Great.cards',
  cards:[
    {id:'hsbc-live-plus', n:'HSBC Live+ Credit Card', bank:'HSBC Bank', b:'10% cashback on dining, food delivery and groceries (₹1,200/month cap)', fee:'₹1,179 joining · ₹1,179 annual, waived at ₹2L spend', save:'₹16,500'},
    {id:'bob-eterna', n:'BOB Eterna Credit Card', bank:'Bank of Baroda', b:'15 reward points per ₹100 on dining, travel and online shopping', fee:'Free joining · ₹2,949 annual, waived at ₹2.5L spend', save:'₹15,151'},
    {id:'rbl-platinum-maxima', n:'RBL Platinum Maxima Credit Card', bank:'RBL Bank', b:'5X reward points every time you eat out and on groceries', fee:'₹2,360 joining · ₹2,360 annual'},
    {id:'hsbc-premier', n:'HSBC Premier Credit Card', bank:'HSBC Bank', b:'30% off dining bills, up to ₹1,500', fee:'₹14,160 joining · ₹23,600 annual'}],
  foot:'*Great.cards estimate for ₹10,000/month dining out, ₹3,000 food delivery and ₹5,000 online shopping, net of fees. Card data as of 26 Nov 2026.',
  track:'IndusInd Bank decides on your application and updates you directly.'
};
