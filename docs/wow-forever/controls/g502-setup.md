# G502 setup

How my Logitech G502 HERO is set up for WoW Forever. One G HUB profile serves every character: the mouse sends fixed keys, and each character decides in game what those keys do.

```mermaid
flowchart LR
    A[G502 button] --> B[G HUB profile<br/>sends a fixed key]
    B --> C[WoW keybind<br/>key to action bar slot]
    C --> D[Spell or macro<br/>in that slot, per character]
```

## Current G HUB profile

Read from `%LOCALAPPDATA%\LGHUB\settings.db` on December 19, 2026.

| Item | Value |
| :--- | :--- |
| Profile | Default profile of the application "World of Warcraft Launcher" |
| Application path | `C:\Program Files (x86)\World of Warcraft\World of Warcraft Launcher.exe` (added by hand) |
| Automatic profile switching | On |
| Onboard memory mode | Not in use (the assignments work from G HUB) |
| G-Shift layer | Not set up |

The profile is attached to the launcher, but it is active while the game runs: confirmed in game. If it ever stops switching, add `C:\Program Files (x86)\World of Warcraft\_forever_\Wow.exe` as a game in G HUB and give it the same assignments.

## Button map

| Button | G HUB sends | In-game keybind | Result |
| :--- | :--- | :--- | :--- |
| G1 | Left click | – | Left click |
| G2 | Right click | – | Right click |
| G3 | Middle click | `BUTTON3` → ping | Ping |
| G4 | `NUMPAD3` | `NUMPAD3` → `MULTIACTIONBAR1BUTTON3` | Slot 3 of `MULTIACTIONBAR1` |
| G5 | `NUMPAD2` | `NUMPAD2` → `MULTIACTIONBAR1BUTTON2` | Slot 2 of `MULTIACTIONBAR1` |
| G6 | `NUMPAD1` | `NUMPAD1` → `MULTIACTIONBAR1BUTTON1` | Slot 1 of `MULTIACTIONBAR1` |
| G7 | `NUMPAD5` | `NUMPAD5` → `MULTIACTIONBAR1BUTTON5` | Slot 5 of `MULTIACTIONBAR1` |
| G8 | `NUMPAD4` | `NUMPAD4` → `MULTIACTIONBAR1BUTTON4` | Slot 4 of `MULTIACTIONBAR1` |
| G9 | Not remapped | – | Device default |
| G10 | `NUMPAD7` | `NUMPAD7` → `MULTIACTIONBAR1BUTTON7` | Slot 7 of `MULTIACTIONBAR1` |
| G11 | `NUMPAD6` | `NUMPAD6` → `MULTIACTIONBAR1BUTTON6` | Slot 6 of `MULTIACTIONBAR1` |

`MULTIACTIONBAR1` is the first extra action bar; which bar that is on screen is checked in phase 4. What each slot does differs per character: that is set on each [character page](../characters/).

The numpad keys are a good choice: they do not depend on the keyboard layout and never clash with typing or movement.

::: warning AZERTY and G HUB
G HUB stores key presses by position on a US keyboard. On the desktop profile, the assignment named "Undo" sends the key G HUB labels `CTRL + W`. When assigning letter keys in G HUB, check the result in game; numpad keys are not affected.
:::

## Open decisions

- [ ] What G9 does in game
- [ ] Whether to use the G-Shift layer for a second set of 10 actions
- [ ] Which role each button has on every character (same role on every class, for example G4 is always the interrupt)

See [Keybind scheme](./keybind-scheme).
