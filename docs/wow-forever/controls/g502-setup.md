# G502 setup

How my Logitech G502 HERO is set up for WoW Forever. The mouse sends fixed F-keys; WoW sends those to Action Bar 2; each character decides what is in those slots.

```mermaid
flowchart LR
    A[G502 button] --> B[G HUB profile<br/>World of Warcraft<br/>sends F6-F12]
    B --> C[WoW keybind<br/>F-key to Bar 2 slot]
    C --> D[Spell or macro<br/>per character]
```

## G HUB profile

| Item | Value |
| :--- | :--- |
| Application | "World of Warcraft Launcher" (custom application) |
| Paths | `World of Warcraft Launcher.exe` and `C:\Program Files (x86)\World of Warcraft\_forever_\Wow.exe` |
| Profile switching | On: the profile is only active while WoW is the active window |
| Effect outside WoW | None: other programs get the desktop profile |

## Button map (since December 21, 2026)

| Button | G HUB sends | In game | Role |
| :--- | :--- | :--- | :--- |
| Left click | Primary click | – | – |
| Right click | Secondary click | – | – |
| Middle click | Middle click | Ping | – |
| Sniper button (thumb, small, front) | F6 | Bar 2, button 1 | Resource / self-utility |
| Thumb front | F7 | Bar 2, button 2 | Pull, debuff, AoE |
| Thumb back | F8 | Bar 2, button 3 | Gap closer, interrupt, burst |
| Left of left click, front | F9 | Bar 2, button 4 | Taunt or CC |
| Left of left click, back | F10 | Bar 2, button 5 | Emergency |
| Scroll wheel left | F11 | Bar 2, button 6 | Offensive form or mobility |
| Scroll wheel right | F12 | Bar 2, button 7 | Defensive form; Shift: mount |

Roles per class: [Keybind scheme](./keybind-scheme#mouse-roles-action-bar-2).

## Why F-keys and not numpad

Before December 21 the buttons sent numpad 1–7. That clashed with Shift:

- Num Lock on: Windows turns Shift+numpad into an arrow key and drops the Shift, so `[mod:shift]` macros failed.
- Num Lock off: numpad keys become arrows and "Clear" (numpad 5), so one button did nothing.

F6–F12 have neither problem, and because the profile only runs in WoW they do nothing elsewhere. F1–F5 stay free for the game's party targeting.

## If a button stops working

1. In G HUB, check that the profile of "World of Warcraft Launcher" is the active one while WoW is in front.
2. Press the button in Notepad with WoW not focused: nothing should happen.
3. In game: `/run print(GetBindingAction("F6"))` should print `MULTIACTIONBAR1BUTTON1`.
