# Dungeons and raids

Everything about dungeons, raids, boss fights, journals, routes, attunements and reports after a run.

## What I want

| Wish | Detail |
| :--- | :--- |
| Report after a run | After a dungeon or raid: who did how much damage, healing and threat, over the whole run, with graphs and stats |
| Threat during a fight | IceHUD and nameplates only (see [Combat](./combat)) |

## How WoW Forever limits addons

WoW Forever hides combat numbers from addons while you are in combat ("secret values"): an addon can show them, but cannot add them up or compare them until combat ends. Meter addons therefore read Blizzard's own server-side meter instead of the combat log. The full combat log is still written to a file on disk when logging is on, and that file is what report sites read.

## Report after a run: Warcraft Logs

The only way to get a full report with graphs over a whole run is the combat log file, uploaded to Warcraft Logs. Warcraft Logs supports WoW Forever.

| Report part | Content |
| :--- | :--- |
| Damage and healing | Per player and per ability, per fight or over the whole report |
| Timelines | Casts, buffs and debuffs over time, in graphs |
| Deaths | Death recap: what hit whom before they died |
| Damage taken | Per ability, and which abilities killed people |
| Buffs | Uptime of flasks, elixirs and potions |
| Healers | Overheal, dispels, mana |
| Tanks | Misses, mitigation from armor and block |
| Rankings | Parse percentile against other players of the same spec |

### Setting it up

- [ ] Make a Warcraft Logs account and link Battle.net
- [ ] Install the Archon app (the Warcraft Logs uploader) on Windows
- [ ] In game, System, Advanced Options: turn on **Advanced Combat Logging** (uploads are refused without it)
- [ ] In Archon, point the uploader at the `Logs` folder inside `_forever_`
- [ ] Choose: upload after the run, or Live Log during a raid; reports go to a private space unless I pick a guild

### Each run

1. At the start: type `/combatlog` (or press the macro key below). Chat confirms that logging is on.
2. Play the dungeon or raid.
3. At the end: `/combatlog` again to stop.
4. In Archon: upload the newest log. The report opens in the browser with every fight and a combined view.

Logging stops when I log out or disconnect, so it is turned on again each session.

| Macro | Content |
| :--- | :--- |
| Logging on or off | `/combatlog` |

To decide: whether an addon turns logging on by itself when I enter a dungeon or raid. Rival Damage and Threat Meter can do that, but it is also a complete meter; one addon for only this is better. To check once the setup is in place.

## In game during and right after a fight

| Function | Choice | Why |
| :--- | :--- | :--- |
| Damage and healing meter | Blizzard's own Damage Meter (Advanced Options, placed with Edit Mode) | Already on; has a current and an overall session; no extra addon |
| Threat | IceHUD bar and Threat Plates | Decided in the combat area |

## Installed addons

Read from each addon's own files on December 20, 2026.

| Addon | What it does |
| :--- | :--- |
| Naowh Forever: Dungeon Journal | Every dungeon's bosses, loot and quests |
| Forever Dungeon Journal | Boss, loot and quest journal for dungeons; its own description says "WoW Classic dungeons" |
| Forever Dungeon Routes | Map of every WoW Forever dungeon and raid: routes, boss order, notes, boss positions; bosses tick themselves off; own routes |
| Attune | Raid attunements and dungeon quest progress |
| Naowh Forever: Raid Tools | Boss reminders on screen and spoken, marker bar, raid cooldowns (who has which defensive, taunt or interrupt ready), kick rotation, Power Infusion and Innervate requests, raid shopping lists, boss shield and power bars |

## Who does what

| Function | Owner |
| :--- | :--- |
| Dungeon journal | Naowh Forever (Forever Dungeon Journal goes, by the overlap rule) |
| Routes and boss order | Forever Dungeon Routes (no overlap) |
| Attunements | Attune (no overlap found) |
| Boss reminders, markers, raid cooldowns, raid shopping list | Naowh Forever: Raid Tools |
| Report after a run | Warcraft Logs |
| Meter in game | Blizzard Damage Meter |

## Decisions

| Decision | Status |
| :--- | :--- |
| Warcraft Logs for reports after a run | Proposed |
| Blizzard's Damage Meter in game | Proposed |
| Naowh Dungeon Journal; Forever Dungeon Journal goes | Proposed |
| Forever Dungeon Routes and Attune stay | Proposed |

Sources: [Destructoid, Warcraft Logs in WoW Forever](https://www.destructoid.com/how-to-use-warcraft-logs-in-wow-forever-raids/), [Forever Meter](https://www.curseforge.com/wow/addons/forever-meter), [Rival Damage and Threat Meter](https://www.curseforge.com/wow/addons/rival-damage-meter).
