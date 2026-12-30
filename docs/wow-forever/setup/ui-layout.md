# UI layout

Where every element sits on screen, per situation, so no two elements overlap.

::: info New layout on trial since December 30, 2026
Forever Unit Frames replaces IceHUD for the player, target, party and focus frames, cast bars, combo points and threat bar. The rows about IceHUD below describe the setup before the trial; they are rewritten once the new layout is approved. What changed: [action log](./action-log#december-30-2026).
:::

## Situations

| Situation | Must show | Can hide |
| :--- | :--- | :--- |
| Solo leveling and questing | Quest tracker, route, gathering nodes | Group and raid frames |
| Gathering and farming | Minimap, gathering nodes, rare alerts, bags | Large unit frames |
| Group and dungeon | Party frames, threat, cooldowns, dungeon route | Quest tracker |
| Raid | Raid frames, threat, boss reminders, consumables | Most quality-of-life windows |
| Auction house | TSM window, bags, mail | Combat elements |

## Screen zones

| Zone | Use |
| :--- | :--- |
| Center | Free for the game world |
| Just below center | Player and target information, threat |
| Bottom | Action bars |
| Corners | Information that is read now and then: minimap, tracker, chat, meters |

## Principles

- **Symmetry:** player information left of the center line, target information mirrored on the right.
- **Clarity:** every element has one place and one owner addon; nothing overlaps.
- **Information when needed:** elements that only matter in a fight or a group appear only then.

The screen is 3840 × 2160 (`GxFullscreenResolution`, render scale 1); positions are planned on that grid.

## How elements are placed

| Element | How it is placed |
| :--- | :--- |
| Addon frames | Exact position and scale written in the addon's saved settings, with the game closed and a backup made; checked in game afterwards |
| Naowh Forever frames | Its own layout editor; positions are in its saved settings and are set the same way where possible |
| Blizzard frames | Edit Mode layout `Personal` (renamed from `test`), placed in game |

Changes are made one addon at a time.

## Method

1. One screenshot of the current screen per situation.
2. A screen map per situation that gives every element one zone and one owner addon.
3. Elements are placed in game with Edit Mode and the addons' own move options.
4. A new screenshot checks the result; positions are recorded from `layout-local.txt` and the Edit Mode files so the layout can be restored.

<Badge type="warning" text="Planned" />

## Elements that only show sometimes

Every element needs a fixed place, also the ones that are hidden most of the time. Naowh Forever's HUD Editor keeps a position for each of these (read from my saved settings on December 20, 2026):

| Group | Elements |
| :--- | :--- |
| Loot | Loot feed (left of IceHUD today), its gold per hour line and alert, loot roll bars, BiS drop toast |
| Character | XP ticker, XP bar, reputation bar, low health warning, gear and gear reminders, trinkets |
| Combat | Threat, swing timer, GCD tracker, focus cast bar, combat alert, blessings, buffs, damage meter, boss shield and power bars, alerts |
| Bags and food | Bag space, food bar |
| Travel | Flight point reminder, waypoint navigator, transport zone timer, zone info, tracking reminder, gathering, camp, lava jumps |
| Other | Trainer, scores, writ panel, quiz, marker bar, RestedXP window, status, timer |

The layout gives each a place in its zone; the full map comes with the chosen layout.

## Action bars

My bars are not equally full, and I use action bar 4 for less urgent but important spells. For symmetry: each bar shows only as many buttons as it uses (Edit Mode: number of icons), all bars are centred on the same axis, and bar 4 gets a fixed, mirrored spot (for example a short bar on each side of the centre stack, or one vertical bar at the right edge balanced by the chat's height on the left). Naowh's Action Bars sets can then load the right bars per role by themselves.

## Chosen direction: symmetric (B2)

The symmetric layout is the base, tested in game with a dungeon before details are fixed. Every element has a place, also the ones that only show sometimes:

| Zone | Left | Centre | Right |
| :--- | :--- | :--- | :--- |
| Top | RestedXP guide, XP ticker and bar, shortcut buttons (dungeons, BiS list, journal, routes) | Compass and zone timer, buffs, debuffs | Flight point reminder and tracking, minimap |
| Middle | Party frames; loot feed and loot rolls next to IceHUD's left arc | Character, IceHUD arcs (wider), skill-up text | Boss reminders and alerts, focus frame with the tank's target next to the right arc; Questie tracker |
| Bottom | Chattynator | Cooldowns, cast bar, buff reminders and restock, bars 3-2-1 centred, bar 4 split in a left and right half, Naowh item buttons, bag space with the cheapest item, food bar, durability | Damage meter, the same size as the chat |

Bars show only the buttons they use, so the stack stays centred even when bars are not full.
