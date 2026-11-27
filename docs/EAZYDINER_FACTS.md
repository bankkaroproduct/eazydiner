# EazyDiner — verified fact base

Checked 3 Nov 2026 against EazyDiner's own pages. Anything not listed here is unverified; the mock carries it as a placeholder and says so.

## Currency

- The loyalty currency is called **EazyPoints** (not "EazyCoins" — that word does not appear on EazyDiner's site).
  Source: https://www.eazydiner.com/redemption — "EazyPoints are loyalty points that are credited to your EazyDiner account that can be redeemed for meals and hotel stays, in accordance with our Redemption Policy."
- **No rupee value per EazyPoint is published.** The mock uses ₹1 per point as an illustrative placeholder, flagged in `BANK.valueNote`. Confirm with EazyDiner before any number is shown as real.
- Redeemed for dining vouchers "worth INR 200 and INR 1000", usable on delivery/takeaway orders or a PayEazy transaction in the app. Hotel redemptions are Prime-only.
- Not convertible to cash ("Can I change my EazyPoints to cash?" → "EazyPoints can be redeemed for dining vouchers").
- Redemption frequency: "You can redeem EazyPoints once every six months."
- Expiry: "EazyPoints will expire if the diner does not dine through EazyDiner for more than 06 months (including EazySave/prepaid deals)".

## Prime membership

Source: https://www.eazydiner.com/food-trends/what-is-eazydiner-prime-and-how-does-it-work (27 Jun 2026)

- Plans "starting at ₹245 for 1 month and ₹695 for 3 months. The annual plan costs ₹2,495".
- "guaranteed 25%-50% OFF at 2,000+ top-rated restaurants across 150+ cities in India".
- "2X EazyPoints on every booking" for Prime. The same article's quick answer says 2X is an *annual* member benefit — the two statements disagree on quarterly members. The mock shows Prime at a higher shop rate than regular members as a programme design choice, not as a quoted term.
- Welcome bonus: "500 EazyPoints on a quarterly membership or 2,000 EazyPoints on an annual membership". The redemption page says only "Up to 2000 EazyPoints".
- Non-Prime earn rate: not stated anywhere read.

## Bank-linked programmes (different thing, do not mix)

- IndusInd's EazyDiner credit card has its own "reward points redeemed via PayEazy against your restaurant bill" (https://www.indusind.bank.in/in/en/personal/tnc-eazyDiner-rewards.html). The conversion rate could not be read from the page body. That card programme is item 3's territory, not this mock.

## Decisions taken in the mock (not facts)

- Shop earn rates per brand are demo values (same rule as every bank build; real rates stay in `_shared/Stores.xlsx`).
- "Prime member" and "EazyDiner member" fill the engine's card slot. Prime shows a higher rate on store cards. No tier earns a quoted figure.
- Palette is a placeholder built from EazyDiner's app colours as seen on its site; swap for the brand guide before anything is shown to EazyDiner.
