/* ================= DATA ================= */
/* ============================================================================
   BANK — the only block a new bank needs to change.
   Everything downstream (names, colours, currency, codes, QR payloads, card
   list) is derived from here. build.py reads this block too: it paints the
   palette into the stylesheet, encodes the QR payloads, and refuses to build
   if anything below disagrees with itself.
   ========================================================================= */
const BANK = {
  id:        'axis',
  bank:      'Axis Bank',                 /* legal name, used in trust copy      */
  product:   'Axis Rewards',              /* the app's own name                  */
  short:     'Axis',                      /* adjective: "your Axis card"         */
  shop:      'Axis Shop',                 /* the in-app store                    */
  logo:      {mark:'axis', white:'axisw', gold:'axisg'},
  palette:   {ax:'#97144D', deep:'#5E0C30', soft:'#F6E7EE', mid:'#B5346B',
              field:['#B02359','#7A1040','#4A0A27'],     /* desktop backdrop    */
              auth:['#A5174F','#7B1040','#56092E'],      /* onboarding / signin */
              panel:['#A5174F','#5E0C30'],               /* feature cards       */
              dest:['#7B1040','#B5346B']},               /* travel artwork      */
  currency:  {key:'edge', n:'EDGE Rewards', unit:'pts', one:'point', rate:0.20,
              portal:'the EDGE Rewards portal'},
  /* One illustrative value is used throughout. Real redemption value varies by
     what the customer redeems for, so the app says so rather than implying a
     single universal rate. */
  valueNote: 'Shown at ₹0.20 a point. What a point is actually worth depends on what you redeem it for.',
  codes:     {store:'AX-', order:'AX', voucher:'AXS-', qr:'AXISREWARDS/'},
  cards:     [{id:'neo',   n:'Neo',          pts:'edge',  note:''},
              {id:'myzone',n:'My Zone',      pts:'edge',  note:''},
              {id:'select',n:'Select',       pts:'edge',  note:''},
              {id:'magnus',n:'Magnus',       pts:'edge',  note:''},
              {id:'atlas', n:'Atlas',        pts:'miles', note:''},
              {id:'flip',  n:'Flipkart Axis',pts:'none',  note:''}],
  /* note: a VERIFIED, quotable line about what the card itself earns. Left
     blank on purpose — an unverified earn rate is a credibility risk with the
     bank's own product team. Fill it only from the bank's published terms. */
  cardsInForce: 16.1e6,
  leaveBehind: false,                     /* true strips the demo switcher      */
};


const CARDS = BANK.cards;
const PTS = { [BANK.currency.key]: BANK.currency, miles: BANK.miles || {n:'Miles', unit:'miles', one:'mile', rate:1.00}, none:{n:'Cashback', unit:'', one:'', rate:1} };
const USERS = [
  {id:'kabir', n:'Kabir', card:'select', city:'Bengaluru', last4:'3308', mob:'99··· ···21', first:true,
   usual:0, bal:0, bask:1.4, since:null, count:0, ledger:[],
   sp3:[{b:'amazon',spent:31000,n:14},{b:'croma',spent:22000,n:2},{b:'sky',spent:17000,n:2},{b:'myntra',spent:14000,n:5},{b:'nykaa',spent:6000,n:3},{b:'jio',spent:3000,n:3}],
   up:[{t:'Amazon', b:'amazon', basket:2100},{t:'Jio postpaid', bill:'jio', basket:999},{t:'Flights · Goa', b:'sky', trip:'Goa', basket:18400}]},
  {id:'metro', n:'Aarav', card:'myzone', city:'Delhi NCR', last4:'0921', mob:'98··· ···59',
   usual:269, bal:2884, bask:1.0, since:'March 2025', count:31,
   sp3:[{b:'amazon',spent:17400,n:9},{b:'croma',spent:12400,n:1},{b:'flipk',spent:9600,n:6},{b:'myntra',spent:7200,n:3},{b:'sky',spent:5000,n:1},{b:'vi',spent:2500,n:3}],
   up:[{t:'Flipkart', b:'flipk', basket:3200},{t:'Myntra', b:'myntra', basket:2400},{t:'Vi postpaid', bill:'vi', basket:849}],
   ledger:[{brand:'Flipkart', b:'flipk', val:96, gmv:3200, ago:2, stage:'pending'}, {brand:'Amazon', b:'amazon', val:105, gmv:2100, ago:2}, {brand:'Myntra', b:'myntra', val:192, gmv:2400}, {brand:'Croma', b:'croma', val:124, gmv:6200}, {brand:'Amazon', b:'amazon', val:98, gmv:1960}]},
  {id:'burg', n:'Meera', card:'magnus', city:'Mumbai', last4:'7702', mob:'97··· ···88',
   usual:1235, bal:9620, bask:1.6, since:'January 2025', count:52,
   sp3:[{b:'sky',spent:41000,n:3},{b:'book',spent:38000,n:2},{b:'ax',spent:29800,n:2,store:true},{b:'hb',spent:29400,n:1,store:true},{b:'ajio',spent:16600,n:5},{b:'myntra',spent:15400,n:4},{b:'nykaa',spent:12800,n:6}],
   up:[{t:'Flights · London', b:'sky', trip:'London', basket:58400},{t:'Hotel · London', b:'book', trip:'London', basket:24600}],
   ledger:[{brand:'AJIO', b:'ajio', val:211, gmv:3520, ago:2, stage:'pending'}, {brand:'Myntra', b:'myntra', val:307, gmv:3840}, {brand:'Hugo Boss · in store', b:'hb', val:1588, gmv:26460, on:'24 Aug', store:true}, {brand:'Skyscanner', b:'sky', val:1178, gmv:29440}]},
  {id:'saver', n:'Neha', card:'neo', city:'Indore', last4:'4417', mob:'70··· ···04',
   usual:268, bal:1140, bask:0.7, since:'June 2025', count:14,
   sp3:[{b:'hkv',spent:3900,n:3},{b:'flipk',spent:4500,n:4},{b:'amazon',spent:4400,n:5},{b:'trends',spent:2200,n:1,store:true},{b:'elec',spent:3300,n:3}],
   up:[{t:'Flipkart', b:'flipk', basket:2240},{t:'HK Vitals', b:'hkv', basket:910},{t:'Electricity · MPPKVVCL', bill:'elec', basket:1140}],
   ledger:[{brand:'HK Vitals', b:'hkv', val:182, gmv:910, ago:2, stage:'pending'}, {brand:'Reliance Trends · in store', b:'trends', val:116, gmv:1936, on:'22 Aug', store:true}, {brand:'Flipkart', b:'flipk', val:67, gmv:2240}, {brand:'Amazon', b:'amazon', val:74, gmv:1470}]},
  {id:'farhan', n:'Farhan', card:'atlas', city:'Hyderabad', last4:'5526', mob:'96··· ···37',
   usual:633, bal:4120, bask:1.5, since:'April 2025', count:22,
   sp3:[{b:'sky',spent:52000,n:4},{b:'book',spent:41000,n:3},{b:'amazon',spent:19000,n:8},{b:'myntra',spent:12000,n:3},{b:'jio',spent:4500,n:3}],
   up:[{t:'Flights · Dubai', b:'sky', trip:'Dubai', basket:18400},{t:'Hotel · Dubai', b:'book', trip:'Dubai', basket:24600},{t:'Jio postpaid', bill:'jio', basket:1499}],
   ledger:[{brand:'Amazon', b:'amazon', val:190, gmv:3150, ago:2, stage:'pending'}, {brand:'Skyscanner', b:'sky', val:1040, gmv:27600}, {brand:'Myntra', b:'myntra', val:480, gmv:3600}, {brand:'Amazon', b:'amazon', val:190, gmv:3150}]},
  {id:'priya', n:'Priya', card:'flip', city:'Pune', last4:'8813', mob:'95··· ···46',
   usual:180, bal:1620, bask:0.85, since:'May 2025', count:9,
   sp3:[{b:'flipk',spent:16000,n:9},{b:'myntra',spent:9000,n:4},{b:'nykaa',spent:5000,n:3},{b:'derma',spent:3000,n:2},{b:'jio',spent:3000,n:3}],
   up:[{t:'Flipkart', b:'flipk', basket:2720},{t:'Myntra', b:'myntra', basket:2040},{t:'Jio recharge', bill:'jio', basket:899}],
   ledger:[{brand:'Flipkart', b:'flipk', val:160, gmv:2720, ago:2, stage:'pending'}, {brand:'Nykaa', b:'nykaa', val:300, gmv:1360}, {brand:'Flipkart', b:'flipk', val:80, gmv:2720}]},
];
const BRANDS = [
  {id:'amazon',n:'Amazon',       c:'#232F3E',i:'a', r:5,  cat:'Marketplaces',  basket:2100},
  {id:'myntra',n:'Myntra',       c:'#E5197F',i:'M', r:8,  cat:'Fashion',     basket:2400},
  {id:'flipk', n:'Flipkart',     c:'#2874F0',i:'F', r:3,  cat:'Marketplaces',  basket:3200},
  {id:'nykaa', n:'Nykaa',        c:'#E80071',i:'N', r:6,  cat:'Beauty',      basket:1600},
  {id:'ajio',  n:'AJIO',         c:'#2D2D2D',i:'A', r:6,  cat:'Fashion',     basket:2200},
  {id:'derma', n:'The Derma Co', c:'#0F7B6C',i:'D', r:18, cat:'Beauty',      basket:1450},
  {id:'hkv',   n:'HK Vitals',    c:'#1B4F9C',i:'H', r:20, cat:'Pharmacy',    basket:1300},
  {id:'croma', n:'Croma',        c:'#0F9D58',i:'C', r:2,  cat:'Electronics', basket:6200},
  {id:'sky',   n:'Skyscanner',   c:'#0770E3',i:'S', r:4,  cat:'Travel',      basket:18400},
  {id:'book',  n:'Booking.com',  c:'#003580',i:'B', r:6,  cat:'Travel',      basket:24600},
];
const CATALOG = [
  {id:'westside',n:'Westside',      c:'#C8102E',i:'W',r:7, cat:'Fashion',   basket:2600},
  {id:'levis',   n:"Levi's",        c:'#B4131A',i:'L',r:9, cat:'Fashion',   basket:3100},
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
  {id:'reldig',  n:'Reliance Digital',c:'#0A4B9C',i:'R',r:2, cat:'Electronics',basket:8400},
  {id:'boat',    n:'boAt',          c:'#E4002B',i:'b',r:11,cat:'Electronics',basket:2400},
  {id:'noise',   n:'Noise',         c:'#111111',i:'N',r:12,cat:'Electronics',basket:2600},
  {id:'samsung', n:'Samsung Shop',  c:'#1428A0',i:'S',r:3, cat:'Electronics',basket:19500},
  {id:'lenovo',  n:'Lenovo',        c:'#E2231A',i:'L',r:4, cat:'Electronics',basket:47000},
  {id:'mmt',     n:'MakeMyTrip',    c:'#EB2226',i:'M',r:5, cat:'Travel',    basket:16800},
  {id:'yatra',   n:'Yatra',         c:'#EE1C25',i:'Y',r:6, cat:'Travel',    basket:14200},
  {id:'cleartrip',n:'Cleartrip',    c:'#F47B20',i:'C',r:5, cat:'Travel',    basket:15600},
  {id:'agoda',   n:'Agoda',         c:'#5B3CC4',i:'A',r:8, cat:'Travel',    basket:11400},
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
  {id:'gcamazon',n:'Amazon Pay',    c:'#232F3E',i:'A',r:1, cat:'Gift cards',basket:2000},
  {id:'gctanishq',n:'Tanishq',      c:'#8A1538',i:'T',r:2, cat:'Gift cards',basket:25000},
  {id:'gcuber', n:'Uber',           c:'#111111',i:'U',r:2, cat:'Gift cards',basket:1500},
  {id:'gcbms',  n:'BookMyShow',     c:'#C4242B',i:'B',r:3, cat:'Gift cards',basket:1200},
];
const BILLS = [
  {id:'jio',     n:'Jio',              c:'#0A2885',i:'J', r:1, cat:'Bills', kind:'Prepaid recharge',  basket:899, lk:'jiob'},
  {id:'vi',      n:'Vi',               c:'#EE1C25',i:'V', r:1, cat:'Bills', kind:'Postpaid',      basket:849},
  {id:'elec',    n:'Electricity',      c:'#5B5F68',i:'E', svg:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',r:1, cat:'Bills', kind:'State electricity board',  basket:1140},
  {id:'tatapower',n:'Tata Power',      c:'#0072BC',i:'T', r:1, cat:'Bills', kind:'Electricity',   basket:2400},
  {id:'act',     n:'ACT Fibernet',     c:'#ED1C24',i:'A', r:2, cat:'Bills', kind:'Broadband',     basket:1500},
  {id:'gas',     n:'Indane Gas',       c:'#E8552B',i:'G', svg:'<path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/>', r:1, cat:'Bills', kind:'LPG booking',        basket:903},
];
const CATS = [
  ['Fashion','<path d="M8 4l4 3 4-3 4 3-2 3-2-1v11H8V9L6 10 4 7z"/>'],
  ['Beauty','<path d="M9 3h6l-1 4h-4zM8 7h8v11a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3z"/><path d="M8 12h8"/>'],
  ['Electronics','<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>'],
  ['Travel','<path d="M2 13l9-2 4-8 2 1-2 7 6-1 1 2-6 2-2 7-2 1 0-8-9 2z"/>'],
  ['Groceries','<path d="M4 6h16l-2 12H6zM9 6V4a3 3 0 0 1 6 0v2"/>'],
  ['Pharmacy','<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 9v6M9 12h6"/>'],
  ['Marketplaces','<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>'],
  ['Gift cards','<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12h18M12 8v12"/>'],
];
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
const RANK = {
  kabir: ['amazon','myntra','croma','nykaa','flipk','ajio','derma','mmt'],
  metro: ['myntra','amazon','croma','flipk','ajio','nykaa','derma','hkv'],
  burg:  ['nykaa','book','ajio','myntra','amazon','croma','agoda','flipk'],
  saver: ['derma','hkv','flipk','amazon','bigbasket','tata1mg','myntra','nykaa'],
  farhan:['book','amazon','mmt','myntra','croma','ajio','agoda','flipk'],
  priya: ['flipk','myntra','nykaa','amazon','derma','mamaearth','ajio','hkv'],
};
const BOOST = { kabir:{id:'amazon', r:8, tag:'Higher rate this week'}, metro:{id:'croma', r:4, tag:'Higher rate this week'}, burg:{id:'nykaa', r:10, tag:'Higher rate this week'},
                saver:{id:'derma', r:22, tag:'Welcome rate on your first order'}, farhan:{id:'mmt', r:7, tag:'Higher rate this week'}, priya:{id:'myntra', r:10, tag:'Higher rate this week'} };
const EXCL = {kabir:'derma', metro:'hkv', burg:'forest', saver:'truemeds', farhan:'agoda', priya:'snitch'};   /* one bank-only rate per cardholder */
const EXCL_R = {derma:22, hkv:24, forest:16, truemeds:26, agoda:10, snitch:18};
/* ANCHORS: one brand per category holds the anchor slot — the full-width card at the top of the category page and the first tile in that category's strip. LAUNCH: brands on a 90-day launch rate get a chip. Both are bank data; empty by default. */
const ANCHORS = {};
const LAUNCH = [];
const CCARDS = null;   /* partner Credit Cards screen (ccards / ccapply); off unless data.js defines it */
function anchorOf(c){ if(LIVE) return LV.offers.find(b=>b.loc&&b.loc===ANCHORS[c]&&b.cat===c) || null; const id=ANCHORS[c]; return id && brand(id) ? brand(id) : null; }
function isLaunch(b){ return LAUNCH.includes(b.id); }
const STORES = [
  {id:'ax_d', lk:'ax', n:'Armani Exchange', mall:'Select Citywalk, Saket',   d:3.4, off:15, tier:'B', c:'#1A1A1A',i:'AX', city:'Delhi NCR', k:'Fashion'},
  {id:'coach_d', lk:'coach', n:'Coach',          mall:'DLF Emporio, Vasant Kunj', d:6.2, off:12, tier:'B', c:'#5C3A21',i:'CO', city:'Delhi NCR', k:'Fashion'},
  {id:'ethos_d', lk:'ethos', n:'Ethos Watches',  mall:'Select Citywalk, Saket',   d:3.4, off:8,  tier:'C', c:'#1F3A5F',i:'ET', city:'Delhi NCR', k:'Watches'},
  {id:'social_d', lk:'social', n:'SOCIAL',        mall:'Hauz Khas Village',        d:2.8, off:20, tier:'F', c:'#C8471B',i:'SO', city:'Delhi NCR', k:'Dining'},
  {id:'ax',    n:'Armani Exchange', mall:'Palladium, Lower Parel',   d:2.1, off:15, tier:'B', c:'#1A1A1A',i:'AX', city:'Mumbai', k:'Fashion'},
  {id:'coach', n:'Coach',           mall:'Jio World Plaza, BKC',     d:4.8, off:12, tier:'B', c:'#5C3A21',i:'CO', city:'Mumbai', k:'Fashion'},
  {id:'hb',    n:'Hugo Boss',       mall:'Palladium, Lower Parel',   d:2.1, off:10, tier:'B', c:'#000000',i:'HB', city:'Mumbai', k:'Fashion'},
  {id:'ethos', n:'Ethos Watches',   mall:'Phoenix, Kurla',           d:7.3, off:8,  tier:'C', c:'#1F3A5F',i:'ET', city:'Mumbai', k:'Watches'},
  {id:'social',n:'SOCIAL',          mall:'Palladium, Lower Parel',   d:2.1, off:20, tier:'F', c:'#C8471B',i:'SO', city:'Mumbai', k:'Dining'},
  {id:'trends',n:'Reliance Trends', mall:'Treasure Island',          d:1.2, off:12, tier:'M', c:'#0B6E4F',i:'RT', city:'Indore', k:'Fashion'},
  {id:'hamleys',n:'Hamleys',        mall:'Phoenix Citadel',          d:3.6, off:10, tier:'M', c:'#B01E2E',i:'HA', city:'Indore', k:'Kids'},
  {id:'social2', lk:'social', n:'SOCIAL',         mall:'Phoenix Citadel',          d:3.6, off:20, tier:'F', c:'#C8471B',i:'SO', city:'Indore', k:'Dining'},
  {id:'ax_b', lk:'ax', n:'Armani Exchange', mall:'UB City',                    d:2.6, off:15, tier:'B', c:'#1A1A1A',i:'AX', city:'Bengaluru', k:'Fashion'},
  {id:'hb_b', lk:'hb', n:'Hugo Boss',       mall:'UB City',                    d:2.6, off:10, tier:'B', c:'#000000',i:'HB', city:'Bengaluru', k:'Fashion'},
  {id:'coach_b', lk:'coach', n:'Coach',     mall:'Phoenix Mall of Asia',       d:9.1, off:12, tier:'B', c:'#5C3A21',i:'CO', city:'Bengaluru', k:'Fashion'},
  {id:'social_b', lk:'social', n:'SOCIAL',  mall:'Church Street',              d:1.9, off:20, tier:'F', c:'#C8471B',i:'SO', city:'Bengaluru', k:'Dining'},
  {id:'ax_h', lk:'ax', n:'Armani Exchange', mall:'Sarath City Capital Mall',   d:5.4, off:15, tier:'B', c:'#1A1A1A',i:'AX', city:'Hyderabad', k:'Fashion'},
  {id:'coach_h', lk:'coach', n:'Coach',     mall:'Sarath City Capital Mall',   d:5.4, off:12, tier:'B', c:'#5C3A21',i:'CO', city:'Hyderabad', k:'Fashion'},
  {id:'ethos_h', lk:'ethos', n:'Ethos Watches', mall:'Banjara Hills',          d:2.2, off:8,  tier:'C', c:'#1F3A5F',i:'ET', city:'Hyderabad', k:'Watches'},
  {id:'social_h', lk:'social', n:'SOCIAL',  mall:'Jubilee Hills',              d:3.0, off:20, tier:'F', c:'#C8471B',i:'SO', city:'Hyderabad', k:'Dining'},
  {id:'trends_p', lk:'trends', n:'Reliance Trends', mall:'Phoenix Marketcity', d:4.1, off:12, tier:'M', c:'#0B6E4F',i:'RT', city:'Pune', k:'Fashion'},
  {id:'hamleys_p', lk:'hamleys', n:'Hamleys', mall:'Phoenix Marketcity',       d:4.1, off:10, tier:'M', c:'#B01E2E',i:'HA', city:'Pune', k:'Kids'},
  {id:'social_p', lk:'social', n:'SOCIAL',  mall:'Koregaon Park',              d:2.4, off:20, tier:'F', c:'#C8471B',i:'SO', city:'Pune', k:'Dining'},
];
const STORE_RATE = 6;
const NSLOTS = [[36,58],[60,72],[48,34],[26,26],[74,46],[86,68],[66,22]];
const DOMAINS = {amazon:'amazon.in', myntra:'myntra.com', flipk:'flipkart.com', nykaa:'nykaa.com', ajio:'ajio.com', derma:'thedermaco.com', hkv:'hkvitals.com', croma:'croma.com', sky:'skyscanner.co.in', book:'booking.com',
  westside:'westside.com', levis:'levi.in', puma:'in.puma.com', bata:'bata.com', biba:'biba.in', fabindia:'fabindia.com', maxf:'maxfashion.in', snitch:'snitch.co.in', sugar:'sugarcosmetics.com', mamaearth:'mamaearth.in', plum:'plumgoodness.com', minimalist:'beminimalist.co', tbs:'thebodyshop.in', forest:'forestessentialsindia.com',
  reldig:'reliancedigital.in', boat:'boat-lifestyle.com', noise:'gonoise.com', samsung:'samsung.com/in', lenovo:'lenovo.com/in', mmt:'makemytrip.com', yatra:'yatra.com', cleartrip:'cleartrip.com', agoda:'agoda.com', irctc:'irctc.co.in', zostel:'zostel.com',
  bigbasket:'bigbasket.com', zepto:'zeptonow.com', licious:'licious.in', cdelight:'countrydelight.in', jiomart:'jiomart.com', tata1mg:'1mg.com', netmeds:'netmeds.com', pharmeasy:'pharmeasy.in', apollo:'apollopharmacy.in', truemeds:'truemeds.in',
  gcamazon:'amazon.in', gctanishq:'tanishq.co.in', gcuber:'uber.com', gcbms:'bookmyshow.com'};
/*__LOGOS__*/
/*__TUT__*/
/*__QRS__*/

/* ledger values derive from the brand's standard rate on the recorded amount, so history and rate tables always agree */
USERS.forEach(u=>u.ledger.forEach(l=>{ const b=[...BRANDS,...CATALOG].find(x=>x.id===l.b); l.val = l.store ? l.gmv*STORE_RATE/100 : b ? l.gmv*b.r/100 : l.val; }));
/* ---- dates are relative to today so the demo never shows a past 'due' or a stale month ---- */
const NOW=new Date();
function dPlus(n){ const d=new Date(NOW); d.setDate(d.getDate()+n); return d; }
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function fmtD(d){ return d.getDate()+' '+MON[d.getMonth()]; }
const MONTH=['January','February','March','April','May','June','July','August','September','October','November','December'][NOW.getMonth()];
USERS.forEach(u=>{ u.up.forEach((x,i)=>{ x.when=fmtD(dPlus(x.days!=null?x.days:2+i*5)); }); u.ledger.forEach((l,i)=>{ const ago=l.ago!=null?l.ago:3+i*9; const d=dPlus(-ago); l.on=fmtD(d); l.m = d.getMonth()===NOW.getMonth() ? 'cur' : 'old'; }); });
/* ================= STATE ================= */
const S = { spent:{}, user:null, screen:'splash', ctx:{}, hist:[], orders:[], welcomed:{}, sideOpen:false, nq:'', codes:{}, help:{}, otp:'', q:'', city:null, filt:'All', sheet:null, ob:0, alerts:true };
const $ = s => document.querySelector(s);
const user = () => LIVE ? LV.user : USERS.find(u=>u.id===S.user);
const card = () => CARDS.find(c=>c.id===user().card) || {id:'', n:BANK.short+' card', pts:BANK.currency.key, note:''};
const unit = () => PTS[card().pts];
const money = n => '₹'+Math.round(n).toLocaleString('en-IN');
const fmtN = n => Math.round(n).toLocaleString('en-IN');
const ALL = () => [...BRANDS, ...CATALOG];
const SURNAME={kabir:'Mehra', metro:'Rao', burg:'Kapoor', saver:'Verma', farhan:'Siddiqui', priya:'Nair'};
const PROFILE={kabir:'First-time user', metro:'Everyday shopper', burg:'Premium cardholder', saver:'Value shopper', farhan:'Miles collector', priya:'Cashback card'};
const PROFILE_D={kabir:'Has a Select card, never opened the app. Sees the walkthrough, then what the last 3 months could have earned.', metro:'My Zone, Delhi NCR. Shops Amazon and Flipkart, orders in every state: pending, confirmed, credited.', burg:'Magnus, Mumbai. High spend, travel and beauty. Points-first, hotels and flights booked in the app.', saver:'Neo, Indore. Value brands, bills and gift cards. Tier-2 city with fewer stores nearby.', farhan:'Atlas, Hyderabad. Earns miles, not points. Every number in the app is in miles.', priya:'Flipkart Axis, Pune. Cashback card: rupees everywhere, no points.'};
const brand = id => LIVE ? (LV.byId[id] || null) : ALL().find(b=>b.id===id) || BILLS.find(b=>b.id===id) || BRANDS.find(b=>b.id===id);
const storeOf = id => STORES.find(s=>s.id===id);

/* ---- the card decides the unit; the customer never chooses ---- */
function toU(val){ const u=unit(); return card().pts==='none' ? Math.round(val) : Math.round(val/u.rate); }
function big(val){ const u=unit(); return card().pts==='none' ? money(val) : fmtN(toU(val))+' '+u.unit; }
function bigHtml(val, cls){ const u=unit(); return card().pts==='none' ? `<span class="pts ${cls||''}">${money(val)}</span>` : `<span class="pts ${cls||''}">${fmtN(toU(val))}<small>${u.unit}</small></span>`; }
function worth(val){ return (BANK.hideWorth || card().pts==='none' || !Math.round(val)) ? '' : 'worth '+money(val); }
function rateU(r,b){ const p=card().pts; if(b && b.flat){ const n=Math.round(b.flat/unit().rate); return {n:n.toLocaleString('en-IN'), s:unit().unit+' per order'}; } if(p==='none') return {n:r+'%', s:'back'}; const n=Math.round(r/unit().rate); return {n:(b&&b.tiered?'up to ':'')+n.toLocaleString('en-IN'), s:(n===1?unit().one:unit().unit)+' per ₹100'}; }
function rateStr(r){ const x=rateU(r); return `<span style="white-space:nowrap">${x.n} ${x.s}</span>`; }
/* a tier (card or membership) may carry mult: every base rate is scaled by it. Boosts and personalised rates are quoted as-is. */
function myRate(b){ const bo=BOOST[S.user]; if(bo && bo.id===b.id) return bo.r; if(EXCL_R[b.id]) return EXCL_R[b.id]; const m=card().mult||1; if(WEEKLY.includes(b.id) && !RANK[S.user].includes(b.id)) return Math.round(b.r*1.5*m); return Math.round(b.r*m*2)/2; }
function isExcl(b){ return !!EXCL_R[b.id]; }
function boostFor(){ const bo=BOOST[S.user]; if(!PHASES || P1(brand(bo.id))) return bo; const id=[...WEEKLY,...RANK[S.user]].find(i=>P1(brand(i))); const b=brand(id); return {id, r:Math.round(b.r*1.5), tag:'Higher rate this week'}; }
function boostOf(b){ const bo=BOOST[S.user]; if(bo && bo.id===b.id) return bo; if(WEEKLY.includes(b.id) && !RANK[S.user].includes(b.id)) return {id:b.id, r:Math.round(b.r*1.5), tag:'Boosted this week'}; return null; }
function usualOf(b){ const u=user(), h=u.sp3.find(x=>x.b===b.id); return h ? Math.round(h.spent/h.n) : Math.round(b.basket*u.bask); }
function mine(b){ return !!user().sp3.find(x=>x.b===b.id); }
function orderWord(b){ return mine(b) ? 'your usual' : 'a'; }
function orderNoun(b){ return b.cat==='Travel' ? 'booking' : b.cat==='Gift cards' ? 'purchase' : 'order'; }
function tblFor(b){ const t=RATES[b.id]; if(!t) return null; const d=myRate(b)-b.r; return d>0 ? t.map(([n,x])=>[n,x+d]) : t; }
function estRate(b){ const t=tblFor(b); return t ? t[t.length-1][1] : myRate(b); }
function estOn(b, amt){ return amt*estRate(b)/100; }
function earnOn(b, amt){ return amt*myRate(b)/100; }
const FLIGHTS={id:'sky', lk:'axis', n:'Flights', c:'#97144D', i:'F', r:7, cat:'Travel'};   /* past Skyscanner bookings count as flights booked in the app */
function histBrand(id){ return id==='sky' ? FLIGHTS : (brand(id) && !BILLS.find(y=>y.id===id) ? brand(id) : null); }
function projection(){ const u=user(), rows=u.sp3.filter(x=>!x.store&&histBrand(x.b)).map(x=>({b:histBrand(x.b), val:x.spent*histBrand(x.b).r/100})); const tot=rows.reduce((a,x)=>a+x.val,0); const top=rows.sort((a,b)=>b.val-a.val).slice(0,3).map(x=>x.b.n); return {tot, names: top.length>2 ? top.slice(0,2).join(', ')+' and '+top[2] : top.join(' and ')}; }
function cardName(){ const c=card(); return c.pts==='none' || c.n.indexOf(BANK.short)===0 ? c.n : BANK.short+' '+c.n; }
function lands(){ return card().pts==='none' ? 'lands' : 'land'; }
/* membership mode: no card behind the customer. acct() names where points land; acctLine() replaces 'Card ···· 1234'. */
const MEMBER = BANK.member || null;
function acct(){ return MEMBER ? MEMBER.account : 'your card'; }
/* membership mode: points land in the partner's one existing balance, so never name a programme balance */
function balTo(){ return MEMBER ? (MEMBER.balance || 'your '+unit().n+' balance') : 'your '+BANK.product+' balance'; }
function acctLine(){ return MEMBER ? cardName() : cardName()+' ···· '+user().last4; }
function payWith(){ return MEMBER ? 'pay however you like' : 'pay with your '+card().n; }
function follows(){ return card().pts==='none' ? 'follows' : 'follow'; }

/* ---- logos ---- */
function logo(b, cls){ const k=b.lk||b.id, ai=BANK.dineHome&&LOGOS['app_'+b.id], src=ai||LOGOS[k]||b.img; return `<div class="mono ${cls||''}${ai?' app':''}">${src?`<img src="${esc(src)}" alt="">`:b.svg?`<span class="mg" style="color:${b.c};background:${b.c}14"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round">${b.svg}</svg></span>`:`<span class="mg" style="color:${b.c};background:${b.c}14">${esc(b.i)}</span>`}</div>`; }
function ic(d){ return `<svg viewBox="0 0 24 24">${d}</svg>`; }
/* a small (i) that explains a number or a proposal on hover or tap; BANK.tips holds the wording so the engine stays partner-neutral */
function tip(k, cls){ const t=(BANK.tips||{})[k]; return t?`<span class="tipi ${cls||''}" tabindex="0" role="note" aria-label="${esc(t)}" data-tip="${esc(t)}" onclick="event.stopPropagation()">i</span>`:''; }
const I = {
  back:'<path d="M15 18l-6-6 6-6"/>', chev:'<path d="M9 18l6-6-6-6"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>', brands:'<path d="M3 12l9-9 9 9-9 9z"/><path d="M12 8v.01"/>', pin:'<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>', pts:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9 10.5h4.5a1.5 1.5 0 0 1 0 3H9"/>',
  bill:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>', plane:'<path d="M2 13l9-2 4-8 2 1-2 7 6-1 1 2-6 2-2 7-2 1 0-8-9 2z"/>', tag:'<path d="M20 12l-8 8-9-9V4h7z"/><circle cx="7.5" cy="7.5" r="1.2"/>', store:'<path d="M3 9l2-5h14l2 5M3 9h18v11H3zM9 20v-6h6v6"/>',
  open:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>', cart:'<path d="M3 4h2l2.5 11h11L21 7H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>', star:'<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.3 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>', qr:'<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h3v3M20 14v6h-6"/>', check:'<path d="M5 12l4 4L19 6"/>',
  gift:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12h18M12 8v12M12 8c-3 0-4.5-1.5-4.5-3S9 2.5 12 8c3-5.5 4.5-4.5 4.5-3S15 8 12 8z"/>',
  bed:'<path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 18h18M5 9V6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M8 9h8"/>', swap:'<path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>', help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.01"/>', out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
};

/* ================= ROUTER ================= */
const TABS = [['home','Home',I.home],['brands','Brands',I.tag],['near','Near you',I.pin],['points','Activity',I.star]].filter(t=>!(BANK.hideRoadmap && t[0]==='near'));
if(BANK.dineHome && CCARDS) TABS.splice(2,0,['ccards','Cards',I.card]);   /* Credit Cards as a bottom tab */
const ROOTS = ['home','brands','near','points'];
if(BANK.dineHome && CCARDS){ ROOTS.push('ccards'); }
const AUTH = ['splash','signin','otp','found','first','noentry','withdrawn','blocked'];
if(TUT) AUTH.push('tutorial');   /* full-screen tutorial: no tab bar, not kept in back history */
/* ---- bank-driven behaviour. All three are optional in BANK; absent means the engine defaults (sign-in flow, every feature live). ----
   entry: 'token' -> the customer arrives identified by the bank's signed token; no sign-in, no OTP, one welcome+consent screen.
   phases: {instore:3, shop:2, travel:3, bills:2, giftcards:2} -> those features stay visible, dimmed, and open a note instead of a journey. */
const TOKEN_ENTRY = BANK.entry === 'token';
const LIVE = !!BANK.api;   /* identity and data from the backend; no demo profiles */
const PHASES = BANK.phases || null;
const PH_DEF = {
  shop:     {t: BANK.shop,          d:'A member-price store inside the app with points redemption at checkout. Needs its own commercial model and merchant-of-record decisions, so it follows the marketplace rather than launching with it.'},
  bills:    {t:'Bill payments',      d:'Phone, power and gas bills paid in-app with points on every payment. A separate biller integration; sequenced after the marketplace is live and tracking cleanly.'},
  giftcards:{t:'Gift cards',         d:'Gift cards bought with card or points. Runs on a voucher rail with different economics from affiliate cashback, so it is a later phase.'},
  instore:  {t:'In-store rewards',   d:'Card-linked and QR-based rewards at physical stores. Offline attribution rails do not exist in India today; this is built once the online marketplace is proving volume.'},
  travel:   {t:'Travel',             d:'Flights and hotels with points earned and redeemed. Travel stays on the bank\'s existing stack for now and joins the programme later.'},
};
function phOf(key){ if(!PHASES || !PHASES[key]) return null; return Object.assign({p:PHASES[key], key}, PH_DEF[key]); }
const PHASE_SCREEN = {axstore:'shop', bought:'shop', bills:'bills', bill:'bills', paid:'bills', vouchers:'giftcards', near:'instore', store:'instore', qr:'instore', redeemed:'instore', travel:'travel', tbook:'travel', tdone:'travel'};
const PHASE_CAT = {'Travel':'travel', 'Bills':'bills', 'Gift cards':'giftcards', 'In store':'instore'};
function phScreen(sc){ return phOf(PHASE_SCREEN[sc]); }
function phCat(c){ return phOf(PHASE_CAT[c]); }
const P1 = b => !!b && !phCat(b.cat);   /* a brand the Phase 1 marketplace can offer */
function go(screen, ctx, replace){
  const ph = phScreen(screen) || (screen==='cat' && ctx && phCat(ctx.c)) || (screen==='brand' && ctx && brand(ctx.b) && phCat(brand(ctx.b).cat));
  if(ph){ S.sheet={kind:'phase', ph}; paint(); return; }
  if(!replace && !AUTH.includes(S.screen) && S.screen!==screen) S.hist.push({screen:S.screen, ctx:S.ctx, y:$('#screen').scrollTop}); S.screen=screen; S.ctx=ctx||{}; S.sheet=null; paint(); $('#screen').scrollTop=0; }
function back(){ const h=S.hist.pop(); if(h){ S.screen=h.screen; S.ctx=h.ctx; S.sheet=null; paint(); $('#screen').scrollTop=h.y||0; } else tab('home'); }
function tab(id){ S.hist=[]; S.q=''; S.filt='All'; go(id,{},true); }
function paintSide(){ const el=$('#side'); if(!el) return; if(BANK.leaveBehind || LIVE){ el.innerHTML=''; return; } /*demo{*/const u=user();
  el.innerHTML = S.sideOpen
    ? `<div class="sk">${MEMBER?'Viewing as':'Demo'}</div><div class="sh">${MEMBER?'Pick a member':'Choose a profile'}</div><div class="plist">${USERS.map(x=>{ const c=CARDS.find(y=>y.id===x.card); return `<button class="p ${x.id===S.user?'on':''}" onclick="switchTo('${x.id}')">${cardArt(x,true)}<div><div class="t">${PROFILE[x.id]}</div><div class="s">${x.n} · ${c.n}${x.last4?' ···· '+x.last4:''} · ${x.city}</div></div></button>`; }).join('')}</div><button class="sclose" onclick="S.sideOpen=false;paintSide()">${MEMBER?'Done':'Close'}</button>`
    : `<div class="sk">${MEMBER?'Viewing as':'Demo'}</div><div class="sh">${u?(MEMBER?esc(u.n)+' · '+PROFILE[S.user]:PROFILE[S.user]):'No one signed in'}</div><div class="ss">${u?PROFILE_D[S.user]:(TOKEN_ENTRY?'Identity comes from the '+(MEMBER?'partner':'bank')+'\'s signed token.':'The walkthrough runs before sign-in.')}</div><button class="scta" onclick="S.sideOpen=true;paintSide()">${MEMBER?'Switch member':'Change user profile'}</button>${BANK.hideFine?'':'<div class="sn">Keys 1–6 switch too.</div>'}${PHASES&&!BANK.hideFine?`<div class="sn" style="margin-top:12px;opacity:.75"><b style="opacity:1">Scope of this build:</b> Phase 1 — the online brand marketplace. Phase 2 and Phase 3 tiles are shown for the full programme and open a note.</div>`:''}`;/*}demo*/ }
function paint(){ paintSide();
  const scr=SCREENS[S.screen]; if(!scr){ console.error('no screen', S.screen); return; }
  $('#screen').innerHTML = `<div class="scr">${scr()}</div>`;
  $('#overlay').innerHTML = S.sheet ? SHEETS[S.sheet.kind]() : '';
  const dark = AUTH.includes(S.screen);
  $('#app').classList.toggle('dark', dark);
  const tb=$('#tabbar'); tb.hidden = !ROOTS.includes(S.screen);
  if(!tb.hidden){ const bs=TABS.map(([id,n,d])=>`<button class="${S.screen===id?'on':''}" onclick="tab('${id}')">${ic(d)}<span>${n}</span></button>`);
    if(BANK.centreWallet && S.user) bs.splice(Math.ceil(bs.length/2),0,`<button class="pbill" onclick="S.sheet={kind:'edwallet'};paint()" aria-label="My EazyPoints"><span class="pc">My<br>Points</span><span class="pl">${fmtN(toU(edTotal()))}</span></button>`);
    tb.innerHTML = bs.join(''); tb.classList.toggle('edtb', !!BANK.dineHome); }
  $('#app').classList.toggle('edblk', !!BANK.dineHome && (S.screen==='home' || (S.screen==='ccdetail' && !!document.querySelector('#screen .ecp'))));
  if(PHASES) decoratePhases();
  if(TUT) tutSync(); animSync(); edFab(); edCalcPaint();
}
function decoratePhases(){
  document.querySelectorAll('#screen [onclick], #tabbar [onclick]').forEach(el=>{
    const oc=el.getAttribute('onclick')||''; let ph=null;
    const m=oc.match(/(?:go|tab)\('([a-zA-Z]+)'/); if(m) ph=phScreen(m[1]);
    if(!ph){ const mc=oc.match(/go\('cat',\{c:'([^']+)'/); if(mc) ph=phCat(mc[1]); }
    if(!ph){ const mb=oc.match(/go\('brand',\{b:'([a-z0-9_]+)'/); if(mb){ const bb=brand(mb[1]); if(bb) ph=phCat(bb.cat); } }
    if(!ph) return;
    el.classList.add('phased','p'+ph.p);
    if(!el.querySelector('.phchip')) el.insertAdjacentHTML('beforeend', `<span class="phchip p${ph.p}">Phase ${ph.p}</span>`);
  });
}
function hdr(title, extra){ return `<div class="top" style="position:relative"><button class="back" onclick="back()">${ic(I.back)}</button>${title?`<div class="ttl">${title}</div>`:''}<div class="sp">${extra||''}</div></div>`; }
function toast(html){ const t=document.createElement('div'); t.className='toast'; t.innerHTML=html; $('#app').appendChild(t); setTimeout(()=>t.remove(), 3200); }
function esc(v){ return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ================= API (only when BANK.api is set; otherwise the engine runs on its demo data) =================
   The session id lives in this closure and nowhere else: not storage, not a cookie, not a URL. */
const API = BANK.api ? (()=>{
  let sid=null;
  const enc=encodeURIComponent;
  const qs=o=>{ const p=new URLSearchParams(); for(const k in o||{}) if(o[k]!=null) p.set(k,o[k]); const s=p.toString(); return s?'?'+s:''; };
  async function call(method, path, body){
    const h={Accept:'application/json'}; if(body!==undefined) h['Content-Type']='application/json'; if(sid) h.Authorization='Bearer '+sid;
    let r; try{ r=await fetch(BANK.api+path,{method, headers:h, body:body===undefined?undefined:JSON.stringify(body), credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer'}); }
    catch(e){ throw Object.assign(new Error('network'),{status:0, code:'network'}); }
    const j=await r.json().catch(()=>({}));
    if(r.status===401 && (j.code==='session_expired' || j.code==='invalid_token')){ sid=null; noEntry(); }
    if(!r.ok) throw Object.assign(new Error(j.message||'Request failed'),{status:r.status, code:j.code||'http_'+r.status});
    return j;
  }
  return {
    get live(){ return !!sid; },
    async session(token){ sid=null; const j=await call('POST','/entry/session',{token}); sid=j.token; delete j.token; return j; },
    async logout(){ if(!sid) return; try{ await call('POST','/entry/logout'); } finally { sid=null; } },
    me:            ()=>call('GET','/hub/me'),
    consent:       ()=>call('GET','/hub/consent'),
    grantConsent:  v=>call('POST','/hub/consent', v?{version:v}:{}),
    withdrawConsent:()=>call('DELETE','/hub/consent'),
    offers:        o=>call('GET','/hub/offers'+qs(o)),
    offer:         (uid,o)=>call('GET','/hub/offers/'+enc(uid)+qs(o)),
    exit:          (uid,rateShown)=>call('GET','/hub/store/'+enc(uid)+'/exit'+qs({rate_shown:rateShown})),
    activity:      o=>call('GET','/hub/activity'+qs(o)),
    claimRetailers:o=>call('GET','/hub/claims/retailers'+qs(o)),
    claimDates:    storeId=>call('GET','/hub/claims/exit-click-dates/'+enc(storeId)),
    claimValidate: b=>call('POST','/hub/claims/validate',b),
    claimRaise:    b=>call('POST','/hub/claims',b),
    claims:        o=>call('GET','/hub/claims'+qs(o)),
  };
})() : null;
function noEntry(err){ clearT(); S.hist=[]; S.sheet=null; S.live=null; S.screen='noentry'; S.ctx={err:!!err}; paint(); }

/* ---- token handoff (LIVE only). Sources in priority order: a postMessage from the native webview, a #token= fragment,
   a sessionStorage key the shell may set. The fragment and the storage key are wiped on read, before anything else runs. ---- */
const HANDOFF = Object.assign({message:'hub.entry-token', storage:'hub.entry-token', waitMs:1200}, BANK.tokenFrom||{});
function takeEntryToken(){
  let frag=null, kept=null;
  const m=/(?:^#|&)token=([^&]*)/.exec(location.hash||'');
  if(m){ try{ frag=decodeURIComponent(m[1]); }catch(e){} history.replaceState(history.state,'',location.pathname+location.search); }
  try{ kept=sessionStorage.getItem(HANDOFF.storage); sessionStorage.removeItem(HANDOFF.storage); }catch(e){}
  return new Promise(done=>{
    let timer;
    const finish=t=>{ window.removeEventListener('message',onMsg); clearTimeout(timer); const pick=t||frag||kept||null; frag=kept=null; done(pick); };
    function onMsg(e){
      if(e.source && e.source!==window) return;
      if(e.origin && e.origin!=='null' && e.origin!==location.origin) return;
      let d=e.data; if(typeof d==='string'){ try{ d=JSON.parse(d); }catch(x){ return; } }
      if(d && d.type===HANDOFF.message && typeof d.token==='string' && d.token) finish(d.token);
    }
    window.addEventListener('message',onMsg);
    timer=setTimeout(()=>finish(null), HANDOFF.waitMs);
  });
}
async function liveEntry(){
  clearT(); S.screen='splash'; paint();
  let token=await takeEntryToken();
  if(!token){ noEntry(); return; }
  let r;
  try{ r=await API.session(token); }
  catch(e){ if(e.status!==401) noEntry(true); return; }
  finally{ token=null; }
  S.live=r.user; S.user='live'; LV.user={card:cardIdOf(r.user.card_variant), last4:/^\d{4}$/.test(r.user.last4||'')?r.user.last4:''};
  if(r.user.consent_withdrawn){ go('withdrawn',{},true); return; }
  if(!await liveLoad()) return;
  if(LV.me && LV.me.status==='BLOCKED'){ go('blocked',{},true); return; }
  if(r.user.consent_required){ S.ob=5; go('first',{},true); return; }
  if(await liveActivity(1)) tab('home');
}
/* ---- LIVE data. Screens show what the API sends: rate strings are points_display.text verbatim, points and
   balances are the API's numbers. Nothing here adds, converts or estimates points. ---- */
const LV = { user:null, me:null, offers:[], byId:{}, offersErr:false, rows:[], earn:null, actErr:null, more:false, page:0 };
const FIELDS = Object.assign({offerName:[], offerLogo:[], offerCategory:[], orderBrand:[], orderDate:[], orderAmount:[]}, BANK.fields||{});
function attr(a, keys){ for(const k of keys){ const v=a && a[k]; if(v!=null && v!=='') return v; } return null; }
function cardIdOf(v){ const s=String(v||'').toLowerCase().replace(/[^a-z]/g,''); const c=s && CARDS.find(x=>s.endsWith(x.id)); return c ? c.id : ''; }
function liveBrand(o){
  const uid=String(o && o.id || ''); if(!/^[\w-]{1,64}$/.test(uid)) return null;
  const a=o.attributes||{}, lid=(BANK.offerIds||{})[uid]||uid, loc=ALL().find(b=>b.id===lid);
  const n=attr(a,FIELDS.offerName) || (loc && loc.n); if(!n) return null;
  let img=null; try{ const u=new URL(String(attr(a,FIELDS.offerLogo)||'')); if(u.protocol==='https:') img=u.href; }catch(e){}
  return {id:uid, uid, loc:loc?loc.id:null, n:String(n), cat:String(attr(a,FIELDS.offerCategory) || (loc && loc.cat) || ''),
          lk:loc?(loc.lk||loc.id):null, img, c:loc?loc.c:BANK.palette.ax, i:String(n)[0], pd:o.points_display||null};
}
function applyPhases(ph){ if(!PHASES || !ph || typeof ph!=='object') return; for(const k in ph){ const v=+ph[k]; if(PH_DEF[k] && v>=2) PHASES[k]=v; } }
async function liveLoad(){
  LV.offersErr=false;
  try{
    const offers=async()=>{ const out=[]; for(let p=1;p<=10;p++){ const r=await API.offers({page:p, page_size:50}); const d=(r && r.data)||[]; out.push(...d); if(d.length<50) break; } return out; };
    const [me, list]=await Promise.all([API.me(), offers()]);
    LV.me=me; applyPhases(me && me.phases);
    LV.byId={}; LV.offers=[];
    for(const b of list.map(liveBrand)) if(b && !LV.byId[b.id]){ LV.byId[b.id]=b; LV.offers.push(b); }
  }catch(e){ if(e.status===401) return false; LV.offersErr=true; }
  return true;
}
async function liveActivity(page){
  try{
    const r=await API.activity({page, page_size:50}), d=(r && r.data)||[];
    LV.rows = page===1 ? d.map(liveRow) : LV.rows.concat(d.map(liveRow)); LV.rows.forEach((r,i)=>{ r.key='r'+i; }); LV.page=page; LV.more=d.length===50; LV.actErr=null;
    if(r.earnings) LV.earn=r.earnings;
  }catch(e){ if(e.code==='blocked'){ go('blocked',{},true); return false; } if(e.status===401) return false; LV.actErr=e.code||'error'; }
  return true;
}
async function moreActivity(){ await liveActivity(LV.page+1); paint(); }
function liveRow(o){
  const a=o.attributes||{}, ref=String(a.order_id||a.order_ref||o.id||''), d=attr(a,FIELDS.orderDate), amt=Number(attr(a,FIELDS.orderAmount));
  const dt=d?new Date(d):null;
  return {id:String(o.id||ref), ref, brand:String(attr(a,FIELDS.orderBrand)||'Order'), on:dt && !isNaN(dt)?fmtD(dt):'', amt:isFinite(amt)&&amt>0?amt:null,
          pts:typeof o.points==='number'?o.points:null, st:PSTAT[o.programme_status]?o.programme_status:'OTHER', txn:o.idfc_txn_ref||null};
}
const PSTAT = {
  PENDING:  ['Pending','pend','Waiting for the brand to confirm the order'],
  CONFIRMED:['Confirmed','pend','Confirmed by the brand, going in the next file to '+BANK.bank],
  SENT:     ['Sent to bank','pend','Sent to '+BANK.bank+' to add to your balance'],
  CREDITED: ['Credited','ok','Added to your '+BANK.product+' balance'],
  LAPSED:   ['Not added','','These points could not be added to your balance'],
  REVERSED: ['Cancelled','','The order was cancelled or returned'],
  OTHER:    ['Being checked','pend','The brand is still checking this order'],
};
function ptsNum(n){ return n==null ? '' : fmtN(n); }
function rateParts(b){ const t=b && b.pd && b.pd.text; if(!t) return {pre:'', n:'', s:'Rate not available right now'}; const m=/^(.*?)(\d[\d,]*)(.*)$/.exec(String(t)); return m ? {pre:m[1].trim(), n:m[2], s:m[3].trim()} : {pre:'', n:'', s:String(t)}; }
function rateHtml(b){ const r=rateParts(b); return `${r.pre?`<small style="margin:0 2px 0 0">${esc(r.pre)}</small>`:''}${esc(r.n)}<small>${esc(r.s)}</small>`; }
function rateLine(b){ return b && b.pd && b.pd.text ? String(b.pd.text) : 'Rate not available right now'; }
function liveTile(b){ return `<div class="tile" onclick="go('brand',{b:'${b.id}'})">${logo(b)}<div class="nm">${esc(b.n)}</div><div class="rate2 lv">${rateHtml(b)}</div></div>`; }
function liveCell(b){ return `<div class="gcell" onclick="go('brand',{b:'${b.id}'})">${logo(b)}<div><div class="nm">${esc(b.n)}</div><div class="rate2">${rateHtml(b)}</div></div></div>`; }
function liveGrid(list){ return list.length ? `<div class="grid">${list.map(liveCell).join('')}</div>` : `<div class="empty">No brands match that.</div>`; }
function liveRowHtml(r){ const st=PSTAT[r.st], b=LV.offers.find(x=>x.n===r.brand)||{c:BANK.palette.ax, i:r.brand[0], id:''};
  return `<div class="row" onclick="go('order',{id:'${r.key}'})">${logo(b)}<div class="mid"><div class="t">${esc(r.brand)}</div><div class="s">${[r.on, r.amt?money(r.amt):''].filter(Boolean).join(' · ')}</div></div><div class="amt"><b>${r.pts==null?'':ptsNum(r.pts)+' '+unit().unit}</b><span class="chip ${st[1]}">${st[0]}</span></div></div>`; }
function offersDown(){ return `<div class="empty">Brands could not be loaded just now.<div style="margin-top:14px"><button class="cta ghost" style="width:auto;padding:0 20px;height:42px;display:inline-flex" onclick="liveRetry()">Try again</button></div></div>`; }
async function liveRetry(){ if(await liveLoad()) paint(); }
async function liveShop(id){
  const b=brand(id); if(!b) return;
  let w=null; try{ w=window.open('', '_blank'); if(w) w.opener=null; }catch(e){}
  try{
    const r=await API.exit(b.uid, b.pd && b.pd.text || undefined);
    if(!/^https:\/\//.test(r && r.exit_url || '')) throw Object.assign(new Error('bad exit'),{code:'no_exit'});
    if(w) w.location.replace(r.exit_url); else location.assign(r.exit_url);
    S.sheet={kind:'track', b:id}; paint();
  }catch(e){
    if(w) try{ w.close(); }catch(x){}
    if(e.status===401) return;
    if(e.code==='blocked'){ go('blocked',{},true); return; }
    toast(e.code==='no_exit' ? esc(b.n)+' cannot be opened right now.' : e.code==='consent_withdrawn' ? 'You have left '+BANK.product+'.' : 'That did not go through. Please try again.');
  }
}

async function liveConsent(){
  try{ await API.grantConsent(S.live.consent_version); S.live.consent_required=false; if(await liveActivity(1)) tab('home'); }
  catch(e){ if(e.code==='consent_withdrawn'){ S.live.consent_withdrawn=true; go('withdrawn',{},true); } else if(e.status!==401) toast('That did not go through. Please try again.'); }
}

/* ================= AUTH FLOW ================= */
let T=[]; function later(f,ms){ T.push(setTimeout(f,ms)); } function clearT(){ T.forEach(clearTimeout); T=[]; }
function boot(){ if(LIVE){ liveEntry(); return; } if(TOKEN_ENTRY){ const h=hashArgs(); if(h.u && USERS.find(x=>x.id===h.u)) S.user=h.u; if(!S.user) S.user=USERS[0].id; S.from=h.from||null; if(h.tut==='0'){ S.tutSeen={}; S.tutSeen[S.user]=true; } if(S.from==='cards' && CCARDS){ if(CCARDS.ed && CCARDS.ed.pages){ go('ccdetail',{c:'idb-signature'},true); S.sheet={kind:'edcardpop',c:'idb-platinum'}; paint(); } else go('ccards',{},true); return; } S.screen='splash'; paint(); later(()=>{ enterApp(); }, 1400); return; }
  S.screen='splash'; paint(); later(()=>{ S.ob=0; go('first',{},true); }, 1400); }
function signIn(id){ clearT(); S.user=id; Object.assign(TR,{tab:'flights',from:null,to:'Goa',date:TDATES[0],nights:2,guests:2,results:null,busy:false}); S.otp=''; go('otp',{},true); let i=0; const code='481902'; later(function step(){ S.otp=code.slice(0,++i); otpTick(); if(i<6) later(step, 230); else later(()=>{ if(user().first && !S.welcomed[S.user]) go('found',{},true); else enterApp(); }, 900); }, 1100); }
function otpTick(){ const boxes=document.querySelectorAll('.otp div'); if(!boxes.length) return; boxes.forEach((d,i)=>{ const c=S.otp[i]||''; if(d.textContent!==c){ d.textContent=c; d.classList.add('fill'); } d.classList.toggle('on', i===S.otp.length); }); const a=$('.autofill span:last-child'); if(a) a.textContent = S.otp.length<6 ? 'Reading OTP from your messages' : 'Verified'; }
function typed(){ const v=$('#mob').value.replace(/\D/g,''); $('#mob').value=v.slice(0,10); $('#cont').disabled = v.length<10; }
function continueTyped(){ const v=$('#mob').value.replace(/\D/g,''); if(v.length<10) return; const u=USERS[0]; u.typed=v; S.welcomed[u.id]=false; signIn(u.id); }
/* where the customer came from in the host app (#from=booking). BANK.fromNotes[from] = {k, t}; nothing shown when unset. */
function dineBalance(tot, earned, pend){ const g=BANK.goal||{step:1000, t:'dining voucher'}, pts=toU(tot), u=unit(), c=card(), month=toU(monthVal());
  const n=Math.floor(pts/g.step), left=(n+1)*g.step-pts, pct=Math.max(4,Math.round((pts-n*g.step)/g.step*100)), money_=x=>'₹'+fmtN(x);
  const tier = c.id==='prime' ? 'Prime' : c.id==='cobrand' ? 'IndusInd card' : 'Member', many=holds().length>1;
  const nPend = rows().filter(r=>r.stage!=='credited').length;
  const act = (fn, icon, lab, badge) => `<button onclick="${fn}"><i>${ic(icon)}${badge?`<em>${badge}</em>`:''}</i><b>${lab}</b></button>`;
  return `<div class="dbal"><div class="dcard"><span class="shine"></span>
    <div class="r1"><div class="k">${u.n} balance</div>${many?`<button class="tier" onclick="S.sheet={kind:'earnas', sel:card().id};paint()">${tier} ▾</button>`:`<span class="tier">${tier}</span>`}</div>
    <div class="v"><span class="coin">${LOGOS.eazypoints?`<img src="${LOGOS.eazypoints}" alt="">`:''}</span><span data-count="${pts}">${fmtN(pts)}</span>${month?`<span class="mo">+${fmtN(month)} this month</span>`:''}</div>
    <div class="vpanel">${n ? `<div class="vch"><div><b>${n} dining voucher${n>1?'s':''} ready</b><s>${money_(g.step)} each*</s></div><button onclick="go('edvouch')">Redeem</button></div>`
        : `<div class="vch"><div><b>Your first dining voucher</b><s>${fmtN(g.step)} ${u.unit} = ${money_(g.step)}*</s></div></div>`}
    <div class="goal"><div class="bar"><i style="width:${pct}%"></i></div><div class="t"><span>${fmtN(left)} ${u.unit} to ${n?'voucher '+(n+1):'go'}</span><span>${pct}%</span></div></div></div></div>
    <div class="acts">${act("go('edvouch')", I.gift, 'Redeem', '')}${act("tab('points')", I.clock, 'Track orders', nPend||'')}${typeof CCARDS!=='undefined'&&CCARDS?act("tab('ccards')", I.card, 'Credit Cards', ''):''}</div></div>`; }
function fromStrip(){ const n=S.from && BANK.fromNotes && BANK.fromNotes[S.from]; if(!n) return ''; return `<div class="fromstrip"><div class="k">${esc(n.k)}</div><div class="t">${esc(n.t)}</div></div>`; }
function hashArgs(){ const o={}; try{ ((location.hash||'').replace(/^#/,'') || (typeof window.HUB_ARGS==='string'?window.HUB_ARGS:'')).split('&').forEach(kv=>{ const [k,v]=kv.split('='); if(k) o[k]=decodeURIComponent(v||''); }); }catch(e){} return o; }
function enterApp(){ clearT(); const u=user(); if(TUT && BANK.tutorial && !(S.tutSeen||{})[S.user]){ go('tutorial',{},true); return; } if(u.first && !S.welcomed[S.user]){ S.ob=5; go('first',{},true); } else tab('home'); }
function startEarning(){ if(LIVE && S.live && S.live.consent_required){ liveConsent(); return; } S.welcomed[S.user]=true; S.ob=0; tab('home'); }
function obNext(){ if(!S.user){ if(S.ob<4){ S.ob++; paint(); } else go('signin',{},true); return; } startEarning(); }
/*demo{*/function switchTo(id){ clearT(); S.sheet=null; S.hist=[]; S.user=id; S.otp='481902'; Object.assign(TR,{tab:'flights',from:null,to:'Goa',date:TDATES[0],nights:2,guests:2,results:null,busy:false}); S.welcomed[id]=true; tab('home'); }/*}demo*/
function signOut(){ clearT(); S.hist=[]; S.sheet=null; S.ob=0; if(LIVE){ API.logout().catch(()=>{}).then(noEntry); return; } if(TOKEN_ENTRY){ if(window.parent!==window){ try{ parent.postMessage({type:'hub.close'},'*'); }catch(e){} return; } if(hashArgs().from && history.length>1){ history.back(); return; } boot(); return; } S.user=null; go('first',{},true); }
function cardArt(u, sm){ const c=CARDS.find(x=>x.id===u.card); if(LOGOS['card_'+c.id]) return `<div class="cardart real ${sm?'sm':''}"><img src="${LOGOS['card_'+c.id]}" alt="${c.n}">${sm?'':`<span class="holder">${(u.n+' '+(SURNAME[u.id]||'')).toUpperCase()}</span>`}</div>`; return `<div class="cardart ${c.id} ${sm?'sm':''}"><div style="display:flex;justify-content:space-between;align-items:flex-start"><span class="bank"><img src="${LOGOS[BANK.logo.white]}" alt="">${BANK.bank.toUpperCase()}</span><span class="chipx"></span></div><div><div class="nm">${c.n}</div><div class="num">•••• •••• •••• ${u.last4}</div></div><span class="visa"><img src="${LOGOS.visaw}" alt=""></span></div>`; }

/* ================= SHOPPING / ORDERS ================= */
function order(o){ const r=Object.assign({id:BANK.codes.order+Math.random().toString(36).slice(2,7).toUpperCase(), user:S.user, stage:'pending', on:'Today', m:'cur'}, o); if(r.val>=100) r.val=Math.round(r.val/10)*10; S.orders.unshift(r); return r; }
function rows(){ const u=user(); const mine=S.orders.filter(o=>o.user===S.user); const all=[...mine, ...u.ledger.map((l,i)=>Object.assign({id:BANK.codes.order+(7200+i*37+u.last4.slice(0,2)*1), user:S.user}, l, {stage:l.stage||'credited'}))]; return PHASES ? all.filter(r=>!r.store && !r.bill && !r.travel && P1(brand(r.b))) : all; }
function credited(){ return user().bal + S.orders.filter(o=>o.user===S.user && o.stage==='credited').reduce((a,o)=>a+o.val,0) + user().ledger.filter(l=>l.late).reduce((a,l)=>a+l.val,0); }
function monthVal(){ return rows().filter(r=>r.m==='cur' && r.stage==='credited').reduce((a,r)=>a+r.val,0); }
function pendingVal(){ return rows().filter(r=>r.stage!=='credited').reduce((a,r)=>a+r.val,0); }
function shop(bid){ if(LIVE){ liveShop(bid); return; } const b=brand(bid), dom=DOMAINS[bid]; S.clicks=(S.clicks||0)+1; if(dom){ try{ window.open('https://'+dom,'_blank','noopener'); }catch(e){} } const amt=Math.round(usualOf(b)*1.07/10)*10, who=S.user, tok=Math.random().toString(36).slice(2); if(TOKEN_ENTRY && S.clicks>1){ toast(`Tracking your ${b.n} order · it will show as pending in Activity`); } else { S.sheet={kind:'track', b:bid, amt, tok}; paint(); } reportLater(bid, amt, tok, who); }
/* the brand reports the order back a few seconds later; the app never asks the customer */
function reportLater(bid, amt, tok, who){ const b=brand(bid);
  later(()=>{ if(S.user!==who || REPORTED[tok]) return; REPORTED[tok]=true; const val=estOn(b,amt); const o=order({brand:b.n, b:b.id, val, gmv:amt}); if(S.sheet && S.sheet.kind==='track' && S.sheet.b===bid){ S.sheet={kind:'placed', b:bid, amt, val:o.val, id:o.id}; paint(); } else notify(b, `${b.n} reported an order of ${money(amt)}`, `${big(o.val)} pending`, o.id); }, 3800); }
function notify(b, t, sub, id){ const n=document.createElement('div'); n.className='notice'; n.innerHTML=`${logo(b,'sm')}<div class="mid"><div class="t">${t}</div><div class="s">${sub}</div></div><span class="chip ax">View</span>`; n.onclick=()=>{ n.remove(); S.sheet=null; go('order',{id}); }; $('#app').appendChild(n); setTimeout(()=>{ if(n.parentNode) n.remove(); }, 6000); }
const REPORTED={};
function placed(){ /* demo shortcut: the merchant report arrives now instead of in a few seconds */ if(!S.sheet||S.sheet.kind!=='track') return; REPORTED[S.sheet.tok]=true; const b=brand(S.sheet.b), amt=S.sheet.amt, val=estOn(b,amt); const o=order({brand:b.n, b:b.id, val, gmv:amt}); S.sheet={kind:'placed', b:b.id, amt, val:o.val, id:o.id}; paint(); }
function closeSheet(){ S.sheet=null; paint(); }
/* a member who holds more than one tier (e.g. Prime + the co-brand card) picks which one earns: rates follow card().mult */
function holds(){ const h=(user()&&user().holds)||[]; return h.filter(id=>CARDS.find(c=>c.id===id)); }
function earnAs(id){ if(holds().includes(id)) user().card=id; S.sheet=null; paint(); }
function ccBack(){ if(S.hist.length) back(); else if(S.from==='cards') signOut(); else tab('home'); }
function billAmt(b){ const upi=user().up.find(x=>x.bill===b.id); return upi?upi.basket:b.basket; }
function payBill(id){ const b=BILLS.find(x=>x.id===id), amt=billAmt(b), val=amt*b.r/100; const o=order({brand:b.n+' · '+b.kind, b:b.id, val, gmv:amt, bill:true}); S.sheet=null; go('paid',{id:o.id, b:id, amt, val:o.val}, true); }
function expiry(){ const d=dPlus(3); return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]+' '+fmtD(d)+', 11:59 pm'; }
function storeCode(sid){ let h=0; for(const ch of sid) h=(h*31+ch.charCodeAt(0))%9000; return BANK.codes.store+String(1000+h); }
function claim(sid){ const key=S.user+':'+sid; if(S.codes[key]) { go('redeemed', S.codes[key]); return; } go('qr',{s:sid, code:storeCode(sid)}); }
function scanned(sid){ const key=S.user+':'+sid; if(S.codes[key]) { go('redeemed', S.codes[key], true); return; } const s=storeOf(sid), u=user(); const base = s.tier==='C'?62000 : s.tier==='F'?4600 : s.tier==='M'?3200 : 18400; const bill=Math.round(base*u.bask/100)*100, disc=Math.round(bill*s.off/100), paid=bill-disc, val=Math.round(paid*STORE_RATE/100); const o=order({brand:s.n+' · in store', b:s.lk||s.id, val, gmv:paid, store:true}); const r={s:sid, bill, disc, paid, val:o.val, id:o.id}; S.codes[key]=r; go('redeemed', r, true); }
let PRESS=null; function pressStart(id){ PRESS=setTimeout(()=>{ /*demo{*/if(id==='switch'){ S.sheet={kind:'switch'}; paint(); } else /*}demo*/advance(id); },700); } function pressEnd(){ clearTimeout(PRESS); }
function advance(id){ const o=S.orders.find(x=>x.id===id) || (user().ledger.find((l,i)=>(BANK.codes.order+(7200+i*37+user().last4.slice(0,2)*1))===id)); if(!o) return; if(!o.stage) o.stage='credited'; if(o.stage==='pending') o.stage='confirmed'; else if(o.stage==='confirmed'){ o.stage='credited'; if(!o.user) o.late=true; } paint(); }
function setCity(c){ S.city=c; S.filt='All'; S.nq=''; paint(); }
function setFilt(f){ S.filt=f; paint(); }
function setNQ(v){ const had=!!S.nq; S.nq=v; const el=$('#nearlist'); if(had && el){ el.innerHTML=nearList(); } else { paint(); const i=$('#nq'); if(i){ i.focus(); i.setSelectionRange(i.value.length,i.value.length); } } }
function nearFiltered(){ const q=(S.nq||'').trim().toLowerCase(); return cityStores().filter(s=>(S.filt==='All'||s.k===S.filt) && (!q || (s.n+' '+s.mall+' '+s.k+' '+s.city).toLowerCase().includes(q))); }
function nearList(){ const list=nearFiltered();
  if(!list.length) return `<div class="card" style="margin-top:12px;padding:22px 18px"><div class="t" style="font-weight:600">No stores match “${esc(S.nq)}”</div><div class="s" style="margin-top:4px;color:var(--muted)">Try a mall, an area or a brand name.</div><button class="quiet" style="margin-top:10px;padding:0" onclick="S.nq='';S.filt='All';paint()">Clear search</button></div>`;
  return `<div class="card" style="margin-top:12px">${list.map(s=>`<div class="row" onclick="go('store',{s:'${s.id}'})">${logo(s)}<div class="mid"><div class="t">${s.n}</div><div class="s">${s.mall} · ${s.d} km</div></div><div class="amt"><b>${s.off}% off</b><s>+ ${rateStr(STORE_RATE)}</s></div></div>`).join('')}</div>`; }
function setQ(v){ const had=!!S.q; S.q=v; if(had && v){ $('#results').innerHTML=LIVE?liveGrid(LV.offers.filter(b=>P1(b)&&b.n.toLowerCase().includes(v.trim().toLowerCase()))):brandGrid(searchList()); } else { paint(); const i=$('#q'); if(i){ i.focus(); i.setSelectionRange(i.value.length,i.value.length); } } }
function searchList(){ const q=S.q.trim().toLowerCase(); const city=S.city||user().city; const st=STORES.filter(x=>x.city===city).map(x=>Object.assign({},x,{cat:'In store',r:STORE_RATE,store:true})); return (PHASES?ALL().filter(P1):[...ALL(),...BILLS,...st]).filter(b=>(b.n+' '+b.cat+' '+(b.mall||'')).toLowerCase().includes(q)).sort((a,b)=>b.r-a.r); }
function catList(c){ if(LIVE) return LV.offers.filter(b=>b.cat===c); return ALL().filter(b=>b.cat===c).sort((a,b)=>myRate(b)-myRate(a)); }

/* ================= PIECES ================= */
function brandCell(b){ const r=b.store?{n:b.off+'%',s:'off in store'}:rateU(myRate(b)), bo=boostOf(b), tapped = b.store ? `go('store',{s:'${b.id}'})` : b.cat==='Bills' ? `go('bill',{b:'${b.id}'})` : `go('brand',{b:'${b.id}'})`;
  return `<div class="gcell" onclick="${tapped}">${logo(b)}<div><div class="nm">${b.n}</div><div class="rate2">${r.n}<small>${r.s}</small></div></div>${bo?`<span class="chip gold">${bo.tag}</span>`:isExcl(b)?`<span class="chip ax">Exclusive rate</span>`:''}</div>`; }
function brandGrid(list){ if(BANK.dineHome) return list.length ? `<div class="pgrid">${list.map(b=>b.store?brandCell(b):tile(b)).join('')}</div>` : `<div class="empty">No brands match that.</div>`; return list.length ? `<div class="grid">${list.map(brandCell).join('')}</div>` : `<div class="empty">No brands match that.</div>`; }
/* EazyDiner-app style header: location line + search with the member's own brands cycling in the placeholder */
function edHeader(u){ const c=card(), prime=c.id==='prime'||c.id==='cobrand', picks=(RANK[S.user]||[]).map(id=>brand(id)).filter(b=>b&&P1(b)).slice(0,6).map(b=>b.n);
  if(!picks.length) picks.push('Myntra','Nykaa','AJIO');
  return `<div class="edhd"><div class="edtop"><div class="loc">${ic(I.pin)}<b>${esc(u.city)}</b></div><span class="bprime${prime?' on':''}"><svg viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>${prime?'Prime':'Be Prime'}</span><button class="edpts" onclick="S.sheet={kind:'edwallet'};paint()" aria-label="My EazyPoints">${LOGOS.eazypoints?`<img src="${LOGOS.eazypoints}" alt="">`:''}<b>${fmtN(toU(edTotal()))}</b></button><button class="avatar" onclick="go('profile')">${esc(u.n[0])}</button></div>
  <button class="edsearch" onclick="edSearch()">${ic(I.search)}<span>Search for <em class="phc" data-picks="${esc(picks.join('|'))}">“${esc(picks[0])}”</em></span></button></div>`; }
function edSearch(){ tab('brands'); setTimeout(()=>{ const q=document.getElementById('q'); if(q) q.focus(); },60); }
/* scale the whole phone to fit the window, keeping its 390×844 layout (no squeezing) */
function fitPhone(){ const p=document.querySelector('.stage > .phone'); if(!p) return; p.style.zoom = innerWidth<=480 ? '' : String(Math.min(1,(innerHeight-40)/844)); }
addEventListener('resize',fitPhone); setTimeout(fitPhone,0);
setInterval(()=>{ const el=document.querySelector('.edsearch .phc'); if(!el) return; const p=(el.dataset.picks||'').split('|'); if(p.length<2) return; const i=((+el.dataset.i||0)+1)%p.length; el.dataset.i=i; el.classList.remove('roll'); void el.offsetWidth; el.textContent='“'+p[i]+'”'; el.classList.add('roll'); }, 2400);
/* floating wallet button (root screens): opens a balance sheet */
function edFab(){ const f=$('#edfab'); if(f) f.hidden=true; }   /* the balance now sits in the tab bar's centre button (EazyDiner's Pay Bill spot) */
/* Home banner carousel (replaces the balance card; the wallet button carries the balance). Slides: boost, vouchers, EazyDiner card, launch rates */
function edBanners(tot, fb, bo){ const g=BANK.goal||{step:1000}, pts=toU(tot), u=unit(), n=Math.floor(pts/g.step), left=(n+1)*g.step-pts, s=[];
  const slide=(cls,go,k,h,cta,art)=>`<div class="bn bn2 ${cls}" onclick="${go}"><div class="tx"><div class="kk">${k}</div><div class="h">${h}</div><span class="go">${cta}${ic(I.chev)}</span></div><div class="art">${art}</div></div>`;
  if(fb && bo){ const r=rateU(bo.r,fb), ph=LOGOS['photo_'+fb.id], ci=LOGOS['cat_'+catKey(fb.cat)];
    s.push(slide('bn-boost',`go('brand',{b:'${fb.id}'})`, bo.tag, `${r.n} ${u.unit} per ₹100 at ${fb.n}`, 'Shop now', ph?`<div class="ph" style="background-image:url(${ph})"></div>`:(ci?`<img class="ci" src="${ci}" alt="">`:''))); }
  s.push(slide('bn-vch',`go('edvouch')`, 'Dining vouchers', n?`${n} voucher${n>1?'s':''} ready to redeem`:`${fmtN(left)} ${u.unit} to your first ₹${fmtN(g.step)} voucher`, n?'Redeem':'See vouchers', LOGOS.jar?`<img class="ci" src="${LOGOS.jar}" alt="">`:''));
  const ln=LAUNCH.map(id=>brand(id)).filter(b=>b&&P1(b)&&b.id!==(fb&&fb.id));
  if(ln.length){ const top=ln.reduce((a,b)=>myRate(b)>myRate(a)?b:a), r=rateU(myRate(top),top), ph=LOGOS['photo_'+top.id];
    s.push(slide('bn-launch',`go('brand',{b:'${top.id}'})`, 'New launch rate', `${r.n} ${u.unit} per ₹100 at ${top.n}`, 'Shop now', ph?`<div class="ph" style="background-image:url(${ph})"></div>`:'')); }
  return `<div class="edban" onscroll="edBanDots(this)">${s.join('')}</div><div class="bdots">${s.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`; }
/* Home: orders on the way, first thing a returning member sees (taps through to Activity) */
function edStatus(){ const p=rows().filter(r=>r.stage!=='credited'); if(!p.length) return ''; const val=p.reduce((a,r)=>a+r.val,0), bs=[...new Set(p.map(r=>r.b))].map(id=>brand(id)).filter(Boolean).slice(0,3);
  return `<div class="edstat" onclick="tab('points')"><div class="lg">${bs.map(b=>logo(b,'sm')).join('')}</div><div class="tx"><b>${p.length} order${p.length>1?'s':''} on the way</b><s>${big(val)} once ${p.length>1?'the brands confirm':esc(bs[0].n)+' confirms'}</s></div>${ic(I.chev)}</div>`; }
/* Home: credit cards with EazyDiner perks, right under the banners */
function edCardsStrip(){ if(!CCARDS || !CCARDS.ed) return ''; const all=ccAll(), list=[...all.filter(c=>c.ed), ...all.filter(c=>!c.ed)].slice(0,6);
  return `<div class="sec"><div class="h2">Cards with EazyDiner perks</div><a onclick="tab('ccards')">See all</a></div>
  <div class="ccstrip">${list.map(c=>`<div class="cct" onclick="go('ccdetail',{c:'${c.id}'})"><img src="${LOGOS['cc_'+c.img]||''}" alt=""><b>${c.short||c.n.replace(/ Credit Card$/,'').replace(/^EazyDiner IndusInd Bank /,'EazyDiner ')}</b><s>${c.perk}</s></div>`).join('')}</div>`; }
function edBanDots(el){ const i=Math.round(el.scrollLeft/(el.firstElementChild?el.firstElementChild.offsetWidth+12:1)); el.nextElementSibling.querySelectorAll('i').forEach((d,j)=>d.classList.toggle('on',j===i)); el.dataset.t=Date.now(); }
setInterval(()=>{ const el=document.querySelector('.edban'); if(!el || document.hidden || Date.now()-(+el.dataset.t||0)<3500 || el.matches(':hover')) return; const w=el.firstElementChild.offsetWidth+12, n=el.children.length, i=Math.round(el.scrollLeft/w); el.scrollTo({left:((i+1)%n)*w, behavior:'smooth'}); setTimeout(()=>{ el.dataset.t=0; }, 50); }, 4200);
function brandsED(){ const sects=brandSections(), f=S.bcat||'', cats=CATS.filter(([n])=>!phCat(n)&&ALL().some(b=>b.cat===n&&P1(b)));
  const chips=`<div class="bchips"><button class="${f?'':'on'}" onclick="S.bcat='';paint()"><span class="bi">${LOGOS.popular?`<img src="${LOGOS.popular}" alt="">`:''}</span>Popular</button>${cats.map(([n])=>`<button class="${f===n?'on':''}" onclick="S.bcat='${n}';paint()"><span class="bi">${LOGOS['cat_'+catKey(n)]?`<img src="${LOGOS['cat_'+catKey(n)]}" alt="">`:''}</span>${n}</button>`).join('')}</div>`;
  const list=f?ALL().filter(b=>b.cat===f&&P1(b)).sort((a,b)=>myRate(b)-myRate(a)):null;
  return `<div class="btop"><div class="h1">Brands</div><div class="s">Earn ${unit().n} on ${ALL().filter(P1).length} brands</div></div>
  <div class="edsearch bsearch">${ic(I.search)}<input id="q" placeholder="Search for Myntra, Nykaa, Croma…" value="${esc(S.q)}" oninput="setQ(this.value)">${S.q?`<button onclick="S.q='';paint()">×</button>`:''}</div>
  ${S.q ? `<div style="height:16px"></div><div id="results">${brandGrid(searchList())}</div>` : `${chips}
  ${list ? `<div class="sec"><div class="h2">${f}</div><span class="sub">${list.length} brands · highest rate first</span></div>${brandGrid(list)}` : `
  <div class="sec"><div class="h2">Popular with ${BANK.short} members</div></div><div class="strip">${sects.you.map(tile).join('')}</div>
  ${WEEKLY.length?`<div class="sec"><div class="h2">Trending offers</div><span class="sub">Ends Sunday</span></div><div class="strip">${sects.boost.map(tile).join('')}</div>`:''}
  <div class="sec"><div class="h2">All brands</div><span class="sub">A to Z</span></div>${brandGrid(ALL().filter(P1).sort((a,b)=>a.n.localeCompare(b.n)))}`}<div id="results"></div>`}
  <div style="height:90px"></div>`; }
/* EazyDiner IndusInd card page, laid out like the card page in the EazyDiner app: Signature / Platinum tabs, benefit slides, savings calculator, FAQs */
function edCardPage(c){ const E=CCARDS.ed, P=E.pages[c.id], order=['idb-signature','idb-platinum'].filter(id=>E.pages[id]);
  const icons=['pharmeasy','nykaa','ajio','myntra','mamaearth'].map(id=>LOGOS['app_'+id]).filter(Boolean);
  const art={movie:`<div class="ecart movie"><svg viewBox="0 0 64 64"><path d="M8 20a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v6a6 6 0 0 0 0 12v6a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4v-6a6 6 0 0 0 0-12z"/><path d="M40 16v32" stroke-dasharray="3 4"/><path d="m24 26 2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z"/></svg></div>`,
    prime:`<div class="ecart prime"><span class="w">eazydiner</span><span class="r">PRIME</span></div>`,
    brands:`<div class="ecart brands">${icons.map(s=>`<img src="${s}" alt="">`).join('')}${LOGOS.edmark?`<img class="ed" src="${LOGOS.edmark}" alt="">`:''}</div>`,
    shop:`<div class="ecart shop">${LOGOS.jar?`<img src="${LOGOS.jar}" alt="">`:''}</div>`,
    postcard:`<div class="ecart photo"${LOGOS.vch_postcard?` style="background-image:url(${LOGOS.vch_postcard})"`:''}></div>`};
  const d=S.ctx.calc||(S.ctx.calc={bill:4000,n:3,shop:30000});
  const row=(k,l,s,min,max,step)=>`<div class="ecr"><div class="l"><b>${l}</b><s>${s}</s></div><div class="v" id="ecv-${k}"></div></div><div class="ecrg"><span class="bub" id="ecb-${k}"></span><input type="range" min="${min}" max="${max}" step="${step}" value="${d[k]}" oninput="edCalc('${k}',this.value)"></div>`;
  return `<div class="page ecp${P.dark?' dark':''}">
    <div class="ecstick"><div class="echd"><button class="back" onclick="ccBack()">${ic(I.back)}<span>Back</span></button></div>
    <div class="ectabs">${order.map(id=>`<button class="${id===c.id?'on':''}" onclick="S.ctx.c='${id}';paint();$('#screen').scrollTop=0">${E.pages[id].t}</button>`).join('')}</div></div>
    <div class="echero"><div class="t">${P.t}</div>${P.sub?`<div class="sub">${P.sub}</div>`:''}<div class="cdw"><img src="${LOGOS['cc_'+c.img]}" alt="${c.n}"></div>
      <div class="big">${P.big}</div>${P.small?`<div class="sm">${P.small}</div>`:''}${P.zero?`<div class="ecz">${P.zero.map(([n,l])=>`<div><b>${n}</b><s>${l}</s></div>`).join('')}</div>`:''}</div>
    ${P.slides.map(s=>`<div class="ecsl">${art[s.art]||''}<div class="h">${s.h}</div>${s.s?`<div class="s">${s.s}</div>`:''}</div>`).join('')}
    <div class="ecmore">Think the benefits are over?<b>Not yet!</b></div>
    <div class="eccalc" data-c="${c.id}"><div class="h2">Calculate your savings</div>
      <div class="tot"><s>Total saving in a year</s><b id="ectot"></b></div>
      ${row('n','Eating out','/month',1,8,1)}${row('shop','Online shopping','/month',0,100000,5000)}${row('bill','Average bill','/visit',1000,15000,500)}
      <div class="ecbrk"><div class="ep"><span>Plus, on Shop &amp; Earn</span><b id="ecs-e"></b></div></div></div>
    <div class="ecfaq"><div class="h2">Frequently asked questions</div>${P.faq.map(([q,a])=>`<details><summary>${q}<i></i></summary><p>${a}</p></details>`).join('')}</div>
    <div class="ecapply"><b>Eazy Apply</b><s>in 3 minutes!</s></div>
    <div class="gap"></div><div class="sticky ecsticky"><button class="cta" onclick="go('ccapply',{c:'${c.id}'})">Apply now</button></div></div>`; }
function edCalc(k,v){ S.ctx.calc[k]=+v; edCalcPaint(); }
function edCalcPaint(){ const el=document.querySelector('.eccalc'); if(!el || !S.ctx.calc) return; const k=CCARDS.ed.pages[el.dataset.c].calc, d=S.ctx.calc, $$=id=>document.getElementById(id);
  const prime=0.25*d.bill, per=Math.min(k.visitCap, k.pct/100*(d.bill-prime)), extra=Math.min(k.monthCap, per*Math.min(d.n,k.visits)), dine=d.n*prime+extra, rp=d.shop*k.rp;
  const rs=['amazon','flipk','myntra','ajio','nykaa'].map(id=>brand(id)).filter(b=>b&&P1(b)&&typeof b.r==='number'), avg=rs.length?rs.reduce((s,b)=>s+b.r,0)/rs.length:5, ep=d.shop/100*avg/unit().rate*12;   /* where most online spend goes: the big marketplaces' normal rates */
  $$('ectot').textContent='₹'+fmtN((dine+rp)*12); $$('ecv-n').textContent='₹ '+fmtN(dine); $$('ecv-shop').textContent='₹ '+fmtN(rp); $$('ecv-bill').textContent='₹ '+fmtN(d.bill);
  $$('ecb-n').textContent=d.n+(d.n>1?' Times':' Time'); $$('ecb-shop').textContent='₹'+fmtN(d.shop); $$('ecb-bill').textContent='₹'+fmtN(d.bill);
  $$('ecs-e').textContent=fmtN(ep)+' '+unit().n+' a year';
  el.querySelectorAll('.ecrg').forEach(g=>{ const r=g.querySelector('input'), pc=(r.value-r.min)/(r.max-r.min)*100; r.style.setProperty('--p',pc+'%'); g.style.setProperty('--p',pc); }); }
/* Cards tab: one listing of every card with an EazyDiner benefit. The EazyDiner IndusInd cards are showcased in a pop-up (edcardpop) instead of taking the page. */
function ccAll(){ const E=CCARDS.ed, M=CCARDS.more||{groups:[]};
  const ed=E.cards.map(c=>({id:c.id, img:c.img, n:c.n, bank:c.bank, perk:c.perk, meta:c.meta, fee:c.fee, ed:true, tags:['ed','prime','pay']}));
  const grp=M.groups.map(g=>g.cards.map(c=>Object.assign({tags:[g.k]},c)));
  return [...(grp[0]||[]), ...ed, ...grp.slice(1).flat()];   /* listed with the other Prime cards, not pinned to the top */ }
function ccFind(id){ return ccAll().find(c=>c.id===id); }
function edcards(){ const E=CCARDS.ed, M=CCARDS.more||{groups:[],also:[]}, f=S.ctx.mf||'all', all=ccAll(), list=all.filter(c=>f==='all'||c.tags.includes(f)), back=S.hist.length||S.from==='cards'||!ROOTS.includes('ccards'), p=E.cards[0];
  const row=c=>`<div class="mrow ${c.ed?'ed':''}" onclick="go('ccdetail',{c:'${c.id}'})"><img src="${LOGOS['cc_'+c.img]||''}" alt=""><div class="mx">${c.ed?'<span class="edtag">EazyDiner card</span>':''}<b>${c.n}</b><div class="pk">${c.perk}</div><s>${c.meta}</s><s class="fe">${c.fee}</s></div><button onclick="event.stopPropagation();go('ccdetail',{c:'${c.id}'})">View</button></div>`;
  return `<div class="edcc"><div class="btop">${back?`<button class="back" onclick="ccBack()">${ic(I.back)}</button>`:''}<div class="h1">Credit Cards</div><div class="s">${all.length} cards that save you more on EazyDiner</div></div>
  <div class="edstrip" onclick="S.sheet={kind:'edcardpop',c:'${p.id}'};paint()"><img src="${LOGOS['cc_'+p.img]}" alt=""><div><b>The EazyDiner card</b><s>${p.fee} · ${p.bannerSub}</s></div>${ic(I.chev)}</div>
  <div class="mchips">${[['all','All',all.length],['ed','EazyDiner cards',all.filter(c=>c.tags.includes('ed')).length],['prime','Free Prime',all.filter(c=>c.tags.includes('prime')).length],['pay','Pay-in-app discounts',all.filter(c=>c.tags.includes('pay')).length]].map(([k,l,n])=>`<button class="${f===k?'on':''}" onclick="S.ctx.mf='${k}';paint()">${l} <i>${n}</i></button>`).join('')}</div>
  <div class="mlist mfull">${list.map(row).join('')}</div>
  ${(f==='all'||f==='pay')&&M.also&&M.also.length?`<div class="mgrp"><div class="mt">Also on these cards</div><div class="ms">Pay the bill with PayEazy to get the bank's offer</div><div class="malso">${M.also.map(([nm,o])=>`<div><b>${nm}</b><s>${o}</s></div>`).join('')}</div></div>`:''}
  <div style="height:24px"></div></div>`; }
/* Activity (Track orders) in the EazyDiner look: summary card, filter chips, one card per order with a progress tracker */
const ACT_ST=[['Pending','p'],['Confirmed','c'],['Added','a']];
function actRowED(r){ const b=brand(r.b), st=Math.max(0,['pending','confirmed','credited'].indexOf(r.stage)), who=r.brand.split(' · ')[0], pct=[12,58,100][st];
  const note = st===2 ? `In your ${unit().n} balance` : st===1 ? `Confirmed by ${who} · being added` : `Confirms after ${who}'s return window`;
  return `<div class="acard s${st}" onclick="go('order',{id:'${r.id}'})"><div class="ah">${b?logo(b):''}<div class="mid"><b>${esc(who)}</b><s>${esc(r.on)}${r.gmv?' · '+money(r.gmv)+' order':''}</s></div><div class="pv"><b><span class="coin">${LOGOS.eazypoints?`<img src="${LOGOS.eazypoints}" alt="">`:''}</span>+${fmtN(toU(r.val))}</b><span class="pill ${ACT_ST[st][1]}">${ACT_ST[st][0]}</span></div></div>
    <div class="trk"><div class="bar"><i style="width:${pct}%"></i></div><div class="lb">${['Tracked','Confirmed','Added'].map((l,i)=>`<span class="${i<=st?'ok':''}${i===st+1?' next':''}">${l}</span>`).join('')}</div></div>
    <div class="anote">${ic(st===2?I.check:I.clock)}${note}${ic(I.chev).replace('<svg','<svg class="ch"')}</div></div>`; }
function pointsED(){ const u=user(), un=unit(), all=rows(), f=S.af||'all', month=toU(monthVal()), pend=toU(pendingVal()), earned=credited(), nP=all.filter(r=>r.stage!=='credited').length;
  const list=all.filter(r=>f==='all'||(f==='p'?r.stage!=='credited':r.stage==='credited')), cur=list.filter(r=>r.m==='cur'), earlier=list.filter(r=>r.m!=='cur');
  const head=`<div class="btop"><div class="h1">Activity</div><div class="s">Your Shop &amp; Earn orders and ${un.n}</div></div>`;
  if(!all.length) return `${head}<div class="aempty">${LOGOS.jar?`<img src="${LOGOS.jar}" alt="">`:''}<div class="h">Your first order shows up here</div><div class="s">Shop any brand from this app. You'll see it here as tracked within a few hours, then confirmed, then added to your balance.</div><button class="cta" onclick="tab('brands')">Browse brands</button></div><div style="height:90px"></div>`;
  return `${head}
  <div class="ahero">${LOGOS.jar?`<img class="aart" src="${LOGOS.jar}" alt="">`:''}<div class="k">Your ${un.n} balance</div>
    <div class="v"><span data-count="${toU(edTotal())}">${fmtN(toU(edTotal()))}</span><small>${un.n}</small></div>
    <div class="split2"><span><b>${fmtN(toU(earned))}</b> from Shop &amp; Earn</span><span><b>${fmtN(toU(edDine()))}</b> from dining</span></div>
    <div class="st"><div><b>+${fmtN(month)}</b><s>This month</s></div><div><b>${fmtN(pend)}</b><s>Pending</s></div><div><b>${all.length}</b><s>Orders</s></div></div></div>
  <div class="afilt">${[['all','All',all.length],['p','In progress',nP],['a','Added',all.length-nP]].map(([k,l,n])=>`<button class="${f===k?'on':''}" onclick="S.af='${k}';paint()">${l} <i>${n}</i></button>`).join('')}</div>
  ${cur.length?`<div class="sec"><div class="h2">${MONTH}</div></div><div class="alist">${cur.map(actRowED).join('')}</div>`:''}
  ${earlier.length?`<div class="sec"><div class="h2">Earlier</div></div><div class="alist">${earlier.map(actRowED).join('')}</div>`:''}
  ${!list.length?`<div class="empty">Nothing here right now.</div>`:''}
  <div class="ahelp" onclick="tab('brands')"><b>Order not showing?</b><s>Orders appear within a few hours of shopping. Always start from this app so the brand can track it.</s></div>
  <div style="height:90px"></div>`; }
function orderED(r){ const b=brand(r.b), st=Math.max(0,['pending','confirmed','credited'].indexOf(r.stage)), who=r.brand.split(' · ')[0], when=r.on.toLowerCase()==='today'?'Today':r.on;
  const steps=[['Order tracked',when],[`Confirmed by ${who}`, st>=1?'Confirmed':'After the return window closes'],[`${unit().n} added`, st>=2?'In your balance':'Right after confirmation']];
  return `<div class="page oed">${hdr(null)}<div class="ohero">${b?logo(b,'lg'):''}<div class="nm">${esc(who)}</div><div class="v"><span class="coin">${LOGOS.eazypoints?`<img src="${LOGOS.eazypoints}" alt="">`:''}</span>+${fmtN(toU(r.val))}<small>${unit().unit}</small></div><span class="pill ${ACT_ST[st][1]}">${ACT_ST[st][0]}</span></div>
  <div class="otime">${steps.map(([h,d],i)=>`<div class="ts ${i<=st?'ok':''} ${i===st+1?'now':''}"><span class="dt">${i<=st?ic(I.check):i+1}</span><div><b>${h}</b><s>${d}</s></div></div>`).join('')}</div>
  <div class="orec"><div><span>Reference</span><b>${r.id}</b></div>${r.gmv?`<div><span>Order value</span><b>${money(r.gmv)}</b></div>`:''}<div><span>${unit().n}</span><b>${fmtN(toU(r.val))}${worth(r.val)?' · '+worth(r.val):''}</b></div></div>
  ${S.help[r.id]?`<div class="fine">A review is open on this order.</div>`:`<button class="ohelp" onclick="go('help',{id:'${r.id}'})">${ic(I.help)}Need help with this order?</button>`}</div>`; }
/* One EazyPoints balance used everywhere (wallet button, wallet sheet, vouchers, Activity):
   dining EazyPoints (u.dine, from EazyDiner) + Shop & Earn EazyPoints credited here (credited()). */
function edDine(){ const u=user(); return u.dine!=null ? u.dine : u.bal; }
function edTotal(){ return edDine() + credited(); }
function catKey(c){ return String(c||'').toLowerCase().replace(/[^a-z]/g,''); }
function catBtn(nm,d){ const im=BANK.dineHome && LOGOS['cat_'+catKey(nm)];
  return im ? `<button class="ccat" onclick="go('cat',{c:'${nm}'})"><span class="ci"><img src="${im}" alt=""></span><span class="cl">${nm}</span></button>` : `<button onclick="go('cat',{c:'${nm}'})"><i>${ic(d)}</i>${nm}</button>`; }
function featED(fb,bo){ const r=rateU(bo.r,fb), ph=LOGOS['photo_'+fb.id], cimg=LOGOS['cat_'+catKey(fb.cat)];
  return `<div class="feat2" onclick="go('brand',{b:'${fb.id}'})"><div class="tx"><span class="tag">${bo.tag}</span><div class="nm">${fb.n}</div><div class="rate"><b>${r.n}</b>${r.s}</div><div class="ln">${fb.flat?'A flat reward on every order':'On everything at '+fb.n+' this week'}</div><span class="go">Shop now ${ic(I.chev)}</span></div>
    <div class="art">${ph?`<div class="ph" style="background-image:url(${ph})"></div>`:(cimg?`<img class="cimg" src="${cimg}" alt="">`:'')}${logo(fb)}</div></div>`; }
function tile(b){ const r=rateU(myRate(b),b), ph=LOGOS['photo_'+b.id];
  if(BANK.dineHome){ const ai=LOGOS['app_'+b.id];   /* one look for every brand: its app icon on a soft glow of its own colours */
    return `<div class="tile ptile" style="--bc:${b.c||'var(--ax)'}" onclick="go('brand',{b:'${b.id}'})"><div class="ph ic"${ai?` style="--ai:url(${ai})"`:''}><span class="ai">${ai?`<img src="${ai}" alt="">`:logo(b,'lg')}</span>${isLaunch(b)?'<span class="lt2">Launch rate</span>':''}</div>
      <div class="pb"><div class="nm">${b.n}</div><div class="rt"><b>${r.n}</b> ${r.s}</div><div class="ct">${b.cat}</div></div></div>`; }
  return `<div class="tile ${isLaunch(b)?'launch':''}" style="--bc:${b.c||'var(--ax)'}" onclick="go('brand',{b:'${b.id}'})">${isLaunch(b)?'<span class="lchip">Launch rate</span>':''}${logo(b)}<div class="nm">${b.n}</div><div class="rate2">${r.n}<small>${r.s}</small></div></div>`; }
function stile(s){ return `<div class="stile" onclick="go('store',{s:'${s.id}'})"><div class="bd" style="padding-top:14px">${logo(s,'lg')}<div class="nm" style="margin-top:12px">${s.n}</div><div class="s">${s.mall.split(',')[0]} · ${s.d} km</div><div class="off">${s.off}% off<small>+ ${rateStr(STORE_RATE)}</small></div></div></div>`; }
function pinSvg(){ return `<svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" fill="#97144D"/><circle cx="12" cy="10" r="3" fill="#fff"/></svg>`; }
function orderRow(r){ const st={pending:['Pending','pend'],confirmed:['Confirmed','pend'],credited:['Credited','ok']}[r.stage]; const b=brand(r.b)||{c:'#97144D',i:r.brand[0],id:r.b,lk:r.b};
  return `<div class="row" onclick="go('order',{id:'${r.id}'})">${logo(b)}<div class="mid"><div class="t">${r.brand}</div><div class="s">${r.on}${r.gmv?' · '+money(r.gmv):''}</div></div><div class="amt"><b>${big(r.val)}</b><span class="chip ${st[1]}">${st[0]}</span></div></div>`; }
function isLight(c){ const m=/^#?([0-9a-f]{6})$/i.exec(c||''); if(!m) return false; const n=parseInt(m[1],16), R=n>>16&255, G=n>>8&255, B=n&255; return (0.299*R+0.587*G+0.114*B)>186; }
function dinLine(val){ return card().pts==='none'||!Math.round(val) ? '' : `About ${money(Math.round(val))} off your next ${BANK.short} dinner`; }
function bEst(el, amt, r){ el.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===el)); const v=document.getElementById('bestv'), d=document.getElementById('bestd'); if(v) v.textContent=big(amt*r/100); if(d) d.textContent=dinLine(amt*r/100); }
function orderRowT(r){ const st=['pending','confirmed','credited'].indexOf(r.stage), lab=['Tracked','Confirmed','Added'];
  const steps=lab.map((l,i)=>{ const c = i===0 || i<=st ? 'otl-ok' : i===st+1 ? 'otl-now' : ''; return `${i?`<span class="otl-l ${i<=st?'otl-ok':''}"></span>`:''}<span class="otl-s ${c}"><span class="otl-d"></span>${l}</span>`; }).join('');
  return `<div class="orow">${orderRow(r)}<div class="otl" aria-label="Order status: ${lab[Math.max(0,st)]}">${steps}</div></div>`; }
/* EazyDiner brand page, laid out like an eazydiner.com restaurant page: photo hero, white sheet, tabs, labelled offer card, two sticky buttons */
/* EazyDiner brand page: photo hero, white sheet with name + chips, orange offer card, tabs (Offer / Rates / How it works / Terms), two sticky buttons */
function brandED(b,o){ const {bo,tbl,r,ru,last,lbl,per,amts,a0,stl,usual}=o, ph=LOGOS['photo_'+b.id], u=unit(), ci=LOGOS['cat_'+catKey(b.cat)];
  const tabs=[['offer','Offer'],...(tbl?[['rates','Rates']]:[]),['how','How it works'],['terms','Terms']], t=tabs.some(x=>x[0]===S.ctx.t)?S.ctx.t:'offer';
  const chips=[b.cat, ANCHORS[b.cat]===b.id?'Featured brand':'', isLaunch(b)?'Launch rate':'', bo?bo.tag:''].filter(Boolean);
  const offer=`${amts.length?`<div class="bcalc"><div class="bh">What you'd earn</div><div class="amts">${amts.map(x=>`<button class="${x===a0?'on':''}" onclick="bEst(this,${x},${r})">${money(x)}${x===Math.round(usual/100)*100&&mine(b)?'<s>your usual</s>':''}</button>`).join('')}</div>
      <div class="res"><span>You earn${tbl?' up to':''}</span><b><span class="coin">${LOGOS.eazypoints?`<img src="${LOGOS.eazypoints}" alt="">`:''}</span><i id="bestv">${big(a0*r/100)}</i></b></div><div class="din"><span id="bestd">${dinLine(a0*r/100)}</span>${tip('pointValue','r')}</div></div>`:''}
    <div class="bgood"><div class="bh">Good to know</div>${[[I.clock,'Shows up as tracked within a few hours'],[I.check,`Added once ${b.n} confirms the order`],[I.star,'Same balance you pay restaurant bills with']].map(([i,s])=>`<div class="gi"><i>${ic(i)}</i><span>${s}</span></div>`).join('')}</div>`;
  const rates=tbl?`<div class="brates">${tbl.map(([n,x],i)=>`<div class="rr2"><span>${n}</span><b>${rateStr(x)}</b></div>`).join('')}</div><div class="fine" style="text-align:left;padding:10px 20px 0">Rates are per ₹100 spent, before taxes and shipping.</div>`:'';
  const how=`<div class="bsteps">${[[I.open,`Open ${b.n} from this app`,'Tap the button below. Start with an empty cart.'],[I.cart,'Shop and pay as usual','Any payment method. Nothing changes at checkout.'],[I.star,`${u.n} added`,`Pending until ${b.n} confirms the order, then in your balance.`]].map(([i,h,d],k)=>`<div class="st"><span class="dt">${k+1}</span><div><b>${h}</b><s>${d}</s></div></div>`).join('')}</div>`;
  const terms=`<div class="bterms2">${[`Open ${b.n} from this app and finish the order in the same visit.`,`Items already in your cart before you tap through may not earn ${u.n}.`,`Returned, cancelled or exchanged items don't earn ${u.n}.`,'Gift cards, wallet top-ups and other coupon or cashback sites can stop tracking.',`${u.n} show as pending until ${b.n} confirms the order.`].map(x=>`<div>${x}</div>`).join('')}</div>`;
  return `<div class="page bpg edb" style="--bc:${b.c||'var(--ax)'}">
    <div class="edhero ${ph?'':'nop'}"${ph?` style="background-image:url(${ph})"`:''}><button class="back" onclick="back()">${ic(I.back)}</button>${ph?'':`${logo(b,'lg')}${ci?`<img class="hci" src="${ci}" alt="">`:''}`}</div>
    <div class="edsheet"><div class="edh">${logo(b,'lg')}<div><div class="nm">${b.n}</div><div class="bchip2">${chips.map(c=>`<span>${c}</span>`).join('')}</div></div></div>
      <div class="boffer"><div class="k">${lbl}</div><div class="v">${ru.n}<small>${per}</small></div>${card().pts==='none'?'':`<div class="w">About ${Math.round(r)}% back, as ${u.n}${tip(tbl&&!b.tiered&&!b.flat?'rateUpTo':'rate','dk')}</div>`}${LOGOS.jar?`<img class="bjar" src="${LOGOS.jar}" alt="">`:''}
        ${last?`<div class="blast2" onclick="go('order',{id:'${last.id}'})"><span>Your last order ${last.stage==='credited'?'earned':'will earn'} <b>${big(last.val)}</b></span>${ic(I.chev)}</div>`:''}</div>
      <div class="edtabs">${tabs.map(([k,l])=>`<button class="${k===t?'on':''}" onclick="S.ctx.t='${k}';paint()">${l}</button>`).join('')}</div>
      <div class="edbody">${t==='rates'?rates:t==='how'?how:t==='terms'?terms:offer}</div></div>
    <div class="gap"></div>
    <div class="sticky edsticky"><button class="cta ghost" onclick="tab('points')">My orders</button><button class="cta" onclick="shop('${b.id}')">${verbOf(b)}</button></div></div>`; }
/* ---------- Tutorial: Lottie intro, then video (TUT is inlined by the build from partners/<id>/media) ---------- */
const TUT_RATE=1.5, TUT_SPLIT=698/30, TUT_REWARDS=30.07, TUT_CAP=30.2;
const TUT_CH=[{start:3,end:12,label:'Visit your favourite brands'},{start:12,end:TUT_REWARDS,label:'Shop and pay as you always do'},{start:TUT_REWARDS,label:'Earn points once the order is confirmed'}];
let TP=null;
function tutVideoUrl(){ if(!tutVideoUrl.u){ const b=atob(TUT.video.split(',')[1]), a=new Uint8Array(b.length); for(let i=0;i<b.length;i++) a[i]=b.charCodeAt(i); tutVideoUrl.u=URL.createObjectURL(new Blob([a],{type:'video/mp4'})); } return tutVideoUrl.u; }
function tutStop(){ if(!TP) return; TP.dead=true; cancelAnimationFrame(TP.raf); try{ TP.fg&&TP.fg.destroy(); TP.bg&&TP.bg.destroy(); }catch(e){} try{ TP.vid.pause(); }catch(e){} TP=null; }
function tutSync(){ if(S.screen!=='tutorial'){ tutStop(); return; } const root=document.getElementById('tut'); if(!root || (TP && TP.root===root)) return; tutStop(); tutStart(root); }
function tutStart(root){
  const P=TP={root, dead:false, mode:'anim', v:0, raf:0, ch:-1}, vid=P.vid=root.querySelector('video'), bars=[...root.querySelectorAll('.tch i')], lab=root.querySelector('.tlab'), cap=root.querySelector('.tcap'), chrome=root.querySelector('.tchrome');
  vid.muted=true; vid.defaultPlaybackRate=vid.playbackRate=TUT_RATE;
  const ui=()=>{ const t=TUT_CH.findLastIndex(c=>P.v>=c.start); root.dataset.mode=P.mode;
    bars.forEach((b,i)=>{ const c=TUT_CH[i], end=c.end??(TUT_SPLIT+(vid.duration||13.3)); b.style.transform=`scaleX(${Math.max(0,Math.min(1,(P.v-c.start)/(end-c.start)))})`; });
    if(t!==P.ch){ P.ch=t; lab.textContent=TUT_CH[t]?TUT_CH[t].label.replace('points',unit().n):''; }
    cap.classList.toggle('on', P.mode==='video' && P.v>=TUT_CAP); chrome.classList.toggle('on', t>=0); };
  const tickV=()=>{ if(P.dead||P.mode!=='video') return; P.v=TUT_SPLIT+vid.currentTime; ui(); if(!vid.paused) P.raf=requestAnimationFrame(tickV); };
  P.seek=s=>{ cancelAnimationFrame(P.raf); P.v=s; P.mode=(s>=TUT_SPLIT||!P.fg)?'video':'anim';
    if(P.mode==='video'){ P.fg&&P.fg.pause(); vid.playbackRate=TUT_RATE; try{ vid.currentTime=Math.max(0,s-TUT_SPLIT); }catch(e){} vid.play().catch(()=>{}); }
    else { vid.pause(); P.fg.goToAndPlay(Math.round(s*30),true); P.bg&&P.bg.goToAndStop(Math.round(s*30),true); }
    ui(); };
  P.step=d=>{ const t=TUT_CH.findLastIndex(c=>P.v>=c.start); if(d>0 && t===TUT_CH.length-1){ tutEnd(); return; } P.seek(d>0?TUT_CH[t+1].start:(t<=0?0:TUT_CH[t-1].start)); };
  vid.addEventListener('ended',()=>{ if(!P.dead) tutEnd(); });
  vid.addEventListener('playing',()=>{ cancelAnimationFrame(P.raf); P.raf=requestAnimationFrame(tickV); });
  if(matchMedia('(prefers-reduced-motion: reduce)').matches || typeof lottie==='undefined'){ root.classList.add('ready'); P.seek(TUT_SPLIT); return; }
  const fgD=structuredClone(TUT.anim), bgD=structuredClone(TUT.anim);
  bgD.layers=[{...fgD.layers.find(l=>l.nm==='intro_bg'),ip:0,op:fgD.op}];
  fgD.layers=fgD.layers.filter(l=>l.nm!=='intro_bg'); for(const a of fgD.assets) if(['comp_0','comp_6'].includes(a.id)) a.layers=a.layers.filter(l=>l.nm!=='bg');
  P.bg=lottie.loadAnimation({container:root.querySelector('.tbg'),renderer:'svg',loop:false,autoplay:false,animationData:bgD,rendererSettings:{preserveAspectRatio:'none'}});
  P.fg=lottie.loadAnimation({container:root.querySelector('.tanim'),renderer:'svg',loop:false,autoplay:false,animationData:fgD,rendererSettings:{preserveAspectRatio:'xMidYMid slice'}});
  P.fg.setSpeed(TUT_RATE);
  P.fg.addEventListener('enterFrame',()=>{ if(P.dead||P.mode!=='anim') return; P.v=P.fg.currentFrame/30; P.bg.goToAndStop(P.fg.currentFrame,true); ui(); });
  P.fg.addEventListener('complete',()=>{ if(!P.dead && P.mode==='anim') P.seek(TUT_SPLIT); });
  P.fg.addEventListener('DOMLoaded',()=>{ if(!P.dead){ root.classList.add('ready'); P.seek(0); } }); }
function tutEnd(){ if(!TP) return; cancelAnimationFrame(TP.raf); TP.fg&&TP.fg.pause(); TP.v=99; TP.root.classList.add('done'); TP.root.querySelectorAll('.tch i').forEach(i=>i.style.transform='scaleX(1)'); }
function tutTap(e,el){ if(!TP || TP.root.classList.contains('done')) return; const b=el.getBoundingClientRect(); TP.step(e.clientX<b.left+b.width/3?-1:1); }
function tutReplay(){ if(!TP) return; TP.root.classList.remove('done'); TP.seek(0); }
function tutDone(){ const rep=S.ctx&&S.ctx.replay; tutStop(); S.tutSeen=S.tutSeen||{}; S.tutSeen[S.user]=true; if(rep) back(); else enterApp(); }
function tutCard(){ return `<div class="tutcard" onclick="go('tutorial',{replay:1})"><div class="pv"${TUT.poster?` style="background-image:url(${TUT.poster})"`:''}><span class="play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span></div><div class="tx"><div class="k">25-second tutorial</div><div class="t">How Shop &amp; Earn works</div><div class="s">Visit a brand, shop as usual, get ${unit().n} once it's confirmed</div></div>${ic(I.chev).replace('<svg','<svg class="ch"')}</div>`; }
/* entrance animations run only when a screen is entered, never on a repaint (a sheet opening repaints the screen) */
let _fxScr='', _fxT=0;
function animSync(){ const scr=$('#screen'), entered=S.screen!==_fxScr; _fxScr=S.screen; clearTimeout(_fxT);
  if(!entered || matchMedia('(prefers-reduced-motion: reduce)').matches){ scr.classList.remove('fx'); return; }
  scr.classList.add('fx'); _fxT=setTimeout(()=>scr.classList.remove('fx'), 1800);
  if(S.screen==='ccards' && CCARDS && CCARDS.ed && !S.ccPop){ S.ccPop=true; setTimeout(()=>{ if(S.screen==='ccards' && !S.sheet){ S.sheet={kind:'edcardpop',c:CCARDS.ed.cards[0].id}; paint(); } }, 650); }
  scr.querySelectorAll('[data-count]').forEach(el=>{ const to=+el.dataset.count, t0=performance.now(), d=1100; el.textContent='0';
    const stepF=now=>{ const k=Math.min(1,(now-t0)/d), e=1-Math.pow(1-k,3); el.textContent=fmtN(Math.round(to*e)); if(k<1) requestAnimationFrame(stepF); }; requestAnimationFrame(stepF); }); }
function verbOf(b){ return b.cat==='Travel' ? 'Book on '+b.n : b.cat==='Gift cards' ? 'Buy a '+b.n+' gift card' : 'Shop at '+b.n; }
function stepsHtml(b){ const u=unit().n, c=card().n, n=esc(b.n);
  const pw = MEMBER ? 'pay however you like' : `pay with your ${c}`;
  const mid = b.cat==='Travel' ? `Book as usual, ${pw}` : b.cat==='Gift cards' ? (MEMBER ? 'Pay however you like' : `Pay with your ${c}`) : `Shop as usual, ${pw}`;
  const end = b.cat==='Travel' ? `${u} are added once ${n} confirms the booking` : b.cat==='Gift cards' ? `${u} are added within 24 hours` : `${u} are added once ${n} confirms the order`;
  return `<div class="steps"><div><div class="n">01</div>${ic(I.open)}Open ${n} from this app</div><div><div class="n">02</div>${ic(I.cart)}${mid}</div><div><div class="n">03</div>${ic(I.star)}${end}</div></div>`; }
function mallPins(stores){ const g={}; stores.forEach(s=>{ const k=s.mall; (g[k]=g[k]||[]).push(s); }); const maxd=Math.max(...stores.map(s=>s.d)); return Object.entries(g).map(([mall,list])=>{ const d=list[0].d, r=8+34*Math.min(d/maxd,1), a=(h32(mall)%360)*Math.PI/180; return {id:list[0].id, n:list.length, x:Math.max(22,Math.min(78,Math.round(50+r*Math.cos(a)))), y:Math.max(16,Math.min(88,Math.round(48+r*0.8*Math.sin(a)))), lab: list.length===1 ? list[0].off+'% off' : mall.split(',')[0]+' · '+list.length+' offers'}; }).sort((a,b)=>a.y-b.y).map((m,i,arr)=>{ for(let j=0;j<i;j++){ const o=arr[j]; if(Math.abs(o.x-m.x)<36 && Math.abs(o.y-m.y)<26) m.y=Math.min(92,o.y+26); } return m; }); }
function mapArt(city, stores){ const h=h32(city), coast=['Mumbai','Goa','Kochi'].includes(city); const bl=[[4,6,18,14],[26,4,10,22],[4,72,16,20],[52,6,14,16],[72,72,20,18],[58,54,12,12]];
  const areas=[...new Set(stores.map(s=>s.mall.split(',').pop().trim()))].slice(0,3);
  return `${coast?'<div class="water" style="left:-10%;top:62%;width:38%;height:60%"></div>':''}${bl.map(([x,y,w,hh],i)=>`<div class="blk" style="left:${(x+(h>>i)%5)}%;top:${y}%;width:${w}%;height:${hh}%"></div>`).join('')}
    <div class="road" style="left:0;right:0;top:44%;height:10px"></div><div class="road" style="top:0;bottom:0;left:${36+(h%9)}%;width:8px"></div><div class="road" style="left:55%;right:0;top:70%;height:6px"></div><div class="road" style="left:0;width:40%;top:${20+(h%7)}%;height:5px"></div>
    <div class="park" style="left:${8+(h%6)}%;top:58%;width:22%;height:30%"></div><div class="park" style="left:70%;top:8%;width:22%;height:26%"></div>
    `; }
function offersFor(){ const u=user(), bo=BOOST[S.user], fb=brand(bo.id), ex=brand(EXCL[S.user]), trip=u.up.find(x=>x.trip), fare=trip?cheapest(u.city,trip.trip):null, sun=fmtD(dPlus((7-NOW.getDay())%7||7)), st=cityStores()[0];
  return [
    {logo:logo(fb), t:fb.n, s:`Usually ${rateStr(fb.r)} · ends ${sun}`, rate:rateStr(bo.r), kind:'Boosted', go:`go('brand',{b:'${fb.id}'})`},
    {logo:logo(ex), t:ex.n, s:`Members only · usually ${rateStr(ex.r)}`, rate:rateStr(EXCL_R[ex.id]), kind:'Exclusive', go:`go('brand',{b:'${ex.id}'})`},
    trip ? {logo:`<div class="mono"><img src="${LOGOS[BANK.logo.mark]}" alt=""></div>`, t:`Flights to ${trip.trip}`, s:`From ${money(fare.price)} · booked in the app`, rate:rateStr(HERE.r), kind:'In-app', go:`go('travel',{to:'${trip.trip}',tab:'flights'})`}
         : {logo:`<div class="mono"><img src="${LOGOS[BANK.logo.mark]}" alt=""></div>`, t:'Flights and hotels', s:'Booked in the app', rate:rateStr(HERE.r), kind:'In-app', go:`go('travel')`},
    {logo:logo(st), t:st.n, s:`${st.mall} · ${st.d} km`, rate:st.off+'% off', kind:'In store', go:`go('store',{s:'${st.id}'})`},
  ]; }
const WEEKLY=['boat','puma','bigbasket','tata1mg','westside','zepto','samsung','licious'];   /* this week's platform-wide boosts */
function brandSections(){ const seen=new Set(), take=(ids,n)=>{ const out=[]; for(const id of ids){ const b=brand(id); if(b&&!seen.has(b.id)&&out.length<n){ seen.add(b.id); out.push(b); } } return out; };
  const you=take(RANK[S.user].filter(id=>P1(brand(id))),4); const boost=take([BOOST[S.user].id,...WEEKLY].filter(id=>P1(brand(id))),4); const excl=take([EXCL[S.user],...Object.values(EXCL)].filter(id=>P1(brand(id))),4); return {you,boost,excl}; }
function cityStores(){ const c=S.city||user().city; return STORES.filter(s=>s.city===c).sort((a,b)=>a.d-b.d); }

/* ================= SCREENS ================= */
const SCREENS = {
splash(){ if(BANK.dineHome && TOKEN_ENTRY){ const u=S.user?user():null;
  return `<div class="auth splash dsplash"><div class="top"><img class="wm" src="${LOGOS.edwordw||LOGOS[BANK.logo.white]}" alt="${BANK.bank}"></div>
  <div class="mid"><div class="art"></div><div class="h">Shop &amp; Earn</div><div class="s">${unit().n} on the brands you already shop, in the same balance you dine with</div></div>
  <div class="foot">${u?`<div class="who"><span class="dot"></span>Opening for ${esc(u.n)} · ${esc(card().as||card().n)}</div>`:''}</div></div>`; }
  return `<div class="auth splash"><div class="wordmark"><img src="${LOGOS[BANK.logo.white]}" alt="">${BANK.product}</div><div class="tag">${BANK.bank}</div>${TOKEN_ENTRY?`<div class="tag" style="margin-top:14px;opacity:.7;font-size:12.5px">Opened from the ${BANK.short} app · card verified</div>`:''}</div>`; },
noentry(){ const err=S.ctx.err; return `<div class="auth"><div class="body"><div class="k" style="margin-top:14px">${BANK.product}</div><div class="h1" style="margin-top:12px">${err?BANK.product+' could not open':'Open '+BANK.product+' from the '+BANK.bank+' app'}</div>
  <div class="sub" style="margin-top:12px">${err?'Please close this page and open it again from the '+BANK.bank+' app in a few minutes.':'This page works only when it is opened from the app. Close it and open '+BANK.product+' from the '+BANK.bank+' app again.'}</div></div>
  <div class="foot"><div class="fine" style="color:rgba(255,255,255,.62);padding:0">${BANK.bank} never asks for your card PIN or CVV.</div></div></div>`; },
withdrawn(){ return `<div class="auth"><div class="body"><div class="k" style="margin-top:14px">${BANK.product}</div><div class="h1" style="margin-top:12px">You have left ${BANK.product}</div>
  <div class="sub" style="margin-top:12px">New shopping is not tracked for points. Orders you placed before leaving still earn their points once the brand confirms them.</div>
  <div class="sub" style="margin-top:12px">You can manage this in the ${BANK.bank} app.</div></div>
  <div class="foot"><div class="fine" style="color:rgba(255,255,255,.62);padding:0">${BANK.bank} never asks for your card PIN or CVV.</div></div></div>`; },
blocked(){ return `<div class="auth"><div class="body"><div class="k" style="margin-top:14px">${BANK.product}</div><div class="h1" style="margin-top:12px">${BANK.product} is not available on this account</div>
  <div class="sub" style="margin-top:12px">Please contact ${BANK.bank} for help with this.</div></div>
  <div class="foot"><div class="fine" style="color:rgba(255,255,255,.62);padding:0">${BANK.bank} never asks for your card PIN or CVV.</div></div></div>`; },
signin(){ return `<div class="auth"><div class="body"><button class="back" onclick="S.ob=4;go('first',{},true)">${ic(I.back)}</button><div class="k" style="margin-top:14px">${BANK.product}</div><div class="h1" style="margin-top:12px">Sign in with your<br>${BANK.short} registered number</div>
  <div class="field"><span class="cc">+91</span><input id="mob" inputmode="numeric" placeholder="Mobile number" oninput="typed()" onkeydown="if(event.key==='Enter')continueTyped()"></div>
  <button class="cta" id="cont" style="margin-top:14px" disabled onclick="continueTyped()">Continue</button>
  <div class="sub" style="margin-top:22px;color:rgba(255,255,255,.6);font-size:13px">We will send a one-time password to this number.</div></div>
  <div class="foot"><div class="fine" style="color:rgba(255,255,255,.62);padding:0">${BANK.bank} never asks for your card PIN or CVV.</div></div></div>`; },
otp(){ const u=user(), d=S.otp.padEnd(6,' ').split(''); return `<div class="auth"><div class="body"><button class="back" style="color:#fff;display:flex;align-items:center;margin-left:-6px" onclick="signOut()">${ic(I.back)}</button><div class="k" style="margin-top:22px">One-time password</div><div class="h1" style="margin-top:12px">Sent to<span class="num">+91 ${u.typed?u.typed.slice(0,5)+' '+u.typed.slice(5):u.mob}</span></div>
  <div class="otp">${d.map((c,i)=>`<div class="${c!==' '?'fill':''} ${i===S.otp.length?'on':''}">${c.trim()}</div>`).join('')}</div>
  <div class="autofill"><span class="dot"></span><span>${S.otp.length<6?'Reading OTP from your messages':'Verified'}</span></div></div>
  <div class="foot"><div class="quiet">Resend in 00:28</div></div></div>`; },
found(){ const u=user(), c=card(); later(()=>{ if(S.screen==='found') enterApp(); }, 3200);
  return `<div class="auth"><div class="body"><div class="k">Welcome, ${u.n}</div><div class="h1" style="margin-top:12px">${MEMBER?`You're in as a ${c.n}`:`Your ${c.n} card is linked`}</div><div class="sub" style="margin-top:8px">${PTS[c.pts].n} on every order you start from this app</div>
  <div class="found">${cardArt(u)}</div></div>
  <div class="foot"><button class="cta gold" onclick="enterApp()">Continue</button></div></div>`; },
first(){ if(LIVE) return SCREENS.firstLive(); const intro=!S.user && !TOKEN_ENTRY, u=intro?USERS[0]:user(), n=S.ob, N=4, cardN=intro?BANK.short+' card':cardName(), unitN=intro?BANK.currency.n:unit().n;
  const dots=intro?`<div class="dots">${[0,1,2,3,4].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`:'';
  const show=['amazon','myntra','flipk','nykaa','croma','ajio'].map(brand);
  const sts=(intro?STORES.filter(x=>x.city==='Mumbai'):cityStores()), st=sts[0], st2=sts.find(x=>x.k!==st.k)||sts[1];
  const trav=[brand('sky'),brand('book'),BILLS[0]];
  const rowsB=u.sp3.filter(x=>!x.store&&histBrand(x.b)).map(x=>({b:histBrand(x.b), spent:x.spent, n:x.n, val:x.spent*histBrand(x.b).r/100})), tot=rowsB.reduce((a,x)=>a+x.val,0), spent=rowsB.reduce((a,x)=>a+x.spent,0);
  const panels=[
    [`Extra ${unitN} at brands you already use`, TOKEN_ENTRY?`Open a brand from here and shop as usual. Points are added to ${balTo()} once the order is confirmed.`:`Open the brand from this app, pay with your ${cardN}.`,
      `<div class="lgrid">${show.map(b=>`<div>${logo(b)}<b>${b.n}</b><s>${intro?b.r+'% back':rateU(myRate(b)).n+' '+rateU(myRate(b)).s}</s></div>`).join('')}</div>`, TOKEN_ENTRY?'Welcome to '+BANK.product:'Benefit 1 of 6'],
    [`Discounts in store`, `Scan the code at the counter: ${st.off}% off + ${intro?STORE_RATE*5+' pts per ₹100':rateStr(STORE_RATE)}.`,
      `<div style="width:100%;display:flex;flex-direction:column;gap:10px">${[st,st2].map(x=>`<div class="obstore"><div class="qrbox">${QRS[x.id]?`<img src="${QRS[x.id]}" alt="">`:''}</div><div><div class="nm">${x.n} · ${x.mall.split(',')[0]}, ${x.city}</div><div class="big">${x.off}%<small>off</small></div><div class="s">+ ${intro?STORE_RATE*5+' pts per ₹100':rateStr(STORE_RATE)}</div></div></div>`).join('')}</div>`, 'Benefit 2 of 6'],
    [BANK.shop, `Everyday products at the lowest prices. Pay with ${intro?'points':unit().unit||'cashback'} or your ${cardN}.`,
      `<div class="lgrid">${PRODUCTS.slice(0,6).map(pr=>`<div>${logo(brand(pr.id))}<b>${pr.sn||pr.n}</b><s><strong style="color:var(--ink)">${money(pr.p)}</strong> <del>${money(pr.mrp)}</del></s></div>`).join('')}</div>`, 'Benefit 3 of 6'],
    [`Book flights and hotels`, `Compare fares in the app. Pay with your ${cardN}, or with ${intro?'points':unit().n}.`,
      `<div style="width:100%">${fareCard(sampleFare(), true, 'Goa')}<div class="obrows" style="margin-top:10px"><div class="row" style="cursor:default">${logo(brand('book'))}<div class="mid"><div class="t">Hotels in 12 cities</div><div class="s">Booked in the app</div></div><div class="amt"><b>${intro?HERE.r+'%':rateU(HERE.r).n}</b><s>${intro?'back as points':rateU(HERE.r).s}</s></div></div></div></div>`, 'Benefit 4 of 6'],
    [`Bills and gift cards`, `Pay a bill or buy a gift card, and earn on both.`,
      `<div class="obrows" style="width:100%">${[BILLS[0],BILLS[1]].map(b=>`<div class="row" style="cursor:default">${logo(b)}<div class="mid"><div class="t">${b.n}</div><div class="s">${b.kind||b.cat}</div></div><div class="amt"><b>${intro?b.r+'%':rateU(b.r).n}</b><s>${intro?'back as points':rateU(b.r).s}</s></div></div>`).join('')}<div class="row" style="cursor:default">${logo(brand('gcamazon'))}<div class="mid"><div class="t">Amazon Pay ₹500 gift card</div><div class="s">Gift cards</div></div><div class="amt"><b>₹450</b><s>10% off</s></div></div></div>`, 'Benefits 5 and 6'],
    intro?null:[`You spent ${money(spent)} at ${rowsB.length} brands`, `In the last 3 months.<br>Going forward you can earn about:`,
      `<div style="width:100%"><div class="obhero">+${card().pts==='none'?big(tot*4):money(tot*4)}<small>${card().pts==='none'?'a year':big(tot*4)+' a year'}</small></div><div class="obpay"><div style="margin-top:0">${rowsB.slice(0,5).map(x=>`<div class="row" style="cursor:default">${logo(x.b,'sm')}<div class="mid"><div class="t" style="font-size:14px">${x.b.n}</div><div class="s">${money(x.spent)} · ${x.n} ${x.b.id==='sky'?'bookings':'orders'}</div></div><div class="amt"><b>+${card().pts==='none'?big(x.val*4):money(x.val*4)}</b><s>${card().pts==='none'?'a year':big(x.val*4)+' a year'}</s></div></div>`).join('')}</div></div></div>`, 'What you missed'],
  ];
  const [h,sub,vis,eyebrow]=TOKEN_ENTRY ? panels[0] : panels[intro?Math.min(n,4):panels.length-1];
  return `<div class="ob" onclick="if(!event.target.closest('button')&&${intro})obNext()"><div class="body">${intro&&n>0?`<button class="back" style="margin:-6px 0 8px" onclick="S.ob--;paint()">${ic(I.back)}</button>`:''}${dots}<div class="k">${eyebrow}</div><div class="h1" style="margin-top:10px">${h}</div><div class="sub" style="margin-top:10px">${sub}</div><div class="vis" key="${n}">${vis}</div></div>
  <div class="foot">${TOKEN_ENTRY?`<div class="consent">By continuing you accept the ${BANK.product} terms and allow CashKaro, as ${BANK.bank}'s programme partner, to record your shopping activity in this programme to award points. You can withdraw this in Settings.</div><button class="cta gold" onclick="startEarning()">Continue</button>`:intro?(n<4?`<button class="cta" onclick="obNext()">Next</button><button class="quiet skip" onclick="go('signin',{},true)">Sign in</button>`:`<button class="cta gold" onclick="go('signin',{},true)">Sign in</button>`):`<button class="cta gold" onclick="startEarning()">See my offers</button>`}</div></div>`; },

firstLive(){ const show=LV.offers.slice(0,6);
  return `<div class="ob"><div class="body"><div class="k">Welcome to ${BANK.product}</div><div class="h1" style="margin-top:10px">Extra ${unit().n} at brands you already use</div><div class="sub" style="margin-top:10px">Open a brand from here and shop as usual. Points are added to ${balTo()} once the order is confirmed.</div>
  <div class="vis">${show.length?`<div class="lgrid">${show.map(b=>`<div>${logo(b)}<b>${esc(b.n)}</b><s class="lv">${esc(rateLine(b))}</s></div>`).join('')}</div>`:''}</div></div>
  <div class="foot"><div class="consent">By continuing you accept the ${BANK.product} terms and allow CashKaro, as ${BANK.bank}'s programme partner, to record your shopping activity in this programme to award points. You can withdraw this in Settings.</div><button class="cta gold" onclick="startEarning()">Continue</button></div></div>`; },
home(){ if(LIVE) return SCREENS.homeLive(); if(TOKEN_ENTRY) return SCREENS.homeP1();
  const u=user(), bo=BOOST[S.user], fb=brand(bo.id), fu=usualOf(fb), month=monthVal(), pend=pendingVal(), stores=cityStores().slice(0,4), pr=projection(), fresh=!credited()&&!pend;
  const hr=new Date().getHours(), hi=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening';
  return `<div class="top"><div class="wordmark"><img src="${LOGOS[BANK.logo.mark]}" alt="">${BANK.product}</div><button class="avatar" onclick="go('profile')">${u.n[0]}</button></div>
  <div class="greet"><div><div class="hi">${hi}</div><div class="nm">${u.n}</div></div><span class="cardchip"><span class="sw cardart ${card().id}" style="padding:0;aspect-ratio:auto;box-shadow:none"></span>${card().n}${u.last4?' ···· '+u.last4:''}</span></div>
  <div class="sec" style="padding-top:18px"><div class="h2">Your 6 benefits</div></div>
  <div class="grid2"><button onclick="tab('brands')"><em>1</em><i>${ic(I.tag)}</i><b>Brands</b><u>Amazon, Myntra, Croma and ${ALL().filter(b=>b.cat!=='Bills').length-3} more</u><s class="lab">Earn</s></button><button onclick="tab('near')"><em>2</em><i>${ic(I.pin)}</i><b>In store</b><u>${cityStores().length} stores near you</u><s class="lab">Earn</s></button></div><div class="grid2" style="margin-top:10px"><button onclick="go('axstore')"><em>3</em><i>${ic(I.store)}</i><b>${BANK.shop}</b><u>Products below market price</u><s class="lab">Earn · Redeem</s></button><button onclick="go('travel')"><em>4</em><i>${ic(I.plane)}</i><b>Travel</b><u>Flights + hotels</u><s class="lab">Earn · Redeem</s></button></div><div class="grid2" style="margin-top:10px"><button onclick="go('bills')"><em>5</em><i>${ic(I.bill)}</i><b>Bills</b><u>Phone, power, gas</u><s class="lab">Earn · Redeem</s></button><button onclick="go('vouchers')"><em>6</em><i>${ic(I.gift)}</i><b>Gift cards</b><u>Amazon, Uber, Tanishq</u><s class="lab">Earn · Redeem</s></button></div>
  ${fresh ? '' : !credited() ? `<div class="hero" style="margin-top:20px"><div class="k">On its way</div>${bigHtml(pend)}<div class="worth">${worth(pend)||''}</div><div class="meta"><span>Added once the brand confirms your order</span></div></div>` : `<div class="hero" style="margin-top:20px"><div class="k">Earned with ${BANK.product}</div>${bigHtml(balance())}<div class="worth">${worth(balance())||(TOKEN_ENTRY?'In your '+BANK.product+' balance':'Paid to your statement each month')}</div>
    <div class="meta"><span>This month <b>${month?'+'+big(month):big(0)}</b></span>${pend?`<span>Pending <b>${big(pend)}</b></span>`:''}</div></div>`}
  <div style="height:24px"></div>
  ${`<div class="feature" onclick="go('brand',{b:'${fb.id}'})"><div class="k" style="color:var(--gold-hi)">${bo.tag}</div><div class="nm">${fb.n}</div><div class="rate"><b>${rateU(bo.r).n}</b><s>${rateU(bo.r).s}</s></div><div class="ln">Get ${rateU(bo.r).n} ${card().pts==='none'?'back':(card().pts==='miles'?'miles':'points')+' per ₹100 spent'} on ${fb.n}</div>${logo(fb)}<span class="go">${fb.cat==='Travel'?'Book now':'Shop now'} ${ic(I.chev).replace('<svg','<svg width="16" height="16" style="stroke:currentColor;fill:none;stroke-width:2.2"')}</span></div>`}
  <div class="sec"><div class="h2">Top brands</div><a onclick="tab('brands')">All brands</a></div>
  <div class="strip">${RANK[S.user].filter(id=>id!==fb.id).map(id=>tile(brand(id))).join('')}</div>
  <div class="sec"><div class="h2">Near you in ${S.city||u.city}</div><a onclick="tab('near')">See all</a></div>
  <div class="strip">${stores.map(stile).join('')}</div>
  <div style="height:24px"></div>`; },

homeLive(){
  const me=LV.me||{}, e=LV.earn, rows=LV.rows, open=rows.filter(r=>['PENDING','CONFIRMED','SENT'].includes(r.st));
  const conf=e && typeof e.points_confirmed==='number' ? e.points_confirmed : null, pend=e && typeof e.points_pending==='number' ? e.points_pending : null;
  const state = conf ? 'earning' : (open.length ? 'pending' : 'new');
  const hr=new Date().getHours(), hi=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening', c=card(), l4=user().last4;
  const shelf=[...Object.keys(ANCHORS).map(anchorOf).filter(Boolean), ...LV.offers].filter((b,i,a)=>a.indexOf(b)===i && P1(b)).slice(0,8);
  const fb=me.featured && me.featured.uid ? brand(String(me.featured.uid)) : null;
  const pts=n=>`<span class="pts">${ptsNum(n)}<small>${unit().unit}</small></span>`;
  const stateBlock = state==='new' ? `
    <div class="howit"><div class="k">How it works</div>
      <div class="step"><i>1</i><div><b>Open a brand from here</b><u>Tap any brand below, you land on their site as usual</u></div></div>
      <div class="step"><i>2</i><div><b>Shop and pay as usual</b><u>Any card, any payment method. Nothing changes at checkout</u></div></div>
      <div class="step"><i>3</i><div><b>Points are added to ${balTo()}</b><u>Once the brand confirms the order, usually after its return window</u></div></div>
      <button class="cta" style="margin-top:14px" onclick="tab('brands')">Browse all brands</button></div>`
  : state==='pending' ? `
    <div class="hero" style="margin-top:14px"><div class="k">On its way</div>${pend!=null?pts(pend):''}
      <div class="meta"><span>${esc(open[0].brand)} · ${PSTAT[open[0].st][2].toLowerCase()}</span></div>
      <button class="cta ghost" style="margin-top:12px" onclick="tab('points')">Track your orders</button></div>`
  : `
    <div class="hero" style="margin-top:14px"><div class="k">Confirmed with ${BANK.product}</div>${pts(conf)}
      <div class="meta">${pend?`<span>On its way <b>${ptsNum(pend)} ${unit().unit}</b></span>`:''}</div></div>`;
  const later = PHASES && !BANK.hideRoadmap ? `<div class="sec"><div class="h2" style="font-size:17px">Coming later in the programme</div></div>
    <div class="laterrow">
      ${phOf('shop')?`<button onclick="go('axstore')">${ic(I.store)}<span>${BANK.shop}</span></button>`:''}
      ${phOf('travel')?`<button onclick="go('travel')">${ic(I.plane)}<span>Travel</span></button>`:''}
      ${phOf('bills')?`<button onclick="go('bills')">${ic(I.bill)}<span>Bills</span></button>`:''}
      ${phOf('giftcards')?`<button onclick="go('vouchers')">${ic(I.gift)}<span>Gift cards</span></button>`:''}
      ${phOf('instore')?`<button onclick="tab('near')">${ic(I.pin)}<span>In store</span></button>`:''}
    </div>` : '';
  const cats=CATS.filter(([nm])=>!phCat(nm) && LV.offers.some(b=>b.cat===nm));
  return `<div class="top"><div class="wordmark"><img src="${LOGOS[BANK.logo.mark]}" alt="">${BANK.product}</div><button class="avatar" onclick="go('profile')">${c.n[0]}</button></div>
  <div class="greet"><div><div class="hi">${hi}</div></div><span class="cardchip">${c.id?`<span class="sw cardart ${c.id}" style="padding:0;aspect-ratio:auto;box-shadow:none"></span>`:''}${c.n}${l4?' ···· '+l4:''}</span></div>
  ${typeof me.balance==='number'||conf!=null?`<div class="balance"><div>${typeof me.balance==='number'?`<div class="k">Your ${unit().n}</div><div class="v">${ptsNum(me.balance)}<small>${unit().unit}</small></div>`:''}</div><div class="r"><div class="k">${conf?'Confirmed here':'Earn more here'}</div><div class="v2">${conf?ptsNum(conf)+' '+unit().unit:'from your first order'}</div></div></div>`:''}
  ${LV.actErr?'':stateBlock}
  ${LV.offersErr?offersDown():`<div class="sec"><div class="h2">Top brands</div><a onclick="tab('brands')">All brands</a></div>
  <div class="strip">${shelf.map(liveTile).join('')}</div>
  ${fb?`<div class="feature" style="margin-top:20px" onclick="go('brand',{b:'${fb.id}'})"><div class="k" style="color:var(--gold-hi)">${esc(me.featured.tag||'Featured')}</div><div class="nm">${esc(fb.n)}</div><div class="rate"><b>${esc(rateParts(fb).pre+' '+rateParts(fb).n)}</b><s>${esc(rateParts(fb).s)}</s></div>${logo(fb)}<span class="go">Shop now ${ic(I.chev).replace('<svg','<svg width="16" height="16" style="stroke:currentColor;fill:none;stroke-width:2.2"')}</span></div>`:''}
  ${cats.length?`<div class="sec"><div class="h2">Shop by category</div></div>
  <div class="cats">${cats.map(([nm,d])=>catBtn(nm,d)).join('')}</div>`:''}`}
  ${later}
  <div style="height:24px"></div>`; },
homeP1(){
  /* Three states, one screen. new = nothing yet; pending = something on its way; earning = points credited here.
     Token-entry banks asked for big brands and a premium shelf, not a catalogue; the catalogue lives on the Brands tab. */
  const u=user(), bo=boostFor(), fb=brand(bo.id), month=monthVal(), pend=pendingVal(), earned=credited();
  const all=rows(), pendRows=all.filter(r=>r.stage!=='credited'), state = earned ? 'earning' : (pendRows.length ? 'pending' : 'new');
  const hr=new Date().getHours(), hi=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening';
  const metal=['mayura','ashva'].includes(card().id), prem=['wealth','select'].includes(card().id);
  const shelfIds = (metal||prem ? ['kama','forest','tatacliq','ajioluxe','myntra','nykaa','jaypore','luxcloset'] : ['myntra','ajio','amazon','nykaa','kama','croma','derma','flipk']).filter(id=>brand(id)&&P1(brand(id)));
  const anchorIds = Object.values(ANCHORS).filter(id=>brand(id)&&P1(brand(id)));
  const mineFirst = BANK.dineHome && state!=='new';   /* a member who has shopped sees their own brands first; a new member sees the featured ones */
  const shelf = mineFirst ? RANK[S.user].filter(id=>brand(id)&&P1(brand(id))) : [...anchorIds, ...(shelfIds.length>=4 ? shelfIds : RANK[S.user].filter(id=>P1(brand(id)))).filter(id=>!anchorIds.includes(id))];
  const nextPend = pendRows[0];
  const stateBlock = state==='new' ? `
    <div class="howit"><div class="k">How it works</div>
      <div class="step"><i>1</i><div><b>Open a brand from here</b><u>Tap any brand below, you land on their site as usual</u></div></div>
      <div class="step"><i>2</i><div><b>Shop and pay as usual</b><u>Any card, any payment method. Nothing changes at checkout</u></div></div>
      <div class="step"><i>3</i><div><b>Points are added to ${balTo()}</b><u>Once the brand confirms the order, usually after its return window</u></div></div>
      <button class="cta" style="margin-top:14px" onclick="tab('brands')">Browse all brands</button></div>`
  : state==='pending' ? `
    <div class="hero" style="margin-top:14px"><div class="k">On its way</div>${bigHtml(pend)}<div class="worth">${worth(pend)||''}</div>
      <div class="meta"><span>${nextPend.brand||brand(nextPend.b).n} · ${nextPend.stage==='pending'?'waiting for the brand to confirm':'confirmed, being credited'}</span></div>
      <button class="cta ghost" style="margin-top:12px" onclick="tab('points')">Track your orders</button></div>`
  : `
    <div class="hero" style="margin-top:14px"><div class="k">Earned with ${BANK.product}</div>${bigHtml(balance())}<div class="worth">${worth(balance())||'In your '+BANK.product+' balance'}</div>
      <div class="meta"><span>This month <b>${month?'+'+big(month):big(0)}</b></span>${pend?`<span>On its way <b>${big(pend)}</b></span>`:''}</div></div>`;
  const later = PHASES && !BANK.hideRoadmap ? `<div class="sec"><div class="h2" style="font-size:17px">Coming later in the programme</div></div>
    <div class="laterrow">
      ${phOf('shop')?`<button onclick="go('axstore')">${ic(I.store)}<span>${BANK.shop}</span></button>`:''}
      ${phOf('travel')?`<button onclick="go('travel')">${ic(I.plane)}<span>Travel</span></button>`:''}
      ${phOf('bills')?`<button onclick="go('bills')">${ic(I.bill)}<span>Bills</span></button>`:''}
      ${phOf('giftcards')?`<button onclick="go('vouchers')">${ic(I.gift)}<span>Gift cards</span></button>`:''}
      ${phOf('instore')?`<button onclick="tab('near')">${ic(I.pin)}<span>In store</span></button>`:''}
    </div>` : '';
  return `${BANK.dineHome ? edHeader(u) : `<div class="top"><div class="wordmark"><img src="${LOGOS[BANK.logo.mark]}" alt="">${BANK.product}</div><button class="avatar" onclick="go('profile')">${u.n[0]}</button></div>`}
  ${BANK.dineHome ? '' : `<div class="greet"><div><div class="hi">${hi}</div><div class="nm">${u.n}</div></div>${holds().length>1?`<button class="cardchip" onclick="S.sheet={kind:'earnas', sel:card().id};paint()"><span class="sw cardart ${card().id}" style="padding:0;aspect-ratio:auto;box-shadow:none"></span>${card().n}<u>Change</u></button>`:`<span class="cardchip"><span class="sw cardart ${card().id}" style="padding:0;aspect-ratio:auto;box-shadow:none"></span>${card().n}${u.last4?' ···· '+u.last4:''}</span>`}</div>`}
  ${BANK.dineHome ? edStatus() + edBanners(edTotal(), fb, bo) + (state==='new'?'':edCardsStrip()) : `<div class="balance"><div><div class="k">Your ${unit().n}</div><div class="v">${fmtN(toU(u.bal + earned))}<small>${unit().unit}</small></div></div><div class="r"><div class="k">${state==='new'?'Earn more here':'Earned here'}</div><div class="v2">${state==='new'?'from your first order':fmtN(toU(earned))+' '+unit().unit}</div></div></div>`}
  ${BANK.dineHome && state!=='new' ? '' : fromStrip()}
  ${BANK.dineHome && state!=='new' ? '' : stateBlock}
  ${BANK.dineHome && state==='new' ? edCardsStrip() : ''}
  ${BANK.dineHome && TUT ? tutCard() : ''}
  <div class="sec"><div class="h2">${mineFirst?'Your brands':metal?'Handpicked for '+card().n:prem?(MEMBER?'Top brands for '+card().n+'s':'Top brands for your card'):'Top brands'}</div><a onclick="tab('brands')">All brands</a></div>
  <div class="strip">${shelf.slice(0,8).map(id=>tile(brand(id))).join('')}</div>
  ${BANK.dineHome ? '' : `<div class="feature" style="margin-top:20px" onclick="go('brand',{b:'${fb.id}'})"><div class="k" style="color:var(--gold-hi)">${bo.tag}</div><div class="nm">${fb.n}</div><div class="rate"><b>${rateU(bo.r,fb).n}</b><s>${rateU(bo.r,fb).s}</s></div><div class="ln">${fb.flat?'A flat reward on every order':'On everything at '+fb.n+' this week'}</div>${logo(fb)}<span class="go">Shop now ${ic(I.chev).replace('<svg','<svg width="16" height="16" style="stroke:currentColor;fill:none;stroke-width:2.2"')}</span></div>`}
  <div class="sec"><div class="h2">Shop by category</div></div>
  <div class="cats">${CATS.filter(([nm])=>!phCat(nm)).map(([nm,d])=>catBtn(nm,d)).join('')}</div>
  ${later}
  ${BANK.hideFine?'':`<div class="fine" style="margin:18px 20px 0">${BANK.valueNote}</div>`}
  <div style="height:24px"></div>`; },
brands(){ if(LIVE){ const q=S.q.trim().toLowerCase(), all=LV.offers.filter(P1), hits=q?all.filter(b=>b.n.toLowerCase().includes(q)):[];
  const cats=CATS.filter(([nm])=>all.some(b=>b.cat===nm)||(!BANK.hideRoadmap && phCat(nm)));
  return `<div class="top"><div class="h1" style="font-size:26px">Brands</div><div class="sp"></div></div>
  <div class="search">${ic(I.search)}<input id="q" placeholder="Search brands" value="${esc(S.q)}" oninput="setQ(this.value)">${S.q?`<button onclick="S.q='';paint()">×</button>`:''}</div>
  ${LV.offersErr?offersDown():S.q ? `<div style="height:16px"></div><div id="results">${liveGrid(hits)}</div>` : `
  <div class="sec" style="padding-top:22px"><div class="h2">Categories</div></div>
  <div class="cats">${cats.map(([n,d])=>catBtn(n,d)).join('')}</div>
  <div class="sec"><div class="h2">All brands</div><span class="sub">A to Z</span></div>${liveGrid(all.slice().sort((a,b)=>a.n.localeCompare(b.n)))}<div id="results"></div>`}
  <div style="height:24px"></div>`; }
  if(BANK.dineHome) return brandsED();
  const sects=brandSections();
  return `<div class="top"><div class="h1" style="font-size:26px">Brands</div><div class="sp"></div></div>
  <div class="search">${ic(I.search)}<input id="q" placeholder="${PHASES?'Search brands':'Search brands, stores and billers'}" value="${esc(S.q)}" oninput="setQ(this.value)">${S.q?`<button onclick="S.q='';paint()">×</button>`:''}</div>
  ${S.q ? `<div style="height:16px"></div><div id="results">${brandGrid(searchList())}</div>` : `
  <div class="sec" style="padding-top:22px"><div class="h2">Categories</div></div>
  <div class="cats">${CATS.filter(([n])=>!(BANK.hideRoadmap && phCat(n))).map(([n,d])=>catBtn(n,d)).join('')}</div>
  <div class="sec"><div class="h2">${TOKEN_ENTRY?'Popular with '+BANK.short+' '+(MEMBER?'members':'cardholders'):'Where you shop'}</div></div><div class="strip">${sects.you.map(tile).join('')}</div>
  ${WEEKLY.length?`<div class="sec"><div class="h2">Trending offers</div><span class="sub" style="font-size:12px">Ends Sunday</span></div><div class="strip">${sects.boost.map(tile).join('')}</div>`:''}
  <div class="sec"><div class="h2">Personalised offers for you</div></div><div class="strip">${sects.excl.map(tile).join('')}</div>
  <div class="sec"><div class="h2">All brands</div><span class="sub">A to Z</span></div>${brandGrid(ALL().filter(P1).sort((a,b)=>a.n.localeCompare(b.n)))}<div id="results"></div>`}
  <div style="height:24px"></div>`; },
cat(){ if(LIVE){ const c=S.ctx.c, an=anchorOf(c), list=catList(c).filter(b=>!an||b.id!==an.id);
  const anchorCard = an ? `<div class="anchor" onclick="go('brand',{b:'${an.id}'})"><div class="k">Featured in ${esc(c)}</div><div class="row">${logo(an,'lg')}<div><div class="nm">${esc(an.n)}</div><div class="rate">${esc(rateLine(an))}</div></div></div><span class="go">Shop now ${ic(I.chev).replace('<svg','<svg width="16" height="16" style="stroke:currentColor;fill:none;stroke-width:2.2"')}</span></div>` : '';
  return `${hdr(null)}<div class="pad" style="display:flex;align-items:center;justify-content:space-between;margin-top:6px"><div class="h1" style="font-size:26px">${esc(c)}</div><span class="chip">${list.length+(an?1:0)} brands</span></div><div style="height:18px"></div>${anchorCard}${anchorCard?`<div class="sec" style="padding-top:18px"><div class="h2" style="font-size:17px">All ${esc(c)}</div></div>`:''}${liveGrid(list)}<div style="height:24px"></div>`; }
  const c=S.ctx.c, an=anchorOf(c), list=catList(c).filter(b=>!an||b.id!==an.id);
  const anchorCard = an && BANK.dineHome ? featED(an,{r:myRate(an),tag:'Featured in '+c+(isLaunch(an)?' · Launch rate':'')}).replace('class="feat2"','class="feat2 anc"') : an ? `<div class="anchor" onclick="go('brand',{b:'${an.id}'})"><div class="k">Featured in ${c}${isLaunch(an)?' · Launch rate':''}</div><div class="row">${logo(an,'lg')}<div><div class="nm">${an.n}</div><div class="rate"><b>${rateU(myRate(an),an).n}</b> <s>${rateU(myRate(an),an).s}</s></div></div></div><span class="go">Shop now ${ic(I.chev).replace('<svg','<svg width="16" height="16" style="stroke:currentColor;fill:none;stroke-width:2.2"')}</span></div>` : '';
  return `${hdr(null)}<div class="pad" style="display:flex;align-items:center;justify-content:space-between;margin-top:6px"><div class="h1" style="font-size:26px">${c}</div><span class="chip">${list.length} brands</span></div><div style="height:18px"></div>${c==='Travel'?`<div class="tcard" onclick="go('travel')"><div class="ic">${ic(I.plane)}</div><div><div class="t">Search flights and hotels</div><div class="s">Compare fares · book in the app or with a partner</div></div>${ic(I.chev).replace('<svg','<svg class="ch"')}</div><div class="sec"><div class="h2">Travel brands</div></div>`:''}${anchorCard}${anchorCard?`<div class="sec" style="padding-top:18px"><div class="h2" style="font-size:17px">All ${c}</div></div>`:''}${brandGrid(list)}<div style="height:24px"></div>`; },
brand(){ if(LIVE){ const b=brand(S.ctx.b); if(!b) return `${hdr(null)}<div class="empty">This brand is not available right now.</div>`; const rp=rateParts(b);
  return `<div class="page">${hdr(null)}<div class="bhead">${logo(b,'lg')}<div><div class="nm">${esc(b.n)}</div><div class="cat">${esc(b.cat)}</div></div></div>
  <div class="ratebox"><div class="k ax">${rp.pre?esc(rp.pre[0].toUpperCase()+rp.pre.slice(1)):'Get'}</div><div style="margin-top:10px"><span class="pts">${esc(rp.n)}<small>${esc(rp.s)}</small></span></div></div>
  <div class="sec"><div class="h2">How it works</div></div>${stepsHtml(b)}
  <div class="gap"></div>
  <div class="sticky"><button class="cta" onclick="shop('${b.id}')">${ic(I.open).replace('<svg','<svg width="18" height="18" style="stroke:#fff;fill:none;stroke-width:2"')} ${esc(verbOf(b))}</button></div></div>`; }
  const b=brand(S.ctx.b), bo=boostOf(b), usual=usualOf(b), tbl=tblFor(b), r=tbl?Math.max(myRate(b),...tbl.map(x=>x[1])):myRate(b), ru=rateU(r,b), last=rows().find(x=>x.b===b.id);
  const lbl = bo?bo.tag:isExcl(b)?((tbl&&!b.tiered&&!b.flat)?'Personalised rate · up to':'Personalised rate'):((tbl&&!b.tiered&&!b.flat)?'Get up to':'Get');
  const per = b.flat?'points per order':card().pts==='none'?'back':(ru.n==='1'?unit().one:(card().pts==='miles'?'miles':'points'))+' per ₹100 spent';
  const amts = b.flat ? [] : [...new Set([1000, Math.round(usual/100)*100||2000, 5000])].sort((x,y)=>x-y), a0 = amts.includes(Math.round(usual/100)*100) ? Math.round(usual/100)*100 : amts[0];
  const stl = {pending:'Pending · confirms after the return window', confirmed:'Confirmed · being added', credited:'Added to your balance'};
  if(BANK.dineHome) return brandED(b,{bo,tbl,r,ru,last,lbl,per,amts,a0,stl,usual});
  return `<div class="page bpg" style="--bc:${b.c||'var(--ax)'};--bt:${isLight(b.c)?'var(--ink)':'#fff'}"><div class="bband">${hdr(null)}
    <div class="bhrow">${logo(b,'lg')}<div><div class="nm">${b.n}</div><div class="cat">${b.cat}${ANCHORS[b.cat]===b.id?' · Featured brand':''}${isLaunch(b)?' <span class="lchip">Launch rate</span>':''}</div></div></div>
    <div class="brate"><div class="k">${lbl}</div><span class="pts">${ru.n}<small>${per}</small></span>${card().pts==='none'?'':`<div class="worth">About ${Math.round(r)}% back, as ${unit().n}${tip('rate')}</div>`}</div></div>
  ${last?`<div class="blast" onclick="go('order',{id:'${last.id}'})"><i>${ic(I.star)}</i><div class="mid"><b>Your last ${b.n} order ${last.stage==='credited'?'earned':'will earn'} ${big(last.val)}</b><s>${stl[last.stage]||''}${last.gmv?' · '+money(last.gmv)+' order':''}</s></div>${ic(I.chev).replace('<svg','<svg class="ch"')}</div>`:''}
  ${amts.length?`<div class="sec"><div class="h2">What you'd earn</div></div><div class="card best"><div class="amts">${amts.map(x=>`<button class="${x===a0?'on':''}" onclick="bEst(this,${x},${r})">${money(x)}${x===Math.round(usual/100)*100&&mine(b)?'<s>your usual</s>':''}</button>`).join('')}</div>
    <div class="out"><span>You earn${tbl?' up to':''}</span><b id="bestv">${big(a0*r/100)}</b></div><div class="din"><span id="bestd">${dinLine(a0*r/100)}</span>${tip('pointValue','r')}</div></div>`:''}
  ${tbl?`<div class="sec"><div class="h2">Rates by category</div></div><div class="card rt" style="padding:4px 16px">${tbl.map(([n,x],i)=>`<div class="rr"><span>${n}</span><b>${bo&&i===0?`<s style="color:var(--muted);font-weight:400;margin-right:8px">${rateU(RATES[b.id][0][1]).n}</s>${rateStr(x)}`:rateStr(x)}</b></div>`).join('')}</div>`:''}
  <div class="sec"><div class="h2">How it works</div></div>${stepsHtml(b)}
  <details class="bterms"><summary>Terms for ${b.n}</summary><ul><li>Open ${b.n} from this app and finish the order in the same visit.</li><li>Items already in your cart before you tap through may not earn ${unit().n}.</li><li>Returned, cancelled or exchanged items don't earn ${unit().n}.</li><li>Gift cards, wallet top-ups and other coupon or cashback sites can stop tracking.</li><li>${unit().n} show as pending until ${b.n} confirms the order.</li></ul></details>
  <div class="gap"></div>
  <div class="sticky bsticky"><button class="cta" onclick="shop('${b.id}')"><span class="l1">${ic(I.open).replace('<svg','<svg width="18" height="18" style="stroke:#fff;fill:none;stroke-width:2"')} ${verbOf(b)}</span><span class="l2">${b.flat?ru.n+' '+per:'Earn '+(tbl&&!b.tiered?'up to ':'')+ru.n+' '+per}</span></button></div></div>`; },

near(){ const c=S.city||user().city, all=cityStores(), kinds=['All',...new Set(all.map(s=>s.k))], cities=[...new Set(STORES.map(s=>s.city))];
  return `<div class="cityrow"><div class="h1">${c}</div><select aria-label="Change city" onchange="setCity(this.value)">${cities.map(x=>`<option value="${x}" ${x===c?'selected':''}>${x===c?'Change city':x}</option>`).join('')}</select></div>
  <div class="nstat"><span><b>${all.length}</b> stores near you</span><span>Nearest <b>${all[0].d} km</b></span></div>
  <div class="nmap">${mapArt(c, all)}<div class="you" style="left:50%;top:48%"></div>
    ${mallPins(all).map(m=>`<div class="pinx" style="left:${m.x}%;top:${m.y}%" onclick="${m.n===1?`go('store',{s:'${m.id}'})`:`setFilt('All')`}"><span class="lab">${m.lab}</span>${pinSvg()}</div>`).join('')}</div>
  <div class="search" style="margin-top:14px">${ic(I.search)}<input id="nq" placeholder="Search stores, malls and areas" value="${esc(S.nq||'')}" oninput="setNQ(this.value)">${S.nq?`<button onclick="S.nq='';paint()">×</button>`:''}</div>
  <div class="filters">${kinds.map(k=>`<button class="${S.filt===k?'on':''}" onclick="setFilt('${k}')">${k}</button>`).join('')}</div>
  <div id="nearlist">${nearList()}</div>
  <div style="height:24px"></div>`; },
store(){ const s=storeOf(S.ctx.s), used=S.codes[S.user+':'+s.id];
  return `<div class="page">${hdr(null)}<div class="offerhd">${logo(s,'lg')}<div><div class="nm">${s.n}</div><div class="s">${s.mall} · ${s.d} km</div></div></div>
  <div class="offbox"><div class="k" style="color:var(--gold-hi)">In-store offer</div><div class="big" style="margin-top:10px">${s.off}%<small>off</small></div><div class="plus">+ <b>${rateStr(STORE_RATE)}</b></div></div>
  <div class="terms"><div>${ic(I.qr)}<span>Show the code at the counter before you pay with your ${card().n}.</span></div><div>${ic(I.clock)}<span>Valid for 72 hours. One code per visit.</span></div></div>
  ${used?`<div class="fine">Code ${storeCode(s.id)} was used on this visit.</div>`:''}<div class="sticky"><button class="cta" onclick="claim('${s.id}')">${used?'See your visit':'Get my code'}</button></div></div>`; },
qr(){ const s=storeOf(S.ctx.s);
  return `<div class="page">${hdr(s.n)}<div class="qrwrap" onclick="scanned('${s.id}')">${QRS[s.id]?`<img src="${QRS[s.id]}" alt="">`:''}<div class="code">${S.ctx.code}</div><div class="s">${s.mall}</div><div class="timer">${ic(I.clock).replace('<svg','<svg width="14" height="14" style="stroke:currentColor;fill:none;stroke-width:2"')} Valid until ${expiry()}</div></div>
  <div class="pulse" style="justify-content:center;width:100%"><i></i>Waiting for the store to scan</div>
  <div class="fine">Show this at the counter before you pay. ${s.off}% off + ${rateStr(STORE_RATE)}.</div>
  <div class="sticky"><button class="cta ghost" onclick="back()">Done</button></div></div>`; },
redeemed(){ const s=storeOf(S.ctx.s), r=S.ctx;
  return `<div class="page">${hdr('Your visit to '+s.n)}<div class="done" style="padding-top:26px"><div class="tick pend">${ic(I.check).replace('<svg','<svg width="30" height="30" style="stroke:currentColor;fill:none;stroke-width:2.5"')}</div>${bigHtml(r.val)}<div class="sub">${worth(r.val)?worth(r.val)+' · ':''}pending store confirmation</div></div>
  <div class="card" style="margin-top:22px"><div class="receipt" style="margin:0;border:0"><div><span>${s.n}</span><b>${money(r.bill)}</b></div><div><span>${s.off}% off</span><b>− ${money(r.disc)}</b></div><div class="tot"><span>Paid with ${cardName()}</span><b>${money(r.paid)}</b></div></div></div>
  <div class="sticky"><button class="cta" onclick="tab('near')">Done</button><button class="quiet" onclick="go('order',{id:'${r.id}'})">Track ${unit().unit||'cashback'}</button></div></div>`; },

bills(){ const u=user(), due=u.up.filter(x=>x.bill && !S.orders.find(o=>o.user===S.user&&o.b===x.bill&&o.bill));
  return `${hdr('Bills and recharges')}
  ${due.length?`<div class="sec" style="padding-top:12px"><div class="h2">Due soon</div></div><div class="card">${due.map(x=>{ const b=BILLS.find(y=>y.id===x.bill); return `<div class="row" onclick="go('bill',{b:'${b.id}'})">${logo(b)}<div class="mid"><div class="t">${x.t}</div><div class="s">Due ${x.when} · ${money(x.basket)}</div></div><div class="amt"><b>${big(x.basket*b.r/100)}</b><s>${rateStr(b.r)}</s></div></div>`; }).join('')}</div>`:''}
  <div class="sec"><div class="h2">All billers</div></div><div class="card">${BILLS.map(b=>`<div class="row" onclick="go('bill',{b:'${b.id}'})">${logo(b)}<div class="mid"><div class="t">${b.n}</div><div class="s">${b.kind}</div></div><div class="amt"><b>${rateStr(b.r)}</b></div></div>`).join('')}</div><div style="height:24px"></div>`; },
bill(){ const b=BILLS.find(x=>x.id===S.ctx.b), u=user(), upi=u.up.find(x=>x.bill===b.id), amt=billAmt(b), val=amt*b.r/100, paidAlready=S.orders.find(o=>o.user===S.user&&o.b===b.id&&o.bill);
  return `<div class="page">${hdr(null)}<div class="bhead">${logo(b,'lg')}<div><div class="nm">${upi?upi.t:b.n}</div><div class="cat">${b.kind}${upi?' · due '+upi.when:''}</div></div></div>
  <div class="bill"><div class="k">Amount due</div><div class="due" style="margin-top:8px">${money(amt)}</div><div class="s">${/Postpaid|Prepaid/.test(b.kind)?'+91 '+u.mob:b.kind} · ${cardName()} ···· ${u.last4}</div><div class="earn"><span>You earn</span><b>${big(val)}</b></div></div>
  <div class="sticky">${paidAlready?`<button class="cta ghost" onclick="go('order',{id:'${paidAlready.id}'})">Paid · see ${unit().unit||'cashback'}</button>`:`<button class="cta" onclick="payBill('${b.id}')">Pay ${money(amt)}</button>`}</div></div>`; },
paid(){ const r=S.ctx, b=BILLS.find(x=>x.id===r.b);
  return `<div class="page"><div class="top"></div><div class="done"><div class="tick">${ic(I.check).replace('<svg','<svg width="30" height="30" style="stroke:currentColor;fill:none;stroke-width:2.5"')}</div><div class="h1" style="font-size:26px">Paid</div><div class="sub" style="margin-top:8px">${money(r.amt)} to ${b.n} from your ${cardName()}</div></div>
  <div class="card" style="margin-top:22px"><div class="receipt" style="margin:0;border:0"><div><span>${b.n} · ${b.kind}</span><b>${money(r.amt)}</b></div><div class="ax"><span>${unit().n} pending</span><b>${big(r.val)}</b></div></div></div>
  <div class="sticky"><button class="cta" onclick="tab('home')">Done</button><button class="quiet" onclick="go('order',{id:'${r.id}'})">Track ${unit().unit||'cashback'}</button></div></div>`; },

points(){ if(LIVE){ const e=LV.earn, conf=e&&typeof e.points_confirmed==='number'?e.points_confirmed:null, pend=e&&typeof e.points_pending==='number'?e.points_pending:null, all=LV.rows;
  return `<div class="top"><div class="h1" style="font-size:26px">${unit().n}</div><div class="sp"></div></div>
  ${LV.actErr?`<div class="empty">${LV.actErr==='consent_withdrawn'?'You have left '+BANK.product+'.':'Activity could not be loaded just now.'}<div style="margin-top:14px"><button class="cta ghost" style="width:auto;padding:0 20px;height:42px;display:inline-flex" onclick="liveActivity(1).then(paint)">Try again</button></div></div>`
  : !all.length ? `<div class="phero"><div class="k">Nothing yet</div><div class="h2" style="margin-top:8px">Your first order will appear here as pending, then added to your balance.</div><div style="margin-top:18px"><button class="cta ghost" style="width:auto;padding:0 20px;height:46px;display:inline-flex" onclick="tab('brands')">Browse brands</button></div></div>`
  : `${conf!=null||pend!=null?`<div class="split" style="margin-top:8px"><div><div class="k">Confirmed</div><b>${conf==null?'':ptsNum(conf)+' '+unit().unit}</b><s>&nbsp;</s></div><div><div class="k">Pending</div><b>${pend==null?'':ptsNum(pend)+' '+unit().unit}</b><s>&nbsp;</s></div></div>`:''}
  <div class="sec"><div class="h2">Your orders</div></div><div class="card">${all.map(liveRowHtml).join('')}</div>
  ${LV.more?`<button class="quiet" style="margin-top:8px;color:var(--ax);font-weight:600" onclick="moreActivity()">Show more</button>`:''}`}
  <div style="height:24px"></div>`; }
  if(BANK.dineHome) return pointsED();
  const u=user(), all=rows(), sep=all.filter(r=>r.m==='cur'), earlier=all.filter(r=>r.m!=='cur');
  const pr=projection(), fresh=!credited()&&!pendingVal();
  return `<div class="top"><div class="h1" style="font-size:26px">${unit().n}</div><div class="sp"></div></div>
  ${fresh?`<div class="phero"><div class="k">Nothing yet</div><div class="h2" style="margin-top:8px">Your first order will appear here as pending, then added to ${acct()}.</div><div style="margin-top:18px"><button class="cta ghost" style="width:auto;padding:0 20px;height:46px;display:inline-flex" onclick="tab('brands')">Browse brands</button></div></div>`
  :`<div class="phero"><div class="k">Earned${u.since?' since '+u.since:''}</div>${bigHtml(credited())}<div class="worth">${worth(credited())||(TOKEN_ENTRY?'In your '+BANK.product+' balance':'Paid to your statement each month')}</div></div>`}
  ${fresh?'':`<div class="split" style="margin-top:20px"><div><div class="k">This month</div><b>${big(monthVal())}</b><s>${worth(monthVal())||'&nbsp;'}</s></div><div><div class="k">Pending</div><b>${big(pendingVal())}</b><s>${pendingVal()?(sep.filter(r=>r.stage!=='credited').length+' awaiting confirmation'):'Nothing waiting'}</s></div></div>`}
  ${all.length?`<div class="sec"><div class="h2">${MONTH}</div></div><div class="card">${sep.length?sep.map(orderRowT).join(''):'<div class="row" style="cursor:default"><div class="mid"><div class="s">Nothing yet this month.</div></div></div>'}</div>
  ${earlier.length?`<div class="sec"><div class="h2">Earlier</div></div><div class="card">${earlier.map(orderRowT).join('')}</div>`:''}`
  :''}
  <div style="height:24px"></div>`; },
order(){ if(LIVE){ const r=LV.rows.find(x=>x.key===S.ctx.id); if(!r) return `${hdr('Order')}<div class="empty">This order is not in your activity.</div>`;
  const flow=['PENDING','CONFIRMED','SENT','CREDITED'], at=flow.indexOf(r.st), st=PSTAT[r.st];
  const steps=[['Order received', r.on||''],['Confirmed by '+r.brand, at>=1?'Confirmed':'After the return window closes'],['Sent to '+BANK.bank, at>=2?'Sent':'In the next daily file after confirmation'],['Added to your balance', at>=3?'Credited':'']];
  return `${hdr(esc(r.brand))}<div class="done" style="padding-top:18px">${r.pts==null?'':`<span class="pts">${ptsNum(r.pts)}<small>${unit().unit}</small></span>`}<div class="sub" style="margin-top:8px">${st[2]}</div></div>
  ${at<0?'':`<ol class="timeline">${steps.map(([t,d],i)=>`<li class="${i<at||at===3?'is-done':i===at?'now':''}"><span class="dot">${i<at||at===3?'✓':i+1}</span><div><div class="t">${esc(t)}</div><div class="d">${esc(d)}</div></div></li>`).join('')}</ol>`}
  <div class="card"><div class="receipt" style="margin:0;border:0"><div><span>Reference</span><b style="font-family:var(--mono);font-size:13px">${esc(r.ref)}</b></div>${r.amt?`<div><span>Order value</span><b>${money(r.amt)}</b></div>`:''}${r.txn?`<div><span>${BANK.short} reference</span><b style="font-family:var(--mono);font-size:13px">${esc(r.txn)}</b></div>`:''}</div></div>`; }
  const r=rows().find(x=>x.id===S.ctx.id); if(!r){ return `${hdr('Order')}<div class="empty">This order is not on this card.</div>`; }
  if(BANK.dineHome && !r.bill && !r.travel && !r.store) return orderED(r);
  const st=['pending','confirmed','credited'].indexOf(r.stage), who=r.brand.split(' · ')[0], when=r.on.toLowerCase()==='today'?'today':'on '+r.on;
  const steps = r.bill ? [['Payment made',`${when}`],[`Confirmed by ${who}`, st>=1?'Confirmed':'Usually within 24 hours'],[`${unit().n} added`, `${acctLine()}`]]
    : r.travel ? [['Booking made',`${when}`],[`Confirmed by the airline or hotel`, st>=1?'Confirmed':'After you travel'],[`${unit().n} added`, `${acctLine()}`]]
    : r.store ? [['Visit recorded',`${when}`],[`Confirmed by ${who}`, st>=1?'Confirmed':'Usually within 3 days'],[`${unit().n} added`, `${acctLine()}`]]
    : [['Order received',`${when}`],[`Confirmed by ${who}`, st>=1?'Confirmed':'After the return window closes'],[`${unit().n} added`, `${acctLine()}`]];
  return `${hdr(r.brand)}<div class="done" style="padding-top:18px">${bigHtml(r.val)}<div class="sub" style="margin-top:8px">${['Pending confirmation','Confirmed · being added to '+acct(),'Added to '+acct()][st]}${worth(r.val)?' · '+worth(r.val):''}</div></div>
  <ol class="timeline">${steps.map(([t,d],i)=>`<li class="${i<st||st===2?'is-done':i===st?'now':''}"><span class="dot">${i<st||st===2?'✓':i+1}</span><div><div class="t">${t}</div><div class="d">${d}</div></div></li>`).join('')}</ol>
  <div class="card"><div class="receipt" style="margin:0;border:0"><div onpointerdown="pressStart('${r.id}')" onpointerup="pressEnd()" onpointerleave="pressEnd()"><span>Reference</span><b style="font-family:var(--mono);font-size:13px">${r.id}</b></div>${r.gmv?`<div><span>${r.store?'Paid in store':r.bill?'Bill paid':r.travel?'Booking':'Order value'}</span><b>${money(r.gmv)}</b></div>`:''}</div></div>
  ${S.help[r.id]?`<div class="fine">A review is open on this order.</div>`:`<button class="quiet" style="margin-top:8px;color:var(--ax);font-weight:600" onclick="go('help',{id:'${r.id}'})">Need help with this order?</button>`}`; },
help(){ return `<div class="page">${hdr('Help')}<div class="form"><div class="h2" style="margin-top:8px">What should we check?</div><label for="why">Reason</label><select id="why"><option>My reward is taking longer than expected</option><option>The amount looks wrong</option><option>I returned part of this order</option><option>Something else</option></select><label for="note">Anything we should know</label><textarea id="note" placeholder="Optional"></textarea></div>
  <div class="sticky"><button class="cta" onclick="S.help[S.ctx.id]=true;go('helpDone',{id:S.ctx.id},true)">Send</button></div></div>`; },
helpDone(){ return `<div class="page"><div class="top"></div><div class="done"><div class="tick">${ic(I.check).replace('<svg','<svg width="30" height="30" style="stroke:currentColor;fill:none;stroke-width:2.5"')}</div><div class="h1" style="font-size:26px">Request sent</div><div class="sub" style="margin-top:8px">Reference ${S.ctx.id}. We will reply within 2 working days.</div></div>
  <div class="sticky"><button class="cta ghost" onclick="go('order',{id:'${S.ctx.id}'},true)">Back to the order</button></div></div>`; },

profile(){ if(LIVE){ const c=card(), l4=user().last4;
  return `${hdr(null)}<div class="pro"><div class="avatar">${c.n[0]}</div><div><div class="nm">${c.n}</div><div class="s">${l4?'···· '+l4:''}</div></div></div>
  <div class="sec"><div class="h2">Settings</div></div>
  <div class="list"><div class="row" onclick="go('how')">${ic(I.help).replace('<svg','<svg width="22" height="22" style="stroke:var(--ax);fill:none;stroke-width:1.8"')}<div class="mid"><div class="t">How ${unit().n} work</div></div>${ic(I.chev).replace('<svg','<svg class="ch"')}</div>
    <div class="row danger" onclick="signOut()">${ic(I.out).replace('<svg','<svg width="22" height="22" style="stroke:#B3261E;fill:none;stroke-width:1.8"')}<div class="mid"><div class="t">Back to ${BANK.short} app</div></div></div></div>
  <div class="fine" style="margin-top:20px">${BANK.product} · ${BANK.bank}</div>`; }
  const u=user(), c=card();
  return `${hdr(null)}<div class="pro"><div class="avatar">${u.n[0]}</div><div><div class="nm">${u.n}</div><div class="s">${u.city}${u.since?' · Member since '+u.since:''}</div></div></div>
  <div class="sec"><div class="h2">${MEMBER?'Your '+MEMBER.noun:'Your card'}</div></div><div class="pad">${cardArt(u)}${card().note?`<div class="fine" style="text-align:left;margin-top:12px;padding:0">${card().note} Everything on this page is on top of that.</div>`:`<div class="fine" style="text-align:left;margin-top:12px;padding:0">${MEMBER?`Everything on this page is on top of what your ${MEMBER.noun} already gives you.`:`Everything on this page is on top of what your card already earns.`}</div>`}</div>
  <div class="sec"><div class="h2">Settings</div></div>
  <div class="list"><div class="row" onclick="go('how')">${ic(I.help).replace('<svg','<svg width="22" height="22" style="stroke:var(--ax);fill:none;stroke-width:1.8"')}<div class="mid"><div class="t">How ${unit().n} work${card().pts==='none'?'s':''}</div></div>${ic(I.chev).replace('<svg','<svg class="ch"')}</div>
    <div class="row" onclick="S.alerts=!S.alerts;paint()">${ic(I.bell).replace('<svg','<svg width="22" height="22" style="stroke:var(--ax);fill:none;stroke-width:1.8"')}<div class="mid"><div class="t">Offer alerts</div></div><span class="toggle ${S.alerts?'':'off'}"></span></div>
    ${BANK.hideRoadmap?'':`<div class="row" onclick="tab('near')">${ic(I.pin).replace('<svg','<svg width="22" height="22" style="stroke:var(--ax);fill:none;stroke-width:1.8"')}<div class="mid"><div class="t">City</div></div><span class="sub">${S.city||u.city}</span>${ic(I.chev).replace('<svg','<svg class="ch"')}</div>`}
    <div class="row danger" onclick="signOut()">${ic(I.out).replace('<svg','<svg width="22" height="22" style="stroke:#B3261E;fill:none;stroke-width:1.8"')}<div class="mid"><div class="t">${TOKEN_ENTRY?'Back to '+BANK.short+' app':'Sign out'}</div></div></div></div>
  <div class="fine" style="margin-top:20px">${BANK.product} · ${BANK.bank}</div>${''/*demo{*/+(LIVE||typeof window.HUB_ARGS==='string'?'':`<button class="quiet" style="color:var(--faint);font-size:12px" onclick="S.sheet={kind:'switch'};paint()">Demo · switch ${MEMBER?'member':'cardholder'}</button>`)/*}demo*/}`; },
ccards(){ if(CCARDS.ed) return edcards(); const C=CCARDS, h=C.hero;
  return `<div class="cchead"><div class="top">${S.hist.length||S.from==='cards'||!ROOTS.includes('ccards')?`<button class="back" onclick="ccBack()">${ic(I.back)}</button>`:''}<div class="ttl">Credit Cards</div><div class="sp"></div></div>
  <div class="cchero"><div><div class="h1">${C.title}</div><div class="sub">${C.sub}</div></div><img src="${LOGOS['cc_'+h.img]}" alt="${h.n}"></div></div>
  <div class="ccco"><div class="r1"><span class="pill">${h.k}</span><span class="badge">${h.badge}</span></div><div class="nm">${h.n}</div><div class="s">${h.s}</div>
    <ul>${h.pts.map(x=>`<li>${x}</li>`).join('')}</ul><div class="fn">${h.fine}</div><button class="cta" onclick="go('ccapply',{c:''})">Apply now</button></div>
  <div class="sec"><div class="h2">${C.list}</div><span class="sub">${C.by}</span></div>
  ${C.cards.map(c=>`<div class="ccrow"><div class="hd">${LOGOS['cc_'+c.id]?`<img src="${LOGOS['cc_'+c.id]}" alt="${c.n}">`:''}<div><div class="nm">${c.n}</div><div class="s">${c.bank}</div></div></div>
    <div class="b">${c.b}</div><div class="fee">${c.fee}</div>${c.save?`<div class="save">Est. net savings ${c.save}/yr*</div>`:''}<button class="cta ghost" onclick="go('ccapply',{c:'${c.id}'})">Apply now</button></div>`).join('')}
  <div class="fine ccfoot">${C.foot}</div><div style="height:24px"></div>`; },
ccdetail(){ const c=ccFind(S.ctx.c); if(!c) return `${hdr(null)}<div class="empty">This card is not listed right now.</div>`;
  if(c.ed && CCARDS.ed.pages && CCARDS.ed.pages[c.id]) return edCardPage(CCARDS.ed.cards.find(x=>x.id===c.id));
  const E=CCARDS.ed, full=c.ed?E.cards.find(x=>x.id===c.id):null, prime=c.tags.includes('prime')&&!c.ed;
  const steps = c.ed ? null : prime ? [['Get the card','Apply with the bank and activate the card'],['Turn on EazyDiner Prime','As the card\'s terms describe, then book on EazyDiner'],['Save 25–50%','At 2,000+ restaurants and bars']]
    : [['Book or walk in','At any restaurant that takes PayEazy'],['Pay the bill in the EazyDiner app','Choose PayEazy at the table'],['Pay with this card','The bank\'s offer is applied at checkout']];
  return `<div class="page ccd">${hdr(null)}
    <div class="cdhero"><div class="glow"></div><img src="${LOGOS['cc_'+c.img]||''}" alt="${c.n}"></div>
    <div class="cdh"><div class="nm">${c.n}</div><div class="bk">${c.bank||E.issuer} · ${c.fee}</div></div>
    <div class="cdperk"><div class="k">EazyDiner benefit</div><div class="v">${full?full.worth:c.perk}</div><div class="s">${full?full.worthNote:c.meta}</div></div>
    ${full&&full.bill?`<div class="cdbill"><span>${full.bill.k.replace('*','')}</span><b>You pay ${full.bill.rows[full.bill.rows.length-1][1]}</b></div>`:''}
    <div class="cdsec">${full?'What you get':'How it works'}</div>
    <div class="cdlist">${(full?full.pts.map(([h,d])=>[h,d]):steps).map(([h,d],i)=>`<div><span class="dt">${full?ic(I.check):i+1}</span><span><b>${h}</b><s>${d}</s></span></div>`).join('')}</div>
    <div class="gap"></div><div class="sticky"><button class="cta" onclick="go('ccapply',{c:'${c.id}'})">Apply now</button></div></div>`; },
ccapply(){ const C=CCARDS, c=(C.ed?[...C.ed.cards,...(C.more?C.more.groups.flatMap(g=>g.cards):[])]:C.cards).find(x=>x.id===S.ctx.c), img=LOGOS['cc_'+(c?(c.img||c.id):C.hero.img)];
  return `<div class="top"><button class="back" onclick="back()">${ic(I.back)}</button><div class="sp"></div></div>
  <div class="ccap"><div class="hop"><span class="edt">${LOGOS.edwordw?`<img src="${LOGOS.edwordw}" alt="${BANK.bank}">`:BANK.bank}</span>${ic(I.chev).replace('<svg','<svg class="ar"')}<img class="cd" src="${img}" alt="${c?c.n:C.hero.n}"></div>
    <div class="h2">Taking you to ${c?c.bank:C.hero.to} to apply…</div><div class="sub">Finish your application on the bank's secure page. Approval and card benefits are decided by the bank.</div>
    <div class="tip">${C.track}</div></div>
  <div class="ccfootbar"><button class="cta" onclick="back()">Back to Credit Cards</button></div>`; },
edvouch(){ const V=BANK.vouchers||[], pts=toU(edTotal()), u=unit(), f=S.ctx.f||'All', mine=!!S.ctx.mv;
  const cats=['All',...new Set(V.map(v=>v.cat).filter(Boolean))], inCat=v=>f==='All'||v.cat===f, ok=V.filter(v=>v.pts<=pts&&inCat(v)), lk=V.filter(v=>v.pts>pts&&inCat(v));
  const vcard=(v,open)=>{ const img=LOGOS['vch_'+v.id], lg=LOGOS['app_'+v.id]||(v.dine?LOGOS.edmark:null);
    return `<div class="vg${open?'':' lk'}" onclick="S.sheet={kind:'${open?'edredeem':'edunlock'}'${open?`,v:'${v.id}'`:''}};paint()">
      <div class="vi${img?'':' dine'}"${img?` style="background-image:url(${img})"`:''}>${img?'':`<b>${v.v}</b>`}${open&&v.isNew?'<span class="nw">New Voucher</span>':''}${open?'':'<span class="lock"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Locked</span>'}</div>
      <div class="lg">${lg?`<img src="${lg}" alt="">`:`<b>${esc(v.n[0])}</b>`}</div>
      <div class="nm">${v.dine?`${v.n} ${v.v}`:v.n}</div><div class="d">${v.d}</div>
      <div class="pp">${fmtN(v.pts)} ${u.n}</div>
      <div class="km">${open?'Know More':`${fmtN(v.pts-pts)} more to unlock`}${ic(I.chev)}</div></div>`; };
  return `<div class="page edv2"><div class="vhd"><button class="back" onclick="back()">${ic(I.back)}</button><div><b>Your Balance</b><s>${fmtN(pts)}</s></div></div>
    <div class="vtabs2"><button class="${mine?'':'on'}" onclick="S.ctx.mv=0;paint()">Redeem Voucher</button><button class="${mine?'on':''}" onclick="S.ctx.mv=1;paint()">My Voucher</button><span class="sp"></span>${ic(I.search)}</div>
    ${mine?`<div class="empty">Vouchers you redeem show up here.</div>`:`
    <div class="vchips">${cats.map(c=>`<button class="${c===f?'on':''}" onclick="S.ctx.f='${c}';paint()">${c}</button>`).join('')}</div>
    <div class="vearn" onclick="tab('brands')">${LOGOS.jar?`<img src="${LOGOS.jar}" alt="">`:''}<div><b>Need more ${u.n}?</b><s>Shop &amp; Earn at ${ALL().filter(P1).length} brands</s></div>${ic(I.chev)}</div>
    ${ok.length?`<div class="vgrid">${ok.map(v=>vcard(v,1)).join('')}</div>`:`<div class="empty">Nothing to redeem in ${f} yet.</div>`}
    ${lk.length?`<div class="vlkh"><span>Locked vouchers (${lk.length})</span></div><div class="vgrid">${lk.map(v=>vcard(v,0)).join('')}</div>`:''}`}
    <div style="height:40px"></div></div>`; },
tutorial(){ const u=unit(), rep=S.ctx&&S.ctx.replay;
  return `<div class="tut" id="tut"><div class="tbg"></div><div class="tanim"></div>
    <video playsinline muted preload="auto" src="${tutVideoUrl()}"></video>
    <div class="tcap">Earn ${u.n}<br>upon confirmation</div>
    <div class="ttap" onclick="tutTap(event,this)" aria-label="Next chapter"></div>
    <div class="tchrome"><div class="tch">${TUT_CH.map(()=>'<span><i></i></span>').join('')}</div></div>
    <button class="tskip" onclick="tutDone()">${rep?'Close':'Skip'}</button>
    <div class="tlab" aria-live="polite"></div>
    <div class="tend"><div class="tjar"><span class="coin">${LOGOS.eazypoints?`<img src="${LOGOS.eazypoints}" alt="">`:''}</span></div><div class="h">You're all set</div><div class="s">Shop any brand here and the ${u.n} land in the balance you dine with.</div>
      <button class="cta" onclick="tutDone()">${rep?'Back to Shop &amp; Earn':'Start earning'}</button><button class="quiet" onclick="tutReplay()">Watch again</button></div></div>`; },
how(){ const c=card(), u=unit(); const lines =
    [...(LIVE?[]:[[`1 ${u.one} = ₹${u.rate.toFixed(2)}${tip('pointValue')}`,`${BANK.hideFine?'':BANK.valueNote+' '}Redeem on ${BANK.currency.portal}, like all your ${u.n}.`]]),['Added after confirmation',`The brand confirms the order once the return window closes. Then the ${u.n} are added to ${acct()}.`],['One balance',`${u.n} from this app join the ${u.n} you already earn ${MEMBER?MEMBER.earnsOn:'with your '+card().n}.`]];
  return `${hdr('How it works')}<div class="pad"><div class="h1" style="font-size:26px;margin-top:8px">${u.n}</div></div><ol class="timeline" style="margin-top:22px">${lines.map(([t,d],i)=>`<li class="is-done"><span class="dot">${i+1}</span><div><div class="t">${t}</div><div class="d">${d}</div></div></li>`).join('')}</ol>`; },
};

/* ================= SHEETS ================= */
const SHEETS = {
edwallet(){ const u=unit(), g=BANK.goal||{step:1000}, pts=toU(edTotal()), pend=toU(pendingVal()), month=toU(monthVal()), n=Math.floor(pts/g.step);
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet wallet"><div class="grab"></div>
    <div class="wtop">${LOGOS.wallet?`<img class="wimg" src="${LOGOS.wallet}" alt="">`:''}<div><div class="k">Your ${u.n} balance</div><div class="v"><span class="coin">${LOGOS.eazypoints?`<img src="${LOGOS.eazypoints}" alt="">`:''}</span>${fmtN(pts)}</div></div></div>
    <div class="wgrid"><div><b>+${fmtN(month)}</b><s>Added this month</s></div><div><b>${fmtN(pend)}</b><s>Pending</s></div><div><b>${n}</b><s>Vouchers ready</s></div></div>
    <button class="cta" onclick="closeSheet();go('edvouch')">Redeem ${u.n}</button><button class="quiet" onclick="closeSheet();tab('points')">See all activity</button></div></div>`; },
edcardpop(){ const E=CCARDS.ed, c=E.cards.find(x=>x.id===S.sheet.c)||E.cards[0], o=E.cards.find(x=>x.id!==c.id)||c, onPage=S.screen==='ccdetail';
  return `<div class="dim edintro" onclick="if(event.target===this)closeSheet()"><div class="eci"><button class="x" onclick="closeSheet()" aria-label="Close">×</button>
    <div class="fan"><img class="b" src="${LOGOS['cc_'+o.img]}" alt=""><img class="f" src="${LOGOS['cc_'+c.img]}" alt="${c.n}"></div>
    ${c.id==='idb-platinum'?'<div class="ru">Now on RuPay</div>':''}
    <div class="pr">Presenting</div><div class="nm">EazyDiner<br>IndusInd Bank<br>Credit Card</div><div class="tg">A card that elevates you</div>
    <button class="ap" onclick="closeSheet();go('ccapply',{c:'${c.id}'})">Apply Now</button>
    <button class="up" onclick="closeSheet();${onPage?'':`go('ccdetail',{c:'${c.id}'})`}"><i>${ic(I.chev)}</i>See benefits</button></div></div>`; },
edredeem(){ const g=BANK.goal||{step:1000}, pts=toU(edTotal()), n=Math.floor(pts/g.step), v=S.sheet.v&&(BANK.vouchers||[]).find(x=>x.id===S.sheet.v);
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet redeem"><div class="grab"></div><div class="h2">${v?`Redeem ${v.n}${v.v?' '+v.v:''}`:`Redeem in the ${BANK.short} app`}</div>
    <div class="sub">${v?`Uses ${fmtN(v.pts)} of your ${fmtN(pts)} ${unit().unit}. You finish it in the ${BANK.short} app.`:n?`Your ${fmtN(pts)} ${unit().unit} cover ${n} × ₹${fmtN(g.step)} vouchers.`:`You need ${fmtN(g.step-pts)} more ${unit().unit} for a ₹${fmtN(g.step)} voucher.`}</div>
    <ul class="rlist">${v&&!v.dine?`<li>${v.d}</li><li>Redeemed from the ${BANK.short} app's EazyPoints page</li>`:`<li>Dining vouchers worth ₹200 and ₹1,000</li><li>Use them on delivery, takeaway or a PayEazy bill</li><li>You can redeem once every six months</li>`}</ul>
    ${TOKEN_ENTRY?`<button class="cta" onclick="closeSheet();signOut()">Open ${BANK.short} app</button>`:''}<button class="quiet" onclick="closeSheet()">Not now</button></div></div>`; },
edunlock(){ const u=unit();
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet redeem"><div class="grab"></div><div class="h2">How to unlock vouchers</div><div class="sub">Vouchers unlock as your ${u.n} balance grows.</div>
    <ul class="rlist"><li><span><b>Shop &amp; Earn</b> · ${u.n} on every confirmed order at the brands here</span></li><li><span><b>Book and pay with PayEazy</b> · ${u.n} on restaurant bills</span></li><li><span><b>EazyDiner Prime</b> · 2X ${u.n} on every booking</span></li></ul>
    <button class="cta" onclick="closeSheet();tab('brands')">Browse brands</button><button class="quiet" onclick="closeSheet()">Not now</button></div></div>`; },
earnas(){ const sel=S.sheet.sel;
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet earnas"><div class="grab"></div><div class="h2">Choose how you earn</div><div class="sub">After you shop, ${unit().n} will be credited to this account</div>
    <div class="eopts">${holds().map(id=>{ const c=CARDS.find(x=>x.id===id); return `<button class="eopt ${id===sel?'on':''}" role="radio" aria-checked="${id===sel}" onclick="S.sheet.sel='${id}';paint()"><span class="radio"></span>${LOGOS['card_'+id]?`<img src="${LOGOS['card_'+id]}" alt="">`:''}<b>${c.as||c.n}</b><s>Credited as ${unit().one}s</s></button>`; }).join('')}</div>
    <button class="cta" onclick="earnAs(S.sheet.sel)">Continue</button></div></div>`; },
phase(){ const ph=S.sheet.ph;
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div><span class="phchip p${ph.p}" style="margin:0">Phase ${ph.p}</span><div class="h2" style="margin-top:10px">${ph.t}</div><p class="phd">${ph.d}</p><div class="phnote"><b>Not part of the current build.</b> This build delivers Phase 1 — the online brand marketplace: brands, tracked shopping, points on every confirmed order, and the activity tracker. ${ph.t} is shown so the full programme scope is visible.</div><button class="cta ghost" onclick="closeSheet()">Got it</button></div></div>`; },
/*demo{*/switch(){ return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div><div class="h2">Select profile type</div><div class="list" style="margin:16px 0 0">${USERS.map(u=>{ const c=CARDS.find(x=>x.id===u.card); return `<div class="row" onclick="switchTo('${u.id}')"><div class="cardart ${c.id} sm" style="width:46px;padding:0;border-radius:4px"></div><div class="mid"><div class="t">${PROFILE[u.id]}</div><div class="s">${u.n} · ${c.n} ···· ${u.last4} · ${u.city}</div></div>${u.id===S.user?'<span class="chip ok">Signed in</span>':ic(I.chev).replace('<svg','<svg class="ch"')}</div>`; }).join('')}</div></div></div>`; },/*}demo*/
track(){ if(LIVE){ const b=brand(S.sheet.b);
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div><div class="k ax">Taking you to ${esc(b.n)}</div><div class="h2">Shop on ${esc(b.n)} as usual.</div>
    <div class="merchant" style="margin-top:14px">${logo(b)}<div><div class="t">${esc(b.n)}</div><div class="s">${esc(rateLine(b))}</div></div></div>
    <div class="pulse"><i></i>Your order will show in Activity as pending</div>
    <button class="cta ghost" onclick="closeSheet()">Close</button></div></div>`; }
  const b=brand(S.sheet.b), verb=b.cat==='Travel'?'booking':b.cat==='Gift cards'?'purchase':'order';
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div><div class="k ax">Taking you to ${b.n}</div><div class="h2">${b.cat==='Travel'?'Book':'Shop'} on ${b.n}, ${payWith()}.</div>
    <div class="merchant" style="margin-top:14px">${logo(b)}<div><div class="t">${b.n}</div><div class="s">${rateStr(myRate(b))} · ${acctLine()}</div></div></div>
    <div class="pulse"><i></i>Your ${verb} will show here as pending</div>
    <button class="cta ghost" onclick="closeSheet()">Close</button></div></div>`; },
};

/* ================= BOOT ================= */
document.addEventListener('keydown', e => { /*demo{*/const n=+e.key; if(!LIVE && n>=1 && n<=6 && !e.metaKey && !e.ctrlKey && document.activeElement.tagName!=='INPUT' && document.activeElement.tagName!=='TEXTAREA') switchTo(USERS[n-1].id);/*}demo*/ if(e.key==='Escape' && S.sheet) closeSheet(); });
boot();

/* ================= TRAVEL ================= */
const AIRPORTS = {'Bengaluru':'BLR','Delhi NCR':'DEL','Mumbai':'BOM','Indore':'IDR','Hyderabad':'HYD','Pune':'PNQ','Goa':'GOI','Dubai':'DXB','London':'LHR','Singapore':'SIN','Kochi':'COK','Jaipur':'JAI'};
const DG=BANK.palette.dest;   /* one palette for every destination: the product is the bank, not a travel portal */
const DESTS = [
  {c:'Goa',       code:'GOI', intl:false, g:DG, base:4600,  hrs:1.4, area:['Candolim','Anjuna','Palolem','Panjim','Calangute'],        hotels:['Aguada Bay Resort','Casa Anjuna','Palolem Sands','Panjim Heritage House','Calangute Court']},
  {c:'Dubai',     code:'DXB', intl:true,  g:DG, base:16800, hrs:3.6, area:['Dubai Marina','Downtown','Jumeirah','Deira','Business Bay'], hotels:['Marina Heights','Downtown Suites','Jumeirah Palm House','Deira Grand','Bay Tower Hotel']},
  {c:'London',    code:'LHR', intl:true,  g:DG, base:52000, hrs:9.8, area:['Mayfair','Kensington','Soho','Shoreditch','Bloomsbury'],   hotels:['Mayfair Townhouse','Kensington Court','Soho Loft Hotel','Shoreditch Rooms','Bloomsbury House']},
  {c:'Singapore', code:'SIN', intl:true,  g:DG, base:19400, hrs:4.5, area:['Marina Bay','Orchard','Clarke Quay','Sentosa','Bugis'],     hotels:['Marina Bay Suites','Orchard Residence','Clarke Quay Hotel','Sentosa Cove Resort','Bugis Rooms']},
  {c:'Kochi',     code:'COK', intl:false, g:DG, base:5200,  hrs:1.6, area:['Fort Kochi','Marine Drive','Kakkanad','Mattancherry','Vypin'], hotels:['Fort Kochi Heritage','Marine Drive Hotel','Kakkanad Residency','Mattancherry Inn','Backwater House']},
  {c:'Jaipur',    code:'JAI', intl:false, g:DG, base:4200,  hrs:1.5, area:['C-Scheme','Amer Road','MI Road','Bani Park','Civil Lines'],  hotels:['Amer Haveli','C-Scheme Palace Hotel','MI Road Residency','Bani Park House','Civil Lines Retreat']},
  {c:'Mumbai',    code:'BOM', intl:false, g:DG, base:4800,  hrs:1.6, area:['Bandra','Lower Parel','Colaba','Juhu','BKC'],               hotels:['Bandra Sea View','Lower Parel Suites','Colaba Heritage','Juhu Beach Hotel','BKC Business Hotel']},
  {c:'Delhi NCR', code:'DEL', intl:false, g:DG, base:5100,  hrs:2.2, area:['Aerocity','Connaught Place','Gurugram','Lodhi Road','Hauz Khas'], hotels:['Aerocity Grand','Connaught House','Gurugram Residency','Lodhi Garden Hotel','Hauz Khas Villa']},
  {c:'Bengaluru', code:'BLR', intl:false, g:DG, base:4700,  hrs:1.7, area:['Indiranagar','MG Road','Whitefield','Cubbon Park','Koramangala'], hotels:['Indiranagar House','MG Road Residency','Whitefield Suites','Cubbon Park Hotel','Koramangala Loft']},
];
const AIRLINES = { dom:[['IndiGo','6E'],['Air India','AI'],['Akasa Air','QP'],['Air India Express','IX'],['SpiceJet','SG']], intl:{Dubai:[['Emirates','EK'],['Air India','AI'],['IndiGo','6E'],['flydubai','FZ']], London:[['British Airways','BA'],['Air India','AI'],['Virgin Atlantic','VS'],['Emirates','EK']], Singapore:[['Singapore Airlines','SQ'],['Air India','AI'],['IndiGo','6E'],['Scoot','TR']]} };
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const TDATES = [4,5,11,17,26].map(n=>{ const d=dPlus(n); return DOW[d.getDay()]+', '+fmtD(d); });
const HERE = {id:BANK.id, n:BANK.product, r:BANK.hereRate};              /* the white-label booking desk inside the app */
const FPART = ['mmt','cleartrip','yatra'];                    /* flight partners reached through Skyscanner */
const HPART = ['book','agoda','mmt'];
const STAYS = { stars:[4,5,4,3,4], g:[['#5E0C30','#97144D'],['#2A1A22','#5E3A4C'],['#7B1040','#B5346B'],['#3A2A33','#6B4A5C'],['#4A0A27','#8E1247']] };
const TR = { tab:'flights', from:null, to:'Goa', date:TDATES[0], nights:2, guests:2, results:null, busy:false };
function h32(str){ let h=2166136261; for(const ch of str){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619); } return (h>>>0); }
function destOf(c){ return DESTS.find(d=>d.c===c); }
function fromCity(){ return TR.from||user().city; }
function fares(fromC, toC, date){ fromC=fromC||fromCity(); toC=toC||TR.to; date=date||TR.date; const d=destOf(toC), from=fromC, seed=h32(from+toC+date), list=d.intl?AIRLINES.intl[d.c]:AIRLINES.dom, out=[];
  const deps=['06:10','08:45','11:20','14:05','17:30','20:15'];
  for(let i=0;i<5;i++){ const r=(seed>>(i*5))&31, al=list[i%list.length], stops=(i===3)?1:0, price=Math.round((d.base*(0.86+r/60)+(stops?-d.base*0.12:0))/10)*10, hrs=d.hrs+(stops?2.4:0)+r/80, dep=deps[(i+r)%deps.length], part=FPART[(i+r)%FPART.length];
    const [dh,dm]=dep.split(':').map(Number), tot=dh*60+dm+Math.round(hrs*60)+(d.c==='Dubai'?-90:d.c==='London'?-270:d.c==='Singapore'?150:0), arr=String(Math.floor(((tot%1440)+1440)%1440/60)).padStart(2,'0')+':'+String(tot%60).padStart(2,'0');
    out.push({i, al:al[0], code:al[1]+' '+(100+((seed>>i)&899)), dep, arr, dur:Math.floor(hrs)+'h '+String(Math.round((hrs%1)*60)).padStart(2,'0')+'m', stops, price, part}); }
  out.sort((a,b)=>a.price-b.price); out[0].cheapest=true; if(out[0].stops){ const ns=out.find(f=>!f.stops); if(ns) ns.best=true; } return out; }
function stays(toC, date){ toC=toC||TR.to; date=date||TR.date; const d=destOf(toC), seed=h32('stay'+toC+date); return d.hotels.map((n,i)=>{ const r=(seed>>(i*4))&15, st=STAYS.stars[i]; const mult=d.intl?(d.c==='London'?3.4:d.c==='Singapore'?2.6:2.2):1; const price=Math.round((1800+st*1300+r*120)*mult/50)*50; return {i, n, stars:st, area:d.area[i], price, rating:(3.9+((r%9)/10)).toFixed(1), part:HPART[(i+r)%HPART.length], g:STAYS.g[i]}; }).sort((a,b)=>a.price-b.price); }
function cheapest(fromC, toC){ const f=fares(fromC,toC,TDATES[0])[0], st=stays(toC,TDATES[0])[0]; return {price:f.price, stay:st.price}; }
function sampleFare(){ const fs=fares(S.user?user().city:'Mumbai','Goa',TDATES[0]); return fs.find(x=>!x.stops)||fs[0]; }
function fareCard(f, still, toC){ const d=destOf(toC||TR.to)||DESTS[0], from=still?(S.user?user().city:'Mumbai'):fromCity(); const hereVal=f.price*HERE.r/100;
  return `<div class="fare ${f.best?'best':''}" ${still===true?'style="margin:0;cursor:default"':`onclick="pickFare(${f.i})"`}>
    <div class="fl"><div class="t">${f.dep} → ${f.arr}<small>${AIRPORTS[from]||from} → ${d.code} · ${f.dur} · ${f.stops?'1 stop':'non-stop'}</small></div><div class="al">${f.al} · ${f.code}${f.cheapest?' <span class="chip gold" style="height:20px;font-size:10.5px">Cheapest</span>':''}</div></div>
    <div class="earn"><div class="price">${money(f.price)}</div><b>${S.user?big(hereVal):fmtN(hereVal/0.2)+' pts'}</b></div></div>`; }
function stayCard(st){ const d=destOf(TR.to); const hereVal=st.price*HERE.r/100;
  return `<div class="stay" onclick="pickStay(${st.i})"><div class="art" style="background:linear-gradient(135deg,${st.g[0]},${st.g[1]})"><span class="win">${"<i></i>".repeat(24)}</span><span class="rt">${st.rating}</span><div><div class="stars">${'★'.repeat(st.stars)}</div><div class="nm">${st.n}</div></div></div>
    <div class="bd"><div><div class="s">${st.area}, ${d.c}</div><div class="price">${money(st.price)}<small>per night</small></div></div><div class="earn"><b>${big(hereVal*TR.nights)}</b><s>${TR.nights} nights, booked in the app</s></div></div></div>`; }
function tTab(t){ TR.tab=t; TR.results=null; paint(); }
function tSet(k,v){ TR[k]=v; TR.results=null; if(k==='from' && TR.to===v){ TR.to=DESTS.find(x=>x.c!==v).c; } paint(); }
function tSwap(){ const f=fromCity(); if(destOf(f)){ TR.from=TR.to; TR.to=f; TR.results=null; paint(); } }
function tSearch(){ if(TR.tab==='flights' && fromCity()===TR.to){ toast('Choose a different destination'); return; } TR.busy=true; TR.results=null; paint(); later(()=>{ TR.busy=false; TR.results = TR.tab==='flights' ? fares() : stays(); paint(); }, 1400); }
function pickFare(i){ const f=TR.results.find(x=>x.i===i); S.sheet={kind:'book', f}; paint(); }
function pickStay(i){ const st=TR.results.find(x=>x.i===i); S.sheet={kind:'book', st}; paint(); }
function bookHere(how){ const f=S.sheet.f, st=S.sheet.st; S.sheet=null; go('tbook',{f, st, how:how||'card'}); }
function tPay(){ const {f,st}=S.ctx, d=destOf(TR.to), pts=S.ctx.how==='pts', amt=f?f.price:st.price*TR.nights, val=pts?0:amt*HERE.r/100, label=f?`${fromCity()} → ${d.c} · ${f.al}`:`${st.n}, ${d.c}`;
  if(pts) S.spent[S.user]=(S.spent[S.user]||0)+amt;
  const o=order({brand:(f?'Flight · ':'Hotel · ')+d.c, b:'axis', val, gmv:amt, travel:true}); const pnr=(f?'PNR ':'Ref ')+String.fromCharCode(65+(h32(label)%26))+String.fromCharCode(65+((h32(label)>>5)%26))+String(1000+(h32(label)%8999)); go('tdone',{id:o.id, amt, val:o.val, label, pnr, f, st, pts}, true); }

const PRODUCTS=[{id:'boat',n:'boAt Airdopes 141',sn:'boAt Airdopes',mrp:1799,p:1299},{id:'puma',n:'Puma Softride runners',sn:'Puma runners',mrp:3999,p:2499},{id:'samsung',n:'Samsung Galaxy Buds FE',sn:'Galaxy Buds FE',mrp:7999,p:5999},{id:'noise',n:'Noise ColorFit Pro 5',sn:'Noise watch',mrp:3499,p:1999},{id:'lenovo',n:'Lenovo Tab M9',sn:'Lenovo Tab M9',mrp:12999,p:9999},{id:'fabindia',n:'Fabindia cotton kurta',sn:'Fabindia kurta',mrp:2299,p:1499},{id:'mamaearth',n:'Mamaearth gift set',mrp:999,p:699},{id:'croma',n:'Croma 20W charger',mrp:1299,p:799}];
function buy(id){ S.sheet={kind:'buy', p:id}; paint(); }
function buyGo(how){ const pr=PRODUCTS.find(x=>x.id===id_(S.sheet.p)); const b=brand(pr.id); if(how==='pts'){ if(balance()<pr.p){ toast('Not enough '+(unit().unit||'cashback')+' yet'); return; } S.spent[S.user]=(S.spent[S.user]||0)+pr.p; S.sheet=null; go('bought',{p:pr.id, how},true); } else { const o=order({brand:BANK.shop+' · '+pr.n, b:pr.id, val:pr.p*HERE.r/100, gmv:pr.p}); S.sheet=null; go('bought',{p:pr.id, how, id:o.id, val:o.val},true); } }
function id_(x){ return x; }
const VOUCHERS=[{id:'gcamazon',n:'Amazon Pay',v:500},{id:'myntra',n:'Myntra',v:1000},{id:'croma',n:'Croma',v:2000},{id:'gcbms',n:'BookMyShow',v:500},{id:'gcuber',n:'Uber',v:500},{id:'gctanishq',n:'Tanishq',v:5000},{id:'bigbasket',n:'BigBasket',v:1000},{id:'mmt',n:'MakeMyTrip',v:2000}];
function vPrice(v){ return v.v*0.9; }   /* the in-app shop prices vouchers 10% under face value */
function balance(){ return credited() - (S.spent[S.user]||0); }
function redeem(id){ S.sheet={kind:'redeem', v:id}; paint(); }
function redeemGo(how){ const v=VOUCHERS.find(x=>x.id===S.sheet.v); if(how==='pts'){ if(balance()<vPrice(v)){ toast('Not enough '+(unit().unit||'cashback')+' yet'); return; } S.spent[S.user]=(S.spent[S.user]||0)+vPrice(v); S.sheet=null; go('redeemDone',{v:v.id, how, code:BANK.codes.voucher+String(1000+h32(S.user+v.id)%9000)},true); } else { const o=order({brand:v.n+' voucher', b:v.id, val:vPrice(v)*HERE.r/100, gmv:vPrice(v)}); S.sheet=null; go('redeemDone',{v:v.id, how, val:o.val, code:BANK.codes.voucher+String(1000+h32(S.user+v.id)%9000)},true); } }
Object.assign(SCREENS, {
axstore(){ const b=balance();
  return `${hdr(BANK.shop)}<div class="pad" style="margin-top:6px"><div class="k">Priced below the market. Pay with ${unit().unit||'cashback'} or your ${card().n}.</div></div>
  <div class="sec"><div class="h2">This week</div><span class="sub" style="font-size:12px">${big(b)} available</span></div>
  <div class="grid">${PRODUCTS.map(pr=>{ const br=brand(pr.id); return `<div class="gcell" onclick="buy('${pr.id}')">${logo(br)}<div><div class="nm">${pr.n}</div><div class="rate2" style="color:var(--ink)">${money(pr.p)} <s style="text-decoration:line-through;color:var(--faint);font-family:var(--sans);font-size:12px;font-weight:500">${money(pr.mrp)}</s></div><div class="sub" style="font-size:12px;margin-top:2px">or ${big(pr.p)}</div></div><span class="chip gold">${Math.round((1-pr.p/pr.mrp)*100)}% off</span></div>`; }).join('')}</div>
  <div class="sec"><div class="h2">Gift cards</div><a onclick="go('vouchers')">See all</a></div><div class="strip">${VOUCHERS.slice(0,4).map(v=>{ const br=brand(v.id); return `<div class="tile" onclick="go('vouchers')">${logo(br)}<div class="nm">${v.n} ${money(v.v)}</div><div class="rate2">${big(vPrice(v))}</div></div>`; }).join('')}</div><div style="height:24px"></div>`; },
bought(){ const pr=PRODUCTS.find(x=>x.id===S.ctx.p), br=brand(pr.id);
  return `<div class="page"><div class="top"></div><div class="done"><div class="tick">${ic(I.check).replace('<svg','<svg width="30" height="30" style="stroke:currentColor;fill:none;stroke-width:2.5"')}</div><div class="h1" style="font-size:26px">Ordered</div><div class="sub" style="margin-top:8px">${pr.n} · delivery in 3–5 days</div></div>
  <div class="card" style="margin-top:22px"><div class="receipt" style="margin:0;border:0"><div><span>${pr.n}</span><b>${money(pr.p)}</b></div>${S.ctx.how==='pts'?`<div class="ax"><span>Paid with ${unit().n}</span><b>${big(pr.p)}</b></div>`:`<div><span>Paid with ${cardName()}</span><b>${money(pr.p)}</b></div><div class="ax"><span>${unit().n} pending</span><b>${big(S.ctx.val)}</b></div>`}</div></div>
  <div class="sticky"><button class="cta" onclick="tab('home')">Done</button><button class="quiet" onclick="go('axstore',{},true)">Back to ${BANK.shop}</button></div></div>`; },
vouchers(){ const b=balance();
  return `${hdr('Gift cards')}<div class="pad" style="margin-top:6px"><div class="k">Your balance</div><div style="margin-top:6px">${bigHtml(b)}</div><div class="worth">${worth(b)||'Use it on vouchers below'}</div></div>
  <div class="sec"><div class="h2">Gift cards</div><span class="sub" style="font-size:12px">Pay with ${unit().unit||'cashback'} or your ${card().n}</span></div>
  <div class="grid">${VOUCHERS.map(v=>{ const br=brand(v.id); return `<div class="gcell" onclick="redeem('${v.id}')">${logo(br)}<div><div class="nm">${v.n} ${money(v.v)}</div><div class="rate2" style="color:var(--ink)">${money(vPrice(v))}</div><div class="sub" style="font-size:12px;margin-top:2px">or ${big(vPrice(v))}</div></div><span class="chip gold">10% off</span></div>`; }).join('')}</div><div style="height:24px"></div>`; },
redeemDone(){ const v=VOUCHERS.find(x=>x.id===S.ctx.v), br=brand(v.id);
  return `<div class="page"><div class="top"></div><div class="done"><div class="tick">${ic(I.check).replace('<svg','<svg width="30" height="30" style="stroke:currentColor;fill:none;stroke-width:2.5"')}</div><div class="h1" style="font-size:26px">${v.n} ${money(v.v)} voucher</div><div class="sub" style="margin-top:8px">${S.ctx.how==='card'?`Paid ${money(vPrice(v))} with your ${card().n} · ${big(S.ctx.val)} pending`:`Paid with ${big(vPrice(v))}`}. Sent to your registered email.</div></div>
  <div class="qrwrap" style="margin-top:22px">${logo(br,'lg').replace('class="mono lg"','class="mono lg" style="margin:0 auto"')}<div class="code">${S.ctx.code}</div><div class="s">Valid for 12 months</div></div>
  <div class="sticky"><button class="cta" onclick="tab('home')">Done</button><button class="quiet" onclick="go('vouchers',{},true)">More vouchers</button></div></div>`; },
travel(){ const d=destOf(TR.to), from=fromCity(), fromOpts=[...new Set([user().city, ...DESTS.map(x=>x.c)])], toOpts=DESTS.filter(x=>x.c!==from);
  if(S.ctx.to){ TR.to=S.ctx.to; TR.tab=S.ctx.tab||'flights'; TR.results=null; TR.busy=false; S.ctx.to=null; }
  if(TR.tab==='flights' && TR.to===from){ TR.to=(toOpts[0]||DESTS[0]).c; }
  const dd=destOf(TR.to);
  return `${hdr('Travel')}
  <div class="seg"><button class="${TR.tab==='flights'?'on':''}" onclick="tTab('flights')">${ic(I.plane)}Flights</button><button class="${TR.tab==='hotels'?'on':''}" onclick="tTab('hotels')">${ic(I.bed)}Hotels</button></div>
  <div class="route">${TR.tab==='flights'?`<div class="cell two"><select onchange="tSet('from',this.value)">${fromOpts.map(c=>`<option ${c===from?'selected':''}>${c}</option>`).join('')}</select><button class="swap" onclick="tSwap()" ${destOf(from)?'':'disabled aria-disabled="true" style="opacity:.35"'}>${ic(I.swap)}</button><select onchange="tSet('to',this.value)">${toOpts.map(c=>`<option ${c.c===TR.to?'selected':''}>${c.c}</option>`).join('')}</select></div>`
    :`<div class="cell"><select onchange="tSet('to',this.value)">${toOpts.map(c=>`<option ${c.c===TR.to?'selected':''}>${c.c}</option>`).join('')}</select>${ic(I.chev).replace('<svg','<svg class="ch"')}</div>`}
    <div class="cell two"><select onchange="tSet('date',this.value)">${TDATES.map(x=>`<option ${x===TR.date?'selected':''}>${x}</option>`).join('')}</select>${TR.tab==='hotels'?`<select onchange="tSet('nights',+this.value)">${[1,2,3,4,5,7].map(n=>`<option value="${n}" ${n===TR.nights?'selected':''}>${n} night${n>1?'s':''}</option>`).join('')}</select><select onchange="tSet('guests',+this.value)">${[1,2,3,4].map(n=>`<option value="${n}" ${n===TR.guests?'selected':''}>${n} guest${n>1?'s':''}</option>`).join('')}</select>`:`<span class="sub" style="flex:1;text-align:right;font-size:13px">1 adult</span>`}</div></div>
  ${!TR.results && !TR.busy ? `<div class="pad" style="margin-top:14px"><button class="cta" onclick="tSearch()">${ic(I.search).replace('<svg','<svg width="18" height="18" style="stroke:#fff;fill:none;stroke-width:2"')} Search ${TR.tab}</button></div>
` : ''}
  ${TR.busy ? `<div class="searching"><span class="spin"></span><div><div class="t">${TR.tab==='flights'?`Searching ${from} → ${dd.c}`:`Finding stays in ${dd.c}`}</div><div class="s">${TR.tab==='flights'?'Comparing fares':'Comparing rates across partners'}</div></div></div>` : ''}
  ${TR.results ? `<div class="sec" style="padding-top:18px"><div class="h2">${TR.tab==='flights'?`${from} → ${dd.c}`:dd.c}</div><span class="sub" style="font-size:12px">${TR.date} · ${TR.tab==='flights'?'1 adult':`${TR.nights} nights`}</span></div>
    ${TR.results.map(x=>TR.tab==='flights'?fareCard(x):stayCard(x)).join('')}` : ''}
  <div style="height:24px"></div>`; },
tbook(){ const {f,st}=S.ctx, d=destOf(TR.to), from=fromCity(), amt=f?f.price:st.price*TR.nights, val=amt*HERE.r/100, pts=S.ctx.how==='pts';
  return `<div class="page">${hdr('Review and pay')}<div class="pass"><div class="hd" style="background:linear-gradient(135deg,${d.g[0]},${d.g[1]})"><span class="code">${d.code}</span><div class="k">${f?`${AIRPORTS[from]||from} → ${d.code} · ${TR.date}`:`${d.c} · ${TR.nights} nights from ${TR.date}`}</div><div class="h2">${f?`${f.al} ${f.code}`:st.n}</div><div class="s">${f?`${f.dep} → ${f.arr} · ${f.dur} · ${f.stops?'1 stop':'non-stop'}`:`${'★'.repeat(st.stars)} · ${st.area}`}</div></div>
    <div class="bd"><div class="trav" style="padding:12px 0"><span class="avatar">${user().n[0]}</span><div><div class="t">${user().n}</div><div class="s">${f?'1 adult · economy':`1 room · ${TR.guests} guests`}</div></div></div>
    <div class="receipt"><div><span>${f?'Fare':TR.nights+' nights × '+money(st.price)}</span><b>${money(amt)}</b></div><div><span>Pay with</span><b>${pts?unit().n:cardName()+' ···· '+user().last4}</b></div><div class="ax"><span>${pts?'Balance after':unit().n}</span><b>${pts?big(balance()-amt):big(val)}</b></div></div></div></div>
  <div class="fine">${pts?`${big(amt)} comes off your balance once ${f?f.al:st.n} confirms.`:`${unit().n} are added once ${f?f.al:st.n} confirms the booking.`}</div>
  <div class="sticky"><button class="cta" onclick="tPay()">${pts?`Confirm and pay ${big(amt)}`:`Confirm and pay ${money(amt)}`}</button></div></div>`; },
tdone(){ const r=S.ctx, d=destOf(TR.to);
  return `<div class="page"><div class="top"></div><div class="done"><div class="tick">${ic(I.check).replace('<svg','<svg width="30" height="30" style="stroke:currentColor;fill:none;stroke-width:2.5"')}</div><div class="h1" style="font-size:26px">Booked</div><div class="sub" style="margin-top:8px">${r.label}</div></div>
  <div class="pass" style="margin-top:20px"><div class="hd" style="background:linear-gradient(135deg,${d.g[0]},${d.g[1]})"><span class="code">${d.code}</span><div class="k">${r.pnr}</div><div class="h2">${d.c}</div><div class="s">${TR.date}${r.f?` · ${r.f.dep} → ${r.f.arr}`:` · ${TR.nights} nights`}</div></div>
    <div class="bd"><div class="receipt"><div><span>Paid with ${r.pts?unit().n:cardName()}</span><b>${r.pts?big(r.amt):money(r.amt)}</b></div><div class="ax"><span>${r.pts?'Balance left':unit().n+' pending'}</span><b>${r.pts?big(balance()):big(r.val)}</b></div></div></div></div>
  <div class="sticky"><button class="cta" onclick="tab('home')">Done</button>${r.pts?'':`<button class="quiet" onclick="go('order',{id:'${r.id}'})">Track ${unit().unit||'cashback'}</button>`}</div></div>`; },
});
Object.assign(SHEETS, {
buy(){ const pr=PRODUCTS.find(x=>x.id===S.sheet.p), br=brand(pr.id), ok=balance()>=pr.p;
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div><div class="merchant">${logo(br)}<div><div class="t">${pr.n}</div><div class="s">${money(pr.p)} · <s>${money(pr.mrp)}</s> elsewhere</div></div></div>
    <div class="bookopt ${ok?'pri':''}" style="${ok?'':'opacity:.55'}" onclick="buyGo('pts')"><span class="mark"><img src="${LOGOS[BANK.logo.white]}" alt=""></span><div class="mid"><div class="t">Pay with ${unit().n}</div><div class="s">${ok?'Balance '+big(balance()):'Not enough yet'}</div></div><div class="amt"><b>${big(pr.p)}</b></div></div>
    <div class="bookopt ${ok?'':'pri'}" onclick="buyGo('card')">${logo(br)}<div class="mid"><div class="t">Pay with ${cardName()}</div><div class="s">···· ${user().last4} · ${rateStr(HERE.r)}</div></div><div class="amt"><b>${money(pr.p)}</b><s>+ ${big(pr.p*HERE.r/100)}</s></div></div>
    <button class="quiet" onclick="closeSheet()">Cancel</button></div></div>`; },
redeem(){ const v=VOUCHERS.find(x=>x.id===S.sheet.v), br=brand(v.id), ok=balance()>=vPrice(v);
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div><div class="merchant">${logo(br)}<div><div class="t">${v.n} ${money(v.v)} voucher</div><div class="s">You pay ${money(vPrice(v))}</div></div></div>
    <div class="bookopt ${ok?'pri':''}" style="${ok?'':'opacity:.55'}" onclick="redeemGo('pts')"><span class="mark"><img src="${LOGOS[BANK.logo.white]}" alt=""></span><div class="mid"><div class="t">Pay with ${unit().n}</div><div class="s">${ok?'Balance '+big(balance()):'Not enough yet'}</div></div><div class="amt"><b>${big(vPrice(v))}</b></div></div>
    <div class="bookopt ${ok?'':'pri'}" onclick="redeemGo('card')">${logo(br)}<div class="mid"><div class="t">Pay with ${cardName()}</div><div class="s">···· ${user().last4} · ${rateStr(HERE.r)}</div></div><div class="amt"><b>${money(vPrice(v))}</b><s>+ ${big(vPrice(v)*HERE.r/100)}</s></div></div>
    <button class="quiet" onclick="closeSheet()">Cancel</button></div></div>`; },
placed(){ const b=brand(S.sheet.b), r=S.sheet;
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div><div class="k" style="color:var(--ok)">${b.n} reported your order</div><div class="h2">${big(r.val)} pending</div>
    <div class="receipt"><div><span>${b.n} order</span><b>${money(r.amt)}</b></div><div><span>Paid with</span><b>${cardName()} ···· ${user().last4}</b></div></div>
    <button class="cta" onclick="S.sheet=null;go('order',{id:'${r.id}'})">Track ${unit().unit||'cashback'}</button><button class="quiet" onclick="closeSheet()">Close</button></div></div>`; },
book(){ const f=S.sheet.f, st=S.sheet.st, d=destOf(TR.to), amt=f?f.price:st.price*TR.nights, val=amt*HERE.r/100, ok=balance()>=amt;
  return `<div class="dim" onclick="if(event.target===this)closeSheet()"><div class="sheet"><div class="grab"></div><div class="k ax">${f?`${f.al} ${f.code} · ${f.dep} → ${f.arr}`:`${st.n} · ${st.area}`}</div><div class="h2">${money(amt)}${f?'':' for '+TR.nights+' nights'}</div>
    <div class="bookopt pri" onclick="bookHere('card')"><span class="mark"><img src="${LOGOS[BANK.logo.white]}" alt=""></span><div class="mid"><div class="t">Pay with your card</div><div class="s">${cardName()} ···· ${user().last4} · earn ${rateStr(HERE.r)}</div></div><div class="amt"><b>${big(val)}</b><s>${worth(val)||'&nbsp;'}</s></div></div>
    <div class="bookopt ${ok?'':'off'}" onclick="${ok?"bookHere('pts')":`toast('You have ${big(balance())}. This booking needs ${big(amt)}.')`}"><span class="mark ax2">${ic(I.gift)}</span><div class="mid"><div class="t">Pay with ${card().pts==='none'?'cashback':unit().n}</div><div class="s">${ok?`You have ${big(balance())}`:`You have ${big(balance())} · not enough yet`}</div></div><div class="amt"><b>${big(amt)}</b><s>${money(amt)}</s></div></div>
    <button class="quiet" onclick="closeSheet()">Back</button></div></div>`; },
});
