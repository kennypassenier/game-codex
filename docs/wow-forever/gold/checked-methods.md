# Checked gold methods

Tips from guides, Reddit and other players, and my own scans, checked against WoW Forever data before I spend time or gold on them. Prices are the TSM market values for my realm (Horde), read from the TSM desktop app data on December 21, 2026. Prices move: run the check again before starting.

## AFK crafting Heavy Dynamite for the vendor

**Claim (Reddit):** craft Heavy Dynamite and sell it to a vendor: about 15 gold per hour, fully AFK while you craft.

**Verdict:** it works, but here it makes far less than 15 gold an hour, and none of my characters has Engineering. Not worth starting for this alone.

### The recipe in Forever

The Forever recipe differs from the one most old guides show.

| Step | Reagents | Result | Source |
| :--- | :--- | :--- | :--- |
| Heavy Dynamite (Engineering 125, cast 5.1 s) | 2 Heavy Blasting Powder + 1 Wool Cloth | 3 Heavy Dynamite | [Wowhead Forever](https://www.wowhead.com/forever/spell=3946/heavy-dynamite) |
| Heavy Blasting Powder | Heavy Stone | Heavy Blasting Powder | Wowhead lists Heavy Stone as the source; the 1:1 ratio is not confirmed on the Forever page |

Heavy Dynamite sells to a vendor for 3 silver 50 copper ([Wowhead Forever](https://www.wowhead.com/forever/item=4378/heavy-dynamite)).

### The numbers (December 21, 2026)

| Item | Market value | Lowest buyout |
| :--- | :--- | :--- |
| Heavy Stone | 3s 55c | 3s 33c |
| Heavy Blasting Powder | 4s 21c | 4s 19c |
| Wool Cloth | 1s 86c | 1s 70c |
| Heavy Dynamite | 4s 45c (AH) | 4s 89c |

| Per craft (3 dynamite) | Cost | Vendor value | Profit |
| :--- | :--- | :--- | :--- |
| Buying stone and wool at market value | 2 × 3s 55c + 1s 86c = 8s 96c | 3 × 3s 50c = 10s 50c | **about 1s 54c** |
| Buying at the lowest buyouts | 2 × 3s 33c + 1s 70c = 8s 36c | 10s 50c | **about 2s 14c** |

With the powder casts included, a craft takes roughly 10 seconds: about 360 crafts an hour. That is at most 5–8 gold an hour, and it needs about 720 Heavy Stone an hour. Buying that many pushes the price up, so the margin disappears quickly.

### When it does make sense

- **A miner who is also an engineer.** Each Heavy Stone then turns into about 4s 30c of vendor value instead of about 3s 40c on the AH.
- **Heavy Stone drops below about 3 silver.** Break-even: 2 × Heavy Stone + Wool Cloth must stay under 10s 50c.

Check before starting: in TSM, compare the price of Heavy Stone and Wool Cloth with that limit.

## AFK crafting Stonescale Oil

**Claim (same post):** Stonescale Oil was good seed money through AFK crafting.

**Verdict:** not profitable now.

| Item | Market value |
| :--- | :--- |
| Stonescale Eel | 1s 84c |
| Stonescale Oil | 1s 71c |

The oil sells for less than the eel it is made from, before even counting the vial. It is also high-level Alchemy (Wowhead comments mention learning it around skill 273–285). Pray (Alchemy) is far from that.

## Scan of every recipe: is there a good AFK craft?

**Question:** is there any profession recipe that you can craft AFK and sell for a profit?

**How I checked (December 21, 2026, in game on Courteney):** every recipe in Naowh Forever's recipe data (all professions, with Forever reagents and the number made) against TSM prices. Reagent cost = the cheaper of vendor price and TSM market value. Two checks:

- **Sell to a vendor:** fully AFK, no AH.
- **Sell on the AH:** 5% AH cut, only items that sell at least 5 a day across the region.

### Sell to a vendor: nothing worth it

18 recipes make a profit. The best ones:

| Recipe | Profession, skill | Profit per craft |
| :--- | :--- | :--- |
| Wild Leather Leggings | Leatherworking 225 (quest recipe) | 7s 15c |
| Raptor Hide Harness | Leatherworking 140 | 4s 74c |
| Wild Leather Vest | Leatherworking 200 (quest recipe) | 3s 94c |
| Gold Bar | Mining (smelting) 225 | 1s 71c |
| Solid Dynamite | Engineering 175 | 53c |
| Stonescale Oil | Alchemy 250 | 30c |
| Heavy Dynamite | Engineering 125 | 22c |

Everything else makes less than 20 copper per craft. Even the best one needs 16 Heavy Leather per craft.

### Sell on the AH: profit, but no AFK volume

The biggest margins are either armor that sells a few pieces a day region-wide, or recipes with a rare, expensive reagent:

| Recipe | Profession, skill | Profit per craft | Sold per day (region) | Note |
| :--- | :--- | :--- | :--- | :--- |
| Shining Mithril Breastplate | Blacksmithing 195 (drop) | ~2g 50s | 5 | Recipe drops; Flip later |
| Bright Yellow Shirt | Tailoring 110 (vendor recipe) | ~1g 73s | 5 | **Laura**: Bolt of Silk Cloth + Yellow Dye + Fine Thread, about 11s 50c. Make one or two, never a stack |
| Golden Scale Gauntlets | Blacksmithing 180 (quest) | ~1g 08s | 9 | Flip later |
| Dragonscale Gauntlets | Leatherworking 200 | ~77s | 6 | Shania later |
| Cured Rugged Hide | Leatherworking 225 | ~76s | 226 | Needs Refined Deeprock Salt (about 17g 89s each): not AFK, the salt is the bottleneck |

### Conclusion

There is no good AFK crafting method in WoW Forever right now: vendor crafts make pennies, and the AH crafts with real profit sell a few a day. Better use of time:

1. Craft-to-order on the AH, one or two at a time (Bright Yellow Shirt on Laura; Blacksmithing and Leatherworking gear when Flip and Shania have the recipes).
2. Gathering: Courteney's skinning and herbs, sold with the TSM groups.

Run this scan again after big patches; the scan code is below.

```lua
-- In chat, one line at a time (each line under 255 characters)
/run C_AddOns.LoadAddOn("NaowhForever_Professions") C_AddOns.LoadAddOn("NaowhForever_ProfessionsData") RD=NaowhForever.RecipeData RR=NaowhForever.Professions.RecipeReagents
/run function PV(id,k) return TSM_API.GetCustomPriceValue(k,"i:"..id) end function COST(id) local v=PV(id,"vendorbuy") local m=PV(id,"dbmarket") if v and v>0 and (not m or v<m) then return v end return m end
/run function SC(r) local g=RR[r.spell] if not g or not r.item then return end local c=0 for i=1,#g,2 do local x=COST(g[i]) if not x then return end c=c+x*g[i+1] end local n=g.made or 1 local v=(PV(r.item,"vendorsell") or 0)*n return v-c,c,v,n end
/run R={} for sk,p in pairs(RD) do for _,r in ipairs(p.recipes or {}) do local pr=SC(r) if pr and pr>0 then tinsert(R,{pr,sk,r.item,r.skill}) end end end table.sort(R,function(a,b) return a[1]>b[1] end) print(#R)
/run for i=1,math.min(10,#R) do local e=R[i] print(i,e[2],C_Item.GetItemNameByID(e[3]) or e[3],"skill "..e[4],"+"..e[1].."c") end
```

## Related

- [Gold making](./)
- [TSM setup](./tsm-setup)
- [Professions plan](./professions-plan)
