# UI layout

Where every element sits on screen, per situation, so no two elements overlap. Built in phase 4, after each category has one owner addon.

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

## Method

1. One screenshot of the current screen per situation.
2. A screen map per situation that gives every element one zone and one owner addon.
3. Elements are placed in game with Edit Mode and the addons' own move options.
4. A new screenshot checks the result; positions are recorded from `layout-local.txt` and the Edit Mode files so the layout can be restored.

<Badge type="warning" text="Planned" />
