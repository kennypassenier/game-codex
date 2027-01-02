# Addon inventory

Every addon installed in my WoW Forever client, grouped by category. Read from `Interface\AddOns` on December 29, 2026; Forever Unit Frames added on December 30.

**Forever build** means the addon ships a `.toc` file for the Forever client (interface 16001). An addon can hold several `.toc` files, one per game version; the client loads the one that matches.

Which addon owns which job is on [Addon features](./features/).

## Full list

| Category | Addon | Version | Modules | Forever build | Note |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Auction house | TradeSkillMaster | v4.15.15 | TradeSkillMaster_AppHelper v4.15.1 | Yes | Prices need the TSM desktop app |
| Auction house | Auctionator | 361 | – | Yes | Largest saved data file after Naowh (8.4 MB) |
| Bags | Baganator | 878 | – | Yes | Uses Syndicator |
| Bags | Syndicator | 296 | – | Yes | Item data across characters; used by Baganator |
| Combat | TidyPlates_ThreatPlates | 13.3.12 | – | Yes | Threat-reactive nameplates |
| Combat | IceHUD | v1.17.37 | IceHUD_Options (on demand) | Yes | Installed but switched off since December 30, 2026 |
| Combat | Forever Unit Frames | 0.108.0 | – | Yes | Player, target, party, focus and pet frames with portraits, threat bar and combo points; settings: `/fuf` |
| Combat | GlowingBars | 4.12.2 | – | Yes | Highlights action buttons for missing buffs, procs and cooldowns |
| Combat | ForeverBuffed | 1.0.1 | – | Yes | Missing buff and poison reminder |
| Class | HunterAmmoForever | 2.9.1 | – | Yes | Ammo count and quiver space |
| Dungeons and raids | Attune | 16001-54 | – | Yes | Raid attunement and dungeon quest tracker |
| Errors | !BugGrabber | v12.1.4 | – | Yes | Catches Lua errors |
| Errors | BugSack | v12.1.14 | – | Yes | Shows the errors BugGrabber caught |
| Fishing | ForeverFishing | 0.9.330 | – | Yes | Fishing helper; adds the ForeverFish account macros |
| Gathering | GatherMate2 | 1.52.8 | Storage for Dragonflight, The War Within, Midnight | Yes, modules no | The three storage modules only have retail builds and do not load in Forever |
| Gathering | RareScanner | 1.60.1.28 | – | Yes | Rare, treasure and event alerts |
| Layers | LayerSwap | 1.14.92 | – | Yes | Shows the layer and arranges swaps |
| Leveling | Questie | v12.23.0 | QuestieDB v1.1.18, QuestieTrace v1.17.0 | Yes | `Questie_Forever.toc` loads in Forever; `Questie.toc` is the fallback for unsupported clients |
| Leveling | RXPGuides | v4.11.47 | – | Yes | RestedXP leveling guides |
| Leveling | RXP_RivergladesRoutes ("Free Guides") | 0.18.2-beta.1 | – | Yes | Extra RestedXP routes from 20 to 60 for both factions; needs RXPGuides |
| Leveling | RestedXPMissedQuests | 0.4.18 | – | Yes | Quests the RestedXP route still expects and that are missing; `/rxpm` |
| Library | ForeverCore | 1.18.13 | – | Yes | Shared code for Shortest Path Forever; nothing to set up |
| Maps | OpenMap | v0.8.19.2 | – | Yes | One stitched world map |
| Maps | ShortestPathForever | 1.61.3 | – | Yes | Route planner with flights, boats and portals |
| Minimap | MinimapButtonButton | 1.26.2 | – | Yes (`_Camelot.toc`) | Collects minimap buttons |
| Quality of life | Leatrix_Plus | 1.60.49 | – | Yes | General tweaks |
| Quality of life | Plumber | 1.9.8 | – | Yes | General tweaks |
| Quality of life | DialogueUI | 1.0.7 e | – | Yes | Replaces the quest dialog window |
| Quality of life | BlizzMove | v3.8.9 | BlizzMove_Debug (on demand) | Yes | Makes Blizzard windows movable |
| Suite | NaowhForever | 3.2.0 | Bags, BiS List, Combat, Discovery, Dungeon Journal, The Market, Professions, QoL, Raid Tools, Training Planner, Utilities, plus data modules on demand | Yes | Overlaps with many addons above; modules can be switched off under Settings > Modules |
| Own | [Gear Router](./gearrouter) | 0.4.9 | – | Yes | Needs Naowh Forever's stat weights |
| Own | [Turn In Route](./own-addons#turn-in-route) | 0.2.0 | – | Yes | Needs Shortest Path Forever |
| Own | [Professional Help](./own-addons#professional-help) | 0.4.4 | – | Yes | Uses Naowh Forever's recipe data and TSM prices |
| Own | [Gold Quest Guide](./own-addons#gold-quest-guide) | 0.1.4 | – | Yes | Needs RXPGuides |
| Chat | Chattynator | 250 | – | Yes | Added December 20, 2026 |

## Leftovers from removed addons

These addons are no longer installed, but their saved settings are still in `SavedVariables`. They do nothing and can be removed with the game closed: Forever Dungeon Routes, Forever Dungeon Journal, GearQuest Forever, Leatrix Maps, RestedXP Professions, What's Training?, Bagnon, BagBrother, BetterFishing, Details (and Details_Streamer), EllesmereUI (and its 18 modules), ForeverLootSparkles, Guidelime, OpcowsBuffReminder, Plater, Prat-3.0, Spoken (and its modules), TomTom and WIM.

Shania still has two keybinds to BetterFishing (`G` and `H`).
