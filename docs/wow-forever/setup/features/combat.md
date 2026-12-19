# Combat

Everything shown during a fight: health and power, target, cast bars, combo points, threat, swing timer, debuffs and buff reminders. Five addons work in this area, and most functions are covered two or three times.

## Who does what

**Used** means switched on in my saved settings. **Available** means the addon has the feature, but it is off or its state is not recorded.

| Function | IceHUD | Threat Plates | Naowh Forever: Combat | Other | Proposed owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Own health and mana | Used (arcs around the character) | – | – | Blizzard player frame | IceHUD |
| Druid mana while in a form | Available (Alt Mana, Druid Energy used) | – | Available (Druid Mana) | – | IceHUD |
| Target health and mana | Used | Used (nameplate) | – | Blizzard target frame | IceHUD + nameplate |
| Cast bars | Used (own and target) | Available (on nameplates) | – | Blizzard cast bar | IceHUD |
| Global cooldown | Used | – | – | – | IceHUD |
| Combo points | Available (Combo Points Bar) | Used (on the target's nameplate) | – | Blizzard target frame | Threat Plates |
| Threat color per enemy | – | Used (core feature) | – | – | Threat Plates |
| Threat on current target | Used (Threat bar) | Available (Threat widget) | – | – | Open |
| Threat list of the group | – | – | Used (Threat Meter, seen in game) | – | Naowh Forever, in groups |
| Swing timer | Available (Swing Timer) | – | Available (Swing Timer) | – | Open |
| Debuffs on the target | Available (Target Info) | Available (Auras widget) | Available (Raid Debuffs: Sunder Armor, Faerie Fire, Demoralizing Roar and more) | – | Open |
| Quest mobs marked | – | Used (Quest widget) | – | Questie | Threat Plates |
| Missing buffs | – | – | Available (Aura Buffs) | ForeverBuffed; GlowingBars | Open |
| Consumables | – | – | Available (Consumable Bar) | ForeverBuffed | Open |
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
