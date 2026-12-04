const BANK = {
  id:        'eazydiner',
  bank:      'EazyDiner',                 /* the partner. Not a bank: BANK.member below switches the engine to membership wording */
  product:   'EazyDiner Shop & Earn',     /* DECISION: working name for the programme — confirm with EazyDiner */
  short:     'EazyDiner',                 /* adjective: "your EazyDiner account" */
  shop:      'EazyDiner Store',           /* Phase 2 tile only; dimmed in this build */
  logo:      {mark:'edmark', white:'edmarkw', gold:'edmark'},
  /* Palette from the EazyDiner design kit (eazydiner-design-kit/eazydiner-tokens.css):
     primary #FF4815, press #ef4814, deep #bb3209, shadow #982900, darkest #601900, tint #fff0ea, charcoal #20282b.
     Type, radii and neutrals are in theme.css next to this file. */
  palette:   {ax:'#FF4815', deep:'#bb3209', soft:'#fff0ea', mid:'#ef4814',
              field:['#982900','#601900','#20282b'],
              auth:['#FF4815','#982900','#601900'],
              panel:['#FF4815','#bb3209'],
              dest:['#bb3209','#FF4815']},
  /* EazyPoints is EazyDiner's published name for its loyalty currency (eazydiner.com/redemption).
     "EazyCoins" is not used anywhere on their site. */
  currency:  {key:'rp', n:'EazyPoints', unit:'pts', one:'point', rate:1.00,
              portal:'the EazyDiner app, as dining vouchers'},
  /* UNVERIFIED: EazyDiner publishes no rupee value per EazyPoint. ₹1 a point is a placeholder for this proposal.
     Their redemption page says points convert to ₹200 / ₹1,000 dining vouchers, once every six months.
     See _shared/EAZYDINER_FACTS.md. */
  valueNote: 'Shown at ₹1 a point, an illustrative value for this proposal only. EazyDiner has not published a rupee value per EazyPoint; what a point is worth depends on the dining voucher it is redeemed for.',
  codes:     {store:'ED-', order:'ED', voucher:'EDR-', qr:'EAZYREWARDS/'},
  /* membership tiers fill the engine's card slot. mult scales every base brand rate for that tier. */
  cards:     [{id:'member', n:'EazyDiner member', pts:'rp', mult:1,   note:''},
              {id:'prime',  n:'Prime member',     pts:'rp', mult:1.5,
               as:'EazyDiner Prime',
               note:'EazyDiner Prime gives 25%–50% off at 2,000+ restaurants across 150+ cities and 2X EazyPoints on every booking (eazydiner.com, 27 Jun 2026).'},
              /* EazyDiner's real co-brand card: EazyDiner IndusInd Bank Platinum Credit Card (Great.cards, 26 Nov 2026). Art: logos/cards/cobrand.webp */
              {id:'cobrand', n:'EazyDiner IndusInd card', as:'EazyDiner IndusInd Bank Credit Card', pts:'rp', mult:2,
               note:'The EazyDiner IndusInd Bank Platinum Credit Card is lifetime free and gives 2X EazyPoints on the EazyDiner app (Great.cards, 26 Nov 2026). The 2× uplift on Shop & Earn brands is a proposal, not an IndusInd Bank benefit.'}],
  /* DECISION: the 1.5× Prime uplift on shop rates is a programme design choice for the pitch, not an EazyDiner term.
     DECISION: the 2× co-brand card uplift is the same kind of placeholder. Confirm both before rates go to EazyDiner. */
  member:    {noun:'membership', account:'your EazyDiner account', earnsOn:'on EazyDiner bookings'},
  /* what the home screen says when a host frame hands the member over with #from=<key> */
  fromNotes: {booking:{k:'Table booked', t:'Shop before dinner. The EazyPoints go into the same balance you pay the bill with.'},
              wallet: {k:'From your EazyPoints wallet', t:'Every brand here adds to the balance you just looked at.'},
              home:   {k:'New on EazyDiner', t:'Shop the brands you already use and earn EazyPoints on every order.'}},
  fileName:  'EazyDiner_Shop_and_Earn',
  hereRate:  6,                           /* in-app booking desk rate; travel is dimmed here anyway */
  cardsInForce: 0,                        /* member base not verified; console not built for this partner */
  leaveBehind: false,
  entry:     'token',                     /* identity from EazyDiner's signed token; no sign-in */
  phases:    {shop:2, bills:2, giftcards:2, travel:3, instore:3},   /* Phase 1 = online brand marketplace only */
  typeSans:  true,
  dineHome:  true,                        /* home leads with one EazyPoints balance and a dining-voucher goal (engine: dineBalance) */
  goal:      {step:1000, t:'dining voucher'},   /* EAZYDINER_FACTS: points convert to ₹200 / ₹1,000 dining vouchers; at the ₹1 placeholder, 1,000 pts = ₹1,000 */
  /* (i) tooltips: placeholders and proposals are explained where they appear, for a reader with no context (engine: tip()) */
  tips: {rate:'Rates in this prototype are placeholders. Final rates are agreed with EazyDiner and each brand.',
         rateUpTo:"The highest rate across this brand's categories; the Rates tab lists each one. All rates here are placeholders until agreed with EazyDiner.",
         pointValue:'Shown at ₹1 per EazyPoint, a placeholder for this prototype. EazyDiner sets the real value.'},
  hideFine:  true,                        /* no ₹-per-point disclaimer or source fine print on screen (kept in code comments and DEPLOY/README) */
  tutorial:  false,                       /* true = first visit plays the Shop & Earn tutorial (media/tutorial.*) and home gets a replay card. Off after review feedback, 26 Nov 2026 */
  hideRoadmap: true,                      /* Phase 2/3 items (store, bills, gift cards, travel, Near you) stay out of the app; the host page notes them */
  /* Redeem catalogue (eazydiner.com EazyPoints page pattern). Dining vouchers are EazyDiner's own; partner names and art are from the EazyDiner app.
     DECISION: the points each voucher needs are placeholders (₹1 a point for dining) until EazyDiner shares its catalogue. Art: logos/vch/<id>.webp */
  /* Voucher names, points and descriptions for LUZO, EaseMyTrip, SaveSage and Zoomin as shown in the EazyDiner app's Redeem Voucher screen, 3 Dec 2026.
     Dining vouchers, The Postcard Hotel and Cleartrip points are placeholders (the app shows those as locked without a points figure). */
  vouchers:  [{id:'dine200',  n:'Dining voucher', v:'₹200',   pts:200,  dine:true, cat:'Food', d:'Delivery, takeaway or a PayEazy bill'},
              {id:'dine1000', n:'Dining voucher', v:'₹1,000', pts:1000, dine:true, cat:'Food', d:'Delivery, takeaway or a PayEazy bill'},
              {id:'easemytrip', n:'Flat ₹1,100 off', pts:1100, cat:'Travel', d:'On international flights via EaseMyTrip'},
              {id:'luzo',       n:'LUZO LUXE',       pts:100,  cat:'Health', d:'Free 1 month membership'},
              {id:'savesage',   n:'SaveSage Pro',    pts:100,  cat:'Shopping', d:'Free SaveSage Pro monthly membership'},
              {id:'zoomin',     n:'2027 Photo Calendar', pts:129, cat:'Shopping', isNew:true, d:'On Zoomin, with free delivery'},
              {id:'postcard',   n:'The Postcard Hotel', pts:7500, cat:'Hotel', d:'Hotel stay voucher worth ₹7,500'},
              {id:'cleartrip',  n:'Cleartrip',       pts:9000, cat:'Travel', d:'Flights and hotels voucher'}],
  vouchersNote: 'Points needed are placeholders until EazyDiner confirms its catalogue.',
  tokenFrom: {message:'eazydiner.entry-token', storage:'eazydiner.entry-token', waitMs:1200},
};
