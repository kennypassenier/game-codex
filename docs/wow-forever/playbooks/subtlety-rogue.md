# Subtlety Rogue

Keira Quietly. Damage over time on one target, built on Rupture, Garrote and the capstone Death Mark. Sources: [Icy Veins – Subtlety Rogue (WoW Forever)](https://www.icy-veins.com/wow-forever/subtlety-rogue-melee-dps-pve-guide), [leveling](https://www.icy-veins.com/wow-forever/subtlety-rogue-leveling), [talents](https://www.icy-veins.com/wow-forever/subtlety-rogue-melee-dps-pve-spec-builds-talents), [rotation](https://www.icy-veins.com/wow-forever/subtlety-rogue-melee-dps-pve-rotation-cooldowns-abilities) and the [DPS tier list](https://www.icy-veins.com/wow-forever/pve-tier-list-dps-specs), read December 21, 2026.

::: info Not in use now
Keira levels as [Combat](./combat-rogue) until at least 30 (decided December 26, 2026). This page is the option for a talent reset from 30.
:::

## Why Subtlety

The WoW Forever DPS tier list (December 16, 2026, marked "not final") puts Subtlety, Assassination and Combat all in S.

| Spec | Icy Veins says |
| :--- | :--- |
| Subtlety | Highest sustained single-target damage; no AoE; complex rotation; weak early, strong from 30; solos elite quests and is hard to kill (Evasion, Vanish, Blind) |
| Combat | Simplest (Sinister Strike, Eviscerate); best of the three at cleave (Blade Flurry); energy-limited |
| Assassination | Poison damage; the weakest of the three, even after the Mutilate buffs |

Leveling drawback: Elementals, Constructs, Skeletons and Ghosts ignore most bleed damage. Use Eviscerate on those.

## What is different in Forever

- **Hemorrhage** (talent, 30) is the main builder and makes Rupture hit harder.
- **Garrote** is a permanent part of the rotation, not only an opener.
- **Death Mark** is the capstone finisher: for 6 seconds your other abilities hit harder.
- **Shank** (24) is a cheap builder on a cooldown.
- **Cutthroat** can make Ambush usable outside Stealth; **Thousand Cuts** makes Hemorrhage or Backstab cheaper per Rupture tick.

## Build (talent order)

| Level | Talents |
| :--- | :--- |
| 10–29 | Icy Veins' tip: Improved Sinister Strike and Remorseless Attacks for damage (or play another spec) |
| 30 | Reset talents. Everything in Subtlety up to Hemorrhage |
| 30+ | The points that make Hemorrhage cheaper, then the other Subtlety damage talents down to Death Mark |
| After Death Mark | Damage in Combat, then Assassination: crit, combo points, longer Garrote and Rupture |

Final build per Icy Veins: 12/8/31 (Assassination/Combat/Subtlety); its text also mentions 18 in Assassination, so check the talent page's calculator. Swaps: Master of Deception instead of Camouflage if you get spotted a lot; skip Improved Ambush.

## Bars

::: tip Layout since December 29, 2026
The [Combat Rogue bars](./combat-rogue#bars) now use the Stealth bar for openers only and keep Gouge on F9 alone. If Keira goes Subtlety, do the same here: Ambush or Garrote on key 1 of the Stealth bar, Rupture on key 5, and no Opener macro. The table below is the older idea.
:::

### Bar 1 (keys 1–6, 7–9 clicked) – the same in and out of Stealth

| Key | Spell | Later |
| :--- | :--- | :--- |
| 1 | SS: Sinister Strike, finds a target (macro) | Hemorrhage from 30 |
| 2 `é` | Backstab (behind) | Opener macro from 18: Ambush in Stealth, Backstab otherwise |
| 3 | Eviscerate | – |
| 4 | Slice and Dice (when trained) | – |
| 5 | Gouge | Rupture |
| 6 | – | Shank (24), then Death Mark |
| 9 (click) | Attack | – |

### Mouse

| Button | Key | Macro | From level |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Pick Pocket (gold) | known |
| Thumb front | F7 | Pull: Throw or bow | 1 |
| Thumb back | F8 | Kick (interrupt) | when trained |
| Left front | F9 | Gouge Sap: Sap in Stealth, Gouge otherwise (mouseover) | known / when trained |
| Left back | F10 | Evade: Evasion; Shift: Vanish | known / 22 |
| Scroll left | F11 | Stealth | 1 |
| Scroll right | F12 | Sprint Mount: Sprint; Shift: mount | when trained |

State on December 21, 2026 (level 8): F8 is empty until Kick is trained; Slice and Dice and Sprint are not trained yet.

## Macros

```lua
-- SS (key 1, also in Stealth)
#showtooltip Sinister Strike
/cleartarget [dead][help]
/targetenemy [noexists]
/startattack
/cast Sinister Strike
```

**What it does, exactly:** Drops a dead or friendly target; if you then have no target, it targets the nearest enemy in front of you; starts auto-attack and casts Sinister Strike.

**Test:** No target near a mob, press 1: it gets targeted, you attack and Sinister Strike hits (a combo point appears).

```lua
-- Pull (F7): Throw, or the bow, gun or crossbow you wear
#showtooltip
/cleartarget [dead][help]
/targetenemy [noexists]
/cast Throw
/cast Shoot Bow
/cast Shoot Gun
/cast Shoot Crossbow
```

**What it does, exactly:** Target finder, then tries Throw, Shoot Bow, Shoot Gun and Shoot Crossbow; only the one matching the ranged weapon you wear works.

**Test:** Wear a thrown weapon (or bow, gun, crossbow). No target, F7: the nearest mob is hit and comes to you.

```lua
-- Gouge Sap (F9): Sap from Stealth, Gouge in a fight; mouseover first
#showtooltip
/cast [stealth,@mouseover,harm,nodead][stealth] Sap; [@mouseover,harm,nodead][] Gouge
```

**What it does, exactly:** In stealth, Sap on the enemy under the mouse, else on your target. Out of stealth, Gouge the same way.

**Test:** In Stealth, mouse on a humanoid, F9: it is sapped (it stands still with a sap icon). In a fight, F9 on your target: Gouge (it is stunned until damaged).

```lua
-- Evade (F10)
#showtooltip
/cast [mod:shift] Vanish; Evasion
```

**What it does, exactly:** Without Shift, Evasion; with Shift, Vanish.

**Test:** F10 in a fight: the Evasion buff. Shift+F10: you vanish. If the game says a reagent is missing, check the Vanish tooltip for what it needs.

```lua
-- Sprint Mount (F12). Icon set to Sprint by file ID 132307
#showtooltip
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Sprint
```

**What it does, exactly:** With Shift, a random favorite mount (or dismount); without Shift, Sprint.

**Test:** F12: the Sprint buff and you run faster. Shift+F12 outside: a mount; again: dismount.

From 18 (Suggestion): turn key 2 into an opener and key 1 into the Hemorrhage builder at 30:

```lua
-- Opener (key 2)
#showtooltip
/cast [stealth] Ambush; Backstab
```

## Level guide

| Level | New | One mob | Several mobs |
| :--- | :--- | :--- | :--- |
| 1–9 | Sinister Strike, Eviscerate, Backstab, Gouge, Stealth, Evasion | Stealth (F11), Backstab from behind, Sinister Strike to 3–5 combo points, Eviscerate | One at a time; Evasion (F10) if two hit you |
| 10–17 | Dual wield (10), Slice and Dice, Sprint and Kick when trained; Blade of Cunning (class quest, 10); Lockpicking quest (15) | Backstab or Sinister Strike, Slice and Dice at 1–2 points on long fights, Eviscerate at 5 | Gouge (F9) one, kill the other; Sprint away if needed |
| 18–29 | Ambush (18), poisons (quest at 20, do it at 22–23), Vanish (22), Shank (24) | Stealth, Ambush, Sinister Strike, Shank on cooldown, Slice and Dice, Eviscerate | Sap (F9) one before the pull; Vanish (Shift+F10) to escape |
| 30–49 | Reset to Subtlety; Hemorrhage (30); Blind (34); Garrote when trained | Garrote from Stealth, Hemorrhage, Rupture at 4+ points if it lives long, Eviscerate on nearly dead mobs | Kill the most dangerous one first; Blind or Gouge the second |
| 50–60 | Death Mark; Ravenholdt questline (50) | Garrote, Hemorrhage, Shank to 5 points, Death Mark, then Hemorrhage and Eviscerate; keep Rupture and Death Mark up at 4+ points, Slice and Dice at 1+ once those are running | Same, on the biggest target |

Always: Instant Poison on the main hand, Deadly Poison on the off hand (Crippling on mobs that run). Prefer slow weapons; a dagger for Backstab and Hemorrhage.

## Related

- [Character page](../characters/keira-quietly)
- [Keybind scheme](../controls/keybind-scheme)
