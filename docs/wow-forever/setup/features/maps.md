# Maps and navigation

Everything on the world map and the minimap, and everything that gets you somewhere: map tweaks, quest and rare pins, gathering nodes, routes, transport times and layers. Naowh Forever's QoL and Discovery modules cover a large part of this area on their own.

## Who does what

**Used** means switched on in my saved settings. **Available** means the addon has the feature, but it is off or its state is not recorded.

| Function | Naowh Forever | Other addons | Owner (rule: Naowh first) |
| :--- | :--- | :--- | :--- |
| Quest givers, also for quests not yet taken | Discovery: Quest Givers | Questie (used), OpenMap (all quests on, source "auto") | Naowh Forever |
| Objectives of every quest in the log, also untracked | Discovery: Quest Objectives, with Tracked Quests Only off | Questie | Naowh Forever |
| Quests on the minimap | Discovery: Quests on Minimap | Questie | Naowh Forever |
| Quest area tint | QoL: Quest Area Tint | – | Naowh Forever |
| Reveal unexplored areas | QoL: Unexplored | Leatrix Maps: Reveal Map (used) | Naowh Forever |
| Zone levels, fishing levels | QoL: Zone Levels, fishing data | Leatrix Maps (used) | Naowh Forever |
| Zone exits and crossings | QoL: Zone Exits | Leatrix Maps: zone crossings (used) | Naowh Forever |
| Flight points, boats, zeppelins, portals on the map | QoL: Flight, Flight Point, Transport | Leatrix Maps (used); OpenMap: boats (used) | Naowh Forever |
| Transport departure times | QoL: Transport schedule, times, rides | Shortest Path Forever (live departure times) | Naowh Forever |
| Route planning across the world | – | Shortest Path Forever: walking paths, flights, boats, lifts, tram, portals, minimap trail | Shortest Path Forever |
| Dungeon entrances, maps and bosses | – | Leatrix Maps (used); OpenMap (used); Forever Dungeon Routes | See the dungeons area |
| Town map: mailboxes, spirit healers, travel | QoL: Town Map, Town Mailboxes, Town Spirit Healers, Town Travel | Leatrix Maps: spirit healers (used) | Naowh Forever |
| One stitched world map | – | OpenMap | OpenMap |
| Map size and fade | QoL: Map Size | Leatrix Maps: no map fade (used) | Naowh Forever |
| Waypoints | QoL: Waypoints | OpenMap (TomTom-style waypoints on) | Open |
| Gathering nodes (herbs, ore, fish) | – | GatherMate2 | GatherMate2 |
| Rares | Discovery: Rare Pins, Rare Alert | RareScanner: rares, treasures, events, sound and miniature alert | Open |
| Library books, Cozy Sleeping Bag, attunement steps | Discovery: Book, Bag and Attune pins and trackers | – | Naowh Forever |
| Layer display and layer swaps | QoL: Layer Swap | LayerSwap (used: "Detecting... Hosting" under the minimap) | Naowh Forever |
| Minimap button collector | QoL: Minimap Buttons | MinimapButtonButton | Naowh Forever |
| Square minimap | – | Leatrix Plus: Square Minimap (used) | Leatrix Plus |
| Move Blizzard windows | QoL: Move Windows (about 12 windows) | BlizzMove (about 180 windows) | BlizzMove |

## Navigation wishes

| Wish | Answer | Addon | To check in game |
| :--- | :--- | :--- | :--- |
| Route to a service (flight master, bank, repair, dungeon door) | The "Nearby services" tab in the world map's quest log: nearest first, with travel time; one click starts the route | Shortest Path Forever (used) | – |
| Route to an NPC that is not in that list | The same tab's search box takes any NPC, item, group or instance by name (it reads QuestieDB, which is installed); also Shift-click anywhere on the map, or `/way zone x y` | Shortest Path Forever | That a typed NPC name gives a route |
| See which areas are still unexplored | Unexplored areas drawn darkened on the world map instead of blank; Shift-click a dark area to route there | Naowh Forever: Unexplored, with Shortest Path Forever | Leatrix Maps' Reveal Map hides the difference today, so it goes off with Leatrix Maps |
| Every flight master, also far away and not yet learned | A reminder per zone: "Learn the `<zone>` flight point"; flight masters on the map with their routes; Shift-click one to route there | Naowh Forever: Flight Point (on), Shortest Path Forever: flight pins | Which of the two shows flight points I have not learned |

From Shortest Path Forever's code (December 20, 2026): each row in the "Nearby services" list is a button, and a click starts the journey; its own flight point pins replace the game's on the world map, show points I have not found in grey, and a left click on a zone map tracks that point (setting "map flight masters" is on). In game (December 20, 2026): a click on a row works and routes to the nearest one of that kind; the list offers no other flight master than the nearest. To reach another one:

1. Open the world map on the zone of the flight master I want.
2. Shift-click its flight point pin (Shortest Path's planning key works on its own icons); the route starts.
3. Or type that flight master's name in the list's search box.

To check in game: that the flight point pins show on other zones' maps, also for points I have not found yet (grey); if Leatrix Maps' flight points cover them, they show once Leatrix Maps is gone.

### Exploring and Legacy points

Exploring counts for Legacy points as an Adventure challenge ("explore the whole map", on one character). Sources disagree on the detail: Icy Veins names zone maps and all maps of Kalimdor; NoobToBoss counts exploring as one point. Flight points give no Legacy points. Naowh can show unspent Legacy points on screen ("Legacy Points" alert, off today).

Sources: [Icy Veins, Legacy System](https://www.icy-veins.com/wow-forever/legacy-system), [NoobToBoss, Legacy points](https://noobtoboss.com/wow-forever-legacy-points/).

## What this means for each addon

| Addon | Result if the rule holds | Note |
| :--- | :--- | :--- |
| Leatrix Maps | Can go: every feature in use has a Naowh equivalent | Check Naowh's map overlays in game first |
| LayerSwap | Can go: Naowh QoL has Layer Swap | – |
| MinimapButtonButton | Can go: Naowh QoL has Minimap Buttons | – |
| BlizzMove | Stays: Naowh's Move Windows covers only about 12 windows | – |
| Questie | Stays for the tracker only; map and minimap icons off | Naowh owns the pins |
| OpenMap | Stays for the stitched world map; its quest layer shows Naowh's pins or goes off (agreed) | To check: which source "auto" picks |
| Shortest Path Forever | Stays for route planning; its transport times overlap Naowh | – |
| GatherMate2 | Stays; the three retail storage modules go | – |
| RareScanner | Liked: marks the rare instantly, shows an icon above its head when selected, and plays a horn sound. Naowh Discovery has rare pins and an alert | To test side by side |

## Current settings worth knowing

| Addon | Setting | Value |
| :--- | :--- | :--- |
| Leatrix Maps | On | Reveal map (with tint), zone levels, fishing levels, zone crossings, flight points, boats, zeppelins and tram, portals, spirit healers, dungeon entrances, icons, maps, bosses and rares, discovery areas, points of interest, no map fade, hide town and city |
| Leatrix Maps | Off | Coordinates, map scale, unlock map, opposing faction points |
| OpenMap | Quests | All quests on, quest source `auto`, dungeon quests on |
| OpenMap | Other | Player arrow, boats, gap fills, waypoints, dungeon bosses and maps, full width |

## Decisions

| Date | Decision |
| :--- | :--- |
| 2026-12-19 | Naowh Discovery owns quest pins on the map and minimap |
| 2026-12-19 | OpenMap stays; its quest layer uses Naowh's pins or is switched off |
| 2026-12-19 | Rares: RareScanner and Naowh Discovery are tested side by side before choosing |
