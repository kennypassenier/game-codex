# TSM setup

TradeSkillMaster v4.15.14 is installed with TradeSkillMaster_AppHelper v4.15.1. Without the TSM desktop app, TSM only knows the prices from my own scans.

## Steps

- [ ] Install the TSM desktop app and sign in with a free TSM account
- [ ] Add the WoW Forever region (EU), the Normal ruleset and my faction in the app
- [ ] In game, run `/tsm sources` and note which price sources are available
- [ ] Pick a bank character that stays at the auction house
- [ ] Import the groups and operations below

## Starting price rules

Starting points, tuned once there is price data for my faction.

| Operation | Field | Price string | Meaning |
| :--- | :--- | :--- | :--- |
| Auctioning | Minimum | `max(110% vendorsell, 60% dbmarket)` | Never below vendor price or 60% of market value |
| Auctioning | Normal | `max(110% vendorsell, 100% dbmarket)` | Post at market value when nobody undercuts |
| Auctioning | Maximum | `max(110% vendorsell, 200% dbmarket)` | Never above twice the market value |
| Sniper | Vendor | `vendorsell` | Anything below vendor price is a guaranteed profit |
| Sniper | Deals | `50% dbmarket` | Real bargains only, for items that sell often |

<Badge type="warning" text="Planned" /> Groups per profession and import strings.
