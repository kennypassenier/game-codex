# Addon inventory

Every addon installed in my WoW Forever client, grouped by category. Read from `Interface\AddOns` on December 19, 2026: 74 folders, 33 addons plus their modules.

**Forever build** means the addon ships a `.toc` file for the Forever client (interface 16001). An addon can hold several `.toc` files, one per game version; the client loads the one that matches.

## Overlap at a glance

| Category | Addons that do this today | Overlap |
| :--- | :--- | :--- |
| Threat | Threat Plates, IceHUD, Naowh Forever: Combat (Threat Meter) | Three displays of the same data |
| Auction house and prices | TradeSkillMaster, Auctionator, Naowh Forever: The Market | Three price sources and posting tools |
| Bags | Baganator, Naowh Forever: Bags | Two bag windows |
| Maps | Leatrix Maps, OpenMap | Two world map tools |
| Dungeon journal | Forever Dungeon Journal, Naowh Forever: Dungeon Journal | Two journals |
| Gear and BiS | GearQuest Forever, Naowh Forever: BiS List | Two gear advisors |
| Training | What's Training?, Naowh Forever: Training Planner | Two trainer helpers |
| Professions | Naowh Forever: Professions, RestedXP Professions | Overlapping profession helpers |
| Buff reminders | ForeverBuffed, GlowingBars, Naowh Forever: Combat (AuraBuffs, Blessings) | Three buff reminders |
| Quality of life | Leatrix Plus, Naowh Forever: QoL and Utilities, Plumber | Overlapping tweaks |

Which addon owns each category is decided on [Addon categories](./addon-categories).

## Full list

| Category | Addon | Version | Modules | Forever build | Note |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Auction house | TradeSkillMaster | v4.15.14 | TradeSkillMaster_AppHelper v4.15.1 | Yes | Prices need the TSM desktop app |
| Auction house | Auctionator | 360 | – | Yes | Largest saved data file after Naowh (8.4 MB) |
| Bags | Baganator | 875 | – | Yes | Uses Syndicator |
| Bags | Syndicator | 295 | – | Yes | Item data across characters; used by Baganator |
| Combat | TidyPlates_ThreatPlates | 13.3.12 | – | Yes | Threat-reactive nameplates |
| Combat | IceHUD | v1.17.36 | IceHUD_Options (on demand) | Yes | HUD around the character, includes a threat bar |
| Combat | GlowingBars | 4.12.2 | – | Yes | Highlights action buttons for missing buffs, procs and cooldowns |
| Combat | ForeverBuffed | 1.0.0 | – | Yes | Missing buff and poison reminder |
| Class | HunterAmmoForever | 2.8.0 | – | Yes | Ammo count and quiver space |
| Dungeons and raids | ForeverDungeonJournal | 3.0.13 | – | Yes | Boss, loot and quest journal |
| Dungeons and raids | ForeverDungeonRoutes | 1.7.3 | – | Yes | Dungeon and raid maps with routes and boss order |
| Dungeons and raids | Attune | 16001-52 | – | Yes | Raid attunement and dungeon quest tracker |
| Errors | !BugGrabber | v12.1.4 | – | Yes | Catches Lua errors |
| Errors | BugSack | v12.1.13 | – | Yes | Shows the errors BugGrabber caught |
| Fishing | ForeverFishing | 0.9.330 | – | Yes | Fishing helper; adds the ForeverFish account macros |
| Gathering | GatherMate2 | 1.52.8 | Storage for Dragonflight, The War Within, Midnight | Yes, modules no | The three storage modules only have retail builds and do not load in Forever |
| Gathering | RareScanner | 1.60.1.24 | – | Yes | Rare, treasure and event alerts |
| Gear | GearQuestForever | 1.5.3 | One module per class, Item Stats, Languages (all on demand) | Yes | Leveling gear upgrades |
| Layers | LayerSwap | 1.14.85 | – | Yes | Shows the layer and arranges swaps |
| Leveling | Questie | v12.21.0 | QuestieDB v1.1.15, QuestieTrace v1.15.0 | Yes | `Questie_Forever.toc` loads in Forever; `Questie.toc` is the fallback for unsupported clients |
| Leveling | RXPGuides | v4.11.44 | – | Yes | RestedXP leveling guides |
| Leveling | RXPProfessions | 1.3.1 | – | Yes | Profession targets while following RestedXP |
| Leveling | WhatsTraining | 12.1.0 | Recipe Sources (on demand) | Yes | What to buy at the class trainer |
| Maps | Leatrix_Maps | 1.60.44 | – | Yes | World map tweaks |
| Maps | OpenMap | v0.8.19.2 | – | Yes | One stitched world map |
| Maps | ShortestPathForever | 1.59.5 | – | Yes | Route planner with flights, boats and portals |
| Minimap | MinimapButtonButton | 1.26 | – | Yes (`_Camelot.toc`) | Collects minimap buttons |
| Quality of life | Leatrix_Plus | 1.60.44 | – | Yes | General tweaks |
| Quality of life | Plumber | 1.9.7 h | – | Yes | General tweaks |
| Quality of life | DialogueUI | 1.0.7 c | – | Yes | Replaces the quest dialog window |
| Quality of life | BlizzMove | v3.8.9 | BlizzMove_Debug (on demand) | Yes | Makes Blizzard windows movable |
| Suite | NaowhForever | 2.5.0 | Bags, BiS List, Combat, Discovery, Dungeon Journal, The Market, Professions, QoL, Raid Tools, Training Planner, Utilities, plus data modules on demand | Yes | Overlaps with many addons above; modules can be switched off under Settings > Modules |

## Leftovers from removed addons

These addons are no longer installed, but their saved settings are still in `SavedVariables`. They do nothing and can be removed in phase 3: Bagnon, BagBrother, BetterFishing, Details (and Details_Streamer), EllesmereUI (and its 18 modules), ForeverLootSparkles, Guidelime, OpcowsBuffReminder, Plater, Prat-3.0, Spoken (and its modules), TomTom and WIM.

Shania still has two keybinds to BetterFishing (`G` and `H`).
