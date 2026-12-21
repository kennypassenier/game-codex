# Enhancement Shaman

Spark Twain. Two-handed melee with Stormstrike, Lightning Bolt from Maelstrom Weapon, and totems. Sources: [Icy Veins – Enhancement Shaman (WoW Forever)](https://www.icy-veins.com/wow-forever/enhancement-shaman-melee-dps-pve-guide), [leveling](https://www.icy-veins.com/wow-forever/enhancement-shaman-leveling) and the [DPS tier list](https://www.icy-veins.com/wow-forever/pve-tier-list-dps-specs), read December 21, 2026.

## Why Enhancement

| Spec | Tier list (December 16, 2026, not final) |
| :--- | :--- |
| Enhancement | S: versatile, Strength or Intellect gear, Maelstrom Weapon now has Spell Hit, strong group buffs (Strength of Earth, Windfury Totem); concern: mana |
| Elemental | B: much better mana since Call of Thunder halves Lightning Bolt and Chain Lightning cost; strong cleave and AoE |

Icy Veins on Enhancement: strong burst, good in dungeons almost from the start, Fire Nova as AoE, Ghost Wolf and self-heals. Weak spots: mana (early and in fast dungeons), very high threat until Spirit Weapons, and slow leveling until Stormstrike at 25.

## What is different in Forever

- **Stormstrike**: 8 second cooldown (20 in Classic); **Improved Stormstrike** adds mana regen in combat and cooldown resets.
- **Maelstrom Weapon** makes Lightning Bolt part of the rotation (5 stacks = cast it).
- **Fire Nova** is a direct spell: real AoE.
- **Windfury Totem** is an aura; it excludes Grace of Air (no totem twisting).
- New: **Call of the Elements**, **Totemic Call**, **Totemic Recall**. Mental Dexterity and Mental Quickness make Intellect valuable.
- Two-handed only: Icy Veins says there are no plans for dual wield. A slow weapon, about 3.3–3.8 speed.

## Build (talent order, leveling)

| Level | Talents |
| :--- | :--- |
| 20 | Shamanistic Focus (shocks cost 45% less) |
| 25 | Respec toward Stormstrike (not reachable before 25) |
| 30 | Improved Stormstrike |
| 38 | Mindfulness |
| 46 | Water Shield |
| 57 | Elemental Focus |
| Also | 1 point Maelstrom Weapon, Improved Ghost Wolf, Mental Dexterity, Mental Quickness |

Legacy points: Thrill of Adventure first (if you lack 10 points), then Well Rested, then Talented. Imbue: Rockbiter before 30, then Windfury; Flametongue in groups.

## Bars

### Bar 1 (keys 1–6, 7–9 clicked)

| Key | Spell | When |
| :--- | :--- | :--- |
| 1 | Strike: finds a target and starts attacking (macro); Stormstrike line added at 25 | now |
| 2 `é` | Earth Shock (interrupts too) | when trained |
| 3 | Flame Shock | when trained |
| 4 | Fire Nova | when trained |
| 5 | Healing Wave | now |
| 6 | Lightning Bolt (cast at 5 Maelstrom stacks) | now |
| 7–9 (click) | Weapon imbue, Ghost Wolf, Totemic Recall | when trained |

### Mouse

| Button | Key | Macro | When |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Water Shield (mana) | 46 |
| Thumb front | F7 | Pull: Lightning Bolt with target finder | now |
| Thumb back | F8 | Earth Shock on the mouseover target (interrupt) | when trained |
| Left front | F9 | Earthbind Totem; Shift: Frost Shock | when trained |
| Left back | F10 | Heal: Healing Wave on the friend under the mouse, else yourself | now |
| Scroll left | F11 | Ghost Wolf | when trained |
| Scroll right | F12 | Shield Mount: Lightning Shield; Shift: mount | Shift works now; Lightning Shield when trained |

Totems go on Bar 3 (one per element, Earth – Fire – Water – Air), so they are clicked or bound later.

## Macros

Spark's macros (December 21, 2026). Each has its main spell's icon.

```lua
-- Strike (key 1). At 25, add the line: /cast Stormstrike
#showtooltip
/cleartarget [dead][help]
/targetenemy [noexists]
/startattack
```

**What it does, exactly:** Drops a dead or friendly target; if you then have no target, it targets the nearest enemy in front of you; starts auto-attack. At 25 a Stormstrike line is added.

**Test:** No target near a mob, press 1: it gets targeted and you start swinging. Restored December 21, 2026 (the macro had lost its text).

```lua
-- Pull (F7)
#showtooltip Lightning Bolt
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Lightning Bolt
```

**What it does, exactly:** Same target finder, then Lightning Bolt.

**Test:** No target, F7: the nearest mob is targeted and hit by Lightning Bolt. Restored December 21, 2026.

```lua
-- Heal (F10): the mouse is over the friend in the world, so mouseover works
#showtooltip Healing Wave
/cast [@mouseover,help,nodead][@player] Healing Wave
```

**What it does, exactly:** Healing Wave on the friend under the mouse, else on you. Your target does not change.

**Test:** Mouse on empty ground, F10: you heal yourself. Mouse on a party frame: that player. Restored December 21, 2026.

```lua
-- Shield Mount (F12)
#showtooltip
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Lightning Shield
```

**What it does, exactly:** With Shift, a random favorite mount (or dismount); without Shift, Lightning Shield.

**Test:** F12: the Lightning Shield buff (when trained). Shift+F12 outside: a mount. Restored December 21, 2026.

Later (Suggestion):

```lua
-- Interrupt (F8)
#showtooltip Earth Shock
/cast [@mouseover,harm,nodead][] Earth Shock
```

## Level guide

| Level | New | One mob | Several mobs |
| :--- | :--- | :--- | :--- |
| 1–19 | Lightning Bolt, Healing Wave; shocks, Lightning Shield, first totems as trained; Rockbiter | Pull with Lightning Bolt (F7), Strike (1), Earth Shock (2) on cooldown, Heal (F10) after the fight | Earth Shock the caster, Flame Shock the second; drink between pulls |
| 20–24 | Ghost Wolf (F11), Shamanistic Focus | As above; shocks are cheaper now | Fire Nova (4) with a fire totem if mana allows |
| 25–29 | Stormstrike: add it to the Strike macro | Lightning Bolt, Stormstrike on cooldown, Earth Shock, Lightning Bolt at 5 Maelstrom stacks | Fire Nova, Strength of Earth + Searing/Magma |
| 30–45 | Improved Stormstrike, Windfury Weapon | Stormstrike (watch resets), Lightning Bolt at 5 stacks, Earth Shock, auto-attack | Fire Nova with a fire totem; Earthbind (F9) to kite |
| 46–60 | Water Shield (F6), Elemental Focus | As 30; keep Water Shield up | As 30; in groups alternate Earth and Flame Shock, Frost Shock if you pull threat |

Totems: Strength of Earth (or Stoneskin), Searing (Magma if mana allows), Mana Spring, Windfury (Grounding against casters). Totemic Recall when you move on.

## Related

- [Character page](../characters/spark-twain)
- [Keybind scheme](../controls/keybind-scheme)
