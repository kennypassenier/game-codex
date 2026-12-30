# Dungeons and raids

Everything about dungeons, raids, boss fights, journals, routes, attunements and reports after a run.

## What I want

| Wish | Detail |
| :--- | :--- |
| Report after a run, in game and automatic | After a dungeon or raid: who did how much damage, healing and threat, over the whole run, with graphs and stats |
| Threat during a fight | Forever Unit Frames (on trial, was IceHUD) and nameplates only (see [Combat](./combat)) |

## How WoW Forever limits addons

WoW Forever hides combat numbers from addons while you are in combat ("secret values"): an addon can show them, but cannot add them up or compare them until combat ends. Meter addons therefore do not read the combat log; they read Blizzard's own server-side meter (`C_DamageMeter`), which keeps a current fight and an overall session.

A full report with graphs over a whole run needs the combat log file and an outside site (Warcraft Logs, with an account and an uploader app). That is not wanted: everything stays in game and automatic.

## Report after a run, in game

Two parts together give the report, without extra steps:

| Part | Addon | What it shows | Automatic |
| :--- | :--- | :--- | :--- |
| Run summary | Naowh Forever: Dungeon Journal, Runs | Time, splits per boss, gold, loot value, XP, trash, deaths, loot and Need rolls, personal bests; a run can be shared as a string | Yes, already used (this is the addon that times the bosses) |
| My damage against the other damage dealers | Blizzard's Damage Meter, damage only, overall session | Damage per player over the whole run; per-spell breakdown after combat | Yes, once it is on and reset at the start of a run |

Not possible in game, as far as I found: graphs over a whole run. Rival Damage and Threat Meter shows graphs, but its logs must first be prepared with an HTML helper in the browser, so it is not automatic.

To check in game: whether Blizzard's meter resets the overall session by itself when I enter a dungeon. If not, Forever Meter (reads the same Blizzard data; overall session, per-spell breakdown, death recap, chat report, up to four windows) is the candidate, if it can reset on entry.

## In game during a fight

| Function | Choice | Why |
| :--- | :--- | :--- |
| Damage meter (damage only) | Blizzard's own Damage Meter (Advanced Options, placed with Edit Mode) | It needs no extra addon and shows the same data as meter addons |
| Threat | Forever Unit Frames bar (on trial, was IceHUD) and Threat Plates | Decided in the combat area |

## Installed addons

Read from each addon's own files on December 20, 2026.

| Addon | What it does |
| :--- | :--- |
| Naowh Forever: Dungeon Journal | Every dungeon's bosses, loot and quests |
| Attune | Made by a WoW Forever player and kept up to date for Forever (version 16001-54): every quest chain to unlock or finish a dungeon or raid (for example Blackmaw Hold, Alcaz Prison, Shaper's Terrace, Maraudon, Blackrock Depths), the Dungeon Set 2 upgrade chain per class, class quests; shows each step as done, in progress or still to do, which steps are inside a dungeon, and rewards; guild progress badges |
| Naowh Forever: Raid Tools | Boss reminders on screen and spoken, marker bar, raid cooldowns (who has which defensive, taunt or interrupt ready), kick rotation, Power Infusion and Innervate requests, raid shopping lists, boss shield and power bars |

## Who does what

| Function | Owner |
| :--- | :--- |
| Dungeon journal | Naowh Forever |
| Dungeon maps and boss positions | OpenMap; Forever Dungeon Routes, which also had routes, is no longer installed |
| Attunements | Attune (no overlap found) |
| Boss reminders, markers, raid cooldowns, raid shopping list | Naowh Forever: Raid Tools |
| Report after a run | Naowh Dungeon Journal: Runs, plus Blizzard's Damage Meter overall session |
| Damage meter in game | Blizzard Damage Meter, damage only (threat stays with Forever Unit Frames, on trial, and Threat Plates) |

## Decisions

| Decision | Status |
| :--- | :--- |
| No Warcraft Logs: everything stays in game and automatic | Decided on December 20, 2026 |
| Run report: Naowh Runs plus Blizzard's Damage Meter overall session | Proposed |
| Blizzard's Damage Meter in game | On since December 20, 2026 |
| Naowh Dungeon Journal; Forever Dungeon Journal removed | Done December 20, 2026 |
| Forever Dungeon Routes | No longer installed (seen December 29, 2026) |
| Attune stays | Proposed |

Sources: [Forever Meter](https://www.curseforge.com/wow/addons/forever-meter), [Rival Damage and Threat Meter](https://www.curseforge.com/wow/addons/rival-damage-meter).
