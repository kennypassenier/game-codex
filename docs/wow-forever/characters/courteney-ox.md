# Courteney Ox

Druid, level 52. Main character and the account's main gatherer: Travel Form lets a druid pick herbs and skin without dismounting.

## Overview

| Topic | Value |
| :--- | :--- |
| Class | Druid |
| Level | 52 (December 19, 2026) |
| Primary professions | Skinning 300, Herbalism 73 |
| Secondary professions | Fishing 257, Cooking 129 |
| Keybinds | Account-wide (no character-specific bindings file) |
| Mouse | Shared G502 profile, see [G502 setup](../controls/g502-setup) |

## Playbook

Feral build, bars, macros and level guide: [Feral Druid playbook](../playbooks/feral-druid). Restoration follows when Icy Veins publishes its Forever guide.

## Gear sets

Three Naowh gear sets (December 20, 2026), one click each on the bar bottom left; Shift+click saves what you wear into the set.

| Set | Differs from Cat |
| :--- | :--- |
| Cat | Bludgeon of the Grinning Dog |
| Bear | Jangdor's Handcrafted Tunic, Freebooter's Armband, Heraldic Belt |
| Resto | Conk Hammer of the Hierophant, Chieftain's Cloak of Spirit, Jinxed Hoodoo Kilt, Crystal-flecked Cord, Stonewalker's Slippers, Owlbeast Hide Gloves, Rugwood Mantle, War Handler's Gaze, Ring of Subtlety |

## Goals

- [ ] Level 60
- [ ] Herbalism to 300
- [ ] Mouse map and keybinds documented (phase 5)

## Macros

Current macros, exactly as they are in the game.

### Bear

Shift: summon a random favorite mount. No modifier: Dire Bear Form.

<<< @/snippets/wow-forever/macros/druid.txt#bear{lua}

### Cat

Shift while swimming: Aquatic Form. Shift: Travel Form. No modifier: Cat Form.

<<< @/snippets/wow-forever/macros/druid.txt#cat{lua}

### Cure

Leaves the current form, then removes poison and a curse from yourself.

<<< @/snippets/wow-forever/macros/druid.txt#cure{lua}

### Growl

Goes into Bear Form if needed, then taunts.

<<< @/snippets/wow-forever/macros/druid.txt#growl{lua}

### Int

Feral Charge in form 1 or form 3.

<<< @/snippets/wow-forever/macros/druid.txt#int{lua}

::: info To test in game
Check that the cat version of Feral Charge has the same spell name as the bear version in Forever. If it does not, the macro does nothing in Cat Form.
:::

### Maul

<<< @/snippets/wow-forever/macros/druid.txt#maul{lua}

### Pull

Clears a dead or friendly target, targets the nearest enemy, then casts Faerie Fire (Feral) in form 1 or 3, or Faerie Fire otherwise.

<<< @/snippets/wow-forever/macros/druid.txt#pull{lua}

### Rake

Pounce from stealth, Rake otherwise.

<<< @/snippets/wow-forever/macros/druid.txt#rake{lua}

### Shifting Bark

Shift: Barkskin. No modifier: Shifting Power.

<<< @/snippets/wow-forever/macros/druid.txt#shifting-bark{lua}
