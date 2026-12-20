# Interface and quality of life

Everything that is not a game area: action bars, windows, the minimap, tooltips, errors, group tools and small conveniences. Naowh Forever's QoL and Utilities modules cover most of it; Leatrix Plus and Plumber overlap.

## What each addon can do

Read from each addon's own code and my saved settings on December 20, 2026.

| Addon | Main features | State |
| :--- | :--- | :--- |
| Naowh Forever: Utilities, Action Bars | Save the bars, keybinds and macros of a class as a set; import a set; load a set by itself on entering a dungeon or raid, joining a battleground, or reaching a level; backups of the last ten imports; a check for spells below their best rank; a keybind map | Installed; not set up |
| Naowh Forever: Utilities, Group Finder | Panel beside Forever's group finder: filters, the leader's card, players marked Liked or Avoid with a note, whispers with Invite, your role set by itself when you join | Installed |
| Naowh Forever: Utilities, Group Inspect | Your party as cards, your raid as rows: gear, missing enchants, talents and stats of each member (`/nfgroup`) | On in two profiles |
| Naowh Forever: Utilities, Instance Tracker | Every dungeon or raid visit, and how many new instances this account entered this hour | Installed |
| Naowh Forever: QoL | Move Windows, Minimap Buttons, Layer Swap, Hide Clutter, Console Variables, Mute Sounds, Unit Names, Find (`/nf find`), Scout (a creature's abilities and armor on its tooltip) and the area modules covered on other pages | Partly used |
| Leatrix Plus | Faster looting, square minimap, maximum camera zoom, no drunken haze, ready check timer, audio kept in sync; tooltip, class color, XP bar, flight bar and summon options exist but their main switches are off | Used for a few switches |
| Plumber | Loaded on WoW Forever: loot window, reputation tracker, backpack item tracker, quick slot, map pins, lockpicking helper, merchant price, soft target name, tooltip extras, chat options, quest indicator on nameplates, outfit select, break timer, pet happiness | Installed; most saved switches are for retail features that never load here |
| BlizzMove | Move Blizzard windows | Used |
| MinimapButtonButton | Collects minimap buttons into one | Used |
| LayerSwap | Shows the layer and helps swap | Used |
| BugGrabber and BugSack | Catch addon errors silently and keep them for reading | Used |
| DialogueUI | Quest and gossip dialogue in a nicer window | Used, liked |
| Hunter Ammo Forever | Ammo count, type and free quiver space on a bar; low-ammo warning; buys ammo at vendors | For the hunters |
| ForeverCore | Shared code other Forever addons need; nothing to set up | Library |

## Who does what

| Function | Naowh Forever | Other | Owner |
| :--- | :--- | :--- | :--- |
| Move windows | QoL: Move Windows | BlizzMove (used) | Naowh Forever |
| Minimap buttons | QoL: Minimap Buttons | MinimapButtonButton (used), Leatrix Plus: hide addon buttons | Naowh Forever |
| Layer | QoL: Layer Swap | LayerSwap (used) | Naowh Forever |
| Faster looting | Loot modules | Leatrix Plus (used), Plumber: loot window | To check: whether Naowh loots as fast |
| Square minimap, camera zoom, drunken haze, ready timer | QoL: Console Variables, Hide Clutter | Leatrix Plus (used) | To check per switch |
| Loot window | Loot: Loot Feed, Loot Card | Plumber: Loot UI | Naowh Forever |
| Quest mobs marked | – | Threat Plates (used), Plumber: nameplate quest indicator | Threat Plates |
| Bag space and item tracking | Loot: Bag Space (used) | Plumber: backpack item tracker | Naowh Forever |
| Pet happiness (hunters) | – | Plumber | To check: does Naowh show it |
| Lockpicking (rogues) | – | Plumber | To check: does Naowh show it |
| Ammo (hunters) | – | Hunter Ammo Forever, Shortest Path (best ammo for my level nearby) | Hunter Ammo Forever |
| Action bars per role | Utilities: Action Bars sets, loaded by themselves | – | Naowh Forever |
| Group tools | Utilities: Group Finder, Group Inspect, Instance Tracker | – | Naowh Forever |
| Addon errors | – | BugGrabber, BugSack | BugSack (keeps the screen free of error pop-ups) |
| Dialogue | – | DialogueUI | DialogueUI |

## Useful for the set-once rule

Naowh's Action Bars sets can load by themselves when I enter a dungeon or raid, or reach a level. Together with the role switch (IceHUD and Threat Plates profiles), this can turn Courteney's bars to the tank or cat set without a step to remember. To work out in the role switch design.

## Decisions

| Decision | Status |
| :--- | :--- |
| BlizzMove, MinimapButtonButton and LayerSwap go; Naowh QoL takes over | Proposed (from the maps area); check in game first |
| Leatrix Plus: keep only until each used switch has a Naowh equivalent, then remove | Proposed |
| Plumber goes, unless pet happiness or lockpicking has no Naowh equivalent | Proposed |
| BugGrabber, BugSack, DialogueUI, Hunter Ammo Forever and ForeverCore stay | Proposed |
