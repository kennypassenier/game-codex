# Crafting profits per crafter

Which recipes make money on the auction house, per crafter, sorted by skill. Use it to see from which skill a profession starts paying, and what to craft on the way.

**How it was measured (December 21, 2026, in game):** every recipe in Naowh Forever's recipe data (Forever reagents and number made) against TSM prices.

- Cost: each reagent at the cheaper of vendor price and realm market value (`dbmarket`).
- Revenue: market value of the product (`first(dbmarket, dbregionmarketavg)`) minus the 5% auction house cut.
- Shown: profit of at least 20 silver per craft, and at least 2 sold per day across the region (`dbregionsoldperday`).
- Source column: where the recipe comes from (trainer, vendor, drop, quest, unknown).

::: warning A snapshot, not a promise
Prices move, and a single odd auction can inflate a market value. Before crafting a batch: check the product's tooltip (Min Buyout and Region Sale Avg) and craft one or two first. Results that look far too good are marked "check".
:::

Skills on December 21, 2026 (from TSM's saved data): Laura Tailoring 128, Shania Leatherworking 93, Flip Blacksmithing 5 (Mining 18), Pray and Grim no profession trained yet, Courteney Cooking 129.

::: tip Newer numbers
These tables are from December 21, 2026. Leveling costs, cooldown profits and prices of December 28 are on [Profession costs](./profession-costs).
:::

## Tailoring (Laura, 128)

| Skill | Recipe | Source | Profit per craft | Sold per day |
| :--- | :--- | :--- | :--- | :--- |
| 50–55 | Cloudy and Azure Stormsewn Cord, Cuffs, Shoes | Vendor | 21–29s | 2–10 |
| 110 | Bright Yellow Shirt | Vendor | 1g 79s | 5 |
| 125 | Phoenix Bindings | Drop | 1g 13s | 2 |
| 125 | Robes of Arcana | Drop | 21s | 18 |
| 125 | Silk Reagent Bag | Vendor | 32s | 2 |
| 145 | Earthen Silk Slippers | Drop | 38s | 6 |
| 165 | Star Belt / Black Swashbuckler's Shirt | Drop / vendor | 48s / 30s | 5 |
| 170 | Crimson Silk Robe | Vendor | 54s | 10 |
| 175 | Cloudy Stormsewn Cowl / Epaulets | Vendor | 80s / 86s | 2–3 |
| 180 | Shadoweave Robe | Trainer | 43s | 12 |
| 190 | Shadoweave Gloves / Dreamweave Vest | Trainer | 44s / 36s | 10 / 6 |
| 200 | Shadoweave Mask | Quest | 39s | 14 |
| 225 | Ghostweave Vest | Drop | 1g 15s | 6 |
| 230 | **Mooncloth** | Vendor | **43g 08s** | **190** |
| 230 | Cenarion Herb Bag | Vendor | 2g 16s | 30 |
| 245 | Robe of Winter Night | Drop | 7g 48s | 6 |
| 250 | Red Winter Clothes | Unknown | 1g 67s | 15 |
| 255 | Mooncloth Reagent Bag / Wisdom of the Timbermaw | Vendor | 3g 13s / 3g 93s | 2–3 |
| 300 | Felblood Soul Bag | Unknown | 5g 22s | 11 |
| 300 | Demonheart Spaulders / Pauldrons of Conviction | Vendor | 145g / 108g (check) | 6 / 2 |

**Next goal for Laura: 230 for Mooncloth.** Mooncloth has a 95-hour cooldown in WoW Forever and can only be made at a moonwell. Until then: Bright Yellow Shirt (one or two at a time), then Crimson Silk Robe and Shadoweave pieces, which sell 10+ a day.

## Leatherworking (Shania, 93)

| Skill | Recipe | Source | Profit per craft | Sold per day |
| :--- | :--- | :--- | :--- | :--- |
| 50–60 | Cloudy and Azure Gustwoven and Windraveled pieces | Vendor | 20–32s | 2–13 |
| 65 | Moonglow Vest | Quest | 29s | 6 |
| 75 | Black Whelp Tunic | Vendor | 31s | 3 |
| 110 | **Herbalist's Gloves** | Vendor | 30s | **42** |
| 130 | Barbaric Bracers | Vendor | 47s | 14 |
| 130 | Green Leather Armor | Vendor | 22s | 7 |
| 165 | Gloves of the Greatfather | Drop | 56s | 7 |
| 175 | Comfortable Leather Hat | Drop | 41s | 14 |
| 175 | Azure Gustwoven Spaulders / Windraveled Drapes | Vendor | 2g 16s / 1g 78s | 2 |
| 180–205 | Turtle Scale Gloves, Bracers, Helm | Vendor / trainer | 20–30s | 12–17 |
| 200 | Dragonscale Gauntlets | Trainer | 75s | 6 |
| 225 | Cured Rugged Hide | Trainer | 63s | 226 (needs Refined Deeprock Salt) |
| 235 | Mystic Rugged Armor Kit | Vendor | 49s | 56 |
| 245 | Living Shoulders | Vendor | 9g 80s | 4 |
| 250–265 | Stormshroud Pants, Volcanic Breastplate, Devilsaur Gauntlets | Vendor / drop | 1g 92s–2g 52s | 2–8 |
| 290 | Mongoose Boots / Devilsaur Leggings | Drop | 15g 14s / 3g 04s | 5 / 13 |
| 300 | Wild Leather Armor Kit | Unknown | 4g 73s | 20 |

Azure Gustwoven Hood (175) showed 172 gold profit: an outlier in the market data, ignored.

**Next goal for Shania: 110 for Herbalist's Gloves** (42 a day), then Barbaric Bracers at 130.

## Blacksmithing (Flip, 5)

| Skill | Recipe | Source | Profit per craft | Sold per day |
| :--- | :--- | :--- | :--- | :--- |
| 50–55 | Azure Skyforged Wristguards / Gauntlets | Vendor | 36s / 32s | 3–4 |
| 80 | Brass Knuckles | Drop | 56s | 2 |
| 95 | Bronze Dory | Drop | 87s | 2 |
| 110 | Sterling Silver Shoulders | Drop | 72s | 9 |
| 130 | Solid Iron Maul | Vendor | 37s | 3 |
| 155 | **Moonsteel Broadsword** | Vendor | 40s | **40** |
| 160–165 | Massive Iron Axe / Steel Weapon Chain | Vendor / drop | 47s / 40s | 8 / 15 |
| 175 | Azure Skyforged Pauldrons | Vendor | 2g 70s | 3 |
| 180 | Golden Scale Gauntlets | Quest | 1g 08s | 9 |
| 195 | Shining Mithril Breastplate / Pauldrons | Drop | 2g 50s / 2g 09s | 5 / 2 |
| 200 | Shining Mithril Boots | Drop | 1g 48s | 5 |
| 220 | Phantom Blade | Trainer | 1g 13s | 3 |
| 250 | Arcanite Rod | Trainer | 2g 10s | 6 |
| 255 | Enchanted Battlehammer | Quest | 3g 60s | 2 |
| 300 | **Elemental Sharpening Stone** | Drop | 96s | **293** |
| 300 | Masterwork Stormhammer / Gauntlets of Glory / Greenhammer / Ironwood Blade | Drop / vendor / unknown | 21–115g (check) | 2–4 |

**Next goal for Flip: 155 for Moonsteel Broadsword** (40 a day). The long-term earner is Elemental Sharpening Stone at 300: almost 300 sold a day.

## Alchemy (Pray, not started)

Potions and elixirs do not show a profit at the moment; only the high end does.

| Skill | Recipe | Source | Profit per craft | Sold per day |
| :--- | :--- | :--- | :--- | :--- |
| 275 | Transmute: Arcanite Bar | Vendor | 12g 92s | 159 |
| 275 | Transmute: Legionite Bar | Drop | 13g 19s | 16 |
| 275 | Transmute: Living Essence | Drop | 4g 01s | 207 |
| 275 | Transmute: Essence of Water / Earth | Drop, vendor | 1g 03s–3g 31s | 211–485 |
| 300 | Flasks of Natural Accuracy, Aggression, Precision, Swiftness | Unknown | 2g 81s–4g 78s | 5–21 |

Arcanite and Legionite have a 47-hour cooldown and share one timer with the essence transmutes. This is the "profession cooldowns on alts" line of the [gold strategy](./): Pray's real value only starts at 275.

## Enchanting (Grim, not started)

Enchanting makes few items, so this list is short: Dreambough Wand (215, 52s, 9 a day), Lesser Eternal Wand (245, 29s), Greater Eternal Wand (275, 1g 99s). Idol of Swiftness and Torch of Light (300) showed about 90 gold each: check before trusting. Enchanting's money is mostly in disenchanting and in enchanting other players' gear, which this scan does not measure.

## Cooking and First Aid

Cooking: only Spinefin Halibut (210, 43s, 5 a day). Courteney is at 129. First Aid: nothing profitable. Both are for my own use, not for gold.

## Run it again

Prices change after every patch and hotfix. The scan uses the same helpers as the [recipe scan](./checked-methods#scan-of-every-recipe-is-there-a-good-afk-craft), plus these lines (each under 255 characters). Show the result in a text panel or with `print`.

```lua
/run function RC(g) local c=0 for i=1,#g,2 do local x=COST(g[i]) if not x then return end c=c+x*g[i+1] end return c end
/run function SA(r) local g=RR[r.spell] if not g or not r.item then return end local c=RC(g) local m=PV(r.item,"first(dbmarket,dbregionmarketavg)") if not c or not m then return end return floor(m*(g.made or 1)*0.95-c),c end
/run function OKR(r) local p,c=SA(r) local d=r.item and PV(r.item,"dbregionsoldperday") or 0 if p and p>0 and d>=1 then return {p,r,c,d} end end
/run function LST(sk) local R={} for _,r in ipairs(RD[sk].recipes) do local e=OKR(r) if e then tinsert(R,e) end end table.sort(R,function(a,b) return a[1]>b[1] end) return R end
```

Skill line numbers: Tailoring 197, Leatherworking 165, Blacksmithing 164, Alchemy 171, Enchanting 333, Cooking 185, First Aid 129.

## Related

- [Checked methods](./checked-methods)
- [Professions plan](./professions-plan)
- [TSM setup](./tsm-setup)
