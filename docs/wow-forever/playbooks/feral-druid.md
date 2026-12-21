# Feral Druid

Courteney Ox. Cat for questing and damage, Bear for tanking and big pulls. Build: [Icy Veins – Feral Druid DPS and Tank (WoW Forever)](https://www.icy-veins.com/wow-forever/feral-druid-melee-dps-and-tank-pve-guide), leveling page [feral-druid-leveling](https://www.icy-veins.com/wow-forever/feral-druid-leveling).

## What is different in Forever

- Bear and Cat damage scale with **weapon DPS**; Rake, Rip and Swipe scale with attack power. Weapon DPS is the top stat.
- **Lacerate** (25), **Primal Bite** and **Shifting Power** (40) are core. Shifting Power turns mana into energy without leaving Cat Form.
- Weapon procs, enchants and most consumables work in form.
- Only two-handed maces, polearms and staves are worth using.

## Build (talent order)

| Level | Talents |
| :--- | :--- |
| 10–19 | Ferocity (cheaper Maul, Swipe, Claw, Rake) |
| 20+ | Feral Instinct, Feral Swiftness, then Feral Charge, Savage Fury, Sharpened Claws |
| 25–39 | Toward Lacerate and Blood Frenzy, then the remaining damage talents |
| 40 | Primal Bite and Shifting Power |
| 41–60 | Passive damage talents in Restoration and Balance |

Icy Veins does not list the point for every single level; follow this order and spend each point as it comes.

## Spells

| Train | Skip (Suggestion) |
| :--- | :--- |
| Every rank of: Claw, Shred, Rake, Rip, Ferocious Bite, Ravage, Pounce, Maul, Swipe, Lacerate, Demoralizing Roar, Faerie Fire (in Forever one spell, usable in every form), Growl, Bash, Feral Charge, Prowl, Dash, Mark of the Wild, Thorns, Rejuvenation, Healing Touch, Regrowth, Abolish Poison, Remove Curse, Rebirth, Innervate | Higher ranks of Wrath, Moonfire, Starfire, Hurricane, Entangling Roots, Hibernate, Soothe Animal: you never cast them in Cat or Bear. Keep rank 1 for pulling or utility. Heals: train them, they matter for Restoration later |

## Bars

### Bar 1 per form (keys 1–6, 7–9 clicked)

| Key | Cat | Bear | Caster (no form) |
| :--- | :--- | :--- | :--- |
| 1 | Claw (builder) | Maul (macro, starts attack) | Wrath |
| 2 `é` | Pounce / Rake (macro) – opener | Swipe | Moonfire |
| 3 | Ferocious Bite | Demoralizing Roar | Rejuvenation |
| 4 | Rip | Primal Bite (40) | Healing Touch |
| 5 | Shred | Bash | Regrowth |
| 6 | Ravage | Lacerate (25) | Entangling Roots |
| 7 (click) | Prowl | Enrage | Innervate |
| 8 (click) | Dash | Frenzied Regeneration | Tranquility |
| 9 (click) | Cower | Challenging Roar | Rebirth |
| 10–11 | – | – | Hibernate, War Stomp |
| 12 | Cure (macro) | – | Cultivation |

### Mouse

| Button | Key | Macro | From level |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Shifting Bark: Shifting Power, Shift: Barkskin | 40 (Barkskin earlier) |
| Thumb front | F7 | Pull: Faerie Fire, any form | 18 |
| Thumb back | F8 | Int: Feral Charge | 20 (talent) |
| Left front | F9 | Growl (goes Bear first) | 10 |
| Left back | F10 | Nature's Grasp | 10 |
| Scroll left | F11 | Cat; Shift: Travel, in water Aquatic | 20 / 30 / 16 |
| Scroll right | F12 | Bear; Shift: mount | 10 |

Bar 2, slots 8–12: Healthstone on 10, Remove Curse on 12.

Bar 3: Transformative Cocoon, Emblem of Slamming, R.O.I.D.S., pet, Aquatic Form, Teleport: Moonglade.

Bar 4 (side bar, click only): Cozy Sleeping Bag, Rebirth, Revive, Buff (macro; Thorns is Shift on it).

## Macros

Courteney's macros, checked in game on December 21, 2026. Forms on Courteney: 1 Dire Bear, 2 Aquatic, 3 Cat, 4 Travel (`[form:1]` is Bear, `[form:3]` is Cat). Rotations stay manual: no one-button sequence macros.

::: warning Fixed December 21, 2026
- **Pull** used `Faerie Fire (Feral)`. That spell does not exist in Forever: Faerie Fire is one spell that works in Bear and Cat too (checked in game). In a form the macro cast nothing. It now casts plain Faerie Fire.
- **Growl** shifted with `Bear Form`, which no longer exists once Dire Bear Form is learned. It now uses Dire Bear Form.
- **Cure** cast Abolish Poison and Remove Curse in one press; the second always failed on the global cooldown. Now: Abolish Poison, Shift for Remove Curse.
:::

### Bear (F12)

```lua
#showtooltip [mod:shift] Veteran Adventurer's Loyal Companion; Dire Bear Form
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Dire Bear Form
```

**What it does, exactly:** with Shift, a random favorite mount (or dismount when mounted). Without Shift, Dire Bear Form; pressed in Bear it leaves Bear. Do not change it: the mount line took a lot of debugging.

**Test:** F12: you become a bear; F12 again: back to caster. Shift+F12 outside: a mount; again: dismount.

### Cat (F11)

```lua
#showtooltip Cat Form
/cast [mod:shift,swimming] Aquatic Form; [mod:shift] Travel Form; Cat Form
```

**What it does, exactly:** without Shift, Cat Form. With Shift: Aquatic Form when swimming, Travel Form on land (outdoors only).

**Test:** F11: Cat. Shift+F11 outside on land: Travel Form. Shift+F11 in water: Aquatic Form.

### Maul (Bear key 1)

```lua
#showtooltip Maul
/cleartarget [dead][help]
/targetenemy [noexists]
/startattack
/cast Maul
```

**What it does, exactly:** drops a dead or friendly target, targets the nearest enemy if you have none, starts auto-attack and queues Maul on your next swing (needs rage).

**Test:** in Bear with no target near a mob, press 1: the mob gets targeted, you attack, and with enough rage the Maul button lights up until the next swing hits.

### Pull (F7)

```lua
#showtooltip Faerie Fire
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Faerie Fire
```

**What it does, exactly:** the same target finder as Maul, then Faerie Fire on the target, in caster, Bear or Cat.

**Test:** in Bear with no target, near a mob, press F7: the nearest mob gets targeted and gets the Faerie Fire debuff (purple glow) and comes to you. Do the same in Cat (it breaks Prowl, so not as a Prowl opener). If the button shows red or "Out of range", walk closer (30 yards).

### Growl (F9)

```lua
#showtooltip Growl
/cast [noform:1] Dire Bear Form
/cast Growl
```

**What it does, exactly:** if you are not in Bear, the first press shifts to Dire Bear Form; in Bear it taunts your target.

**Test:** in Bear with a mob targeted that is hitting someone else, press F9: the mob turns to you. In caster or Cat, press F9 once: you become a bear; press again: Growl (the shift starts a global cooldown, so expect two presses from another form).

### Rake (Cat key 2 `é`)

```lua
#showtooltip
/cast [stealth] Pounce; Rake
```

**What it does, exactly:** from Prowl (stealth), Pounce (stun opener); otherwise Rake.

**Test:** in Cat, Prowl, stand behind or next to a mob and press `é`: Pounce stuns it. Out of stealth, press `é`: Rake (bleed on the target).

### Shifting Bark (F6)

```lua
#showtooltip Shifting Power
/cast [mod:shift] Barkskin; Shifting Power
```

**What it does, exactly:** without Shift, Shifting Power (energy, at 50 energy or less); with Shift, Barkskin.

**Test:** in Cat with low energy, F6: energy refills. Shift+F6 in any form: the Barkskin buff appears.

### Buff (side bar, clicked)

```lua
#showtooltip
/cast [mod:shift,help,nodead][mod:shift,@player] Thorns; [help,nodead][@player] Mark of the Wild
```

**What it does, exactly:** without Shift, Mark of the Wild on your friendly living target, otherwise on you. With Shift, Thorns the same way. No mouseover: on a clicked button the mouse is over the button itself.

**Test:** no target, click: Mark of the Wild on you. Target a friendly player, click: they get it. Shift+click: Thorns.

### Int (F8)

```lua
#showtooltip
/cast [form:1] Feral Charge; [form:3] Feral Charge
```

**What it does, exactly:** Feral Charge on your target, only in Bear or Cat (in caster it does nothing).

**Test:** in Bear, target a mob 8–25 yards away, F8: you charge to it (in Bear it also interrupts). In Cat: you leap to it.

### Cure (Cat key 12)

```lua
#showtooltip
/cancelform
/cast [mod:shift,@player] Remove Curse; [@player] Abolish Poison
```

**What it does, exactly:** leaves your form, then Abolish Poison on yourself; with Shift, Remove Curse on yourself. You shift back yourself (F11 or F12).

**Test:** in Cat, press it: you are in caster form and get the Abolish Poison buff. Shift+press: Remove Curse is cast (it says "Nothing to dispel" without a curse, which is fine).

Declined for now: Cure on mouseover, Rebirth on mouseover, Lacerate on Bear key 2, a Claw/Shred split.

## Level guide

| Level | New | One mob | Several mobs | Tanking (dungeon) |
| :--- | :--- | :--- | :--- | :--- |
| 1–9 | Wrath, Moonfire, Rejuvenation, Healing Touch | Wrath to pull, Moonfire, melee; heal between fights | Avoid; Entangling Roots one | – |
| 10–19 | Bear Form (quest), Growl, Maul, Demoralizing Roar, Swipe, Bash; Aquatic Form 16; Faerie Fire 18 | Bear: Faerie Fire (F7), Maul at 35+ rage, Swipe filler | Bear: Demoralizing Roar, Swipe | Faerie Fire every target, Swipe, Growl (F9) on loose mobs |
| 20–24 | Cat Form + Prowl (quest), Claw, Rake, Rip, Feral Charge | Cat: Prowl, opener on `é`, Claw to 4–5 combo points, Rip if it lives long, else Ferocious Bite | Bear instead | As 10–19 |
| 25–29 | Lacerate | Cat as 20; Rake when its bleed is down | Bear | Lacerate filler, Swipe on packs, Maul at 35+ rage |
| 30–39 | Travel Form (Shift+F11); Ravage and Shred as soon as the trainer has them | Prowl → Ravage (behind) → Shred/Claw → Rake → Rip or Bite at 4+ | Bear | As 25 |
| 40–60 | Dire Bear Form, Primal Bite, Shifting Power | Cat: keep Rake and Rip up; Shifting Power (F6) at 50 energy or less; Ferocious Bite at 5 points when Rip has 4+ seconds left and you have 70+ energy | Bear: Faerie Fire on all, Primal Bite on cooldown, Swipe filler, Maul at 35+ rage | Primal Bite on cooldown, Lacerate to 5 stacks and refresh before it drops, Maul at 35+; packs: Swipe replaces Lacerate |

Always: Mark of the Wild and Thorns on yourself out of combat; Enrage out of combat before a bear pull.

## Related

- [Character page](../characters/courteney-ox)
- [Keybind scheme](../controls/keybind-scheme)
