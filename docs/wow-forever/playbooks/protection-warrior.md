# Protection Warrior

Flip Kowlier. Icy Veins levels a Forever warrior as Protection from level 10, with a one-hander and a shield. Build: [Icy Veins – Protection Warrior (WoW Forever)](https://www.icy-veins.com/wow-forever/protection-warrior-tank-pve-guide), leveling page [protection-warrior-leveling](https://www.icy-veins.com/wow-forever/protection-warrior-leveling).

## What is different in Forever

- **Vanguard** (talent, 25) lets you Charge in Defensive Stance: no stance dance to open a fight.
- **Tactical Mastery** keeps 10 rage on a stance change (25 with Improved Tactical Mastery).
- **Shield Specialization** and **Master of Defense** give rage from blocks, dodges and parries; **Focused Rage** makes attacks cheaper.
- **Victory Rush** at 20; **Reckless Swings** at 59.

## Build (talent order)

| Level | Talent |
| :--- | :--- |
| 10 | Class quest: Defensive Stance |
| 10–14 | Shield Specialization (5) |
| 14 | Tactical Mastery |
| 15–17 | Improved Revenge |
| 20–21 | Master of Defense (2) |
| 23 | Last Stand |
| 24 | Defiance 1 (no dungeons: Improved Bloodrage) |
| 25 | Vanguard |
| 29 | Defiance 2 (no dungeons: Improved Bloodrage) |
| 30–32 | Focused Rage |
| 33 | Concussion Blow |
| 34 | Defiance 3 (no dungeons: Improved Shield Wall) |
| 40 | Shield Slam (trained) |
| 59 | Reckless Swings |

Class quest at 30 unlocks Berserker Stance.

## Spells

| Train | Skip (Suggestion) |
| :--- | :--- |
| Every rank of: Heroic Strike, Rend, Thunder Clap, Sunder Armor, Revenge, Shield Block, Shield Bash, Taunt, Demoralizing Shout, Battle Shout, Cleave, Victory Rush, Mocking Blow, Shield Wall, Charge, Intercept, Bloodrage, Berserker Rage, Challenging Shout | Hamstring past rank 1, Overpower ranks (you are rarely in Battle Stance), Whirlwind, Slam, Execute ranks: not used in a shield build. Execute rank 1 is enough as a finisher |

## Bars

### Bar 1 per stance

| Key | Defensive Stance (main) | Battle Stance |
| :--- | :--- | :--- |
| 1 | Sunder Armor (macro, starts attack) | Heroic Strike |
| 2 `é` | Revenge | Rend |
| 3 | Demoralizing Shout; Shield Slam from 40 | Overpower |
| 4 | Thunder Clap | Thunder Clap |
| 5 | Shield Bash | Hamstring |
| 6 | Heroic Strike (Cleave macro later) | Execute (empty until trained) |
| 7 (click) | Bloodrage | Mocking Blow |
| 8–9 (click) | Victory Rush, Last Stand, Concussion Blow when trained | Retaliation when trained |
| 11 | Disarm | – |

Revenge on `é` mirrors the druid's main filler; Sunder on 1 mirrors Maul.

### Mouse

| Button | Key | Macro | From level |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Bloodrage; Shift: Berserker Rage | when trained / 30 |
| Thumb front | F7 | Ranged pull (bow, gun, throw) | 1 |
| Thumb back | F8 | Charge out of combat, Intercept in combat; Shift: Shield Bash on mouseover | at start / 30 / 12 |
| Left front | F9 | Taunt (goes Defensive); Shift: Challenging Shout | 10 |
| Left back | F10 | Shield Block; Shift: Shield Wall | when trained |
| Scroll left | F11 | Battle Stance; Shift: Berserker Stance | 1 / 30 |
| Scroll right | F12 | Defensive Stance; Shift: mount | 10 |

Bar 2, slots 8–9 (click): Battle Shout, War Stomp; slot 10 Shoot Bow.

Bar 3: Battle Stance, Defensive Stance, bandages, potion, weapons and shield for quick swaps.

State on Flip, December 21, 2026 (level 20): Bar 1 and Bar 2 as above, all mouse macros in place.

## Macros

Flip's macros (December 21, 2026). Each has the icon of its main spell.

```lua
-- Sunder attack (Defensive key 1): finds a target and starts attacking
#showtooltip Sunder Armor
/cleartarget [dead][help]
/targetenemy [noexists]
/startattack
/cast Sunder Armor
```

**What it does, exactly:** Drops a dead or friendly target; if you then have no target, it targets the nearest enemy in front of you; starts auto-attack and casts Sunder Armor (needs rage).

**Test:** No target near a mob, press 1: it gets targeted and you attack; with 15 rage the Sunder Armor debuff appears on it.

```lua
-- Rage (F6)
#showtooltip
/cast [mod:shift] Berserker Rage; Bloodrage
```

**What it does, exactly:** Without Shift, Bloodrage (rage for health); with Shift, Berserker Rage.

**Test:** Out of combat, F6: your rage bar fills a bit and you lose a little health. Shift+F6 (from 30): the Berserker Rage buff.

```lua
-- Pull (F7): ranged pull with whatever is equipped
#showtooltip
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Shoot Gun
/cast Shoot Bow
/cast Shoot Crossbow
/cast Throw
```

**What it does, exactly:** Target finder, then tries Shoot Gun, Shoot Bow, Shoot Crossbow and Throw; only the one matching the ranged weapon you wear works, the others do nothing.

**Test:** Wear a gun, bow, crossbow or thrown weapon. No target, F7: the nearest mob is targeted and shot and comes to you. With nothing in the ranged slot it does nothing.

```lua
-- Charge attack (F8), kept as it was. Before level 25 (Vanguard) Charge only works in Battle Stance
#showtooltip Charge
/startattack
/cast Charge
```

**What it does, exactly:** Starts auto-attack and charges your target.

**Test:** Target a mob 8–25 yards away in Battle Stance (from 25 also in Defensive), F8: you charge and stun it. Too close or too far: 'Out of range'.

```lua
-- Taunt (F9): goes Defensive first; Shift = Challenging Shout
#showtooltip [mod:shift] Challenging Shout; Taunt
/cast [nostance:2] Defensive Stance
/cast [mod:shift] Challenging Shout; Taunt
```

**What it does, exactly:** If you are not in Defensive Stance, the first press switches to it; in Defensive it taunts (Shift: Challenging Shout).

**Test:** In Battle Stance with a mob targeted, F9: you switch to Defensive. F9 again: Taunt, the mob turns to you. Shift+F9 in Defensive: Challenging Shout.

```lua
-- Block (F10): goes Defensive first; Shift = Shield Wall
#showtooltip [mod:shift] Shield Wall; Shield Block
/cast [nostance:2] Defensive Stance
/cast [mod:shift] Shield Wall; Shield Block
```

**What it does, exactly:** Switches to Defensive Stance when needed, then Shield Block (Shift: Shield Wall). Needs a shield.

**Test:** With a shield, in Battle Stance, F10: Defensive. F10 again: the Shield Block buff. Shift+F10: Shield Wall (long cooldown, only test it when you need it).

```lua
-- Battle (F11): Shift = Berserker Stance (30)
#showtooltip
/cast [mod:shift] Berserker Stance; Battle Stance
```

**What it does, exactly:** Without Shift, Battle Stance; with Shift, Berserker Stance.

**Test:** F11: the stance bar shows Battle. Shift+F11 (from 30): Berserker.

```lua
-- Def Mount (F12): Shift = random favorite mount
#showtooltip Defensive Stance
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Defensive Stance
```

**What it does, exactly:** With Shift, a random favorite mount (or dismount); without Shift, Defensive Stance.

**Test:** F12: Defensive Stance. Shift+F12 outside: a mount; again: dismount.

Also present, not on a bar: `Stances` (toggles Battle and Defensive).

Later (Suggestion): from 25 (Vanguard) or 30 (Intercept), Charge can grow into the full F8 macro: Charge out of combat, Intercept in combat, Shift = Shield Bash on mouseover:

```lua
#showtooltip
/cast [mod:shift,@mouseover,harm,nodead][mod:shift] Shield Bash
/stopmacro [mod:shift]
/startattack
/cast [nocombat] Charge
/cast [combat,nostance:3] Berserker Stance
/cast [combat] Intercept
```

## Level guide

| Level | New | One mob | Several mobs |
| :--- | :--- | :--- | :--- |
| 1–9 | Whatever the trainer offers: Heroic Strike, Battle Shout, Charge, Rend, Thunder Clap | Battle Shout, Charge (F8), Rend if it lives, Heroic Strike with spare rage | Thunder Clap, then one by one |
| 10–19 | Defensive Stance (quest), Shield Bash (12); Taunt, Sunder, Revenge and Shield Block as the trainer offers them | Charge in Battle, swap to Defensive (F12), Revenge whenever lit, Sunder, Shield Block on melee mobs | Thunder Clap, Revenge, Demoralizing Shout; tab-Sunder to spread threat |
| 20–24 | Victory Rush, Master of Defense, Last Stand | As 10 + Victory Rush after a kill when hurt | Cleave (Shift+6) with spare rage |
| 25–29 | Vanguard: Charge in Defensive | Charge straight from Defensive; Revenge > Sunder > Shield Block > Heroic Strike with spare rage | Thunder Clap on cooldown (hits 4), Revenge, Cleave |
| 30–39 | Berserker Stance (quest), Intercept, Berserker Rage, Focused Rage, Concussion Blow | As 25; Intercept (F8 in combat) for runners | As 25; Concussion Blow on the hardest hitter |
| 40–60 | Shield Slam | Bloodrage, Charge, Demoralizing Shout, Shield Slam / Revenge on cooldown, Shield Block vs melee, Rend and Sunder on long fights, Heroic Strike only with excess rage | Pack in front, Thunder Clap on cooldown, Shield Slam and Revenge switching targets, Cleave as rage dump |

Pool rage before a pull (Bloodrage between pulls). Let auto-attacks finish low mobs to save rage.

## Related

- [Character page](../characters/flip-kowlier)
- [Keybind scheme](../controls/keybind-scheme)
