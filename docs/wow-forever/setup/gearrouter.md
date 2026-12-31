# Gear Router

Gear Router is an addon we write ourselves. Goal: when any character gets a green, blue or purple drop, show which character (and spec) it is best for, including items for a level that character has not reached yet. If no one gains enough, it says **sell**. When it cannot judge an item reliably it says **can't assess**: it never guesses.

Naowh can't do this: its "Plan for Other Characters" only weighs gear the alt can wear now, one alt at a time.

- Source code: `~/Projects/GearRouter` (WSL), with a private GitHub repo. Other [own addons](./own-addons) work the same way.
- Name in the game: **Gear Router**, with the first word in red like all our own addons, so they stand out in the addon list. The folder, saved data and commands keep the name `GearRouter`.
- Installed in: `_forever_\Interface\AddOns\GearRouter` (copied by `deploy.sh`).
- Needs: NaowhForever (for its stat weights). Gear Router stores each character's gear and stats itself, a few seconds after login, so **every character must log in once with it**.
- Saved data: `WTF\Account\<account>\SavedVariables\GearRouter.lua` (account-wide, all characters).

## Steps

| Step | What | State |
| :--- | :--- | :--- |
| 1 | Inventory of every character: equipped, bags, bank, mail; soulbound or not; window and settings | works in game |
| 2 | Evaluator: is it an upgrade, per character and spec, with Naowh's stat weights; verdict in tooltips and an Items tab | in use |
| 3 | Advisor: the BoE items list, with the tabs To decide, Sell and one per receiving character | in the game since 0.4.5, not confirmed yet |
| 4 | Mail panel: every receiver with their items and a Send button | mailing works since 0.4.4 |

## Who gets an item

| Who gains | What Gear Router does |
| :--- | :--- |
| Only the character holding it | **Keep**, on that character's own tab |
| The holder and someone else | **To decide**: I pick |
| Exactly one other character | Puts it ready for that character, marked **suggestion** |
| Several others | **To decide**: I pick |
| Nobody | **Sell** |
| Nobody clearly, and one can't be assessed | **To decide**, with "can't assess" |

A suggestion is not my choice: check it before clicking Send. To refuse it, click **Don't mail** beside the item in the mail panel; **Undo** puts the last one back. Since 0.4.7; before that, suggestions were not marked in the mail panel and the holder's own gain was ignored.

## Mailing gear

1. In `/grt`, open the BoE items and choose who gets each item. It moves to that character's tab, which also shows what is already in the mail.
2. Open a mailbox. The panel is attached to the TSM or classic mail window and closes with it.
3. With TSM, stay on its **Inbox** tab: its Send tab takes over attached items.
4. Look at the lines marked **suggestion**, click **Don't mail** on what should stay, then click **Send** per character. Send mails picks and suggestions together.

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

1. Restart WoW (a new addon is only seen after a restart; later changes only need `/reload`). Check that **Gear Router** is ticked in the addon list.
2. Log in with any character and type `/grt`. A window with the tabs **Characters** and **Settings** opens.
3. **Characters**: your character is in the list on the left with "(you)". On the right: Equipped and Bags list your green-and-up gear; Bank and Mail say "never seen".
4. Open your bank, then the mailbox: after that the Bank and Mail headers show the item count and "just now".
5. Hover an item: its tooltip shows. Soulbound items say **soulbound** in red; the rest **can be sent** in green.
6. **Settings**: change "Lowest item quality to list" to Rare: the Characters tab now lists only blue and up. "Reset all settings" puts it back.
7. Log in once with every other character (and open bank and mail there once), so their inventory is known.
8. Characters you deleted in the game: select them and use **Forget character**.

If something goes wrong, the chat shows a line starting with `Gear Router: error in ...`: copy it for the fix.

## Step 2: the evaluator

For every item, Gear Router judges each character it could go to and gives one of four answers:

| Answer | Meaning |
| :--- | :--- |
| **+x.x%** (green) | An upgrade: the character gets x.x% stronger by Naowh's stat weights, at least the "smallest gain" setting (default 0.5%) |
| **+x.x%** (grey) | Better or worse, but below that minimum |
| **can't assess** (orange) | Gear Router can't judge it reliably, with the reason |
| red text | The character can't use it (armor type or weapon the class never gets) |

How it decides:

- Only gear that fits a slot. A soulbound item is judged only for the character holding it; other items for every character on the same realm and faction (the ones you can mail to).
- The armor type counts when the class gets it later (mail, plate), and the item's level requirement is not a reason to skip a character: "needs level 34" is shown next to the gain.
- It compares with the gear Gear Router saved for that character, with the stat weights of that character's spec.
- **Can't assess** when: Gear Router has no gear or stats for the character yet (log in once with it; `/grt setup` shows a Stats column), the item has a use, equip or proc effect (stat weights don't count those), a stat the weights don't know, or it is a one-hand weapon while the character wears a two-hander (the gain depends on a second weapon). Resistances are ignored.

Where you see it:

- **Tooltip**: hover any green-or-better item (bags, loot, chat links, quest rewards): a Gear Router block lists the best characters. Not shown in combat.
- **Items tab** in `/grt`: every gear item in your bags, with the best three characters per item.
- **Characters tab**: the **Spec** button sets which spec a character is judged as. Without a choice, Naowh's guess is used, and that guess can be wrong (it picked Holy for Aura and Discipline for Pray), so set it once per character.
- **Settings**: smallest gain that counts, tooltip on or off, lines per tooltip, lowest quality judged in tooltips.

## Test step 2

1. Type `/reload`.
2. In `/grt`, **Characters** tab: select each character and press **Spec** until it shows the right one (Courteney Feral DPS, Shania Beast Mastery, Flip Protection, Laura Frost, Keira Combat, Spark Enhancement, Grim Affliction, Aura Retribution, Pray Shadow, Stephen and Henry as you like).
3. Hover a green item in your bags: below the normal tooltip you see "Gear Router" and one or more characters.
4. Open the **Items** tab: every gear item in your bags with its best characters.
5. Settings: set "Smallest gain that counts" higher; upgrades below it turn grey.
