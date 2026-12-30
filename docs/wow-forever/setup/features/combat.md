# Combat

Everything shown during a fight: health and power, target, cast bars, combo points, threat, swing timer, debuffs and buff reminders. Five addons work in this area, and most functions are covered two or three times.

::: warning Combat restrictions in Forever
WoW Forever uses the addon restrictions of the modern client: during combat, addons can see and act on less information, especially about buffs and debuffs. WeakAuras does not work for this reason. The game has its own Cooldown Manager (`/cdm`), Damage Meter and Swing Timer instead, switched on under Advanced Options and placed with Edit Mode. Source: [Icy Veins, October 30, 2026](https://www.icy-veins.com/wow-forever/news/no-weakauras-in-wow-forever-heres-what-to-use-instead/).
:::

::: info New layout on trial since December 30, 2026
Forever Unit Frames replaces IceHUD for the player, target, party and focus frames, cast bars, combo points and threat bar. The rows about IceHUD below describe the setup before the trial; they are rewritten once the new layout is approved. What changed: [action log](../action-log#december-30-2026).
:::

## Who does what

**Used** means switched on in my saved settings. **Available** means the addon has the feature, but it is off or its state is not recorded.

| Function | IceHUD | Threat Plates | Naowh Forever: Combat | Other | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Own health and mana | Used (arcs around the character) | – | – | Blizzard player frame | IceHUD |
| Druid mana while in a form | Available (Player Alt Mana: shows mana while shapeshifted) | – | Available (Druid Mana) | – | IceHUD |
| Target health and mana | Used | Used (nameplate) | – | Blizzard target frame | IceHUD + nameplate |
| Cast bars | Used (own and target) | Available (on nameplates) | – | Blizzard cast bar | IceHUD |
| Cooldowns and buffs to watch | Available (Custom Bar for an aura, Custom CD Bar for a cooldown) | – | – | Blizzard Cooldown Manager; GlowingBars highlights ready cooldowns | Blizzard Cooldown Manager + GlowingBars; IceHUD custom bars to test |
| Global cooldown | Used | – | – | – | IceHUD |
| Combo points | Available (Combo Points Bar) | Used (on the target's nameplate) | – | Blizzard target frame | Threat Plates |
| Threat color per enemy | – | Used (core feature) | – | – | Threat Plates |
| Threat on current target | Used (Threat bar) | Available (Threat widget) | – | – | IceHUD |
| Threat list of the group | – | – | Off since December 20, 2026 (Threat Meter) | – | None |
| Swing timer | Available (Swing Timer) | – | Available (Swing Timer) | Blizzard Swing Timer (Advanced Options) | IceHUD, or Blizzard |
| Debuffs on the target | Available (Target Info) | Available (Auras widget) | Available (Raid Debuffs: Sunder Armor, Faerie Fire, Demoralizing Roar and more) | – | Open |
| Quest mobs marked | – | Used (Quest widget) | – | Questie | Threat Plates |
| Missing buffs | – | – | Available (Aura Buffs) | ForeverBuffed; GlowingBars | ForeverBuffed (bar), GlowingBars (buttons) |
| Consumables | – | – | Available (Consumable Bar) | ForeverBuffed; Naowh QoL Restock Reminder (used: "Restock — Food 3 left" in the screen center) | Open |
| Paladin blessings | – | – | Available (Blessings; on in some saved profiles) | – | Naowh Forever, paladins only |
| Gear sets | – | – | Available (Gear Sets; on in some saved profiles) | – | Naowh Forever |
| Action button highlights | – | – | – | GlowingBars: missing buffs, procs, low reagents, ready cooldowns | GlowingBars |
| Custom counters | Used: "Sunders" counts Sunder Armor on the target | – | – | – | Per class |

## Current settings worth knowing

| Addon | Setting | Value | Effect |
| :--- | :--- | :--- | :--- |
| IceHUD | Profile | `Default` for every character | Warrior, druid and mage share one HUD, including the Sunder Armor counter |
| IceHUD | Look | Preset `BloodGlaives`, texture `CleanCurves`, scale 1.3 | – |
| IceHUD | Druid Energy | Hidden in Travel Form | – |
| IceHUD | Target of Target, absorbs | Off | – |
| Threat Plates | Profile | `Personal` on Courteney, Laura and Keira; `Default` on the others | Unused profiles `DRUID` and `Courteney Ox` also exist |
| Threat Plates | Combo points | On, also in headline view | – |
| Threat Plates | Friendly nameplates | Hidden for players, NPCs, pets, guardians, minions and totems | – |
| Threat Plates | Plate size | 197 × 28 | – |

## Overlap to resolve

1. **Threat is shown three times.** The nameplate color always stays. The open choice is the extra display: IceHUD's bar (one target, always visible) or Naowh's Threat Meter (whole group, most useful when tanking in a group).
2. **Combo points can show twice.** Threat Plates already shows them on the target; IceHUD's Combo Points Bar can stay off.
3. **Druid mana is offered twice.** IceHUD and Naowh both show mana while in a form; one is enough.
4. **Swing timer is offered twice.** IceHUD and Naowh each have one; pick one or none.
5. **Missing buffs are offered three times.** ForeverBuffed, Naowh's Aura Buffs and GlowingBars overlap; GlowingBars highlights buttons, the other two show a reminder.
6. **Blizzard's player and target frames** duplicate IceHUD; hiding them is decided in [UI layout](../ui-layout).
7. **One IceHUD profile for all classes.** A profile per class and role fixes the warrior counter on the druid and enables the [role switch](./#role-switch).

## Decisions

| Date | Decision |
| :--- | :--- |
| 2026-12-19 | Threat: IceHUD threat bar and Threat Plates colors only; Naowh Threat Meter off |
| 2026-12-19 | IceHUD stays the HUD: player bars left of the character, target bars right, as now |
| 2026-12-30 | On trial, replaces the two IceHUD decisions above: Forever Unit Frames instead of IceHUD, frames at the bottom center; threat is green, yellow or red on the threat bar and the nameplates |
| 2026-12-19 | Threat Plates stays; combo points on the target's nameplate |
| 2026-12-19 | Reminders sit in a prominent place outside the center of the screen |
| 2026-12-30 | On trial, replaces the ForeverBuffed place below: its bar sits left of the player frame. The addon stays, because it warns about missing buffs, poisons and food, which Forever Unit Frames does only for group buffs |
| 2026-12-19 | ForeverBuffed bar stays above action bar 3 |
| 2026-12-19 | Expiring auras are watched on the nameplates, with a subtle highlight before they run out |

## IceHUD spacing

Wish: more room between the bars and the character, so the HUD feels more open. In IceHUD's settings, the gap between the left and right bars and the vertical offset set that; the value is chosen in game with the layout.

## IceHUD target setup

| Bar | Shows | Color |
| :--- | :--- | :--- |
| Player Health | Health | Green, always; low-health color change off |
| Player Mana | Mana in caster form; energy in Cat Form; rage in Bear Form | Mana blue, energy yellow, rage as now |
| Player Alt Mana | Mana while in Cat or Bear Form | Blue |
| Target Health, Target Mana | Same on the right side | Same colors |

Each power type has its own color under IceHUD's Colors page (`PlayerHealth`, `PlayerMana`, `PlayerAltMana`, `PlayerEnergy`, `PlayerRage`, plus the `Min`, `Mid` and `MaxHealthColor` used for the low-health change). Steps follow when the addon is set up.

## Reminders: proposed layout

| When | What | Where |
| :--- | :--- | :--- |
| Before a fight | ForeverBuffed bar: missing buffs, food, consumables, repair | Where it is now: above action bar 3, bottom center (`BOTTOM`, x 26.5, y 140.5, icons 40, locked) |
| During a fight | GlowingBars: highlights ready cooldowns, procs, missing buffs and low reagents on the action buttons | On the buttons themselves |
| During a fight | Blizzard Cooldown Manager: chosen cooldowns and buffs | Small, just below the HUD |
| Debuffs and buffs running out | Threat Plates auras on the nameplate: only mine, time left, cooldown spiral, and Highlight Expiring (color and flash below a set number of seconds) | On the nameplates, as now; subtle until an aura is about to expire |
| Keeping a debuff up (Faerie Fire) | Threat Plates expiring highlight first; IceHUD Custom Bar or the Cooldown Manager as an extra | To test in game, given the combat restrictions |
| Raids only | Naowh Raid Debuffs | Raid profile only |

Naowh Aura Buffs and Naowh Druid Mana are off: ForeverBuffed and IceHUD already do this.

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

The game's own player and target frames are hidden, because IceHUD shows the same. As DPS I set the tank as focus: the focus frame keeps his portrait on screen, and under it the frame of his target, which I click to take his target.

| Need | Proposal |
| :--- | :--- |
| Tank's portrait and his target, clickable | The game's focus frame with its "target of focus" frame stays; it gets a fixed spot next to IceHUD's target arc |
| Player and target frames | Hidden: IceHUD shows the same (IceHUD's player health module has a "hide Blizzard frame" option) |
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
