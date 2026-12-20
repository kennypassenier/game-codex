# Action log

What was changed in the game's settings, when, and how to undo it. Every change was made with WoW closed, after a backup.

## December 20, 2026

Backup first: the whole `WTF` folder to `Documents\WoW-Forever-backups\2026-12-20-0340` (751 files).

### Removed in CurseForge

RestedXP Professions, GearQuest Forever (with its class modules), What's Training? (with Recipe Sources), Forever Dungeon Journal, Leatrix Maps.

### Changed in the saved settings

| Addon | Change |
| :--- | :--- |
| Chattynator | Profile `Personal` (account-wide): tabs General, Group, Guild, Whisper, Trade, Loot, plus the existing combat log tab. General no longer shows group, guild, whispers, loot or world channels |
| BugSack | Auto pop-up off |
| Leatrix Plus | Ready check timer off |
| Naowh Forever | Profile `test` renamed to `Personal` (also its HUD Editor layout and every spec and character that used it); The Market off; Threat Meter off; Druid Mana off; Aura Buffs off; Bags off (Baganator stays); Restock "sell junk" off; Auction Prices: TSM Prices on, price lines in tooltips off; Discovery: objectives for all quests, not only tracked ones; Stat Weights: upgrade marks on |
| IceHUD | Profile `Default` renamed to `Personal`; every character on `Personal` |
| Threat Plates | Every character on `Personal` |
| Questie | Profile `test` renamed to `Personal`; every character on `Personal` |
| GatherMate2, RareScanner | Profile `Default` renamed to `Personal`; every character on `Personal` |
| TradeSkillMaster | Every character on profile `Personal` |

### Positions (second batch)

Second backup first: `Documents\WoW-Forever-backups\2026-12-20-0400` (753 files). Positions are in UI units from the screen centre (1920 × 1080).

| Addon | Change |
| :--- | :--- |
| IceHUD | Gap between the two arcs 230 (was 150) |
| Questie | Tracker at the top right, under the minimap |
| Chattynator | Window at the bottom left, 500 × 240 |
| Naowh Forever | Loot feed and BiS drop alert left of IceHUD; alerts right of IceHUD; bag space, food and drink and the consumable bar in one row at the bottom; XP ticker and flight timer at the top |
| ForeverBuffed | Reminder bar centred, just above the action bars |

### Edit Mode (layout `Personal`)

Done in game on Courteney, saved. Snap to Elements is off, so frames only move where they are put.

| Frame | Place |
| :--- | :--- |
| Layout | `test` renamed to `Personal` |
| Action Bar 1, 2, 3 | Centred stack above the bag and food row; experience bar (50% wide) between bar 1 and bar 2 |
| Stance bar | Left of Action Bar 1 |
| Action Bar 4 | Two rows, left of the stack, above the chat |
| Essential cooldowns | Under the character, between the IceHUD arcs |
| Utility cooldowns | Under the essential row, between the IceHUD numbers |
| Cast bar | Under the cooldowns, with cast time |
| Tracked buffs | Above the character |
| Swing timers | Right of the stack |
| Focus frame | Right of the IceHUD target arc |
| Buffs and debuffs | Top centre |
| Micro menu and bags | Top left |
| HUD tooltip | Bottom right, above where the damage meter goes |

Number of icons per bar is still 12: bars 2 and 3 have gaps between the used buttons, and fewer icons would hide the buttons at the end.

### Outside Edit Mode (third batch)

Third backup first: `Documents\WoW-Forever-backups\2026-12-20-0435`.

| Addon | Change |
| :--- | :--- |
| IceHUD | Blizzard player and target frames hidden (the focus frame stays) |
| Questie | Tracker lower, under the minimap and the layer line; Questie icons off on the map and minimap (Naowh shows the quest pins) |
| Naowh Forever | Restock reminder off (ForeverBuffed reminds you of food); Bag Space grows to the left at x -102, so it mirrors Food & Drink at x 122 |

### Still to do in game

| Addon | Step |
| :--- | :--- |
| Addon list | Untick GatherMate2Storage_Dragonflight, _TheWarWithin and _Midnight |
| Questie | Tracker options |
| Threat Plates | Highlight expiring auras |
| TSM | Tooltip lines, groups and operations (see [TSM setup](../gold/tsm-setup)) |
| Damage meter | Turn it on in the options (it is greyed out in Edit Mode), then bottom right, as big as the chat |
| Action bars | Move abilities so the used buttons sit together, then lower the number of icons |
| Naowh BiS List | "Generate BiS List" per character; the Icy Veins lists |
| Characters made later | Pick `Personal` in TSM and Naowh at first login if they do not get it by themselves |

### Undo

Close WoW and copy the backup's `WTF` folder back over `_forever_\WTF`.
