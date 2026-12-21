# Keybind scheme

One system for every character: each key and mouse button has a fixed **role**, and every class fills that role with its own spell. Log in on any character and your hands already know where taunt, the interrupt and the escape are.

The client is played on a Belgian AZERTY keyboard (point layout) with a Logitech G502. How the mouse sends its keys is on [G502 setup](./g502-setup); what each class puts in each slot is on its [playbook](../playbooks/).

## The three zones

```mermaid
flowchart LR
    K[Left hand<br/>keys 1-6] --> B1[Action Bar 1<br/>rotation, changes per form/stance]
    C[Mouse clicks<br/>buttons 7-9 of Bar 1] --> B1
    M[G502 buttons<br/>F6-F12] --> B2[Action Bar 2, buttons 1-7<br/>fixed roles, never change per form]
    S[Side bar<br/>click only] --> U[Buffs, portals, pet, aspects, utility]
```

| Zone | Keys | What goes there |
| :--- | :--- | :--- |
| Action Bar 1, buttons 1–6 | `&` `é` `"` `'` `(` `§` (the 1–6 keys on AZERTY) | The rotation, pressed with the left hand. Changes by itself per form or stance |
| Action Bar 1, buttons 7–9 | Clicked with the mouse | Longer cooldowns and situational buttons |
| Action Bar 2, buttons 1–7 | Mouse, F6–F12 | Fixed roles, below. Same on every form and every class |
| Side bar | Clicked only | Buffs, portals, pet management, aspects, tracking, professions |

On AZERTY the key above the letters that sends 2 is `é`; that is why the opener macro "lives on é".

## Fixed keys (never used for spells)

| Key | Does |
| :--- | :--- |
| `Z` `Q` `S` `D` | Move; Q and D strafe |
| `A`, `E`, `R`, `F` | Their standard game functions; never bound to spells |
| `²` | Autorun |
| Middle mouse click | Ping |
| `Ctrl+F` | Interact Key: talk to the NPC or loot the object you face (account-wide, December 21, 2026) |
| `W` | Sheathe or unsheathe weapon |
| `W` `X` `C` `V` `<` | Free for now; not used for spells until we decide otherwise |

## Mouse roles (Action Bar 2)

The mouse sends F6–F12 since December 21, 2026 (G HUB profile for `Wow.exe` only, so nothing changes outside the game). Shift works on every button: an unbound Shift+F-key falls through to the plain key, and the macro on that button decides what Shift does.

| Mouse button | Key | Bar 2 | Role | Shift |
| :--- | :--- | :--- | :--- | :--- |
| Sniper button (thumb, front, small) | F6 | 1 | **Resource / self-utility** | Defensive variant |
| Thumb front | F7 | 2 | **Pull, debuff or AoE** | – |
| Thumb back | F8 | 3 | **Gap closer, interrupt or burst** | – |
| Left of left click, front | F9 | 4 | **Taunt or single-target CC** | Group version |
| Left of left click, back | F10 | 5 | **Emergency button** | Bigger emergency |
| Scroll wheel left | F11 | 6 | **Offensive form, stance or mobility** | Travel version |
| Scroll wheel right | F12 | 7 | **Defensive form, stance or escape** | **Mount / dismount (every class)** |

### Per class at a glance

| Role | Feral Druid | Prot Warrior | BM Hunter | Frost Mage | Affl. Warlock |
| :--- | :--- | :--- | :--- | :--- | :--- |
| F6 resource | Shifting Power (Shift: Barkskin) | Bloodrage (Shift: Berserker Rage) | Pet attack / follow | Mana gem (Shift: Evocation) | Life Tap (Shift: Healthstone) |
| F7 pull/debuff | Faerie Fire pull | Ranged pull | Multi-Shot | Frost Nova | Curse (Shift: other curse) |
| F8 gap/interrupt | Feral Charge | Charge / Intercept (Shift: Shield Bash) | Summon Hawk | Counterspell | Pet special (Spell Lock, Seduction, …) |
| F9 taunt/CC | Growl (Shift: Challenging Roar) | Taunt (Shift: Challenging Shout) | Freezing Trap (Feign first in combat) | Polymorph (mouseover) | Fear (Shift: Howl of Terror) |
| F10 emergency | Nature's Grasp (Shift: Frenzied Regeneration) | Shield Block (Shift: Shield Wall) | Melee panic (Wing Clip + Raptor) | Ice Barrier (Shift: Ice Block) | Death Coil (Shift: Sacrifice) |
| F11 offensive form | Cat (Shift: Travel / Aquatic) | Battle Stance (Shift: Berserker) | Disengage (Shift: Aspect of the Cheetah) | Blink | Drain Soul (shards) |
| F12 defensive form | Bear (Shift: mount) | Defensive Stance (Shift: mount) | Feign Death (Shift: mount) | Remove Lesser Curse (Shift: mount) | Pet attack / follow (Shift: mount) |

Taunt is F9 on both tanks and the defensive form or stance is scroll right on both, so Flip in Defensive Stance feels like Courteney in Bear.

### The mount line every F12 macro ends with

`C_MountJournal.SummonByID(0)` summons a random favorite mount and dismounts if you are mounted. Put this in the F12 macro of every character, above the class line:

```lua
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
```

The class line uses `[nomod]` so Shift does nothing else. Example on [Courteney's playbook](../playbooks/feral-druid#mouse).

## Bindings in the game

Read and set on December 21, 2026. Account-wide; every character without own keybinds uses this set.

| Key | Action |
| :--- | :--- |
| F6 … F12 | `MULTIACTIONBAR1BUTTON1` … `7` (Action Bar 2, buttons 1–7) |
| `Z`, `Q`, `A` | Move forward, strafe left, turn left |
| `W` | Sheathe or unsheathe |
| `²` | Autorun |
| Middle mouse | Ping |
| `SHIFT-L` | Naowh Forever: Completo |
| Arrow keys | Default again (turn, move back) |

Removed on December 21: the old `NUMPAD1–7`, `END`, `HOME`, `PAGEDOWN` and arrow-key bindings to Bar 2. The numpad caused the Shift problem: with Num Lock off, Windows turns numpad keys into arrows and drops the Shift.

Every character uses the account keybind set. Shania was switched from her old character-specific set on December 21, 2026. A character with its own set misses F6–F12 and Ctrl+F (Interact); fix: Options → Keybindings → untick "Character Specific Keybindings".

Pet bar (hunters, warlocks): `Ctrl+1` to `Ctrl+0`, from the account set.

## Rules for new characters

- [ ] Pick the Icy Veins (WoW Forever) build first; the playbook follows that build.
- [ ] Put every spell on its final slot the first time you learn it; new ranks land on the same button.
- [ ] Bar 1: 1–6 rotation, 7–9 clicked. Bar 2: the seven mouse roles above, in this order.
- [ ] F12 macro starts with the mount line.
- [ ] Every macro gets the icon of the main spell it casts (not the question mark), so it is recognizable in the macro window.
- [ ] Every macro in a playbook says what it does exactly and how to test it.
- [ ] Check macros without logging in: with WoW closed, `WTF\Account\<account>\<realm>\<character>\macros-cache.txt` holds each character's macros (written at logout). A macro whose text is only a number has lost its text.
- [ ] Casters (mage, warlock, priest): the shared general macro `Wand` on key 6 (and on F6 until the class has a resource button).
- [ ] Rotations stay manual: no one-button sequence macros. Bigger changes to bars or macros are asked first.
- [ ] Never bind spells to A, E, R, F or W X C V `<` without updating this page first.
