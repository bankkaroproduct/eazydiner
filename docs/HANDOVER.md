# EazyDiner Shop & Earn — handover to Bhavya

## In one minute

We're pitching EazyDiner a shopping programme inside their app. EazyDiner users shop at brands like Amazon, Myntra and Nykaa through EazyDiner and earn EazyPoints, the points EazyDiner already gives for restaurant bookings. CashKaro runs it behind the scenes.

The demo is built and working. Your job is to close the open questions with EazyDiner, put in their real branding, and get it ready to present.

**To see it:** run `npm run dev` and open http://127.0.0.1:5173, or open `dist/EazyDiner_Host_Frames.html` in Chrome. It shows three EazyDiner screens. Tap the highlighted part of any screen and the shopping app opens on top. Use the buttons at the top of the page to switch between a regular member, a Prime member and a first-time user.

## What's in the zip

| File | What it is |
|---|---|
| `dist/EazyDiner_Host_Frames.html` | **The file to present and share.** Works on its own. |
| `dist/EazyDiner_Shop_and_Earn_App.html` | The shopping app by itself, for when you want to open it full screen. |
| `docs/EAZYDINER_FACTS.md` | What we checked on EazyDiner's own website, with links. |
| `docs/BUILD_NOTES.md` | Technical notes on the engine changes. |
| `scripts/` | Build scripts (`npm run build` runs them). |
| `src/`, `server/`, `env/` | App source, local server, API keys. See `README.md`. |

## Decisions already made

- **The points are called EazyPoints.** That's EazyDiner's own name for them. "EazyCoins" doesn't appear anywhere on their website.
- **One points balance.** Points from shopping go into the same EazyPoints balance as points from bookings. There's no separate shopping balance.
- **One rate per brand for every member.** No extra for Prime members or for the EazyDiner IndusInd card (decided 4–5 Dec).
- **Shopping at online brands only.** Offline stores, travel, bills and gift cards are later phases and are not shown.
- **Five places in EazyDiner's app lead into the shop:** a tile on the home screen, a nudge after a table is booked, a row on My Profile, a strip on Redeem Voucher, and a new way to earn on the EazyPoints page. Shop & Earn has 49 brands.

## Open items to close

| # | Item | Status | Who to ask |
|---|---|---|---|
| 1 | **What one EazyPoint is worth in rupees.** The demo uses ₹1 as a stand-in and says so on screen. EazyDiner doesn't publish a value; points are exchanged for ₹200 or ₹1,000 dining vouchers. | Needs EazyDiner | EazyDiner |
| 2 | **Brand colours and logo.** Now taken from EazyDiner's design kit. | Confirm with EazyDiner | EazyDiner |
| 3 | **Programme name.** "EazyDiner Shop & Earn" is a working name. | Needs agreement | EazyDiner + Mohsin |
| 4 | **The credit cards section** (IndusInd and other cards with EazyDiner benefits). Keep it in this pitch or move it to the Great.cards app project. | Needs a decision | Mohsin |
| 5 | **Where the five entry points sit in EazyDiner's app.** EazyDiner decides what goes on their own screens. | Needs EazyDiner | EazyDiner |
| 6 | **Brands and rates.** The rates are demo numbers. The real ones are in `_shared/Stores.xlsx` and stay internal. | Fine for the pitch | — |

## Rules

**Allowed**
- Share `EazyDiner_Host_Frames.html` with EazyDiner as a file.
- Change wording, colours, logos and the programme name once EazyDiner confirms them.

**Check with Mohsin first**
- Changing the brand list or the rates shown.
- Putting the demo on a public link.
- Adding any rate that differs by member, tier or card.

**Not allowed**
- Sending this zip outside CashKaro. It contains the build code and internal notes. Only the frames HTML goes to EazyDiner.
- Showing a rupee value for EazyPoints as a fact before EazyDiner confirms it.
- Adding a second points balance anywhere.
- Taking any text, numbers or logos from the Axis, IDFC or SBI demos. The build stops with an error if another bank's name gets in.
- Showing EazyDiner's restaurant offers in this demo. That's a separate project (item 3 below).

## Changing the demo

Run `npm run dev` in the project folder and open http://127.0.0.1:5173. Edit `src/partners/eazydiner/bank.js` (wording, colours, name) or `data.js` (brands, rates, demo users), or replace logos in `src/partners/eazydiner/logos/`. The server rebuilds and the browser reloads on save. The terminal shows `BUILD FAILED` with the reason if a change breaks a guard. Finished files are in `dist/`; share `dist/EazyDiner_Host_Frames.html`.

## One thing for Mohsin before handover

The shared app code was updated for this demo but not yet saved to the GitHub repo. Paste this into Claude Code on the Mac:

```
In ~/Downloads/Bank_Rewards/axis-grabdeals-mock, commit and push these changes on a new branch "eazydiner-shop-and-earn" and open a PR:
build/app/src_script.js, build/app/src_head.html, build/app/leakwords.py, and the new folder build/app/banks/eazydiner/.
PR title: "Add EazyDiner (membership mode) to the rewards engine". Check that python3 build.py axis, sbi, eazydiner and python3 build.py idfc --demo all build with no "BUILD FAILED" before pushing.
```

## The other two EazyDiner projects (not part of this demo)

**EazyDiner as a CashKaro store.** List EazyDiner on CashKaro like any other partner, at around 2% cashback. This is a normal store onboarding. Things to settle: how EazyDiner reports a confirmed booking to us, whether Prime purchases earn cashback, and what happens when a booking is cancelled.

**EazyDiner offers in the Great.cards Android app.** EazyDiner has an offers API. Users would search for restaurants nearby and see the best EazyDiner deal next to the bank offers on cards they hold. Things to settle: API access and terms, the location permission screen, matching bank offers to the user's cards, and tracking bookings that start in our app.
