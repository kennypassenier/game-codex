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
| 1 | Opener "Hunter's Growl": Hunter's Mark + pet attack + pet Growl (macro) |
| 2 `é` | Auto Shot on mouseover or target (macro) |
| 3 | Serpent Sting |
| 4 | Arcane Shot; Aimed Shot here when trained |
| 5 | Concussive Shot |
| 6 | Mend Pet |
| 7 (click) | Rapid Fire |
| 8 (click) | Intimidation (when trained) |
| 9 (click) | Bestial Wrath (when trained) |

### Mouse

| Button | Key | Macro | From level |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Pet: attack / follow toggle | 10 |
| Thumb front | F7 | Multi-Shot | when trained |
| Thumb back | F8 | Summon Hawk | 25 |
| Left front | F9 | Freezing Trap (spell) | when trained |
| Left back | F10 | Melee panic: Wing Clip + Raptor Strike | 1 |
| Scroll left | F11 | Disengage; Shift: Aspect of the Cheetah | – / 20 |
| Scroll right | F12 | FD Mount: Feign Death; Shift: mount | 30 |

Bar 2, slots 8–12: Raptor Strike, Frost Trap, Scare Beast.

Bar 3: Aspect of the Hawk, Aspect of the Cheetah, Aspect of the Monkey.

Side bar: AiO Pet Utility (macro), Feed Pet, Beast Lore, Dismiss Pet, Tame Beast, Beast Training, tracking (Hidden, Humanoids, Beasts, Undead), Eyes of the Beast, Eagle Eye.

Pet bar: two rows at the bottom right, left of the RestedXP guide, `Ctrl+1` to `Ctrl+0`.

## Macros

Shania's macros as they are (checked December 21, 2026).

```lua
-- Hunter's Growl (key 1): opener; mark, send the pet, pet taunts
#showtooltip Hunter's Mark
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Hunter's Mark
/petattack [@pettarget,noharm][@pettarget,dead]
/cast [pet] Growl
```

**What it does, exactly:** Drops a dead or friendly target; if you then have no target, it targets the nearest enemy in front of you; casts Hunter's Mark on it; sends the pet in when the pet has no living enemy target; the pet then Growls (taunt).

**Test:** No target, near a mob, press 1: the mob gets the Hunter's Mark arrow, the pet runs to it and taunts. Press again on the same mob: the pet stays on it.

```lua
-- AutoShot (key 2 "é")
#showtooltip Auto Shot
/cleartarget [dead][help]
/targetenemy [noexists]
/cast [@mouseover,harm,nodead][] !Auto Shot
```

**What it does, exactly:** Same target finder; starts Auto Shot on the enemy under the mouse, else on your target. The `!` means a second press never stops Auto Shot.

**Test:** Mouse on empty ground, no target, press `é`: nearest enemy targeted, shooting starts (Auto Shot icon flashes). Press again: it keeps shooting. Mouse on another mob: it shoots that one, your target stays.

```lua
-- Pet (F6): attack if the pet has no target, otherwise follow
#showtooltip
/petattack [@pettarget,noexists]
/petfollow [@pettarget,exists]
```

**What it does, exactly:** If the pet has no target it attacks yours; if it already has one it comes back to you.

**Test:** Target a mob, F6: the pet attacks. F6 again: the pet comes back.

```lua
-- Multi (F7)
#showtooltip Multi-Shot
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Multi-Shot
/cast !Auto Shot
```

**What it does, exactly:** Target finder, Multi-Shot on the target (hits it and nearby enemies), then keeps Auto Shot running. Fixed December 21, 2026: it said `#showtooltop`, so the button showed no tooltip.

**Test:** Next to a group of mobs, F7: several take damage and Auto Shot continues. Hover the button: the Multi-Shot tooltip shows.

```lua
-- Hawk (F8). Fixed December 21: the last line said /cst, so Auto Shot never restarted
#showtooltip Summon Hawk
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Summon Hawk
/cast !Auto Shot
```

**What it does, exactly:** Target finder, Summon Hawk on the target, then Auto Shot.

**Test:** Target a mob at range, F8: the hawk attacks it and Auto Shot keeps going (level 25+).

```lua
-- Melee (F10)
#showtooltip Wing Clip
/startattack
/cast Raptor Strike
/cast Wing Clip
```

**What it does, exactly:** Starts melee, queues Raptor Strike on the next swing and casts Wing Clip (slow).

**Test:** With a mob next to you, F10: the mob gets the Wing Clip slow and your next swing is a Raptor Strike. Press again later for the next Raptor Strike.

```lua
-- Disengage (F11), new December 21: Shift = Aspect of the Cheetah
#showtooltip
/cast [mod:shift] Aspect of the Cheetah; Disengage
```

**What it does, exactly:** Without Shift, Disengage (jump back); with Shift, Aspect of the Cheetah.

**Test:** F11 with a mob in your face: you jump back. Shift+F11: the Cheetah aspect icon lights up (take it off before combat: you get dazed).

```lua
-- FD Mount (F12), new December 21: Shift = random favorite mount (same line as Courteney's Bear)
#showtooltip Feign Death
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Feign Death
```

**What it does, exactly:** With Shift, a random favorite mount (or dismount); without Shift, Feign Death.

**Test:** Shift+F12 outside: a mount, again: dismount. F12 in combat: you drop dead and mobs lose interest (it can be resisted: you see 'Resisted').

```lua
-- AiO Pet Utility (side bar): Shift or dead pet = Revive, no pet = Call, otherwise Mend
#showtooltip
/cast [mod:shift] Revive Pet; [@pet,dead] Revive Pet; [nopet] Call Pet; Mend Pet
```

**What it does, exactly:** Shift or a dead pet: Revive Pet. No pet: Call Pet. Otherwise Mend Pet.

**Test:** Pet dismissed: click, it is called. Pet hurt: click, the Mend Pet channel starts. Pet dead: click, Revive Pet casts. Shift+click: always Revive Pet.

Not on a bar: `Feign` (Feign Death in combat, pet passive, Freezing Trap) and `Pet Panic Button` (pet passive and follow).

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
