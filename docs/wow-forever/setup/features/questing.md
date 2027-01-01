# Questing and leveling

Everything that helps while leveling: the guide, quest locations, the tracker, quest automation, trainers and talents. Four addons and two Naowh Forever modules work here; quest automation alone is offered by four of them.

What I use while leveling: the RestedXP guide, the Questie tracker and Questie on the map.

## Who does what

**Used** means switched on in my saved settings. **Available** means the addon has the feature, but it is off or its state is not recorded.

| Function | RestedXP Guides | Questie | Naowh Forever | Other | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Step-by-step leveling guide | Used | – | – | – | RestedXP |
| Quests the route still needs but I dropped, and quest items to keep | [Missed Quests](#restedxp-extras) | – | – | – | RestedXP Missed Quests |
| Quest givers and objectives on map and minimap | Available (waypoints, arrow) | Used: switch map and minimap icons off | Available (Discovery: quest givers, objectives, minimap; Tracked Quests Only off) | – | Naowh Forever |
| Quest tracker | Guide window shows the current steps | Used | – | Blizzard tracker | Questie |
| Accept and turn in quests automatically | Used | Available (Auto module) | Available (QoL: Quest Automation; state to check in game) | Leatrix Plus: off | RestedXP |
| Choose quest rewards | Used (reward automation): switch off | – | Available (QoL: Reward List) | Leatrix Plus: off | Chosen by hand |
| Talk to NPCs, flight masters, innkeepers, bank | Used (gossip, flight path, bind and bank automation) | – | – | Leatrix Plus: off | RestedXP |
| Quest mobs on nameplates | – | Off | Available (Discovery: nameplate icons) | Threat Plates: used | Threat Plates |
| Quest item buttons | Available (active item frame) | Available (tracker buttons) | Available (QoL: Quest Items, Leftover Quests) | – | Naowh Forever |
| Order of turning in finished quests | – | – | – | [Turn In Route](../own-addons#turn-in-route) (own addon) | Turn In Route |
| Gold quests at level 60 | – | – | – | [Gold Quest Guide](../own-addons#gold-quest-guide) (own addon, runs inside RestedXP) | Gold Quest Guide |
| Quest progress in party chat | – | Available (announce to party) | Off (QoL: Quest Progress) | – | Naowh Forever, if wanted |
| Quest links in chat | – | Available (Quest Links) | Available (QoL: Quest Links) | – | Naowh Forever |
| Quest dialog window | – | – | – | DialogueUI | DialogueUI |
| What to buy at the class trainer | Used on some profiles (trainer automation) | – | Available (Training Planner; QoL: Trainer) | – | RestedXP |
| Talent advice | Available (talents) | – | Used (Training Planner: my builds are saved there) | – | Naowh Forever |
| XP rate and leveling report | Used | – | Available (QoL: XP) | – | RestedXP |
| Gear upgrades while leveling | Used (item upgrades) | – | – | Gear Router for the other characters | See the [gear area](./gear) |
| Rares, library books, sleeping bag | – | – | Available (Discovery) | RareScanner | See the maps area |
| Targeting macro for guide mobs | Used (target automation, `RXPTargeting` macro) | – | – | – | RestedXP |

## Current settings worth knowing

| Addon | Setting | Value |
| :--- | :--- | :--- |
| Questie | Objective icons | Off (`enableObjectives`) |
| Questie | Nameplate icons | Off; Threat Plates shows quest mobs |
| Questie | Tracker font size for quests | 12 |
| Questie | Always Show Tracker | On since December 30, 2026. When off, the tracker disappears while the quest log is empty |
| Questie | Minimize In Instances | Off in the game (read December 30, 2026), although the decision below says on |
| Questie | Announce channel | Party |
| RestedXP | Quest, gossip, flight path, bind, bank and target automation | On |
| RestedXP | Tips, item upgrades, vendor treasures, XP step skipping, leveling report | On |
| Leatrix Plus | Automate quests, automate gossip | Off (sub-options still set to On) |
| Leatrix Plus | Faster looting, square minimap | On |

## RestedXP extras

Two separate addons that build on RestedXP Guides. Read from their own files on December 29, 2026.

| Addon | What it does | Use |
| :--- | :--- | :--- |
| Free Guides (`RXP_RivergladesRoutes`) | Routes for both factions from 20 to 60 (Riverglades to Mount Hyjal), plus preparation for the Sunken Temple quests | RestedXP menu, Free Guides, pick the level range |
| RestedXP Missed Quests | Lists quests the route still expects and that are not in the log; warns before abandoning such a quest or deleting an item the route needs | `/rxpm` opens the window; `/rxpm items` lists the items in the bags that quests still need |

Clicking a quest in the `/rxpm` window prints its coordinates in chat. It only sets a waypoint with TomTom, which is not installed.

`/rxpm items` is a quick check before clearing quest items out of the bags. It follows the RestedXP route and the current quest log, so it says nothing about other quests.

## The tracker takes half the screen

The Questie tracker listed 26 quests across five zones in a screenshot from December 19, 2026. Questie has options that keep it small without losing information. Quests in other zones stay visible, because their status matters:

| Option | Effect |
| :--- | :--- |
| Zone Sorting: By Proximity | Puts the zone you are in at the top; other zones stay listed |
| Auto Minimize Completed Quests | Folds finished quests to one line |
| Hide Completed Quest Objectives | Drops objectives that are done |
| Hide In Combat, Minimize In Instances | Gets out of the way when fighting or in a dungeon |
| Fade Tracker, Fade Min/Max Buttons | Faint until the mouse is over it |
| Tracker Height Ratio, Tracker Width Ratio | Caps its size |

## Quest areas on the minimap

The game itself draws the area of a quest, but only for quests **the game** tracks, at most 25 (the log holds 40). Questie's tracker has its own list and does not draw areas. New quests are not tracked by the game while all 25 places are taken.

## Overlap to resolve

1. **Quest automation:** RestedXP does it; Leatrix Plus is already off. Naowh's Quest Automation and Questie's Auto module stay off, so only one addon clicks through quest windows.
2. **Map pins:** Naowh Discovery owns quest pins; Questie's map icons go off. See [Maps and navigation](./maps).
3. **Trainer and talents:** RestedXP, Naowh's Training Planner, Naowh's QoL Trainer and What's Training? overlapped; What's Training? was removed on December 20, 2026.
4. **Quest item buttons:** RestedXP, Questie and Naowh each offer one; one is enough.

## Decisions

| Date | Decision |
| :--- | :--- |
| 2026-12-19 | General rule: where addons overlap, Naowh Forever is preferred, with exceptions recorded per area |
| 2026-12-19 | Exception: RestedXP owns quest automation (accepting, turning in, gossip, flight paths) and trainer help |
| 2026-12-19 | Quest rewards are chosen by hand; RestedXP reward automation off |
| 2026-12-19 | Talents come from Naowh Forever's Training Planner, where the builds are saved |
| 2026-12-19 | DialogueUI stays |
| 2026-12-19 | Questie tracker: zones sorted by proximity, completed quests minimized, completed objectives hidden, hidden in combat, minimized in instances, faded; quests in other zones stay visible |
| 2026-12-19 | Naowh Discovery shows the quest pins: quest givers, and the objectives of every quest in the log, tracked or not, on the world map and the minimap. Questie's map and minimap icons go off. |

Switched off as a result: Naowh QoL Quest Automation, Questie Auto, Naowh QoL Trainer, What's Training?, Questie map and minimap icons.
