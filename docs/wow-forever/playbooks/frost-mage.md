# Frost Mage

Laura Tesoro. Freeze, shatter, kite. Build: [Icy Veins – Frost Mage (WoW Forever)](https://www.icy-veins.com/wow-forever/frost-mage-ranged-dps-pve-guide), leveling page [frost-mage-leveling](https://www.icy-veins.com/wow-forever/frost-mage-leveling).

## What is different in Forever

- **Ice Lance** hits harder on frozen targets and can be cast while moving.
- **Fingers of Frost** procs let you shatter targets that are not frozen.
- **Winter's Chill** stacks on your target; at 5 stacks Cone of Cold cashes them in for a burst.
- **Cone of Cold with Permafrost** can keep up to 4 enemies chilled.

## Build (talent order)

Icy Veins allows leveling as Arcane and switching to Frost around 31. The Frost path:

| Stage | Talents |
| :--- | :--- |
| Start | Precision 2 (3 later), Improved Frostbolt, Frostbite 3 |
| Next | Ice Shards, Shatter |
| 20 | 11 points Frost |
| Then | Ice Block, Fingers of Frost (30: 21 points) |
| Note | Frostbite and Fingers of Frost share a proc chance: you can drop Frostbite for Improved Frost Nova and Permafrost |
| Later | Cold Snap, Improved Cone of Cold, Frost Channeling, Winter's Chill 5, Arctic Reach, Frost Warding |
| 40 | 31 points: Ice Barrier |
| Last | Arcane Subtlety |

The exact point per level is not on the page; follow this order.

## Milestones

| Level | Milestone |
| :--- | :--- |
| 13 | Greater Magic Wand (enchanter or auction house) |
| 14 | Arcane Explosion |
| 20 | Ice Lance, Blink, Evocation, capital teleports |
| 26 | Cone of Cold |
| 28 | Mana gems |
| 30 | Fingers of Frost; Icefury Wand (Mage's Wand quest) |
| 40 | Ice Barrier; portals |

## Spells

| Train | Skip (Suggestion) |
| :--- | :--- |
| Every rank of: Frostbolt, Ice Lance, Cone of Cold, Frost Nova, Blizzard, Arcane Explosion, Arcane Intellect, Frost Armor/Ice Armor, Counterspell, Polymorph, Blink, Ice Barrier, conjure food/water, mana gems | Higher ranks of Fireball, Fire Blast, Scorch, Flamestrike and Arcane Missiles once you are Frost. Frost Nova: keep it current (it is your AoE control) |

## Bars

### Bar 1 (fixed)

| Key | Spell |
| :--- | :--- |
| 1 | Frostbolt (macro, finds a target) |
| 2 `é` | Fire Blast; Ice Lance from 20 |
| 3 | Arcane Missiles; Cone of Cold from 26 |
| 4 | Arcane Explosion (14) |
| 5 | Fireball; Blizzard when trained |
| 6 | Wand (shared general macro) |
| 7 (click) | Evocation |
| 8 (click) | Cold Snap |
| 9 (click) | Cannibalize / racial |

### Mouse

| Button | Key | Macro | From level |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Wand until 28, then Mana gem; Shift: Evocation | 1 / 28 / 20 |
| Thumb front | F7 | Frost Nova | when trained |
| Thumb back | F8 | Counterspell (mouseover); empty until trained | when trained |
| Left front | F9 | Polymorph (mouseover) | when trained |
| Left back | F10 | Ice Barrier; Shift: Ice Block (Frost Ward before 40) | 40 / talent |
| Scroll left | F11 | Blink | 20 |
| Scroll right | F12 | Remove Lesser Curse (mouseover); Shift: mount | when trained |

State on Laura, December 21, 2026 (level 15): Bar 1 and the mouse as above; Arcane Explosion (14) is not trained yet: visit the trainer and put it on 4.

Side bar: Arcane Intellect, Frost/Ice Armor, Mage Armor, Dampen Magic, conjure food, water and gems, teleports and portals.

## Macros

On Laura now (checked in the game files, December 21, 2026): Bolt, Poly, Curse Mount and the shared Wand. The others below are planned for when the spells are trained; the icons of Bolt and Poly were fixed (they showed a question mark).

```lua
-- Wand (general macro, shared by every character): finds a target, never toggles the wand off
#showtooltip Shoot
/cleartarget [dead][help]
/targetenemy [noexists]
/cast !Shoot
```

**What it does, exactly:** Drops a dead or friendly target; if you then have no target, it targets the nearest enemy in front of you; starts the wand. The `!` means a second press never stops it.

**Test:** With a wand and no target, press 6: the nearest mob is targeted and the wand starts shooting.

```lua
-- Bolt (key 1)
#showtooltip Frostbolt
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Frostbolt
```

**What it does, exactly:** Same target finder, then Frostbolt on the target.

**Test:** No target near a mob, press 1: it gets targeted and Frostbolt casts. With a corpse targeted: the next mob is picked.

```lua
-- Ice Lance (key 2 "é"): also works while running
#showtooltip Ice Lance
/cast Ice Lance
```

```lua
-- Mana gem / Evocation (F6). The gem item name changes per rank: drag the gem in once or edit the name
#showtooltip
/cast [mod:shift] Evocation
/use [nomod] Mana Agate
```

```lua
-- Counterspell (F8)
#showtooltip Counterspell
/stopcasting
/cast [@mouseover,harm,nodead][] Counterspell
```

```lua
-- Poly (F9): the mouse is over the target in the world, so mouseover works here
#showtooltip Polymorph
/cast [@mouseover,harm,nodead][] Polymorph
```

**What it does, exactly:** Polymorph on the enemy under the mouse, else on your target.

**Test:** Fight mob A, mouse on humanoid or beast B, F9: B turns into a sheep, A stays your target.

```lua
-- Ice Barrier / Ice Block (F10)
#showtooltip
/stopcasting
/cast [mod:shift] Ice Block; Ice Barrier
```

```lua
-- Blink (F11)
#showtooltip Blink
/stopcasting
/cast Blink
```

```lua
-- Curse Mount (F12): Remove Lesser Curse; Shift = mount. Icon set to Remove Curse by file ID 136082
#showtooltip
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod,@mouseover,help,nodead][nomod] Remove Lesser Curse
```

**What it does, exactly:** With Shift, a random favorite mount (or dismount). Without Shift, Remove Lesser Curse on the friend under the mouse, else on your target or yourself.

**Test:** Shift+F12 outside: a mount; again: dismount. F12 with a curse on you and the mouse on empty ground: the curse is removed ('Nothing to dispel' without a curse).

```lua
-- Food and water (side bar): Shift = conjure, otherwise eat and drink
#showtooltip
/cast [mod:shift] Conjure Water
/use [nomod] Conjured Water
```

The conjured item names change per rank; update them when you train a new rank (or let Naowh's Food & Drink bar handle eating).

## Level guide

| Level | New | One mob | Several mobs |
| :--- | :--- | :--- | :--- |
| 1–13 | Frostbolt, Fireball, Frost Nova, Arcane Intellect, Frost Armor | Frostbolt at max range, Frostbolt, Fire Blast (2) to finish, wand (6) when mana is low | One at a time; Frost Nova (F7) and walk away |
| 14–19 | Arcane Explosion, Blizzard | As before | Frost Nova, step back, Arcane Explosion |
| 20–25 | Ice Lance, Blink, Evocation | Frostbolt; Ice Lance on a proc (queue it before Frostbolt lands); wand to finish | Frost Nova, Blink away, Blizzard |
| 26–29 | Cone of Cold, mana gems (28) | As 20; at 5 Winter's Chill stacks: Cone of Cold | Frost Nova, Cone of Cold, Blizzard; Cold Snap for a second Cone |
| 30–39 | Fingers of Frost | Frostbolt, Ice Lance on every Fingers of Frost proc, Cone at 5 Chill stacks | As 26 |
| 40–60 | Ice Barrier | As 30 | AoE grinding: Ice Barrier, gather the pack with the wand, Cone of Cold, Frost Nova, step back, Blizzard, Cone again; Arcane Explosion if they reach you |

Keep Arcane Intellect and Frost Armor up; pull one mob at a time early.

## Related

- [Character page](../characters/laura-tesoro)
- [Keybind scheme](../controls/keybind-scheme)
