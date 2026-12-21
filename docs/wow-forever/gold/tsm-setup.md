# TSM setup

How I set up TradeSkillMaster (TSM) and Auctionator for WoW Forever, step by step. TSM is the brain (prices, groups, rules); Auctionator is the comfortable window for single items. Why this split: see [Auction house and gold](../setup/features/auction).

Installed: TradeSkillMaster v4.15.14 and TradeSkillMaster_AppHelper v4.15.1, both with a WoW Forever `.toc`. Checked on December 19, 2026.

::: warning One press per auction
The game needs a button press for every auction posted, bought or cancelled. TSM and Auctionator take away every other step, but never that one. Scripts that press for me are not allowed.
:::

## How TSM thinks

| Term | Meaning |
| :--- | :--- |
| Group | A folder of items, for example `Sell/AH/Herbs`. An item sits in one group at a time per profile. |
| Operation | A set of rules, for example "post herbs between this minimum and maximum price". |
| Operation on a group | Which rules apply to the items in that group. A group with no auctioning operation is never posted. |
| Price string | A small formula for a price, for example `max(150% vendorsell, 110% dbmarket)`. |
| Price source | A price TSM knows, for example `dbmarket` (market value on my realm) or `vendorsell` (what a vendor pays). |

## Price sources I use

| Source | Meaning | From |
| :--- | :--- | :--- |
| `dbmarket` | Market value on Normal-Horde, my auction house | TSM desktop app |
| `dbregionmarketavg` | Average market value across Forever-EU | TSM desktop app |
| `dbregionsaleavg` | Average price items really sold for across Forever-EU | TSM desktop app |
| `dbminbuyout` | Lowest price at the last app scan | TSM desktop app |
| `vendorsell` | What a vendor pays | The game |
| `AtrValue` | Auctionator's last scan | Auctionator |

`first(dbmarket, dbregionmarketavg)` takes the realm value and falls back to the region value when the realm has no data yet; useful on a new ruleset with thin markets.

## Part 1: the desktop app

The app already delivers data: on December 19, 2026 the App Helper held region data for Forever-EU and realm data for Normal-Horde.

- [ ] Open the TSM desktop app and check that it shows WoW Forever, region EU, realm Normal, faction Horde
- [ ] Set the app to start with Windows and to stay in the tray
- [ ] Keep the app running while I play; it updates the data and backs up my TSM settings
- [ ] In game, type `/tsm` and check under Settings, then Price Sources, that the `db…` sources have values

## Part 2: one profile on every character

Today only Courteney uses the profile `Personal`; every other character uses `Default`. Following the naming rule, everyone goes to `Personal`.

- [ ] On every character: `/tsm`, Settings, General, Profiles, choose `Personal`
- [ ] New characters (Spark, Pray, Kevin, Aura, Stephen, Mace, Henry, Grim): the same at first login
- [ ] Delete the profile `Default` only when no character uses it any more

Groups and operations belong to the profile, so all characters then share the same lists.

## Part 3: general settings

| Place in `/tsm` Settings | Setting | Value | Why |
| :--- | :--- | :--- | :--- |
| Tooltip | Show TSM lines | On | One block of prices in every tooltip |
| Tooltip | Lines | Vendor sell, min buyout, `dbmarket`, `dbregionmarketavg`, `dbregionsaleavg`, region sale rate, region daily sold | Realm price, region price, real sale price and how fast it sells |
| Tooltip | Disenchant value | On | Informative: shows what an item's enchanting materials are worth |
| Tooltip | Operation lines | On for Auctioning and Mailing | The tooltip shows whether an item is kept, mailed or sold |
| Auctioning | Confirm complete sound | A short sound | I hear when a post or cancel scan is done |
| Mailing | Resend delay | 1 minute | Unsent items are retried |

In Auctionator and Naowh Forever, the price lines in tooltips go off, so there is one price block.

### The tooltip I want

Checked on a screenshot of December 20, 2026 (Ring of Saviors). Every price line comes from TSM; the rest is not a price.

| Block in the tooltip today | From | Action |
| :--- | :--- | :--- |
| GearQuest: rank per spec | GearQuest Forever | Goes with the addon |
| Item ID | Naowh Forever (Item ID on tooltips) | Stays; not a price |
| Market Price "… each, 16m ago" | Naowh QoL: Auction Prices, from its own last scan | Off (Auction Prices tooltip) |
| TSM General Info and TSM AuctionDB | TradeSkillMaster | Stays: the only prices |
| The Market: "Over 7 days", Disenchant | Naowh Forever: The Market | Goes with The Market |
| "Drop chance", "Right-click: menu" | Naowh Dungeon Journal (only on its loot rows) | Stays; not a price |

TSM lines to keep: Vendor Sell Price, Min Buyout, Market Value, Region Market Value Avg, Region Sale Avg, Region Sale Rate and Region Avg Daily Sold (the last two show how fast an item really sells). Disenchant Value stays on: informative. Grim can only disenchant what is in his own bags; soulbound gear cannot be mailed or traded to him, so for my other characters the value only counts for gear that is not bound yet (Binds when equipped), which I can mail to Grim.

## Part 4: the groups

| Group | For | Operation |
| :--- | :--- | :--- |
| `Keep` | Never sell, never mail: gear sets, items a later guide step needs, Courteney's resto, bear and cat gear | Vendoring "Keep" (selling off) |
| `Mail/Cloth to Laura` | Every cloth (Laura is the tailor) | Mailing "To Laura" |
| `Mail/Leather to Shania` | Leather Shania needs for leatherworking | Mailing "To Shania" |
| `Mail/Ore to Flip` | Ore and bars for Flip's blacksmithing | Mailing "To Flip" |
| `Sell/AH/Herbs` | Herbs I do not need | Auctioning "Materials", Mailing "To Courteney" |
| `Sell/AH/Leather` | Leather and hides beyond what Shania needs | Auctioning "Materials", Mailing "To Courteney" |
| `Sell/AH/Cooking` | Meat and fish, for example Mystery Meat when it sells above vendor price | Auctioning "Materials", Mailing "To Courteney" |
| `Sell/AH/Black Market 5g`, `20g`, `50g` | Materials Mister Graphed also sells | Auctioning "Black Market 5g" and so on, Mailing "To Courteney" |
| `Sell/Vendor` | Items worth more at a vendor | Vendoring "Sell" |

The cloth, leather and ore groups follow my professions plan; Shania and Laura have not chosen their second profession yet, so those two groups wait for that choice.

### Filling a group

- [ ] `/tsm`, Groups, select the group
- [ ] Right side, tab "Ungrouped items": search by name, select, then "Add"
- [ ] Or with the item in my bags: the same tab lists my bag items first
- [ ] An item added to a new group leaves its old group by itself

I add items by name in game rather than by item number, so only WoW Forever's own item data is used.

## Part 5: the operations

### Auctioning "Materials"

| Field | Value | Meaning |
| :--- | :--- | :--- |
| Minimum price | `max(150% vendorsell, 70% first(dbmarket, dbregionmarketavg))` | Never below 70% of market value, never near vendor price |
| Normal price | `max(150% vendorsell, 110% first(dbmarket, dbregionmarketavg))` | Price when nobody is cheaper |
| Maximum price | `max(150% vendorsell, 250% first(dbmarket, dbregionmarketavg))` | Cap, so I never ask an absurd price |
| When below minimum | Do not post | I keep the items rather than dump them |
| When above maximum | Post at maximum | – |
| Undercut | 1 copper | – |
| Duration | 24 hours | – |
| Post cap | 5 | At most five auctions per item at once |
| Keep quantity | 0 | Items to keep go to the `Keep` group |
| Cancel undercut auctions | On | Cancel scan cancels them; the next post scan reposts |
| Cancel to repost higher | On, threshold 1 gold | – |

Post cap and stack size are checked at the first post: if WoW Forever posts stackable goods as one listing, only the post cap and quantity count.

### Auctioning "Black Market 5g", "20g", "50g"

A copy of "Materials" with one change: the maximum price is the Black Market price minus a little, because nobody pays more than Mister Graphed asks.

| Operation | Maximum price |
| :--- | :--- |
| Black Market 5g | `min(4g 90s, 250% first(dbmarket, dbregionmarketavg))` |
| Black Market 20g | `min(19g 50s, 250% first(dbmarket, dbregionmarketavg))` |
| Black Market 50g | `min(49g, 250% first(dbmarket, dbregionmarketavg))` |

The items go in once I have read Mister Graphed's list in game.

### Mailing

| Operation | Target | Keep quantity | Restock |
| :--- | :--- | :--- | :--- |
| To Laura | Laura Tesoro | 0 | Off |
| To Shania | Shania Gooris | 0 | Off |
| To Flip | Flip Kowlier | 0 | Off |
| To Courteney | Courteney Ox | 0 | Off |

A group can carry one operation per module, so the `Sell/AH` groups have both an auctioning and a mailing operation: on an alt, the Mailing tab sends them to Courteney; on Courteney, the post scan sells them.

### Vendoring

| Operation | Enable selling | Enable buying |
| :--- | :--- | :--- |
| Keep | Off | Off |
| Sell | On | Off |

Grey junk is not TSM's job: RestedXP sells it at every merchant.

### Sniper

| Field | Value | Meaning |
| :--- | :--- | :--- |
| Maximum price | `vendorsell - 1s` | Show only auctions at least 1 silver below what a vendor pays, so every buy is profit at the vendor |

Two earlier tries went wrong. The default formula showed items at full price, and `80% vendorsell` let everything through for items a vendor does not buy (vendor price 0). With `vendorsell - 1s` an item without vendor price never shows. The "%" column in the sniper is the price against this maximum, not the profit.

### Auctioning "Safe Sell" (in use)

The operation that is actually set up, attached to the group `Sell AH` (60 items from my own sales history, "override parent" on).

| Field | Value |
| :--- | :--- |
| Minimum price | `max(200% vendorsell, 90% first(dbmarket, dbregionmarketavg))` |
| Normal price | `max(250% vendorsell, 120% first(dbmarket, dbregionmarketavg))` |
| Maximum price | `max(300% vendorsell, 200% first(dbmarket, dbregionmarketavg))` |
| When below minimum | Do not post |
| Undercut | 0 copper (TSM refuses 1 copper here) |
| Duration | 8 hours |
| Post cap | 5 |
| Stop after | 3 expired auctions per item |
| Cancel undercut auctions | On; repost higher threshold 1 gold |

The base group `#Default` got the same minimum price and the limit of 3 expired auctions. At the post scan, select only `Sell AH`, not the base group: the base group offers everything in the bags.

## Part 6: scroll-wheel macro

- [ ] `/tsm`, Settings, Macros (Macro Setup)
- [ ] Tick: Auctioning post and cancel, Sniper buy, Mailing
- [ ] Bind: scroll wheel down, no modifier
- [ ] "Create macro"; TSM confirms "Macro created and scroll wheel bound!"

Scrolling down at the auction house then posts the next item. To test: whether the binding takes over camera zoom outside the auction house; if it does, I bind the macro to a free key instead.

## Part 7: Auctionator next to TSM

| Place in Auctionator settings | Setting | Value |
| :--- | :--- | :--- |
| Selling: shortcuts | Post the current item | Space |
| Selling: shortcuts | Skip the current item | Tab |
| Selling | Automatically select the next item in your bag | On |
| Selling | Always show favourite and custom group items | On |
| Selling | Default posting quantity | 0 (everything) |
| Selling | Bag items list shown | On |
| Tooltips | Auction and vendor prices | Off (TSM shows them) |

- [ ] Hide every item of `Keep` and `Mail/…` in the Auctionator bag view (right-click, Hide), so they cannot be posted by accident
- [ ] Make a custom group `Sell` with the same items as `Sell/AH`, for when I post from Auctionator
- [ ] In the TSM window, "WoW UI" switches to the default auction window with Auctionator's tabs; the TSM button there switches back

## Part 8: my auction house round

A round takes about five minutes, at a mailbox and the auction house.

1. **Mailbox:** TSM Mailing tab, "Open all"; then "Send" per mail group. Cloth goes to Laura, leather to Shania, ore to Flip.
2. **Auction house, cancel:** TSM Auctioning tab, select `Sell`, "Run Cancel Scan", scroll until done.
3. **Auction house, post:** "Run Post Scan" on `Sell`, scroll until done. Items below their minimum price stay in my bags.
4. **Single items:** "WoW UI", Auctionator Selling tab, Space per item.
5. **Merchant:** RestedXP sells junk; TSM "Sell Groups" sells `Sell/Vendor`.

## Safety checks

| Check | When |
| :--- | :--- |
| A Temporary Economy Hold is active | Do not post or buy; prices are not reliable |
| The first post scan of a new operation | Post one item, check the price in the tooltip, then the rest |
| `dbmarket` is empty for an item | `first(…)` falls back to the region value; if that is empty too, TSM does not post |
| Accounting | Weekly in `/tsm`, Ledger: what sold, for how much, what expired |

## Choices

| Choice | Decision |
| :--- | :--- |
| Who posts | Courteney, for now; alts mail what they sell to her |
| Mystery Meat | Auction house or vendor, depending on `dbmarket` against `vendorsell` |

## In use since December 21, 2026

Names describe the role, never the character: when a new character takes over a profession, I only change the target character in its `Send to …` mailing operation (TSM, Operations, Mailing). Renamed on December 21, 2026; the old names are in brackets.

| Group | Items | Operations |
| :--- | :--- | :--- |
| `Keep (Never Sell)` (`Keep`) | 8 items: Skinning Knife and every fishing pole | Auctioning and Vendoring overridden with nothing, no mailing: never posted, never sold, never mailed |
| `Prof` | Parent of the five profession groups; no items of its own | One tick at the mailbox selects all five |
| `Prof > Alchemy` (`Pray Alchemy`) | Herbs and vials | Mailing `Send to Alchemist` (Pray Romano); Auctioning and Vendoring overridden with nothing |
| `Prof > Blacksmithing` (`Flip Mining`) | Ore, bars, stones, grinding stones, flux | Mailing `Send to Blacksmith` (Flip Kowlier); Auctioning and Vendoring overridden with nothing |
| `Prof > Enchanting` (`Grim Enchanting`) | 24 dusts, essences, shards, Nexus Crystal | Mailing `Send to Enchanter` (Grim Burton); Auctioning and Vendoring overridden with nothing |
| `Prof > Leatherworking` (`Shania Leather`) | 21 leathers, cured hides, salts, scales | Mailing `Send to Leatherworker` (Shania Gooris); Auctioning and Vendoring overridden with nothing |
| `Prof > Tailoring` (`Laura Tailoring`) | 31 items, imported by item ID and checked by name in game: Linen, Wool, Silk, Mageweave, Runecloth, Felcloth, Mooncloth; their bolts; Coarse, Fine, Silken, Heavy Silken and Rune Thread; all dyes; Bleach; Spider's Silk, Thick Spider's Silk, Shadow Silk, Ironweb Spider Silk | Mailing `Send to Tailor` (Laura Tesoro); Auctioning and Vendoring overridden with nothing, so cloth is never posted or sold |
| `Sell` | Parent of ten categories; no items of its own. Every category inherits `#Default` and `Vendor When Cheap` and keeps nothing back | One tick sells everything; tick a single category to sell only that, at the auction house or the vendor |
| `Sell > Consumables` | 292: potions, elixirs, flasks, scrolls, bandages, stones, oils, poisons, Juju, armor kits, fishing lures | |
| `Sell > Food` | 173: vendor food and water, everything Cooking makes, buff food, drinks and rum | |
| `Sell > Leather and Hides` | 15: leathers, hides, scales, salt that sold well before (not mailed to the leatherworker) | |
| `Sell > Herbs` | 2: Ghost Mushroom, Blindweed | |
| `Sell > Metal and Stone` | 3: Mithril Ore, Heavy Stone, Solid Stone | |
| `Sell > Elemental` | 4: Elemental Earth, Fire, Air, Heart of Fire | |
| `Sell > Gems` | 5: Moss Agate, Citrine, Blue, Black and Iridescent Pearl | |
| `Sell > Meat and Fish` | 11: raw meat, eggs, clam and fish for cooking | |
| `Sell > Reagents and Tools` | 42: class reagents, arrows and bullets, Light Feather, Small Flame Sac, Gyrochronatom, mining pick, blacksmith hammer, enchanting rods, spanner | |
| `Sell > Quest Drops` | 7: Power Crystals, Un'Goro Soil, Vibrant Plume, Soft Bushy Tail, Torn Bear Pelt | |
| Base Group (everything else) | Ungrouped items | Auctioning `#Default` (same prices as `Post at Market`), Vendoring `Vendor When Cheap`. Works as the category "everything else": gear, recipes and any item not in a list |

| Operation | Old name | Module |
| :--- | :--- | :--- |
| `Post at Market` | `Safe Sell` | Auctioning; attached to nothing since `Sell > Proven Sellers` was split into categories, same prices as `#Default` |
| `#Default` | – (TSM's own default, cannot be renamed) | Every module |
| `Send to Alchemist`, `Send to Blacksmith`, `Send to Enchanter`, `Send to Leatherworker`, `Send to Tailor` | `To Pray`, `To Flip`, `To Grim`, `To Shania`, `To Laura` | Mailing |
| `Send to Main` | `To Courteney` (not attached to a group) | Mailing |
| `Vendor When Cheap` | `Vendor Cheap` | Vendoring |

Vendoring `Vendor When Cheap`: market value `first(dbmarket, dbregionmarketavg)`, sell when it is below `120% vendorsell` (min number of expires 0: with 20 nothing was ever sold); never soulbound items; buying off. Dry run: Ctrl+click "Sell Groups" at a vendor prints "Would sell …" lines in the General chat tab without selling. Use only "Sell Groups" in the vendor window: "Sell Trash", "Sell BoEs" and "Sell All" ignore the groups.

Profession plan: Laura Tailoring, Shania Leatherworking, Flip Mining + Blacksmithing (drops Skinning), Pray Romano Herbalism + Alchemy, Grim Burton Enchanting.

Routine on every character, with full bags:

1. **Mailbox:** TSM Mailing tab, tick `Prof`, send. Every profession character gets its materials; on the crafter itself the group stays in the bags.
2. **Auction house:** TSM Auctioning, tick `Base Group` and `Sell`, Run Post Scan, scroll through. `Keep` and the profession groups are never offered; items below their minimum price are skipped. To keep food or potions for myself, I untick that category for the round. At the vendor the same: TSM Vendoring, tick `Sell` or single categories, "Sell Groups".
3. **Vendor:** TSM Vendoring, "Sell Groups" (Ctrl+click first for a dry run). Only items worth less than 120% of their vendor price on the AH go; soulbound items, so all gear in my equipment sets, never.

TSM groups are fixed item lists, not filters by item type: a new kind of item lands in the Base Group until I drag it into a category (TSM, Groups, the ungrouped list shows my bag items first).

What still needs me: soulbound gear that is in no equipment set (TSM never sells soulbound items), and recipes, patterns and plans, which the Base Group posts unless I move them to `Keep (Never Sell)`.

### How `Keep (Never Sell)` and the `Sell` categories came about

First built as one `Keep` group of 511 items; the same day split up, because I usually sell food and consumables too (no buffer kept back, my choice), and `Keep` shrank to what I hold on to: the Skinning Knife and fishing poles. `Sell > Proven Sellers` (60 items from my sales history) was split into the categories by item type. Built on December 21, 2026 from the game data in my addons: ForeverBuffed's consumables list (flasks, elixirs, food, drinks, weapon buffs, scrolls, protection potions), every item made by First Aid, Cooking and Alchemy in Naowh Forever's recipe data, plus vendor food and water, class reagents, arrows and bullets, and profession tools. Left out on purpose, so they stay sellable: transmuted bars (Gold, Truesilver, Arcanite), elemental essences, Living Essence, Essence of Undeath, Blackmouth Oil, Fire Oil, Stonescale Oil, Ghost Dye, Goblin Rocket Fuel and the Alchemist's Stone. Items that were already in another group stayed there ("move already grouped items" off).

To move an item between these groups: drag it in TSM, Groups.

### `#Default` posting prices

Until December 21, 2026 the normal and maximum price of `#Default` were TSM's defaults: `max(2*avg(crafting,dbmarket,dbregionmarketavg),12*vendorsell)` and `max(5*avg(…),30*vendorsell)`. For cheap green gear that meant 12 times the vendor price, about ten times the market value (Wolf Rider's Boots of the Beast: 6g 52s against a market of 59s). Now they match `Post at Market` (then called `Safe Sell`): normal `max(250% vendorsell, 120% first(dbmarket, dbregionmarketavg))`, maximum `max(300% vendorsell, 200% first(dbmarket, dbregionmarketavg))`.

When the profession groups were imported, items already in `Sell AH` stayed there ("move already grouped items" off); they are now in the `Sell` categories: 20 items such as Light, Medium, Heavy and Thick Leather, hides, Heavy Stone, Mithril Ore, Blindweed and Ghost Mushroom. Drag one to a profession group in TSM to mail it instead.
