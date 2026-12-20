# Addon features

Every feature of every installed addon, grouped by area of the game. Each area page lists, per function, which addons offer it, which one I use today, where they overlap, and which addon should own it.

Features come from the addons' own code (modules, settings pages, option keys). What I use today comes from my saved settings. Both read on December 19, 2026.

## Rule: set once, then automatic

Everything is set up once and then works by itself: no checklists before a dungeon, no steps to remember. Where an addon needs a manual step each time, it loses to one that does not.

## Rule for overlap

Where two addons do the same thing, Naowh Forever is preferred. Exceptions are recorded on each area page; so far: IceHUD for the HUD, threat bar, druid mana and swing timer; Threat Plates for nameplates; ForeverBuffed for the buff reminder bar; RestedXP for quest automation, trainer help and selling junk; Baganator for bags; Chattynator for chat. TradeSkillMaster and Auctionator for the auction house.

## Elements to keep

Elements I use and want to keep, whatever else changes. Identified from screenshots and the addons' own text.

| Element | Addon and module |
| :--- | :--- |
| "Skill-up every gather" text at a gathering node | Naowh Forever QoL: Glimmer |
| Bag space bar ("36/90 free") with items and vendor prices | Naowh Forever QoL: Loot, Bag Space |
| Bar with four icons (book, ring, chest, map with a red cross) | Naowh Forever QoL, most likely Loot; to confirm in game |
| Item buttons next to it (stack of two, flask) | Most likely Naowh Forever QoL: Quest Items; to confirm in game |
| Buff reminder bar above action bar 3 | ForeverBuffed |

## Areas

| Area | Addons involved | Status |
| :--- | :--- | :--- |
| [Combat](./combat) | IceHUD, Threat Plates, Naowh Forever: Combat, GlowingBars, ForeverBuffed | <Badge type="warning" text="Draft" /> |
| [Chat and social](./chat) | Chattynator (to install), Naowh Forever: Chat Zones, Trade Filter, Who Zones; Leatrix Plus | <Badge type="warning" text="Draft" /> |
| [Questing and leveling](./questing) | Questie, RestedXP Guides, What's Training?, Naowh Forever: Discovery, Training Planner and QoL, DialogueUI | <Badge type="warning" text="Draft" /> |
| [Maps and navigation](./maps) | Naowh Forever: QoL and Discovery, Leatrix Maps, OpenMap, Shortest Path Forever, GatherMate2, RareScanner, LayerSwap, MinimapButtonButton, BlizzMove | <Badge type="warning" text="Draft" /> |
| [Bags and inventory](./bags) | Baganator, Syndicator, Naowh Forever: Bags and QoL Loot | <Badge type="warning" text="Draft" /> |
| [Auction house and gold](./auction) | TradeSkillMaster, Auctionator, Naowh Forever: The Market | <Badge type="warning" text="Draft" /> |
| [Professions](./professions) | Naowh Forever: Professions and QoL, RestedXP Professions, Forever Fishing, TradeSkillMaster, GatherMate2 | <Badge type="warning" text="Draft" /> |
| [Gear](./gear) | Naowh Forever: BiS List (with Icy Veins lists); GearQuest Forever (to remove) | <Badge type="warning" text="Draft" /> |
| [Dungeons and raids](./dungeons) | Naowh Forever: Dungeon Journal and Raid Tools, Forever Dungeon Journal, Forever Dungeon Routes, Attune | <Badge type="warning" text="Draft" /> |
| Interface and quality of life | Leatrix Plus, Naowh Forever: QoL and Utilities, Plumber, BlizzMove, MinimapButtonButton, BugSack | <Badge type="info" text="Planned" /> |

## Role switch

Courteney plays every role, so the interface needs a tank, a DPS and a heal version. Addons that store their settings in profiles can switch with one macro line:

| Addon | Profile system | Switch in a macro | Status |
| :--- | :--- | :--- | :--- |
| IceHUD | AceDB profiles (`IceCoreDB`) | `/run IceHUD.db:SetProfile("Personal-Tank")` | To test |
| Threat Plates | AceDB profiles (`ThreatPlatesDB`) | `/run TidyPlatesThreat.db:SetProfile("Personal-Tank")` | To test |
| Naowh Forever | Own profile system with a switch function | To find out | To test |
| Blizzard Edit Mode | Layouts; one custom layout exists ("test") | Chosen in Edit Mode | To test |

## Profiles per addon

Goal: the same setup on every character, with a separate profile only where a character or role needs one.

### Naming rule

| Profile | Use |
| :--- | :--- |
| `Personal` | The base profile on every character. Where an addon already has a `Personal` profile, it stays the base. |
| `Personal-<variant>` | A copy of `Personal` with changes, for example `Personal-Courteney` (Baganator sections for her resto, bear and cat gear), `Personal-Tank`, `Personal-Heal` |

A layout or profile named `test` is renamed to `Personal`; this applies to the Edit Mode layout `test`.

| Kind | Addons | What it means |
| :--- | :--- | :--- |
| Profiles | IceHUD, Threat Plates, GatherMate2, Questie, RareScanner, RestedXP Guides, Baganator, TradeSkillMaster, Naowh Forever, Shortest Path Forever, OpenMap, ForeverFishing | Every character uses `Personal`; variants follow the naming rule below |
| Account-wide only | Leatrix Plus, Leatrix Maps, BlizzMove, BugSack, BugGrabber, DialogueUI, LayerSwap, MinimapButtonButton, Hunter Ammo Forever, Syndicator, TSM App Helper | One setting for every character automatically |
| Account-wide plus character data | ForeverBuffed, GlowingBars, GearQuest Forever, Plumber, Forever Dungeon Journal, Forever Dungeon Routes, Attune, Auctionator, What's Training?, RestedXP Professions | Settings shared; per character only progress or small choices |

Read from each addon's code and `.toc` file on December 19, 2026; the exact profile options per addon are checked when it is set up.
