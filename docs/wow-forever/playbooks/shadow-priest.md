# Shadow Priest

Pray Romano. Damage over time and Mind Blast, a wand between casts, Power Word: Shield to stay up. Sources: [Icy Veins – Shadow Priest leveling (WoW Forever)](https://www.icy-veins.com/wow-forever/shadow-priest-leveling), read December 21, 2026. Training levels: Naowh Forever's Training Planner (Forever's own trainer data).

## Build: the Meditation route

Icy Veins gives three leveling paths that end in the same build at 60 and recommends this one: take Meditation early for less downtime between pulls, then respec at level 40 (1 gold) for Shadowform.

| Levels | Naowh talent build |
| :--- | :--- |
| 10–40 | `Shadow (Meditation to 40)` (31 points) |
| 40–60 | Respec, then `Shadow (Respec at 40)` (51 points) |

## Spells by level (Forever trainer data)

| Level | New |
| :--- | :--- |
| 1 | Smite, Lesser Heal (known at start); Power Word: Fortitude (trainer) |
| 4 | Shadow Word: Pain, Lesser Heal rank |
| 6 | Power Word: Shield, Smite rank |
| 8 | Fade, Renew |
| 10 | Mind Blast, Desperate Prayer, Resurrection, Starshards, Touch of Weakness, Hex of Weakness, Confounding Flash, Divine Grace |
| 12 | Inner Fire |
| 14 | Psychic Scream, Cure Disease |
| 16 | Heal |
| 18 | Dispel Magic |
| 20 | Devouring Plague, Flash Heal, Holy Fire, Shackle Undead, Mind Soothe, Fear Ward, Feedback, Shadowguard, Elune's Grace, Chastise, Dark Sacrifice, Contingency Plan |
| 22 | Mind Vision |
| 24 | Mana Burn |
| 28 | Mind Flay, Holy Nova |
| 30 | Mind Control, Shadow Protection, Divine Spirit, Prayer of Healing |
| 32 | Shadow Word: Death, Abolish Disease |
| 34 | Levitate |
| 40 | Greater Heal, Penance |
| 50 | Prayer of Mending |
| 60 | Prayer of Spirit |

In Forever every priest can learn spells that used to be racial (Starshards, Touch of Weakness, Hex of Weakness, Feedback, Shadowguard, Elune's Grace, Devouring Plague and more). Which of them are worth training is not in the Icy Veins leveling text; train them and try them (**Suggestion**).

## Bars

### Bar 1 (keys 1–6, 7–9 clicked)

| Key | Spell | When |
| :--- | :--- | :--- |
| 1 | Nuke: Smite with target finder (macro); change to Mind Flay at 28 | now |
| 2 `é` | Pain: Shadow Word: Pain with target finder (macro, the opener) | 4 |
| 3 | Mind Blast | 10 |
| 4 | Devouring Plague (20), later Shadow Word: Death (32) | 20 |
| 5 | Heal: Lesser Heal on the friend under the mouse, else yourself (macro) | now |
| 6 | Wand (shared general macro) | when you have a wand |
| 7–9 (click) | Power Word: Fortitude, Inner Fire, racial Berserking; Rapid Regeneration on 10 | as trained |

### Mouse

| Button | Key | Macro | When |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Wand (until a resource button exists) | when you have a wand |
| Thumb front | F7 | Psychic Scream (AoE fear) | 14 |
| Thumb back | F8 | Silence on the mouseover enemy, else the target (interrupt, talent) | talent |
| Left front | F9 | Shackle Undead on the mouseover enemy, else the target; Shift: Mind Control | 20 (Shift: 30) |
| Left back | F10 | Shield: Power Word: Shield on the friend under the mouse, else yourself; Shift: Desperate Prayer | 6 (Shift: 10) |
| Scroll left | F11 | Shadowform | 40 (after the respec) |
| Scroll right | F12 | Fade Mount: Fade; Shift: mount | Shift works now; Fade at 8 |

## Macros

Pray's macros (created December 21, 2026, character-specific), each with its main spell's icon. A spell that is not trained yet does nothing until you learn it.

### Nuke (key 1)

```lua
#showtooltip Smite
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Smite
```

**What it does, exactly:** if your target is dead or friendly, it drops it; if you then have no target, it targets the nearest enemy in front of you; then it casts Smite (highest rank) at that target. If you already have a living enemy targeted, it keeps that target.

**Test:** stand near a mob with nothing targeted and press 1: the nearest mob in front of you gets targeted and Smite starts. Kill it, leave the corpse targeted and press 1 again: the corpse is dropped and the next mob is picked. Target a friendly player and press 1: the friend is dropped, an enemy is taken. At 28: change `Smite` to `Mind Flay` in both lines.

### Pain (key `é`)

```lua
#showtooltip Shadow Word: Pain
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Shadow Word: Pain
```

**What it does, exactly:** the same target finder as Nuke, then Shadow Word: Pain on the target. It is the opener: the pull without a cast time.

**Test (from 4):** no target, press `é`: the nearest enemy gets targeted and gets the Shadow Word: Pain debuff (visible on its nameplate and target frame). Press again on a mob that has it: the game refreshes it (no new target).

### Heal (key 5)

```lua
#showtooltip
/cast [@mouseover,help,nodead][@player] Lesser Heal
```

**What it does, exactly:** if your mouse pointer is over a living friendly player (in the world or on a party frame), it heals that player; in every other case it heals you. Your current target does not matter and does not change.

**Test:** with an enemy targeted and the mouse on empty ground, press 5: you heal yourself and keep your target. Put the mouse on a party member's frame or on a friendly player and press 5: that player is healed. Mouse on an enemy: you heal yourself. At 20: change `Lesser Heal` to `Flash Heal` (or `Heal` at 16 for a bigger, slower heal).

### Shield (F10)

```lua
#showtooltip
/cast [mod:shift] Desperate Prayer; [@mouseover,help,nodead][@player] Power Word: Shield
```

**What it does, exactly:** with Shift held, Desperate Prayer (a self-heal, always on you). Without Shift: Power Word: Shield on the living friendly player under the mouse, otherwise on you.

**Test (from 6):** mouse on empty ground, press F10: the shield appears on you (buff and the bubble). Mouse on a party frame: that player gets it. From 10, hold Shift and press F10: Desperate Prayer heals you. Pressing again while the Weakened Soul debuff is on that player gives "Cannot cast" — that is the shield's own cooldown on that person, not the macro.

### Silence (F8)

```lua
#showtooltip Silence
/cast [@mouseover,harm,nodead][] Silence
```

**What it does, exactly:** Silence on the living enemy under the mouse; if the mouse is not on one, on your target. Interrupt a healer or caster without switching target.

**Test (once the talent is learned):** target mob A, put the mouse on caster B while it casts, press F8: B's cast stops and A stays your target. Mouse on empty ground: your target gets silenced.

### Shackle (F9)

```lua
#showtooltip
/cast [mod:shift,@mouseover,harm,nodead][mod:shift] Mind Control; [@mouseover,harm,nodead][] Shackle Undead
```

**What it does, exactly:** without Shift, Shackle Undead on the enemy under the mouse, else on the target (undead only). With Shift, Mind Control on the enemy under the mouse, else on the target.

**Test (from 20):** in an area with undead, mouse on an undead mob and press F9: it gets shackled (chains), your target does not change. On a non-undead mob it says "Invalid target": correct. From 30: Shift+F9 on a humanoid takes control of it (you get its pet bar).

### Fade Mount (F12)

```lua
#showtooltip
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Fade
```

**What it does, exactly:** with Shift held it summons a random favorite mount, or dismounts you if mounted. Without Shift it casts Fade (drops threat for a moment).

**Test:** Shift+F12 outside: a mount appears (at least one mount must be marked as favorite in the mount journal; with none it does nothing). Shift+F12 again: you dismount. From 8, F12 without Shift: the Fade buff appears and you turn see-through.

### Wand (key 6 and F6, shared)

The account-wide general macro `Wand` (see the [keybind scheme](../controls/keybind-scheme)): finds a target and starts shooting with the wand; pressing it again does not stop the wand.

**Test:** with a wand equipped and no target, press 6: the nearest enemy is targeted and the wand starts shooting (auto-shot icon flashes).

## Level guide

| Level | New | One mob | Several mobs |
| :--- | :--- | :--- | :--- |
| 1–9 | Smite, Shadow Word: Pain (4), Power Word: Shield (6), Fade (8) | Pain (`é`), Nuke (1), wand (6) when you have one; Shield (F10) before the mob reaches you | Pain on both, Shield, wand |
| 10–19 | Mind Blast (3), Inner Fire, Psychic Scream (F7, 14), Heal (16) | Pain, Mind Blast, wand to finish; Shield when hit | Pain both, Psychic Scream if two reach you |
| 20–27 | Devouring Plague (4), Flash Heal, Shackle (F9) | Pain, Devouring Plague, Mind Blast, wand | Shackle undead adds; Psychic Scream |
| 28–39 | Mind Flay (change Nuke), Mind Control (Shift+F9) | Pain, Mind Blast, Mind Flay, wand at low mana | Pain on all, Mind Flay the closest |
| 40–60 | Respec to the 51-point build: Shadowform (F11), Silence (F8) | Shadowform, Pain, Mind Blast, Mind Flay, Shadow Word: Death (32) to finish | Pain on all, Psychic Scream, Silence casters |

## Related

- [Character page](../characters/pray-romano)
- [Keybind scheme](../controls/keybind-scheme)
