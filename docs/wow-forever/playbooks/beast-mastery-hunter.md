# Beast Mastery Hunter

Shania Gooris. The pet tanks, you shoot, and from 25 the Forever-only **Summon Hawk** is your main damage button. Build: [Icy Veins – Beast Mastery Hunter (WoW Forever)](https://www.icy-veins.com/wow-forever/beast-mastery-hunter-ranged-dps-pve-guide), leveling page [beast-mastery-hunter-leveling](https://www.icy-veins.com/wow-forever/beast-mastery-hunter-leveling).

## What is different in Forever

- **Summon Hawk** (25): summons a hawk on your target, up to two at once. Shares its cooldown with Arcane Shot and does more damage, so Arcane Shot is only for spare mana.
- The pet scales with your stats, so Beast Mastery keeps growing to 60.
- Bear is the recommended leveling pet (Swipe cleaves).

## Build (talent order)

| Stage | Talents |
| :--- | :--- |
| 10 | Deadly Aspects; damage before Endurance Training |
| Early utility | Pathfinding (faster Cheetah), Improved Revive Pet |
| Rush | Summon Hawk, then straight down Beast Mastery to Bestial Wrath |
| After 31 BM | 10 points in Lethal Attacks and Careful Aim, then Endurance Training |
| Last points | Hawk Eye, Spirit Bond or Improved Tracking |

## Spells

| Train | Skip (Suggestion) |
| :--- | :--- |
| Every rank of: Serpent Sting, Arcane Shot (still shares Hawk's cooldown, keep it current), Multi-Shot, Aimed Shot, Hunter's Mark, Mend Pet, Concussive Shot, Raptor Strike, Wing Clip, traps, Volley, Aspect of the Hawk, Feign Death, Rapid Fire | Higher ranks of Mongoose Bite and Scorpid Sting if you never press them; Aspect of the Monkey past rank 1 |

## Bars

### Bar 1 (no forms: fixed)

| Key | Spell |
| :--- | :--- |
| 1 | Opener: Hunter's Mark + pet attack + Auto Shot (macro) |
| 2 `é` | Auto Shot on mouseover or target (macro) |
| 3 | Serpent Sting |
| 4 | Aimed Shot (when trained), before that Arcane Shot |
| 5 | Concussive Shot |
| 6 | Mend Pet |
| 7 (click) | Rapid Fire |
| 8 (click) | Intimidation |
| 9 (click) | Bestial Wrath |

### Mouse

| Button | Key | Macro | From level |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Pet attack / follow toggle | 10 |
| Thumb front | F7 | Multi-Shot | when trained |
| Thumb back | F8 | Summon Hawk | 25 |
| Left front | F9 | Freezing Trap (Feign Death first in combat) | when trained |
| Left back | F10 | Melee panic: Wing Clip + Raptor Strike | 1 |
| Scroll left | F11 | Disengage; Shift: Aspect of the Cheetah | – / 20 |
| Scroll right | F12 | Feign Death; Shift: mount | 30 |

Side bar: Aspects (Hawk, Monkey, Pack at 40), Call/Revive/Mend pet macro, Feed Pet, Dismiss Pet, pet passive, tracking, Explosive Trap, Volley, Arcane Shot.

## Macros

```lua
-- Opener (key 1)
#showtooltip Hunter's Mark
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Hunter's Mark
/petattack
/cast !Auto Shot
```

```lua
-- Auto Shot (key 2 "é"): pet follows if it has nothing to do, otherwise attacks with you
#showtooltip Auto Shot
/petfollow [@target,noexists]
/petattack [@pettarget,noexists]
/cast [@mouseover,harm,nodead][] !Auto Shot
```

```lua
-- Summon Hawk (F8)
#showtooltip Summon Hawk
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Summon Hawk
/cast !Auto Shot
```

```lua
-- Multi-Shot (F7)
#showtooltip Multi-Shot
/cast Multi-Shot
/cast !Auto Shot
```

```lua
-- Pet toggle (F6)
#showtooltip
/petattack [@pettarget,noexists]
/petfollow [@pettarget,exists]
```

```lua
-- Freezing Trap (F9)
#showtooltip Freezing Trap
/cast [combat] Feign Death
/petpassive [combat]
/cast Freezing Trap
```

```lua
-- Melee panic (F10)
#showtooltip Wing Clip
/startattack
/cast Raptor Strike
/cast Wing Clip
```

```lua
-- Disengage / Cheetah (F11)
#showtooltip
/cast [mod:shift] Aspect of the Cheetah; Disengage
```

```lua
-- Feign Death / mount (F12)
#showtooltip
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Feign Death
```

```lua
-- Pet all-in-one (side bar): Shift or dead = Revive, no pet = Call, otherwise Mend
#showtooltip
/cast [mod:shift] Revive Pet; [@pet,dead] Revive Pet; [nopet] Call Pet; Mend Pet
```

```lua
-- Pet stop (side bar)
/petstopattack
/petpassive
/petfollow
```

## Level guide

| Level | New | One mob | Several mobs |
| :--- | :--- | :--- | :--- |
| 1–9 | No pet | Auto Shot while backing off, Raptor Strike (F10) when it reaches you | One at a time |
| 10–19 | Pet (class quest at 10; tame a bear) | Opener (1), let the pet take aggro, Serpent Sting, Auto Shot; Mend Pet when low | Pet on the main target, Concussive Shot the second |
| 20–24 | Aspect of the Cheetah (Shift+F11) | As 10 + Aimed Shot when available | As 10 + Multi-Shot (F7) |
| 25–29 | Summon Hawk | Mark, pet in, Serpent Sting, Summon Hawk (F8) on cooldown keeping 2 hawks, Aimed Shot, Auto Shot; Disengage if you pull aggro | Multi-Shot instead of Aimed Shot, Explosive Trap; pet struggles to hold several |
| 30–39 | Feign Death (F12) | As 25; Intimidation (8) often: stun and pet threat | As 25; Freezing Trap (F9) one add |
| 40–60 | Bestial Wrath, Aspect of the Pack | As 25; Bestial Wrath and Rapid Fire on elites; Arcane Shot only when mana is full and 2 hawks have 6+ s left | Multi-Shot, Explosive Trap, Volley on big packs |

Always be attacking: Auto Shot and the pet kill normal mobs on their own.

## Related

- [Character page](../characters/shania-gooris)
- [Keybind scheme](../controls/keybind-scheme)
