# Professions

Everything about gathering, crafting, fishing, cooking, trainers and cooldowns. Naowh Forever: Professions replaces the profession window; RestedXP Professions guides professions while I level; Forever Fishing and Naowh's QoL Loot both cover fishing.

## What each addon can do

Read from each addon's own code and my saved settings on December 20, 2026.

| Addon | Main features | State |
| :--- | :--- | :--- |
| Naowh Forever: Professions | Own profession window over Blizzard's; profit per recipe; skill-up plan to 300 through every rank; crafting queue with a Gather tab; shopping list beside the auction house (Buy All, one confirmed material at a time) and at merchants; recipes to learn and where; trainers per rank; alts' recipes on recipe tooltips; disenchant window; trade enchants; craft timer; one key for Create; guild crafters; craft orders | Installed |
| Naowh Forever: QoL | Glimmer ("Skill-up every gather"); new herbs and ores toast; skill needed on minimap node tooltips; tracking reminder; profession cooldowns | Glimmer used; cooldowns off, alts on |
| Naowh Forever: QoL fishing | One-Key Fishing (casts, reels in, puts on lure and fishing gear); auto loot while fishing; louder splash; fishing level per zone | Auto loot and louder splash on in one profile; One-Key Fishing off |
| RestedXP Professions | While leveling: what to gather now and what unlocks next; trainer reminders and "capped"; pace check against character level; what to craft in my bracket | Used on 9 characters |
| Forever Fishing | Fishing bar, double-click to cast, lures and gear, camera assist, catch journal with food effects and routes, catch collection, statistics, session goals, achievements, events | Used |
| TradeSkillMaster | Crafting window, crafting cost as price source (`crafting`), task list with cooldowns | Installed; Naowh's window has a button that switches to it |
| Auctionator | Reagent cost and profit lines in the profession window | Installed |
| GatherMate2 | Nodes on the map; see [Maps](./maps) | Used |

### Prices in the profession window

Naowh's profit lines and shopping list take their prices from Naowh QoL: Auction Prices. That module can read TSM's prices ("TSM Prices", off today; "Prices From" already set to TSM). With it on, Naowh's profession window uses the same prices as my auction house setup.

## Who does what

| Function | Naowh Forever | Other | Owner |
| :--- | :--- | :--- | :--- |
| Profession window | Professions: takeover | Blizzard, TSM Crafting | Naowh Forever |
| Profit per recipe | Professions: profit lines | TSM, Auctionator | Naowh Forever, with TSM Prices on |
| Skill-up route | Professions: Skill-up Plan to 300 | RestedXP Professions: what to craft in my bracket | Naowh Forever |
| Trainer reminders | Professions: rank alert, trainers | RestedXP Professions | Naowh Forever |
| Gathering targets | QoL: new herbs and ores toast, node tooltips | RestedXP Professions | Naowh Forever |
| Skill-up at every gather | QoL: Glimmer (used) | – | Naowh Forever (keep) |
| Buy materials | Professions: shopping list at the auction house and merchants | TSM shopping | Naowh Forever |
| Crafting queue | Professions: queue with Gather tab | TSM crafting queue | Naowh Forever |
| Disenchanting | Professions: disenchant window, disenchant deals | TSM destroying | Naowh Forever (for Grim later) |
| Profession cooldowns | QoL: cooldowns (off), alts (on) | TSM task list | Naowh Forever |
| Fishing | QoL: One-Key Fishing, auto loot, louder splash | Forever Fishing (used) | To test in game |
| Druid crafting in a form | Professions: Create leaves the form first | – | Naowh Forever |

## To clean up

| Item | Action |
| :--- | :--- |
| `BetterFishing.lua` in the saved variables | Left over from a removed addon; delete with the next cleanup |
| Naowh Forever profile | Today `Default`; goes to `Personal` by the naming rule |
| RestedXP Professions | Remove the addon; its saved variables go with the next cleanup |
| TSM `crafting` price source | Only known for recipes TSM has seen; open each profession once with TSM loaded |

## Decisions

| Decision | Status |
| :--- | :--- |
| Naowh's profession window, with TSM Prices on in Auction Prices | Proposed |
| Naowh's price lines in tooltips off; TSM shows prices | Follows the auction house decision |
| Profession cooldowns on | Proposed, for the cooldowns in the gold plan |
| Leveling guidance by Naowh Forever; RestedXP Professions is removed | Decided on December 20, 2026 |
| Fishing: Forever Fishing or Naowh One-Key Fishing | Test both in game, then keep one |
