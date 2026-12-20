# Auction house and gold

Everything about buying, selling, pricing, mailing and vendoring. Three addons cover the auction house: TradeSkillMaster (TSM), Auctionator and Naowh Forever: The Market. This area is part of the gold plan, so the setup steps live in [TSM setup](../../gold/tsm-setup).

## What each addon can do

Read from each addon's own code and settings on December 19, 2026.

| Addon | Strong at | Weak at |
| :--- | :--- | :--- |
| TradeSkillMaster | Price data from the TSM desktop app, groups and operations, post and cancel scans with minimum and maximum prices, mailing rules, vendoring rules, accounting | Interface takes getting used to |
| Auctionator | Clean selling tab with a bag view, favourites and custom groups, hidden items, keyboard and mouse shortcuts, undercut scan | Posts at the lowest current price minus an undercut; it has no minimum or maximum price of its own |
| Naowh Forever: The Market | Post with keys, undercut settings, sniper with watch list and vendor flips, shopping, restock, resale, ledger, crates and writs | Its prices come from Naowh QoL: Auction Prices, which can also read TSM or Auctionator prices ("TSM Prices" and "Auctionator Prices" options, both off today) |

### What links them

| Link | Works | Meaning |
| :--- | :--- | :--- |
| Auctionator prices inside TSM | Yes: price source `AtrValue` | TSM can use Auctionator's last scan in any price string |
| TSM prices inside Auctionator | No | Auctionator does not read TSM prices; I see them only in the TSM lines of the item tooltip |
| Switch between the TSM and default auction window | Yes: the "WoW UI" button in the TSM window | Auctionator's tabs live in the default window, so both stay reachable |
| Naowh with TSM or Auctionator | Yes, through Naowh QoL: Auction Prices | With "TSM Prices" on and "Prices From" set to TSM (already set), Naowh's tooltips, The Market and the profession window use TSM's prices |

## Current state

| Item | Value |
| :--- | :--- |
| TSM desktop app data | Arrives: region data for Forever-EU and realm data for Normal-Horde, last download December 19, 2026 |
| TSM profiles | `Personal` exists, but only Courteney uses it; every other character is on `Default` |
| TSM groups | None yet; only the default operations exist |
| TSM vendoring ignore list | Empty |
| Auctionator | Only the Favourites group; hidden items list exists |
| Junk to vendor | RestedXP sells junk automatically (`autoSellJunk` on) |

## Who does what

| Function | TSM | Auctionator | Naowh Market | Owner |
| :--- | :--- | :--- | :--- | :--- |
| Price data | Desktop app: market value per realm and region | Own scans | Own scans | TSM |
| Prices in tooltips | Yes | Yes | Yes (and bag worth) | TSM; the others off to avoid three sets of lines |
| Sell a selection in one run | Post scan over groups, one press per auction | Selling tab: post shortcut plus "automatically select the next item" | Post with keys | TSM for trade goods; Auctionator for one-off items |
| Price floor and ceiling | Minimum and maximum price per operation | None (warns on low or below-vendor prices) | Undercut and "ask before a bad post" | TSM |
| Never sell (blacklist) | Group without an auctioning operation, vendoring "Enable selling" off | Hide item | Ignore list, protected items | TSM, mirrored with Auctionator's Hide |
| Always sell (whitelist) | Groups with an auctioning or vendoring operation | Favourites and custom groups | Sell list | TSM; same items in an Auctionator custom group |
| Mail items to another character | Mailing operations (for example all cloth to Laura) | – | Mail groups | TSM |
| Cancel undercut auctions | Cancel scan | Undercut scan, cancel shortcut | Cancel next undercut auction | TSM |
| Sniper and deals | Sniper with price strings | – | Sniper, watch list, vendor flips | TSM |
| Accounting and gold log | Yes, already recording | Posting history | Ledger, record gold | TSM |
| Junk to vendor | Vendoring: Sell Trash, Sell Groups | – | Restock: sell junk | RestedXP (decided) |
| Craft costs and profit | Crafting with price strings | Reagent costs and profit in the crafting window | Craft costs, best way to sell | TSM; Auctionator's crafting lines as a backup |

## Exception to the overlap rule

Naowh Forever normally wins overlap. The auction house is an exception, because the gold plan depends on price floors and on the TSM data:

1. **TSM is the brain:** prices, groups, operations, mailing, vendoring rules and accounting.
2. **Auctionator is the comfortable window** for browsing, buying and selling single items that are in no group.
3. **Naowh Market goes off,** so there are no three posting engines, three tooltip blocks and three ledgers. Naowh QoL: Auction Prices stays, with "TSM Prices" on and its tooltip lines off, so Naowh's profession window shows TSM's prices.

Status: <Badge type="tip" text="Decided" /> on December 19, 2026.

## Selling without pressing "Sell" per item

The game needs one button press per auction posted, bought or cancelled; no addon can post a whole list with one click. What the addons can do is take every other step away:

| Method | What I do | What the addon does |
| :--- | :--- | :--- |
| TSM post scan | Select groups, press "Run Post Scan", then press the post key until the list is done | Picks every item from the selected groups in my bags, works out the price from the operation, skips items below the minimum price |
| TSM scroll-wheel macro | Scroll the mouse wheel instead of pressing "Post" | Macro Setup creates the macro and binds it |
| Auctionator selling tab | Open a custom group, press the post shortcut per item | Fills in the price from the last scan and jumps to the next item |

## Blacklist and whitelist design

| List | TSM group | TSM operations | Auctionator | Example items |
| :--- | :--- | :--- | :--- | :--- |
| Never sell: keep | `Keep` | None for auctioning; vendoring with "Enable selling" off | Hidden | Gear sets, quest items for later, Courteney's resto, bear and cat gear |
| Never sell: mail to Laura | `Mail/Cloth to Laura` | Mailing to Laura Tesoro | Hidden | Every cloth |
| Never sell: mail to other alts | `Mail/<item> to <alt>` | Mailing to that alt | Hidden | Leather to Shania, ore and bars to Flip |
| Always sell: auction house | `Sell/AH/<category>` | Auctioning | Custom group `Sell` | Herbs, leather surplus, Mystery Meat (if it sells above vendor) |
| Always sell: vendor | `Sell/Vendor` | Vendoring with "Enable selling" on | – | Items that sell better at a vendor |

TSM keeps an item in one group at a time, so an item is either kept, mailed or sold, never two of those at once.

## Decisions

| Decision | Status |
| :--- | :--- |
| Junk goes to the vendor through RestedXP: it sells grey items except those on its own exceptions list, plus items I mark as junk with a right-click (per character) | Decided |
| Naowh Restock "sell junk" goes off | Decided |
| TSM brain, Auctionator window, Naowh Market off | Decided |
| Courteney posts on the auction house | Decided for now |
| Every character on the TSM profile `Personal` | Follows the naming rule |
