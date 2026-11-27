# EazyDiner × CashKaro — Shop & Earn

Single-file app (one HTML, fonts/logos/QRs inlined) plus the EazyDiner host-frames page, built from `src/` by a Python build. A small Node server serves it on localhost, rebuilds on every edit, and proxies the Great.Cards Partner API (credit cards + loans) with the partner secret and token kept server-side.

## Run

```bash
npm run setup     # once: .venv with qrcode + pillow, creates env/.env
npm run dev       # build, serve http://127.0.0.1:5173, rebuild + reload on edits in src/
```

| URL | What |
|---|---|
| `/` | Host frames: three EazyDiner screens that open the app (the file to present) |
| `/app` | The Shop & Earn app alone |
| `/api/health` | Whether `GREATCARDS_API_KEY` is set, and UAT vs PROD |
| `/api/greatcards/health` | Great.Cards upstream uptime |
| `/api/cards/*` | → `/cardgenius/*`: `init-bundle` (cached), `cards`, `cards/:alias`, `eligibility`, `calculate` |
| `/api/loans/*` | → loans endpoints; send the user's AutoAuth token as `Authorization` |

The server gets the `partner-token` from `POST /token`, caches it, refreshes on 401/403.

Other commands: `npm run build` (writes `dist/`), `npm test` (engine API layer + server proxy), `npm run sweep` / `npm run quick` (Playwright screen sweeps; need `playwright` installed).

## Layout

```
├── env/                  Great.Cards partner secret (.env is git-ignored; .env.example is the template)
├── src/
│   ├── engine/           Shared rewards engine — head.html, app.js, fonts.css
│   ├── partners/
│   │   └── eazydiner/    bank.js (identity, palette, tiers, wording) · data.js (users, brands, rates) · theme.css + fonts/ + art/ (design kit) · logos/
│   ├── assets/logos/     Brand marks shared by all partners
│   └── host/             host_frames.html — the EazyDiner frames page (app gets embedded at build)
├── scripts/              Python build: build.py · embed_host.py · jsblock.py · leakwords.py · fetch_logos.py
├── server/               Dev server: index.js · proxy.js (routes) · greatcards.js (token client) · config.js · build.js
├── tests/                api.test.js · server.test.js · e2e/ (sweep.js, quick.js)
├── docs/                 HANDOVER.md · EAZYDINER_FACTS.md · BUILD_NOTES.md
└── dist/                 Build output (git-ignored): *_App.html, *_Host_Frames.html
```

## Where to change things

- **Wording, colours, programme name, tiers** → `src/partners/eazydiner/bank.js`
- **Brands, rates, demo members** → `src/partners/eazydiner/data.js`
- **Logos** → `src/partners/eazydiner/logos/` (partner) or `src/assets/logos/` (brands)
- **Credit Cards screen** (kit screens 24–26) → `CCARDS` in `data.js`, images in `logos/cc/`, co-brand tier in `bank.js` (`cobrand`, 2× placeholder uplift). Open it from the Credit Cards block on host frame 1, or `/app#u=burg&from=cards`. Meera (`burg`) holds Prime + the co-brand card: tap her card chip on Home to choose which one earns.
- **Home layout** → `dineHome`, `goal` and `hideRoadmap` in `bank.js`: one EazyPoints balance with a dining-voucher progress bar (`dineBalance` in `app.js`), and no Phase 2/3 items or "Near you" tab in the app. Brand page (`brand()`) and Activity tracker (`orderRowT`) are in `app.js`; their styles in `engine/head.html`, home styles in `theme.css`.
- **eazydiner.com look** (with `dineHome` on) → teal EazyPoints card, photo brand cards (`tile()`, images in `logos/photo/<brand id>.webp`), restaurant-style brand page (`brandED()`), voucher catalogue (`edvouch` screen; list and points in `vouchers` in `bank.js`, art in `logos/vch/<id>.webp`). Styles at the end of `theme.css`. Host frame 4 is EazyDiner's EazyPoints "How to earn" tab.
- **Tutorial and motion** → `tutorial: true` in `bank.js`. Media in `partners/eazydiner/media/` (Lottie intro `tutorial.json`, video `tutorial.mp4`, poster, lottie-web player), inlined by `build.py`. Player: `tutorial()` screen and `tut*` functions in `app.js`; it plays on a member's first open, and the home card / brand page "How it works" tab replay it. Entrance animations run only when a screen is entered (`animSync`, `#screen.fx` rules at the end of `theme.css`); all motion stops under reduced-motion.
- **Great.Cards key / UAT↔PROD** → `env/.env`, then restart `npm run dev`

`src/engine/` is a copy of the engine shared with the Axis / IDFC / SBI builds (`Bank_Rewards/axis-grabdeals-mock/build/app/src_script.js`, `src_head.html`, `fonts_block.css`). Edit it here only for EazyDiner-wide engine changes, and port them back.

The build fails (`BUILD FAILED`) if another bank's wording leaks in, a screen is referenced but not declared, a brand has no domain, or the built script does not parse.

Backup of the pre-restructure folder: `EazyDiner_work/_backup/EazyDiner_Shop_and_Earn_pre-restructure_2026-11-25.tgz`.

## Deploy

GitHub `bankkaroproduct/eazydiner` + Vercel. Steps in [DEPLOY.md](DEPLOY.md): run `bash deploy.sh`, then import the repo on vercel.com/new once.
