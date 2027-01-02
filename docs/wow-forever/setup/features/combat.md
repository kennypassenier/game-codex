# Combat

Everything shown during a fight: health and power, target, cast bars, combo points, threat, swing timer, debuffs and buff reminders. Five addons work in this area, and most functions are covered two or three times.

::: warning Combat restrictions in Forever
WoW Forever uses the addon restrictions of the modern client: during combat, addons can see and act on less information, especially about buffs and debuffs. WeakAuras does not work for this reason. The game has its own Cooldown Manager (`/cdm`), Damage Meter and Swing Timer instead, switched on under Advanced Options and placed with Edit Mode. Source: [Icy Veins, October 30, 2026](https://www.icy-veins.com/wow-forever/news/no-weakauras-in-wow-forever-heres-what-to-use-instead/).
:::

## Who does what

**Used** means switched on in my saved settings. **Available** means the addon has the feature, but it is off or its state is not recorded.

| Function | Forever Unit Frames | Threat Plates | Naowh Forever: Combat | Other | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Own health and power | Used (player frame with portrait) | – | – | Blizzard player frame | Forever Unit Frames |
| Druid mana while in a form | Available (to check on Courteney) | – | Available (Druid Mana) | – | Open |
| Target health and power | Used (target, target of target, focus and pet, each also with its target) | Used (nameplate) | – | Blizzard target frame | Forever Unit Frames + nameplate |
| Cast bars | Used (own and target, under the frame) | Used (on nameplates) | – | Blizzard cast bar | Forever Unit Frames |
| Cooldowns and buffs to watch | – | – | – | Blizzard Cooldown Manager; GlowingBars highlights ready cooldowns | Blizzard Cooldown Manager + GlowingBars |
| Global cooldown | – | – | – | – | None since IceHUD is off |
| Combo points | Used (beside the player frame) | Used (on the target's nameplate) | – | Blizzard target frame | Both |
| Threat color per enemy | – | Used (core feature) | – | – | Threat Plates |
| Threat on current target | Used (bar with percentage under the player frame, only in a group or with a pet; glow around the frame of whoever is attacked) | Used (percentage above the nameplate, only in a group or with a pet) | – | – | Forever Unit Frames + Threat Plates |
| Threat list of the group | – | – | Off since December 20, 2026 (Threat Meter) | – | None |
| Swing timer | – | – | Used (thin bars in the class color under the combo points, only in combat; ranged bar only with a ranged weapon equipped) | Blizzard Swing Timer: off | Naowh Forever |
| Raid frames | Used (10, 20 and 40 players, same look as the party frames) | – | – | Blizzard raid frames: off | Forever Unit Frames |
| Debuffs on the target | Used (above the target frame, mine larger) | Used (Auras widget, only mine) | Available (Raid Debuffs: Sunder Armor, Faerie Fire, Demoralizing Roar and more) | – | Forever Unit Frames + nameplate |
| Quest mobs marked | – | Used (Quest widget) | – | Questie | Threat Plates |
| Missing buffs | – | – | Available (Aura Buffs) | ForeverBuffed; GlowingBars | ForeverBuffed (bar), GlowingBars (buttons) |
| Consumables | – | – | Available (Consumable Bar) | ForeverBuffed; Naowh QoL Restock Reminder (used: "Restock — Food 3 left" in the screen center) | Open |
| Paladin blessings | – | – | Available (Blessings; on in some saved profiles) | – | Naowh Forever, paladins only |
| Gear sets | – | – | Available (Gear Sets; on in some saved profiles) | – | Naowh Forever |
| Action button highlights | – | – | – | GlowingBars: missing buffs, procs, low reagents, ready cooldowns | GlowingBars |

## Current settings worth knowing

| Addon | Setting | Value | Effect |
| :--- | :--- | :--- | :--- |
| Forever Unit Frames | Profile | `Personal` on every character; `Default` cannot be deleted and holds the same settings | – |
| Forever Unit Frames | Player frame | Fades to 45% out of combat | – |
| Forever Unit Frames | Threat bar | Colors are fixed in the addon (green, yellow, red) | – |
| Threat Plates | Profile | `Personal`, the only one | – |
| Threat Plates | Combo points | On, also in headline view | – |
| Threat Plates | Friendly nameplates | Hidden for players, NPCs, pets, guardians, minions and totems | – |
| Threat Plates | Plate size | Click area 197 × 34, health bar 12 high | – |

## Overlap to resolve

1. **Druid mana:** check on Courteney whether Forever Unit Frames shows it well; otherwise Naowh's Druid Mana goes on.
2. **Missing buffs are offered three times.** ForeverBuffed, Naowh's Aura Buffs and GlowingBars overlap; GlowingBars highlights buttons, the other two show a reminder.

## Decisions

| Date | Decision |
| :--- | :--- |
| 2026-12-30 | Forever Unit Frames replaces IceHUD: frames at the bottom center; threat is green, yellow or red on the threat bar and the nameplates |
| 2026-12-30 | No separate list of all enemies in combat (looked at, not wanted) |
| 2026-12-19 | Threat Plates stays; combo points on the target's nameplate |
| 2026-12-19 | Reminders sit in a prominent place outside the center of the screen |
| 2026-12-30 | The ForeverBuffed bar sits left of the player frame. The addon stays, because it warns about missing buffs, poisons and food, which Forever Unit Frames does only for group buffs |
| 2026-12-19 | Expiring auras are watched on the nameplates, with a subtle highlight before they run out |

## Reading threat

| Where | Meaning when I am not the tank |
| :--- | :--- |
| Nameplate color | Green safe, yellow close, red it attacks me. As tank the colors turn around: green means I hold it |
| Glow around my own frame | None safe, yellow almost pulling, orange or red I am attacked |
| Bar under my frame, in a group | My share of the threat needed to pull; 100% is aggro |
| Glow around a party member | That member is attacked |

## Reminders: proposed layout

| When | What | Where |
| :--- | :--- | :--- |
| Before a fight | ForeverBuffed bar: missing buffs, food, consumables, repair | Left of the player frame, icons 32, three per row, growing upwards |
| During a fight | GlowingBars: highlights ready cooldowns, procs, missing buffs and low reagents on the action buttons | On the buttons themselves |
| During a fight | Blizzard Cooldown Manager: chosen cooldowns and buffs | Small, just below the character |
| Debuffs and buffs running out | Threat Plates auras on the nameplate: only mine, time left, cooldown spiral, and Highlight Expiring (color and flash below a set number of seconds) | On the nameplates, as now; subtle until an aura is about to expire |
| Keeping a debuff up (Faerie Fire) | Threat Plates expiring highlight first; the Cooldown Manager as an extra | To test in game, given the combat restrictions |
| Raids only | Naowh Raid Debuffs | Raid profile only |

Naowh Aura Buffs is off: ForeverBuffed already does this. Naowh Druid Mana is off too; see the overlap above.

## Nameplates compared

Checked on the addons' CurseForge pages on December 20, 2026; all three list WoW Forever.

| | Threat Plates (used) | Plater | Platynator |
| :--- | :--- | :--- | :--- |
| Combo points on the nameplate | Yes, used | Not on its page | Not on its page |
| Threat color | Yes | Yes | Yes |
| Threat percentage | Yes, used | Not on its page | Not on its page |
| Auras with expiring highlight | Yes | Aura tracking | Not on its page |
| Quest mobs | Yes, used | – | Yes |
| Profiles | AceDB, fits the `Personal` rule | Profiles through the WeakAuras Companion app | Shared styles |
| Last update | December 1, 2026 | December 18, 2026 | October 26, 2026 |

Threat Plates stays: it is the only one confirmed to show combo points and threat percentage, the two things I use it for most.

Sources: [Threat Plates](https://www.curseforge.com/wow/addons/tidy-plates-threat-plates), [Plater](https://www.curseforge.com/wow/addons/plater-nameplates), [Platynator](https://www.curseforge.com/wow/addons/platynator).

## Player and target portraits, and the tank as focus

The game's own player, target, focus and party frames are replaced by Forever Unit Frames, with a portrait on the player, target and party frames. As DPS I set the tank as focus: the focus frame keeps his portrait on screen, and under it the frame of his target, which I click to take his target.

| Need | Proposal |
| :--- | :--- |
| Tank's portrait and his target, clickable | The focus frame with its target beside it, above the target of target |
| Player and target frames | Bottom center, player left and target right |
| Party frames | Stay, to click the tank and set focus |
| Keybinds | Later, together with the G502 work per character; no button is assigned now |

## Healing setup (proposed)

I have little healing experience on Courteney, so the healer layout must do as much of the work as possible. WoW Forever hides some information from addons in combat (exact health, sorting by lowest health, overhealing), so no addon can pick targets for me.

| Need | Candidate | Why |
| :--- | :--- | :--- |
| Group frames with click or mouseover healing, HoTs, incoming heals | VuhDo (lists WoW Forever, version 3.226) | Mature; up to 40 click combinations and 16 mouseover keys, so heals sit on the G502 |
| Group frames made for Forever, dispel borders | Healing Forever (WoW Forever only) | Four HoT slots with timers; highlights only debuffs I can dispel |
| Spell rank control for mana | HealKit (WoW Forever only) | Follows the highest rank or pins a cheaper one |

A separate healing chapter follows: frames, G502 mouseover bindings, which heal when, and mana management, from Icy Veins' WoW Forever restoration druid guide.

Sources: [VuhDo](https://www.curseforge.com/wow/addons/vuhdo), [Healing Forever](https://www.curseforge.com/wow/addons/forever-healing), [RankedBoost, WoW Forever healing addons](https://rankedboost.com/world-of-warcraft/forever/addons/healing/).
