# Addon features

Every feature of every installed addon, grouped by area of the game. Each area page lists, per function, which addons offer it, which one I use today, where they overlap, and which addon should own it.

Features come from the addons' own code (modules, settings pages, option keys). What I use today comes from my saved settings. Both read on December 19, 2026.

## Areas

| Area | Addons involved | Status |
| :--- | :--- | :--- |
| [Combat](./combat) | IceHUD, Threat Plates, Naowh Forever: Combat, GlowingBars, ForeverBuffed | <Badge type="warning" text="Draft" /> |
| Chat and social | None installed (Prat and WIM were removed earlier) | <Badge type="info" text="Planned" /> |
| Questing and leveling | Questie, RestedXP Guides, What's Training?, Naowh Forever: Discovery and Training Planner, DialogueUI | <Badge type="info" text="Planned" /> |
| Maps and navigation | Leatrix Maps, OpenMap, Shortest Path Forever, GatherMate2, RareScanner, LayerSwap | <Badge type="info" text="Planned" /> |
| Bags and inventory | Baganator, Syndicator, Naowh Forever: Bags | <Badge type="info" text="Planned" /> |
| Auction house and gold | TradeSkillMaster, Auctionator, Naowh Forever: The Market | <Badge type="info" text="Planned" /> |
| Professions | Naowh Forever: Professions, RestedXP Professions, ForeverFishing | <Badge type="info" text="Planned" /> |
| Gear | GearQuest Forever, Naowh Forever: BiS List | <Badge type="info" text="Planned" /> |
| Dungeons and raids | Forever Dungeon Journal, Naowh Forever: Dungeon Journal and Raid Tools, Forever Dungeon Routes, Attune | <Badge type="info" text="Planned" /> |
| Interface and quality of life | Leatrix Plus, Naowh Forever: QoL and Utilities, Plumber, BlizzMove, MinimapButtonButton, BugSack | <Badge type="info" text="Planned" /> |

## Role switch

Courteney plays every role, so the interface needs a tank, a DPS and a heal version. Addons that store their settings in profiles can switch with one macro line:

| Addon | Profile system | Switch in a macro | Status |
| :--- | :--- | :--- | :--- |
| IceHUD | AceDB profiles (`IceCoreDB`) | `/run IceHUD.db:SetProfile("Tank")` | To test |
| Threat Plates | AceDB profiles (`ThreatPlatesDB`) | `/run TidyPlatesThreat.db:SetProfile("Tank")` | To test |
| Naowh Forever | Own profile system with a switch function | To find out | To test |
| Blizzard Edit Mode | Layouts; one custom layout exists ("test") | Chosen in Edit Mode | To test |

## Profiles per addon

Goal: the same setup on every character, with a separate profile only where Courteney needs her own (for example Baganator's bag sections for her resto, bear and cat gear).

| Kind | Addons | What it means |
| :--- | :--- | :--- |
| Profiles | IceHUD, Threat Plates, GatherMate2, Questie, RareScanner, RestedXP Guides, Baganator, TradeSkillMaster, Naowh Forever, Shortest Path Forever, OpenMap, ForeverFishing | Profiles named `Main` (Courteney) and `Alts`; a new character picks `Alts` |
| Account-wide only | Leatrix Plus, Leatrix Maps, BlizzMove, BugSack, BugGrabber, DialogueUI, LayerSwap, MinimapButtonButton, Hunter Ammo Forever, Syndicator, TSM App Helper | One setting for every character automatically |
| Account-wide plus character data | ForeverBuffed, GlowingBars, GearQuest Forever, Plumber, Forever Dungeon Journal, Forever Dungeon Routes, Attune, Auctionator, What's Training?, RestedXP Professions | Settings shared; per character only progress or small choices |

Read from each addon's code and `.toc` file on December 19, 2026; the exact profile options per addon are checked when it is set up.
