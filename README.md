# EazyDiner × CashKaro — Shop & Earn

Single-file app (one HTML, fonts/logos/QRs inlined) plus the EazyDiner host-frames page, built from `src/` by a Python build. A small Node server serves both on localhost and rebuilds on every edit. The prototype calls no external API.

## Run

```bash
npm run setup     # once: .venv with qrcode + pillow, creates env/.env
npm run dev       # build, serve http://127.0.0.1:5173, rebuild + reload on edits in src/
```

| URL | What |
|---|---|
| `/` | Host frames: five EazyDiner screens with the suggested placements; they open the app (the file to present) |
| `/app` | The Shop & Earn app alone |

Other commands: `npm run build` (writes `dist/`), `npm test` (engine API layer + dev server), `npm run sweep` / `npm run quick` (Playwright screen sweeps; need `playwright` installed).

## Layout

```
├── env/                  Optional dev server address (.env is git-ignored; no keys needed)
├── src/
│   ├── engine/           Shared rewards engine — head.html, app.js, fonts.css
│   ├── partners/
│   │   └── eazydiner/    bank.js (identity, palette, tiers, wording) · data.js (users, brands, rates) · theme.css + fonts/ + art/ (design kit) · logos/
│   ├── assets/logos/     Brand marks shared by all partners
│   └── host/             host_frames.html — the EazyDiner frames page (app gets embedded at build)
├── scripts/              Python build: build.py · embed_host.py · jsblock.py · leakwords.py · fetch_logos.py
├── server/               Dev server: index.js · config.js · build.js
├── tests/                api.test.js · server.test.js · e2e/ (sweep.js, quick.js)
├── docs/                 PARTNER_LINK_TEMPLATE.md · ENGINE_CHANGES.md · HANDOVER.md · EAZYDINER_FACTS.md · BUILD_NOTES.md
└── dist/                 Build output (git-ignored): *_App.html, *_Host_Frames.html
```

## Where to change things

- **Wording, colours, programme name, tiers** → `src/partners/eazydiner/bank.js`
- **Brands, rates, demo members** → `src/partners/eazydiner/data.js`
- **Logos** → `src/partners/eazydiner/logos/` (partner) or `src/assets/logos/` (brands)
- **Credit Cards screen** (kit screens 24–26) → `CCARDS` in `data.js`, images in `logos/cc/`. Open it from the Credit Cards tab in the app, or `/app#u=burg&from=cards`. Whether this section stays in the EazyDiner pitch is still an open decision.
- **Home layout** → `dineHome`, `goal` and `hideRoadmap` in `bank.js`: one EazyPoints balance with a dining-voucher progress bar (`dineBalance` in `app.js`), and no Phase 2/3 items or "Near you" tab in the app. Brand page (`brand()`) and Activity tracker (`orderRowT`) are in `app.js`; their styles in `engine/head.html`, home styles in `theme.css`.
- **eazydiner.com look** (with `dineHome` on) → teal EazyPoints card, photo brand cards (`tile()`, images in `logos/photo/<brand id>.webp`), restaurant-style brand page (`brandED()`), voucher catalogue (`edvouch` screen; list and points in `vouchers` in `bank.js`, art in `logos/vch/<id>.webp`). Styles at the end of `theme.css`. Host frame 4 is EazyDiner's EazyPoints "How to earn" tab.
- **Tutorial and motion** → `tutorial: true` in `bank.js`. Media in `partners/eazydiner/media/` (Lottie intro `tutorial.json`, video `tutorial.mp4`, poster, lottie-web player), inlined by `build.py`. Player: `tutorial()` screen and `tut*` functions in `app.js`; it plays on a member's first open, and the home card / brand page "How it works" tab replay it. Entrance animations run only when a screen is entered (`animSync`, `#screen.fx` rules at the end of `theme.css`); all motion stops under reduced-motion.
- **Rates** → one rate per brand for every member: `r` in `BRANDS`/`CATALOG`, category tables in `RATES`. No tier, boost, weekly, personalised or launch rate changes it (`mult` is 1 on every tier; `WEEKLY`, `EXCL_R` and `LAUNCH` are empty; `BOOST` only picks each member's banner brand, at its normal rate).
- **What each member's home shows** → `RANK` (their brands, in order), `BOOST` (their banner brand) and their `ledger` in `data.js` (orders on the way).
- **(i) tooltips** → `tips` in `bank.js` (inside the app); the landing page's own tips and pop-ups are in `src/host/host_frames.html`.
- **Landing page rules** → `docs/PARTNER_LINK_TEMPLATE.md`.

`src/engine/` is a copy of the engine shared with the Axis / IDFC / SBI builds (`Bank_Rewards/axis-grabdeals-mock/build/app/`). What differs, and how to merge it back: `docs/ENGINE_CHANGES.md`.

The build fails (`BUILD FAILED`) if another bank's wording leaks in, a screen is referenced but not declared, a brand has no domain, or the built script does not parse.

Backup of the pre-restructure folder: `EazyDiner_work/_backup/EazyDiner_Shop_and_Earn_pre-restructure_2026-11-25.tgz`.

## Deploy

GitHub `bankkaroproduct/eazydiner` + Vercel. Steps in [DEPLOY.md](DEPLOY.md): run `bash deploy.sh`, then import the repo on vercel.com/new once. `deploy.sh` stops if the build fails.
