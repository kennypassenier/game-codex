# TSM setup

How I set up TradeSkillMaster (TSM) and Auctionator for WoW Forever, step by step. TSM is the brain (prices, groups, rules); Auctionator is the comfortable window for single items. Why this split: see [Auction house and gold](../setup/features/auction).

Installed: TradeSkillMaster v4.15.14 and TradeSkillMaster_AppHelper v4.15.1, both with a WoW Forever `.toc`. Checked on December 19, 2026.

::: warning One press per auction
The game needs a button press for every auction posted, bought or cancelled. TSM and Auctionator take away every other step, but never that one. Scripts that press for me are not allowed.
:::

## How TSM thinks

| Term | Meaning |
| :--- | :--- |
| Group | A folder of items, for example `Sell > Herbs`. An item sits in one group at a time per profile. |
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

Every character uses the TSM profile `Personal`, so all share the same groups and operations. A new character picks it once at the first login: `/tsm`, Settings, Profiles.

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
| Gear Router: best characters | [Gear Router](../setup/gearrouter) (own addon) | Stays; not a price |
| Item ID | Naowh Forever (Item ID on tooltips) | Stays; not a price |
| Market Price "… each, 16m ago" | Naowh QoL: Auction Prices, from its own last scan | Off (Auction Prices tooltip) |
| TSM General Info and TSM AuctionDB | TradeSkillMaster | Stays: the only prices |
| The Market: "Over 7 days", Disenchant | Naowh Forever: The Market | Goes with The Market |
| "Drop chance", "Right-click: menu" | Naowh Dungeon Journal (only on its loot rows) | Stays; not a price |

TSM lines to keep: Vendor Sell Price, Min Buyout, Market Value, Region Market Value Avg, Region Sale Avg, Region Sale Rate and Region Avg Daily Sold (the last two show how fast an item really sells). Disenchant Value stays on: informative. Grim can only disenchant what is in his own bags; soulbound gear cannot be mailed or traded to him, so for my other characters the value only counts for gear that is not bound yet (Binds when equipped), which I can mail to Grim.

## Part 4: the groups

The groups and operations in use, with the daily routine, are under [In use](#in-use-since-december-21-2026).

### Filling a group

- [ ] `/tsm`, Groups, select the group
- [ ] Right side, tab "Ungrouped items": search by name, select, then "Add"
- [ ] Or with the item in my bags: the same tab lists my bag items first
- [ ] An item added to a new group leaves its old group by itself

I add items by name in game rather than by item number, so only WoW Forever's own item data is used.

## Part 5: the sniper

| Field | Value | Meaning |
| :--- | :--- | :--- |
| Maximum price | `vendorsell - 1s` | Show only auctions at least 1 silver below what a vendor pays, so every buy is profit at the vendor |

Two earlier tries went wrong. The default formula showed items at full price, and `80% vendorsell` let everything through for items a vendor does not buy (vendor price 0). With `vendorsell - 1s` an item without vendor price never shows. The "%" column in the sniper is the price against this maximum, not the profit.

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

- [ ] Hide every item of `Keep (Never Sell)` and `Prof` in the Auctionator bag view (right-click, Hide), so they cannot be posted by accident
- [ ] Make a custom group `Sell` with the items I sell most, for when I post from Auctionator
- [ ] In the TSM window, "WoW UI" switches to the default auction window with Auctionator's tabs; the TSM button there switches back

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
| Who posts | Every character posts its own |
| Mystery Meat | Auction house or vendor, depending on `dbmarket` against `vendorsell` |

## In use since December 21, 2026

Names describe the role, never the character: when a new character takes over a profession, I only change the target character in its `Send to …` mailing operation (TSM, Operations, Mailing). Renamed on December 21, 2026; the old names are in brackets.

| Group | Items | Operations |
| :--- | :--- | :--- |
| `Keep (Never Sell)` (`Keep`) | 10 items: Skinning Knife, every fishing pole, Waylaid Crate: Expert Ore, Scum Covered Bag | Auctioning and Vendoring overridden with nothing, no mailing: never posted, never sold, never mailed |
| `Prof` | Parent of six material groups (269 materials) and six recipe groups (786 recipes), all at the same level; no items of its own | One tick at the mailbox selects all twelve. Every group inherits `#Default` and `Vendor When Cheap`, so what I do not mail can still go to the auction house or the vendor |
| `Prof > Alchemy` (`Pray Alchemy`) | Herbs and vials | Mailing `Send to Alchemist` (Pray Romano) |
| `Prof > Blacksmithing` (`Flip Mining`) | Ores, iron and later bars, Heavy, Solid and Dense Stone, Power Crystals (not yellow), flux | Mailing `Send to Blacksmith` (Flip Kowlier) |
| `Prof > Enchanting` (`Grim Enchanting`) | Dusts, essences, shards, Nexus Crystal | Mailing `Send to Enchanter` (Grim Burton) |
| `Prof > Engineering` | Parts, powders, gears; since January 2, 2027 also Copper, Bronze and Silver Bar, Coarse Stone, Tigerseye and Heavy Leather, which only the engineer still needs | Mailing `Send to Engineer` (Spark Twain) |
| `Prof > Leatherworking` (`Shania Leather`) | Thick and Rugged Leather, scales, salts and other leatherworking materials | Mailing `Send to Leatherworker` (Shania Gooris) |
| `Prof > Tailoring` (`Laura Tailoring`) | Silk, Mageweave, Runecloth, Felcloth, Mooncloth; all bolts; Fine, Silken, Heavy Silken and Rune Thread; all dyes; Bleach; Ironweb Spider Silk | Mailing `Send to Tailor` (Laura Tesoro) |
| `Prof > Alchemy Recipes`, and one beside each of the other five material groups | Every recipe that can be mailed, see [Recipes go to their crafter](#recipes-go-to-their-crafter) | Its own mailing rule, the same `Send to …` as the material group beside it |
| `Sell` | Parent of ten categories; no items of its own. Every category inherits `#Default` and `Vendor When Cheap` and keeps nothing back | One tick sells everything; tick a single category to sell only that, at the auction house or the vendor |
| `Sell > Consumables` | 292: potions, elixirs, flasks, scrolls, bandages, stones, oils, poisons, Juju, armor kits, fishing lures | |
| `Sell > Food` | 173: vendor food and water, everything Cooking makes, buff food, drinks and rum | |
| `Sell > Leather and Hides` | 19: Light and Medium Leather, Thick Hide, Rugged Hide, the smaller hides, Pristine leathers, special leathers, Thick Armor Kit | |
| `Sell > Herbs` | 6: Liferoot, Fadeleaf, Wintersbite, Stranglekelp, Khadgar's Whisker, Wildvine | |
| `Sell > Metal and Stone` | 6: Rough Stone, Rough and Coarse Grinding Stone, Gold Ore, Pyrite, Iron Buckle | |
| `Sell > Elemental` | 3: Core of Earth, Globe of Water, Heart of the Wild | |
| `Sell > Gems` | 4: Malachite, Shadowgem, Star Ruby, Yellow Power Crystal | |
| `Sell > Meat and Fish` | 11: raw meat, eggs, clam and fish for cooking | |
| `Sell > Reagents and Tools` | 55: class reagents, arrows and bullets, mining pick, blacksmith hammer, enchanting rods, spanner; since January 2, 2027 also Linen and Wool Cloth, Shadow Silk, Spider's Silk, Thick Spider's Silk, feathers, claws and other odd materials | |
| `Sell > Quest Drops` | 7: Power Crystals, Un'Goro Soil, Vibrant Plume, Soft Bushy Tail, Torn Bear Pelt | |
| Base Group (everything else) | Ungrouped items | Auctioning `#Default`, Vendoring `Vendor When Cheap`. Works as the category "everything else": gear, cooking and first aid recipes, and any item not in a list |

| Operation | Old name | Module |
| :--- | :--- | :--- |
| `#Default` | – (TSM's own default, cannot be renamed) | Every module |
| `Send to Alchemist`, `Send to Blacksmith`, `Send to Enchanter`, `Send to Leatherworker`, `Send to Tailor` | `To Pray`, `To Flip`, `To Grim`, `To Shania`, `To Laura` | Mailing |
| `Send to Engineer` | – (new on December 22, 2026) | Mailing |
| `Send to Main` | `To Courteney` (not attached to a group) | Mailing |
| `Vendor When Cheap` | `Vendor Cheap` | Vendoring |

Vendoring `Vendor When Cheap`, since December 22, 2026:

| Field | Value |
| :--- | :--- |
| Market value | `first(ifgte(itemquality, 2, ifeq(maxstack, 1, 2c, 1c), 1c), 2c)` |
| Maximum market value | `2c` |
| Sell soulbound items | Off |
| Buying | Off |

These are not real prices but a switch: 2c means keep, 1c means sell. A green or better item that does not stack (weapons and armor) is kept, and so is an item of unknown quality. Green or better items that do stack, such as essences, are sold. Everything else in a ticked group is sold. The rule does not look at auction prices, so the auction house always comes before the vendor.

Dry run: Ctrl+click "Sell Groups" at a vendor prints "Would sell …" lines in the General chat tab without selling. Done on December 22, 2026 on the Base Group, `Prof` and `Sell`: white materials were listed, a green two-handed mace was not. Use only "Sell Groups" in the vendor window: "Sell Trash", "Sell BoEs" and "Sell All" ignore the groups.

Profession plan: Laura Tailoring, Shania Leatherworking, Flip Mining + Blacksmithing, Pray Romano Herbalism + Alchemy, Grim Burton Enchanting, Spark Twain Engineering.

Routine on every character, with full bags:

1. **Mailbox:** TSM Mailing tab, tick `Prof`, send. Every profession character gets its materials and recipes; on the crafter itself I leave its own two groups unticked.
2. **Auction house:** TSM Auctioning, tick `Base Group` and `Sell` (and `Prof` for materials I did not mail; on a crafter not its own two groups, because they would be posted), Run Post Scan, scroll through. Everything that brings in at least 110% of its vendor price is offered, which covers the 5% auction house cut. The Base Group also offers green or better gear that is not soulbound; I leave it unticked when I want to sell that by hand. To keep food or potions for myself, I untick that category for the round.
3. **Vendor:** TSM Vendoring, tick the same groups, "Sell Groups" (Ctrl+click first for a dry run). Everything left goes, except green or better weapons and armor, soulbound items and `Keep (Never Sell)`.

TSM groups are fixed item lists, not filters by item type: a new kind of item lands in the Base Group until I drag it into a category (TSM, Groups, the ungrouped list shows my bag items first).

Gear for another character is mailed with [Gear Router](../setup/gearrouter#mailing-gear), beside the TSM mail window, not with a TSM group.

What still needs me: soulbound gear that is in no equipment set (TSM never sells soulbound items), and recipes outside the six crafts (cooking, first aid, fishing), which the Base Group posts.

### Recipes go to their crafter

Every profession has a recipe group beside its material group, so ticking `Prof` at the mailbox also sends each recipe to the character that can learn it. Added on December 30, 2026; moved up to the same level as the material groups on January 2, 2027.

| Group | Recipes | Mailing |
| :--- | ---: | :--- |
| `Alchemy Recipes` | 75 | `Send to Alchemist` |
| `Blacksmithing Recipes` | 121 | `Send to Blacksmith` |
| `Enchanting Recipes` | 69 | `Send to Enchanter` |
| `Engineering Recipes` | 82 | `Send to Engineer` |
| `Leatherworking Recipes` | 245 | `Send to Leatherworker` |
| `Tailoring Recipes` | 194 | `Send to Tailor` |

- **In the list:** recipes that do not bind when picked up, camp blueprints for these crafts included. Read from WoW Forever's own item data (build 1.60.1.71619, through [wago.tools](https://wago.tools/db2/ItemSparse?build=1.60.1.71619)).
- **Not in the list:** soulbound recipes (they cannot be mailed) and cooking, first aid and fishing recipes (no fixed character for them).
- **After a patch:** a new recipe lands in the Base Group until I add it to its recipe group.
- **How to import a list like this:** a TSM import always makes a new top-level group and never carries mailing operations. Import with `group:Recipes` and a subgroup per craft, then drag each subgroup onto `Prof`, tick "Override Parent Operations" under Mailing and add its `Send to …` operation. Delete the empty group afterwards.

### Materials the crafters have enough of

On January 2, 2027, 54 materials left the `Prof` groups for the matching `Sell` category: the crafters hold enough of them to reach skill 300, or the cheapest route to 300 does not use them. [Professional Help](../setup/own-addons#professional-help) shows per material whether a crafter still needs it.

::: warning On a crafter
Groups hold for every character, so these categories also sell what a crafter keeps for itself. On Spark leave `Sell > Reagents and Tools`, `Sell > Leather and Hides` and `Sell > Metal and Stone` unticked; on Shania `Sell > Leather and Hides`; on Flip `Sell > Metal and Stone` until the engineer has the Rough Stone.
:::

Left in `Prof` on purpose: Mageweave (also for First Aid), Bruiseweed (First Aid potions), Felcloth and Deeprock Salt (cooldown crafts), Heavy Stone and ores (the blacksmith grinds and smelts them; smelting needs Mining).

### How `Keep (Never Sell)` and the `Sell` categories came about

First built as one `Keep` group of 511 items; the same day split up, because I usually sell food and consumables too (no buffer kept back, my choice), and `Keep` shrank to what I hold on to: the Skinning Knife and fishing poles. `Sell > Proven Sellers` (60 items from my sales history) was split into the categories by item type. Built on December 21, 2026 from the game data in my addons: ForeverBuffed's consumables list (flasks, elixirs, food, drinks, weapon buffs, scrolls, protection potions), every item made by First Aid, Cooking and Alchemy in Naowh Forever's recipe data, plus vendor food and water, class reagents, arrows and bullets, and profession tools. Left out on purpose, so they stay sellable: transmuted bars (Gold, Truesilver, Arcanite), elemental essences, Living Essence, Essence of Undeath, Blackmouth Oil, Fire Oil, Stonescale Oil, Ghost Dye, Goblin Rocket Fuel and the Alchemist's Stone. Items that were already in another group stayed there ("move already grouped items" off).

To move an item between these groups: drag it in TSM, Groups.

### `#Default` posting prices

Until December 21, 2026 the normal and maximum price of `#Default` were TSM's defaults: `max(2*avg(crafting,dbmarket,dbregionmarketavg),12*vendorsell)` and `max(5*avg(…),30*vendorsell)`. For cheap green gear that meant 12 times the vendor price, about ten times the market value (Wolf Rider's Boots of the Beast: 6g 52s against a market of 59s). Now they match `Safe Sell` (later `Post at Market`, deleted on December 21, 2026): normal `max(250% vendorsell, 120% first(dbmarket, dbregionmarketavg))`, maximum `max(300% vendorsell, 200% first(dbmarket, dbregionmarketavg))`.

Changed on December 22, 2026:

| Field | Before | Now | Why |
| :--- | :--- | :--- | :--- |
| Minimum price | `max(110% vendorsell, 90% first(dbmarket, dbregionmarketavg))` | `first(110% vendorsell, 90% first(dbmarket, dbregionmarketavg))` | The 90% floor held back items that still sold above vendor price. The market part now only counts for items without a vendor price |
| Post cap | 5 | 50000 | The cap counts units, not stacks: of 20 Thick Leather only 5 were posted |

The same day 326 materials were imported into the `Prof` groups by item ID, with "move already grouped items" on; 168 of them came from existing groups. Gear that slipped in was taken out again.
