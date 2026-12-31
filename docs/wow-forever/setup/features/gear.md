# Gear

Everything about best-in-slot lists, upgrades, stat weights and the character panel. Several addons showed different best-in-slot items, because each takes its lists from a different source.

## Rule

**Icy Veins is the source of truth** for best-in-slot gear, per class and spec, from its WoW Forever gear pages. An addon only shows those lists; it does not decide what is best.

## Where each addon's lists come from

Read from each addon's own code and CurseForge page on December 20, 2026.

| Addon | Source of its lists | Installed |
| :--- | :--- | :--- |
| Naowh Forever: BiS List | A mix: pre-raid lists' agreed picks, MythicSim, wowsrc.com, ForeverChanges and other level-60 lists | Yes |
| GearQuest Forever | Wowhead Forever guides (generated November 13, 2026); made for leveling upgrades | Removed December 20, 2026 |
| GearMatic | Says "the Icy Veins best in slot list is built in for every spec", but its page does not say this holds for WoW Forever | No |
| EasyBIS | ForeverDB.net | No |
| Forever Wow BiS | ForeverWoW.gg | No |
| RebornBiS | Wowhead Forever guides | No |

No addon is confirmed to carry Icy Veins' WoW Forever lists. That is why the lists differ, and why I put the Icy Veins lists in myself.

## Is there a consensus?

No. On December 20, 2026 I found no source that shows one WoW Forever list is more accurate than the others:

- Icy Veins and Wowhead write their lists by hand, per spec, with a named author, and update them after patches (the Icy Veins feral page on December 16, 2026).
- Sites such as ForeverWoW.gg, timesaver.gg and ForeverDB score every item with stat weights and take the highest; their lists differ from the hand-written ones where weights or set bonuses are judged differently.
- Discussions about Icy Veins against Wowhead end without agreement; players advise simulating your own character.

Forever is new (raids opened December 9, 2026), so lists still move.

### How I use that

| Step | What |
| :--- | :--- |
| 1 | Icy Veins' list is the base |
| 2 | Where Icy Veins and Wowhead Forever disagree on a slot, I note both |
| 3 | For a choice between two items I own, I sim my own character: Naowh's BiS List can export my character to MythicSim's Forever sim |

## Chosen setup

**Naowh Forever: BiS List with my own lists, copied from Icy Veins.** The BiS List lets me make a new list, fill each slot with the slot picker, or add an item with Alt+Shift-click, and export or import a list as a string. Its other features then work on my list:

| Feature | What it does |
| :--- | :--- |
| BiS window (`/nfbis`) | My list per slot, with where each item drops or is sold |
| Bag Marks | Marks my BiS items in my bags; works in Baganator |
| Marks on tooltips | The rank of an item on my list |
| Drop Alert | A sound and chat line when one of my picks drops |
| Quests | The quests that reward my picks, per zone |
| Character Panel | Stars on BiS items, upgrades and missing enchants |
| Stat Weights | What each stat is worth to my spec; can import a Pawn scale |

GearQuest Forever is gone: it used a different source (Wowhead) and showed other picks. GearMatic is not added: its Forever source is not confirmed, and it would bring a third set of picks and scores.

## Gear for other characters

Naowh's BiS List looks at the character I play. For everyone else, our own [Gear Router](../gearrouter) decides: it compares a green or better drop with the gear of every character, says who gains most or that it can be sold, and mails it there. An item that is an upgrade for the character holding it is kept, not suggested for mailing. It uses the same Naowh stat weights, so procs and use effects show as "can't assess" and need a look by hand.

## Need reminder

The BiS List also helps with loot rolls, from the list I use at that moment:

| Feature | What it shows | Setting |
| :--- | :--- | :--- |
| Roll Badge | A star and the item's rank on my list, over the game's roll frame | On |
| Drop Alert | A sound and chat line when one of my picks drops, and again when it is mine | On |
| Marks on tooltips | The item's rank on my list | On |
| Other Specs on Tooltips | Every other spec's rank, from Naowh's built-in pre-raid lists | Off: not from Icy Veins, so not accurate by my rule |

Need etiquette: I Need only on an item for the spec I play. The star follows the list in use, and the upgrade marks below follow my spec, so there is no list to pick before a run.

To check in game: that the badge follows the list in use and not the class list.

## While leveling

Icy Veins' lists are for level 60 only. While leveling, the BiS List does it by itself, against what I wear:

| Feature | What it does | Set once |
| :--- | :--- | :--- |
| Auto list ("Generate BiS List") | Per spec, the best items for my level (up to 5 levels ahead), from what I wear, the spec's rankings, its leveling lists and the Journal's drops; refilled by itself when I level or change gear; what I wear competes, so it never asks for worse | Press "Generate BiS List" once per character |
| Upgrade Marks (Stat Weights) | An arrow and percent on the item itself, compared to what I wear: on loot rolls, the loot window, quest rewards, merchants and the auction house | Turn on once; account-wide |
| Upgrades on Tooltips | The same as a line in the tooltip, with what the item is weighed against | Turn on once |

The weights behind the percent are Naowh's defaults, simmed on MythicSim's Forever engine per spec. Icy Veins has no leveling lists and gives stat priorities, not weights, so for leveling this is the most accurate source available in game.

### How reliable are the upgrade marks?

More than GearQuest's, but still an estimate. From the Stat Weights code and notes:

| Counts | Does not count, or only roughly |
| :--- | :--- |
| Every stat the spec uses, with a weight simmed per spec on MythicSim's Forever engine | Trinkets with an on-use or proc effect: weights value them at almost nothing (the Auto list uses MythicSim's trinket order instead) |
| Hit only up to the hit cap, with talents and race | Set bonuses: not mentioned |
| Weapon damage per second (off hand at half), two-hander against both hands | Healers: MythicSim does not sim healers; their weights come from healing per spell |
| Ratings (hit, crit, dodge, block) as percent | A random suffix ("of the Bear") counts only once the item is known, as on a loot roll |
| Rings and trinkets against the weaker of the two worn | – |

Rule: an arrow on a trinket or a set piece is checked by hand; everything else I can trust for Need or Greed.

Spec: Naowh picks it by itself from the talent tree with the most points, per character. To check in game for Courteney: whether Feral is read as Cat or Bear, and whether the role switch can set it.

### Need rule

| On the roll frame | Meaning | Roll |
| :--- | :--- | :--- |
| Star (Roll Badge) | On my list for the spec I play | Need |
| Arrow with a percent (Upgrade Mark) | Upgrade for my spec over what I wear | Need |
| Nothing | Not for my spec, or not better than what I wear | Greed or pass |

Nothing to do before a dungeon: the marks follow my level, my gear and my spec by themselves.

## Lists to make

One list per character and spec, ticked "Only for `<spec>`", named after Icy Veins' list.

| Character | Lists |
| :--- | :--- |
| Courteney (druid) | IV Feral Cat Pre-Raid, IV Bear Tank Defensive Pre-Raid, IV Bear Tank Offensive Pre-Raid; later IV Restoration Pre-Raid |
| Other characters | When they reach the levels where a list makes sense |

Each Icy Veins page has three versions: Pre-Raid, Affordable Pre-Raid and Full Raid. I start with Pre-Raid and switch to Full Raid once I raid.

### Making a list

- [ ] Open the Icy Veins WoW Forever gear page for the class and the spec's tab
- [ ] In game, `/nfbis`, "New", name it as above, tick "Only for `<spec>`"
- [ ] Per slot: open the slot picker and choose the Icy Veins item
- [ ] Export the list and keep the string in this Codex, so it can be imported on another character or after a reinstall

Courteney's feral lists are filled in with the Icy Veins page open per tab, because the page's text alone does not show which list belongs to which tab.

## Decisions

| Decision | Status |
| :--- | :--- |
| Icy Veins WoW Forever lists are the truth | Decided on December 20, 2026 |
| Naowh BiS List shows my own Icy Veins lists | Decided |
| Naowh's built-in lists are not used | Decided |
| GearQuest Forever is removed | Decided |

Sources: [Blizzard forum, Wowhead or Icy Veins](https://us.forums.blizzard.com/en/wow/t/once-again-im-asking/1960755), [timesaver.gg](https://timesaver.gg/tools/wow-forever/bis), [Icy Veins, Feral Druid WoW Forever gear](https://www.icy-veins.com/wow-forever/feral-druid-melee-dps-and-tank-pve-gear-best-in-slot), [GearMatic](https://www.curseforge.com/projects/1537781), [EasyBIS](https://www.curseforge.com/wow/addons/easy-bis), [Forever Wow BiS](https://www.curseforge.com/wow/addons/forever-wow-bis), [RebornBiS](https://www.curseforge.com/wow/addons/rebornbis).
