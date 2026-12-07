# How this engine differs from the bank engine

`src/engine/` began as a copy of the bank engine in `Bank_Rewards/axis-grabdeals-mock/build/app/` (`src_script.js`, `src_head.html`, `fonts_block.css`). That engine builds the Axis, IDFC FIRST and SBI Card apps. This copy has grown by about 330 lines (1,019 lines to 1,347) and has not been merged back.

Nothing has been removed from the bank engine. Every change below is switched on by a setting in `bank.js`, so a bank build that leaves the setting out behaves as before. That is what makes a merge back possible.

## New settings in bank.js

| Setting | What it turns on |
|---|---|
| `dineHome` | The EazyDiner look. The home screen has a header, banners, orders on the way and "Your brands". The brands, brand page, activity and order screens are restyled, and Credit Cards is added as a tab. |
| `goal` | The dining-voucher progress bar on the balance. |
| `vouchers` | The Redeem EazyPoints voucher catalogue. |
| `hideRoadmap` | Hides the Phase 2 and Phase 3 tiles, and the Near you tab. |
| `hideFine` | Hides the ₹-per-point note and the source fine print. |
| `tips` | The wording for the (i) tooltips on placeholder numbers. |
| `tutorial` | The first-visit tutorial video. Currently off. |
| `centreWallet` | A round EazyPoints button in the middle of the tab bar. Not set for EazyDiner. |

## New screens and functions, by area

- **Home:** `edHeader`, `edSearch`, `edBanners`, `edBanDots`, `edStatus` (orders on the way), `edCardsStrip`, `dineBalance`, `edTotal`, `edDine`, `edFab`.
- **Brands:** `brandsED`, `brandED`, `featED`, `catBtn`, `catKey`, `bEst`, `dinLine`, `isLight`.
- **Activity and orders:** `pointsED`, `actRowED`, `orderED`, `orderRowT`, `balTo`.
- **Vouchers:** `edvouch`, `edredeem`, `edunlock`, `edwallet`.
- **Credit Cards:** `ccards`, `ccdetail`, `ccapply`, `edcards`, `edCardPage`, `edcardpop`, `edCalc`, `edCalcPaint`, `ccAll`, `ccFind`, `ccBack`.
- **Tutorial:** `tutorial`, `tutCard` and `tutStart` through `tutVideoUrl`. These are unused while `tutorial` is off.
- **Tooltips:** `tip`.
- **Layout and motion:** `animSync`, `fitPhone`.
- **Member tier picker:** `holds`, `earnAs`, `earnas`. Unused: no member holds two tiers since one rate per brand was agreed.

## Changed behaviour in existing functions

- `myRate`: a tier can carry `mult`, which scales the brand rate. Every EazyDiner tier is set to 1.
- `home`: with `dineHome`, a member who has shopped sees their own brands first.
- `hashArgs` and `boot`: the member and entry point can come from the host page as `HUB_ARGS`.
- `signOut`: inside the host page, it closes the overlay.

## To merge back

Copy `src/engine/app.js`, `head.html` and `fonts.css` over the bank engine files. Then build `axis`, `sbi`, `eazydiner`, and `idfc --demo`; each must finish with no "BUILD FAILED". Finally, run `sweep.js` on each bank app; it must report zero page errors.
