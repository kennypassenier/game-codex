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
| 3 | Shield Slam (40) | Overpower |
| 4 | Thunder Clap | Thunder Clap |
| 5 | Demoralizing Shout | Hamstring |
| 6 | Heroic Strike / Cleave (macro) | Execute |
| 7 (click) | Victory Rush | Victory Rush |
| 8 (click) | Last Stand | Retaliation |
| 9 (click) | Concussion Blow | Mocking Blow |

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

Side bar: Battle Shout, Hamstring, Disarm, Intimidating Shout, Pummel.

## Macros

```lua
-- Sunder Armor (key 1): finds a target and starts attacking
#showtooltip Sunder Armor
/cleartarget [dead][help]
/targetenemy [noexists]
/startattack
/cast Sunder Armor
```

```lua
-- Heroic Strike / Cleave (key 6): Shift = Cleave for two or more mobs
#showtooltip
/cast [mod:shift] Cleave; Heroic Strike
```

```lua
-- Bloodrage (F6)
#showtooltip
/cast [mod:shift] Berserker Rage; Bloodrage
```

```lua
-- Ranged pull (F7)
#showtooltip
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Shoot Bow
/cast Shoot Gun
/cast Shoot Crossbow
/cast Throw
```

```lua
-- Charge / Intercept / Shield Bash (F8). With Vanguard (25) Charge works in Defensive Stance
#showtooltip
/cast [mod:shift,@mouseover,harm,nodead][mod:shift] Shield Bash
/stopmacro [mod:shift]
/startattack
/cast [nocombat] Charge
/cast [combat,nostance:3] Berserker Stance
/cast [combat] Intercept
```

```lua
-- Taunt (F9)
#showtooltip
/cast [nostance:2] Defensive Stance
/cast [mod:shift] Challenging Shout; Taunt
```

```lua
-- Shield Block / Shield Wall (F10)
#showtooltip
/cast [nostance:2] Defensive Stance
/cast [mod:shift] Shield Wall; Shield Block
```

```lua
-- Battle / Berserker (F11)
#showtooltip
/cast [mod:shift] Berserker Stance; Battle Stance
```

```lua
-- Defensive Stance / mount (F12)
#showtooltip
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Defensive Stance
```

Before level 25 (no Vanguard), Charge needs Battle Stance: add `/cast [nocombat,nostance:1] Battle Stance` above the Charge line until then.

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
