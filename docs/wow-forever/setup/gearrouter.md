# GearRouter (own addon)

GearRouter is an addon we write ourselves. Goal: when any character gets a green, blue or purple drop, show which character (and spec) it is best for, including items for a level that character has not reached yet. If no one gains enough, it says **sell**. When it cannot judge an item reliably it says **can't assess**: it never guesses.

Naowh can't do this: its "Plan for Other Characters" only weighs gear the alt can wear now, one alt at a time.

- Source code: `~/Projects/GearRouter` (WSL, own git repo, no remote yet).
- Installed in: `_forever_\Interface\AddOns\GearRouter` (copied by `deploy.sh`).
- Needs: NaowhForever (for its stat weights in step 2).
- Saved data: `WTF\Account\<account>\SavedVariables\GearRouter.lua` (account-wide, all characters).

## Steps

| Step | What | State |
| :--- | :--- | :--- |
| 1 | Inventory of every character: equipped, bags, bank, mail; soulbound or not; window and settings | built, to test in game |
| 2 | Evaluator: is it an upgrade, per character and spec, with Naowh's stat weights, also for later levels | next |
| 3 | Advisor: best recipient or "sell", with an "is it worth it" threshold and the TSM price | planned |
| 4 | A button to mail the item to that character | later |

## How it is built

Lua 5.1, event-driven, like every WoW addon. Everything new plugs in as its own file, so nothing old has to change:

| Part | What it does | Add a new one with |
| :--- | :--- | :--- |
| Module | A piece with a start-up step (after loading, after login) | `ns:NewModule(name)` |
| Source | One place items live: Equipped, Bags, Bank, Mail | `ns.Collector.RegisterSource{...}` |
| Setting | A value on the Settings tab (toggle, choice, number) | `ns.Settings.Register{...}` |
| Tab | A page in the window | `ns.Window.RegisterTab{...}` |
| Command | `/grt <name>` | `ns.Commands.Register(...)` |
| Message | Internal signal such as "inventory changed" | `ns.Events.Fire` and `ns.Events.On` |

Rules in the code:

- A part that breaks prints an error in chat and the rest keeps working.
- Saved data has a version number; a layout change comes with a migration, so old data is never lost.
- Unknown stays unknown: if the game doesn't say whether an item is soulbound, it is stored as unknown.
- The bank and the mailbox can only be read while open: their contents are kept with the time they were last seen, and the window shows that time.
- Code and comments in English. Tests run outside the game against a fake WoW API (`python3 tests/run.py`).

## What is stored per character

Name, realm, class, race, level, spec, last login, and per source a list of items: the full item link (item, enchant, random suffix), the count, the quality, whether it is soulbound, and where it sits (bag and slot, equipment slot, or letter). Mail attachments are never soulbound (soulbound items can't be mailed).

## Test step 1

1. Restart WoW (a new addon is only seen after a restart; later changes only need `/reload`). Check that **GearRouter** is ticked in the addon list.
2. Log in with any character and type `/grt`. A window with the tabs **Characters** and **Settings** opens.
3. **Characters**: your character is in the list on the left with "(you)". On the right: Equipped and Bags list your green-and-up gear; Bank and Mail say "never seen".
4. Open your bank, then the mailbox: after that the Bank and Mail headers show the item count and "just now".
5. Hover an item: its tooltip shows. Soulbound items say **soulbound** in red; the rest **can be sent** in green.
6. **Settings**: change "Lowest item quality to list" to Rare: the Characters tab now lists only blue and up. "Reset all settings" puts it back.
7. Log in once with every other character (and open bank and mail there once), so their inventory is known.
8. Characters you deleted in the game: select them and use **Forget character**.

If something goes wrong, the chat shows a line starting with `GearRouter: error in ...`: copy it for the fix.

## Step 2 (design, not built yet)

- Uses Naowh's stat weights for the spec planned for each character; a character without a plan uses its current spec.
- Compares the item against what the character wears in that slot (both rings and trinkets, two-handers against main hand plus off hand).
- Checks whether the character can use it: armor type (also the one it reaches later), weapon skills, level.
- "Can't assess" when the item has an effect without a stat value (an on-use or proc), or when a stat has no weight.
- Items above a character's level count as "for level X": shown separately, not mixed with upgrades for now.
