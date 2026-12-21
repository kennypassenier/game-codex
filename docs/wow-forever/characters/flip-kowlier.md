# Flip Kowlier

Warrior, level 21. Future blacksmith.

## Overview

| Topic | Value |
| :--- | :--- |
| Class | Warrior |
| Level | 21 (December 19, 2026) |
| Primary professions | Skinning, Mining (to be replaced by Blacksmithing) |
| Keybinds | Account-wide |
| Mouse | Shared G502 profile, see [G502 setup](../controls/g502-setup) |

## Playbook

[Protection Warrior playbook](../playbooks/protection-warrior). Professions: Mining + Blacksmithing (Skinning goes).

## Goals

- [ ] Replace Mining with Blacksmithing
- [ ] Fix the macro below that has a typo
- [ ] Mouse map and keybinds documented (phase 5)

## Macros

Current macros, exactly as they are in the game.

### Charge attack

<<< @/snippets/wow-forever/macros/warrior.txt#charge-attack{lua}

### Stances

Defensive Stance from stance 1, Battle Stance otherwise.

<<< @/snippets/wow-forever/macros/warrior.txt#stances{lua}

### Sunder attack

<<< @/snippets/wow-forever/macros/warrior.txt#sunder-attack{lua}

::: danger Typo
The first line reads `#showtooltipo` instead of `#showtooltip`, so the button does not show the Sunder Armor icon.
:::
