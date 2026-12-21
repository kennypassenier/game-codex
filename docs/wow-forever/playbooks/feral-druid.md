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

Current macros on Courteney (checked December 21, 2026). Do not change Bear: the mount line took a lot of debugging.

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
-- Maul (Bear key 1): finds a target if you have none, starts auto attack
#showtooltip Maul
/cleartarget [dead][help]
/targetenemy [noexists]
/startattack
/cast Maul
```

```lua
-- Buff (side bar, clicked): Mark of the Wild; Shift = Thorns. On your friendly target, else on yourself
-- (no mouseover: on a clicked button the mouse is over the button itself)
#showtooltip
/cast [mod:shift,help,nodead][mod:shift,@player] Thorns; [help,nodead][@player] Mark of the Wild
```

```lua
-- Pull (F7): nearest enemy, the right Faerie Fire for the form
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
-- Rake (Cat key 2 "é"): Pounce from stealth, Rake otherwise
#showtooltip
/cast [stealth] Pounce; Rake
```

```lua
-- Shifting Bark (F6)
#showtooltip Shifting Power
/cast [mod:shift] Barkskin; Shifting Power
```

Also present: Int (Feral Charge, F8) and Cure (Abolish Poison + Remove Curse, Cat key 12).

Declined for now: Cure on mouseover, Rebirth on mouseover, Lacerate on Bear key 2, a Claw/Shred split. Rotations stay manual: no one-button sequence macros.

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
