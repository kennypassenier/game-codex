# Shania Gooris

Hunter, level 30. Leatherworker.

## Overview

| Topic | Value |
| :--- | :--- |
| Class | Hunter |
| Level | 30 (December 19, 2026) |
| Primary professions | Skinning, Leatherworking (low) |
| Keybinds | Character-specific (own `bindings-cache.wtf`) |
| Mouse | Shared G502 profile, see [G502 setup](../controls/g502-setup) |

## Playbook

[Beast Mastery Hunter playbook](../playbooks/beast-mastery-hunter). Receives the TSM group `Shania Leather`. Her character-specific keybinds still need switching to the account set (see [Keybind scheme](../controls/keybind-scheme)).

## Goals

- [ ] Level 35 for Artisan Leatherworking
- [ ] Remove the two keybinds to BetterFishing (`G`, `H`); the addon is no longer installed
- [ ] Fix the macros below that have a typo
- [ ] Mouse map and keybinds documented (phase 5)

## Macros

Current macros, exactly as they are in the game.

### AiO Pet Utility

Shift or dead pet: Revive Pet. No pet: Call Pet. Otherwise: Mend Pet.

<<< @/snippets/wow-forever/macros/hunter.txt#aio-pet-utility{lua}

### AutoShot

Clears a dead or friendly target, targets the nearest enemy, then starts Auto Shot on the mouseover enemy or the target.

<<< @/snippets/wow-forever/macros/hunter.txt#autoshot{lua}

### Feign

In combat: Feign Death and set the pet to passive. Then Freezing Trap.

<<< @/snippets/wow-forever/macros/hunter.txt#feign{lua}

### Hawk

<<< @/snippets/wow-forever/macros/hunter.txt#hawk{lua}

::: danger Typo
The last line reads `/cst` instead of `/cast`, so Auto Shot never starts. Change it to `/cast !Auto Shot`.
:::

### Hunter's Growl

Hunter's Mark, sends the pet in, and taunts with the pet.

<<< @/snippets/wow-forever/macros/hunter.txt#hunters-growl{lua}

### Melee

<<< @/snippets/wow-forever/macros/hunter.txt#melee{lua}

### Multi

<<< @/snippets/wow-forever/macros/hunter.txt#multi{lua}

::: danger Typo
The first line reads `#showtooltop` instead of `#showtooltip`, so the button does not show the Multi-Shot icon and cooldown.
:::

### Pet

Attack when the pet has no target, follow when it has one.

<<< @/snippets/wow-forever/macros/hunter.txt#pet{lua}

### Pet Panic Button

<<< @/snippets/wow-forever/macros/hunter.txt#pet-panic-button{lua}
