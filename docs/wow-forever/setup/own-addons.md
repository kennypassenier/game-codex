# Own addons

Addons we write ourselves, for jobs no other addon does the way I want. Each has its own private GitHub repo and its own folder in `~/Projects` (WSL). `deploy.sh` in that folder copies it to `_forever_\Interface\AddOns`.

State as of January 1, 2027.

| Addon | Job | Command | In the game | Newest in the repo |
| :--- | :--- | :--- | :--- | :--- |
| [Gear Router](./gearrouter) | Which character a gear drop is best for, and mail it there | `/grt` | 0.4.9 (after a game restart) | 0.4.9 |
| Turn In Route | Shortest route along all finished quests | `/turnin` | 0.2.0 with the new name | 0.2.2 |
| Professional Help | Professions of the whole account: cheapest leveling steps and shopping lists | `/phelp` | 0.4.4 (after `/reload`) | 0.4.4 |
| Gold Quest Guide | RestedXP guides for the quests that still pay gold at level 60 | RestedXP menu | 0.1.4 (after `/reload`) | 0.1.4 |

The newer version of Turn In Route only splits the code into more files and works the same. New files need a game restart, so it is installed when WoW is closed.

## Turn In Route

The first word is red in the addon list, so our own addons stand out. The folder and the repo are still called `TurnInRoute`.

Finds the order of quest turn-ins with the shortest total travel time, not just the nearest one first. Quests and zones can be switched on and off.

- `/turnin` opens the window, `/turnin go` starts guidance, `/turnin stop` ends it, `/turnin forget` clears the remembered travel times of this faction.
- Needs **Shortest Path Forever**, which gives the travel times and shows the way. That addon must stay.
- With up to 10 stops the order is the best one for the travel times it has; with more it is close to the best. An early order can still change while "Checking for a shorter order..." shows.
- Travel times are remembered and shared by all characters, at most 2000 per faction.
- Turn-ins inside dungeons are off by default.
- RestedXP or another route can take over the guidance.

## Professional Help

Shows the professions and materials of every character and plans the next steps.

- `/phelp` opens the window, `/phelp shop` the shopping list.
- **Leveling steps:** the lowest spending, using materials I already own first. It suggests buying earlier only when that saves 1g or more. Primary crafts below 150 get 150 as their goal, for the [Legacy](../legacy-guide) point.
- **Craft panel:** sits beside Naowh Forever's profession window. When a recipe or rank has to be learned first, it names the nearest trainer and sets a waypoint.
- **Shopping list:** holds only what I put on it.
  - "Add to shopping list" beside the profession window adds everything that profession still needs. Without a goal it plans up to the highest skill the character's level allows.
  - "Add a recipe" adds any recipe times a number and leaves out what I own.
  - It counts only what that character has itself. "Use what my other characters have" leaves out what they hold and says who has to mail what.
  - Every item says which character and profession or recipe it is for.
  - "Search in TSM" searches the whole list at once, with the auction house open on TSM's Browse tab. "Select text" still gives the text to paste.
  - "Also search vendor items at the auction house" adds what vendors sell too. The list shows the difference in price. What only a vendor has is named in chat after the search.
- It does not mail anything: TSM's groups do that.

The window and the craft panel are seen working in the game. The newest route rules and the new shopping list, "Search in TSM" included, are tested outside the game only.

## Gold Quest Guide

Adds guides to RestedXP. It has no window or command of its own.

- RestedXP guide menu, group **Gold Quests**. "Outdoor route" has 18 chapters, one area at a time, that follow each other. "Dungeon runs" has Alcaz Prison, Blackrock Depths and Lower Blackrock Spire.
- Every quest shows what it is worth: the money plus the vendor price of its best reward. Rewards were read in the game on January 1, 2027.
- It is made for Courteney's quest history. Finished quests are left out, so another character misses steps.
- At 900 gold a step sends me to the riding trainer.
- The outdoor route is worth about 210 gold, of which about 133 without a group. The three dungeon runs add about 92. Loot is not counted.
- Quests that can kill me have a red GROUP QUEST or DANGEROUS line, with the level of the enemy.

Every step is checked against RestedXP's own guide reader, outside the game only.

## Who does what now

| Job | Owner | Before |
| :--- | :--- | :--- |
| Gear for other characters | Gear Router | Nothing |
| Mailing assigned gear | Gear Router, beside the TSM or classic mail window | By hand |
| Mailing profession materials | TSM groups | Unchanged |
| Order of quest turn-ins | Turn In Route, on top of Shortest Path Forever | By hand |
| Which quests to do for gold at level 60 | Gold Quest Guide, inside RestedXP | Nothing |
| What to craft next, and what to buy for it | Professional Help | Naowh Forever's skill-up plan |
| Profession window | Naowh Forever | Unchanged |
