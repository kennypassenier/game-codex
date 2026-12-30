# Backup and restore

The WoW Forever client keeps all addons and all settings in two folders. A copy of both folders is a complete backup of my setup.

## Where the files are

Install folder: `C:\Program Files (x86)\World of Warcraft\_forever_`

| Path | Contents |
| :--- | :--- |
| `Interface\AddOns` | The installed addons, one folder per addon or module |
| `WTF\Config.wtf` | Graphics, sound and system settings for the whole client |
| `WTF\Account\<account>\SavedVariables` | Account-wide addon settings, one `.lua` file per addon |
| `WTF\Account\<account>\bindings-cache.wtf` | Account-wide keybinds |
| `WTF\Account\<account>\macros-cache.txt` | Account-wide macros |
| `WTF\Account\<account>\edit-mode-cache-account.txt` | Edit Mode layouts for the account |
| `WTF\Account\<account>\93\<character>\AddOns.txt` | Which addons are enabled for that character |
| `WTF\Account\<account>\93\<character>\macros-cache.txt` | Character macros |
| `WTF\Account\<account>\93\<character>\bindings-cache.wtf` | Character-specific keybinds (only when that option is on) |
| `WTF\Account\<account>\93\<character>\config-cache.wtf` | Character settings |
| `WTF\Account\<account>\93\<character>\layout-local.txt` | Positions of frames that were moved |
| `Screenshots` | In-game screenshots |

`93` is the folder the client uses for my realm. Logitech G HUB keeps its profiles separately, in `%LOCALAPPDATA%\LGHUB\settings.db`.

::: warning Close the game first
The client writes these files when you log out or type `/reload`, and again when it closes. Restore files only while the game is closed, or the client overwrites them on exit.
:::

## Backups

Backups go to `C:\Users\Kenny\Documents\WoW-Forever-backups\<date>\`, outside the game folder and outside this repository. The `WTF` files hold the account name, so they never go into this public repo.

| Date | Contents | Size | Note |
| :--- | :--- | :--- | :--- |
| 2026-12-19 | `WTF` (732 files), `Interface` (15,298 files) | 1.4 GB | Baseline before the setup project. Taken while the game was running, so it holds the state of the last logout or `/reload`. |
| 2026-12-30 | `WTF` (1,018 files), addons (13,215 files) | – | Before the new screen layout; in `Documents\WoW-Forever-tools\backups\2026-12-30-voor-ui-B`, with restore steps |

## Make a backup

In PowerShell, with the game closed:

```powershell
$src = "C:\Program Files (x86)\World of Warcraft\_forever_"
$dst = "C:\Users\Kenny\Documents\WoW-Forever-backups\$(Get-Date -Format yyyy-MM-dd)"
robocopy "$src\WTF" "$dst\WTF" /E /R:1 /W:1
robocopy "$src\Interface" "$dst\Interface" /E /R:1 /W:1
```

| Part | Meaning |
| :--- | :--- |
| `Get-Date -Format yyyy-MM-dd` | Today's date, so each backup gets its own folder |
| `robocopy <source> <target>` | Windows copy tool that copies whole folder trees |
| `/E` | Copy all subfolders, including empty ones |
| `/R:1` | Retry a failed file once instead of a million times |
| `/W:1` | Wait one second between retries instead of 30 |

## Restore

1. Close the game.
2. Rename the current `WTF` and `Interface` folders to `WTF.broken` and `Interface.broken`, so nothing is lost.
3. Copy `WTF` and `Interface` from the backup folder into `_forever_`.
4. Start the game and check one character.
5. Delete the `.broken` folders once everything works.

To restore one addon only, close the game and copy back its folder from `Interface\AddOns` and its file from `SavedVariables`.
