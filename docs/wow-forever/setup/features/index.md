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
