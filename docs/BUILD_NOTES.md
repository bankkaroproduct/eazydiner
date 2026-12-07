> **Historical notes from the first build (3–24 Nov 2026).** Superseded by `README.md` and `docs/HANDOVER.md`: Prime no longer earns more, the palette now comes from EazyDiner's design kit, and the landing page follows `docs/PARTNER_LINK_TEMPLATE.md`.

# EazyDiner × CashKaro — Shop & Earn mock

Built 3 Nov 2026 from the bank-app engine (`axis-grabdeals-mock/build`), re-themed for EazyDiner. Same deliverable shape as the IDFC FIRST build: token entry, Phase 1 online marketplace, later phases dimmed.

## Open it

Start with **`EazyDiner_Host_Frames.html`** — three EazyDiner screens with the one element this programme adds on each. Tap the highlighted element and `EazyDiner_Shop_and_Earn_App.html` opens with that member already identified. "Back to EazyDiner app" in the hub's profile returns to the frames. Keep both files in the same folder.

Pick who you are presenting as at the top of the frames page (member, Prime, first-timer). Inside the hub, keys 1–6 switch member, or use "Demo · switch member" at the bottom of the profile.

## Decisions baked into this build

- **The currency is EazyPoints**, EazyDiner's published name. "EazyCoins" is not used anywhere on their site. If the programme wants its own coin, that is a change to `banks/eazydiner/bank.js`, not to the engine.
- **₹1 a point is a placeholder.** EazyDiner publishes no rupee value; points convert to ₹200 / ₹1,000 dining vouchers. The app says so on its "How it works" page. Confirm with EazyDiner before any number is presented as real.
- **Membership fills the card slot.** Two tiers: *EazyDiner member* and *Prime member*. Prime gets 1.5× the shop rate on every brand. That uplift is our proposal, not an EazyDiner term. The Prime note (25–50% off, 2X points on bookings) is quoted from eazydiner.com; the member tier has no note.
- **One balance.** Shop points go into the same EazyPoints balance the customer pays the bill with. The wallet frame shows shop orders in the same activity list as bookings. No second number anywhere.
- **Nothing in-store, nothing at restaurants.** This is the online brand marketplace only. In-store, travel, bills and gift cards are shown dimmed as later phases. Restaurant offers belong to item 3 below.
- **Brand rates are demo values.** The real ones stay in `_shared/Stores.xlsx`.
- **Palette and marks are placeholders** (teal family, drawn glyph). Swap for EazyDiner's brand guide before the room.

Verified facts and the sources behind them: `_shared/EAZYDINER_FACTS.md`.

## What changed in the engine

The engine gained a membership mode, used only when `BANK.member` is set: card wording becomes membership wording ("pay however you like", "added to your EazyDiner account"), the card chip drops the ···· 1234, and a tier can carry `mult` to scale base rates. Bank builds are unaffected (`BANK.member` unset). Two small additions for host frames: the app reads `#u=<member>&from=<entry>` at boot as the demo stand-in for a signed token, and shows a one-line context strip from `BANK.fromNotes[from]`. `leakwords.py` now lists EazyDiner's words so no bank build can ship them. Added 25 Nov 2026: `balTo()` in `src_script.js`. In membership mode the four "Points are added to …" lines say "your EazyPoints balance" (or `BANK.member.balance` if set) instead of naming a programme balance. Bank builds keep "your <product> balance" unchanged; the axis, sbi and idfc builds have not been re-run since this change.

Sweep: zero page errors across all six members. The sweep script reports 10 "page.evaluate" failures on the travel-checkout and post-sheet-order steps — identical to the IDFC FIRST build, because those journeys are dimmed in phased builds and the script still drives them.

## The other two EazyDiner items (not built here)

**2 · EazyDiner as a CashKaro partner.** Standard store listing on CashKaro at ~2% cashback on bookings/PayEazy. Needs: EazyDiner affiliate tracking (postback or pixel on confirmed booking), whether cashback applies to Prime purchases, cancellation handling. Nothing custom to build; it is a store onboarding.

**3 · EazyDiner offers inside the Great.cards Android app.** EazyDiner exposes an offers API. In the app: search restaurants nearby, show the best EazyDiner offer alongside bank offers matched to the user's cards. Needs: API access and terms, location permission flow, the card-to-bank-offer match from the existing Great.cards data, and attribution for bookings that start in our app. This is where restaurant-level content lives; keep it out of item 1.
