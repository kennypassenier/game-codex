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
| Every rank of: Claw, Shred, Rake, Rip, Ferocious Bite, Ravage, Pounce, Maul, Swipe, Lacerate, Demoralizing Roar, Faerie Fire (Feral), Growl, Bash, Feral Charge, Prowl, Dash, Mark of the Wild, Thorns, Rejuvenation, Healing Touch, Regrowth, Abolish Poison, Remove Curse, Rebirth, Innervate | Higher ranks of Wrath, Moonfire, Starfire, Hurricane, Entangling Roots, Hibernate, Soothe Animal: you never cast them in Cat or Bear. Keep rank 1 for pulling or utility. Heals: train them, they matter for Restoration later |

## Bars

### Bar 1 per form (keys 1–6, 7–9 clicked)

| Key | Cat | Bear | Caster (no form) |
| :--- | :--- | :--- | :--- |
| 1 | Claw (builder) | Maul (macro, starts attack) | Wrath |
| 2 `é` | Pounce / Rake (macro) – opener | Swipe | Moonfire |
| 3 | Ferocious Bite | Demoralizing Roar | Rejuvenation |
| 4 | Rip | Primal Bite (40) | Healing Touch |
| 5 | Ravage / Shred (macro) | Bash | Regrowth |
| 6 | Tiger's Fury (if trained) | Lacerate (25) | Entangling Roots |
| 7 (click) | Prowl | Enrage | Innervate |
| 8 (click) | Dash | Frenzied Regeneration | Tranquility |
| 9 (click) | Cower | Challenging Roar | Rebirth |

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

Side bar: Mark of the Wild, Thorns, Omen of Clarity, Teleport: Moonglade, Revive, Hibernate, Soothe Animal, Cure.

## Macros

Current macros, kept as they are, plus suggested additions.

```lua
-- Bear (F12): Shift = random favorite mount, otherwise Dire Bear Form
#showtooltip [mod:shift] Veteran Adventurer's Loyal Companion; Dire Bear Form
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Dire Bear Form
```

```lua
-- Cat (F11): Shift in water = Aquatic, Shift on land = Travel
#showtooltip Cat Form
/cast [mod:shift,swimming] Aquatic Form; [mod:shift] Travel Form; Cat Form
```

```lua
-- Pull (F7): targets the nearest enemy and casts the right Faerie Fire for the form
#showtooltip
/cleartarget [dead][help]
/targetenemy [noexists]
/cast [form:1/3] Faerie Fire (Feral)(); Faerie Fire
```

```lua
-- Growl (F9): goes Bear if needed, then taunts
#showtooltip Growl
/cast [noform:1] Bear Form
/cast Growl
```

```lua
-- Rake (Bar 1, key 2 "é"): Pounce from stealth, Rake otherwise
#showtooltip
/cast [stealth] Pounce; Rake
```

```lua
-- Shifting Bark (F6)
#showtooltip Shifting Power
/cast [mod:shift] Barkskin; Shifting Power
```

### Suggested improvements

**Suggestion – Maul with a target finder.** The same start as the Pull macro, so Bear key 1 works even without a target:

```lua
#showtooltip Maul
/cleartarget [dead][help]
/targetenemy [noexists]
/startattack
/cast Maul
```

**Suggestion – Cure on mouseover.** Your Cure macro always leaves form and only cures yourself. This one cures the party member under your mouse, or yourself, and only shifts out when needed (put it on the side bar or Shift on F10):

```lua
#showtooltip Remove Curse
/cast [@mouseover,help,nodead][@player] Remove Curse
/cast [@mouseover,help,nodead][@player] Abolish Poison
```

**Suggestion – one buff button** for the side bar: Mark of the Wild, Shift for Thorns, always on yourself unless you hover a friend:

```lua
#showtooltip
/cast [mod:shift,@mouseover,help][mod:shift,@player] Thorns; [@mouseover,help][@player] Mark of the Wild
```

**Suggestion – Rebirth and Innervate on mouseover** (Bar 1 caster 9 and 7):

```lua
#showtooltip Rebirth
/cast [@mouseover,help,dead][] Rebirth
```

**Suggestion – Lacerate instead of Swipe on key 2 in Bear for single targets.** Icy Veins' tank priority is Primal Bite > Lacerate > Maul at 35+ rage; Lacerate is the button you press most, so it belongs on 1 or 2, not 6. Swipe then moves to 6 for packs. Only change this if it does not fight your muscle memory.

**Suggestion – Shred and Claw split.** Shred only works from behind. Keep Claw on 1 (front) and the Ravage/Shred macro on 5 (behind): that is already right.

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
