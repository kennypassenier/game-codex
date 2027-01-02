# Action log

What was changed in the game's settings, when, and how to undo it. Every change to the saved files was made with WoW closed, after a backup; changes "in game" were made in the game itself.

## December 20, 2026

Backup first: the whole `WTF` folder to `Documents\WoW-Forever-backups\2026-12-20-0340` (751 files).

### Removed in CurseForge

RestedXP Professions, GearQuest Forever (with its class modules), What's Training? (with Recipe Sources), Forever Dungeon Journal, Leatrix Maps.

### Changed in the saved settings

| Addon | Change |
| :--- | :--- |
| Chattynator | Profile `Personal` (account-wide): tabs General, Group, Guild, Whisper, Trade, Loot, plus the existing combat log tab. General no longer shows group, guild, whispers, loot or world channels |
| BugSack | Auto pop-up off |
| Leatrix Plus | Ready check timer off |
| Naowh Forever | Profile `test` renamed to `Personal` (also its HUD Editor layout and every spec and character that used it); The Market off; Threat Meter off; Druid Mana off; Aura Buffs off; Bags off (Baganator stays); Restock "sell junk" off; Auction Prices: TSM Prices on, price lines in tooltips off; Discovery: objectives for all quests, not only tracked ones; Stat Weights: upgrade marks on |
| IceHUD | Profile `Default` renamed to `Personal`; every character on `Personal` |
| Threat Plates | Every character on `Personal` |
| Questie | Profile `test` renamed to `Personal`; every character on `Personal` |
| GatherMate2, RareScanner | Profile `Default` renamed to `Personal`; every character on `Personal` |
| TradeSkillMaster | Every character on profile `Personal` |

### Positions (second batch)

Second backup first: `Documents\WoW-Forever-backups\2026-12-20-0400` (753 files). Positions are in UI units from the screen centre (1920 × 1080).

| Addon | Change |
| :--- | :--- |
| IceHUD | Gap between the two arcs 230 (was 150) |
| Questie | Tracker at the top right, under the minimap |
| Chattynator | Window at the bottom left, 500 × 240 |
| Naowh Forever | Loot feed and BiS drop alert left of IceHUD; alerts right of IceHUD; bag space, food and drink and the consumable bar in one row at the bottom; XP ticker and flight timer at the top |
| ForeverBuffed | Reminder bar centred, just above the action bars |

### Edit Mode (layout `Personal`)

Done in game on Courteney, saved. Snap to Elements is off, so frames only move where they are put.

| Frame | Place |
| :--- | :--- |
| Layout | `test` renamed to `Personal` |
| Action Bar 1, 2, 3 | Centred stack above the bag and food row; experience bar (50% wide) between bar 1 and bar 2 |
| Stance bar | Left of Action Bar 1 |
| Action Bar 4 | Two rows, left of the stack, above the chat |
| Essential cooldowns | Under the character, between the IceHUD arcs |
| Utility cooldowns | Under the essential row, between the IceHUD numbers |
| Cast bar | Under the cooldowns, with cast time |
| Tracked buffs | Above the character |
| Swing timers | Right of the stack |
| Focus frame | Right of the IceHUD target arc |
| Buffs and debuffs | Top centre |
| Micro menu and bags | Top left |
| HUD tooltip | Bottom right, above where the damage meter goes |

Number of icons per bar is still 12: bars 2 and 3 have gaps between the used buttons, and fewer icons would hide the buttons at the end.

### Outside Edit Mode (third batch)

Third backup first: `Documents\WoW-Forever-backups\2026-12-20-0435`.

| Addon | Change |
| :--- | :--- |
| IceHUD | Blizzard player and target frames hidden (the focus frame stays) |
| Questie | Tracker lower, under the minimap and the layer line; Questie icons off on the map and minimap (Naowh shows the quest pins) |
| Naowh Forever | Restock reminder off (ForeverBuffed reminds you of food); Bag Space grows to the left at x -102, so it mirrors Food & Drink at x 122 |

### Second pass on the layout (in game)

| Where | Change |
| :--- | :--- |
| Edit Mode | Action Bar 1 against the bottom edge; XP bar, Action Bar 2 and 3 above it; stance bar (druid forms) centred above bar 3; Personal Resource Display centred above the forms; swing timers right of the stack; Action Bar 4 (2 rows, icons 80%) left of the stack, mirroring the swing timers |
| Naowh HUD Editor | Combat alert above the head; waypoint navigator right of the debuffs; battleground scores top left; bag space left of bar 1, food and drink plus consumable bar right of bar 1; Naowh swing timer under the Blizzard ones; PvP auras under the party frames, PvP focus auras under the focus frame; herb and racial tracking left of the coordinates; alerts and loot feed level with each other |
| ForeverBuffed | Reminder bar grows "from the middle", so it stays centred |
| Chattynator | Window narrower, so Action Bar 4 no longer covers it |
| RestedXP | Guide window bottom right, against the right edge; frames locked |
| Bags, map | Baganator bottom right; OpenMap centred |

### Profiles for every character

Fourth backup first: `Documents\WoW-Forever-backups\2026-12-20-0700`.

| Addon | Change |
| :--- | :--- |
| IceHUD, Questie, Threat Plates, GatherMate2, RareScanner | All 13 known characters on `Personal`; `Default` is now a copy of `Personal`, so a new character starts with the same settings |
| TradeSkillMaster | Every character on `Personal` |
| RestedXP | One shared profile `Personal` (copy of Courteney's settings) for every character, instead of one per character |
| Chattynator | Every character on `Personal`; `DEFAULT` is a copy of `Personal` for new characters |
| Naowh Forever | Already on `Personal` for every character and spec |
| Glowing Bars | Stays one profile per character, because its reminders are class spells |

Edit Mode layouts are stored on the server: on each other character, open Edit Mode once and pick `Personal`.

### Options pass (in game)

| Addon | Change |
| :--- | :--- |
| BlizzMove | Positions and scales of moved windows are remembered permanently |
| Chattynator | Chat locked |
| Glowing Bars | Login message off |
| LayerSwap | Swap button on the minimap bar off |
| MinimapButtonButton | Button container closes by itself |
| RareScanner | Popup hides after 30 seconds; popup moved |
| RestedXP | `Personal` is the default profile; frames locked |
| Shortest Path Forever | Tracker locked |
| Threat Plates | Highlight expiring auras on (the cooldown spiral would not turn on) |
| Questie | Completed objectives hidden; zones sorted by proximity |
| Auctionator | Gear vendor-price multiplier 3; items go to the bags first |
| ForeverBuffed | Grows from the middle |
| TSM | Tooltip shows the auctioning operation; operation `Safe Sell` and the sniper (see [TSM setup](../gold/tsm-setup)) |

### Layout `Healer`

A second Edit Mode layout, a copy of `Personal` with raid-style party frames (wider and taller, centre left), class colours on, and only dispellable debuffs shown. `Personal` keeps the classic party frames. Switch in Edit Mode with the layout list.

### Naowh BiS List (Courteney)

Three lists from Icy Veins, entered by item ID, each "only for" its spec: `Icy Veins Cat`, `Icy Veins Bear` (the offensive list) and `Icy Veins Resto`. The BiS window does not accept item names, only IDs or links.

### Third pass on the layout (both layouts)

| Where | Change |
| :--- | :--- |
| Naowh HUD Editor | XP bar where the Blizzard XP bar was (x 0, y -956, 560 by 14) |
| Naowh HUD Editor | Top Bar (icon size 33) and Food & Drink together bottom left, under the chat, same size |
| Edit Mode | Micro menu and bags bar from top left to the bottom right corner, side by side on the bottom edge (menu left, bags right) |
| RestedXP | Guide window just above the bags; frames locked again |
| Chattynator | Chat a little higher, so it no longer touches the bars |

### Fourth pass (December 20–21, in game)

| Where | Change |
| :--- | :--- |
| Edit Mode, both layouts | Micro menu and bags side by side bottom right; RestedXP guide just above the bags |
| Damage meter | Game option "Enable Damage Meter" and "Auto Reset Damage Meter" on (per character: done on Courteney and Laura); placed above the chat, chat width, "Overall" segment; `Healer` layout party frames moved up to make room |
| Naowh Damage Meter | "Move and Resize" stays **on**: turning it off tainted the party frames (`NaowhForever_Combat` Lua errors, error sound at flight masters and menus) |
| Chattynator | Theme Boxed, white tab text, active tab always opaque, fade to 21%; the "has come online" toast belongs to the game's Social button, not an addon |
| IceHUD | Click-targeting on player and target health: left click targets, right click opens the unit menu (Invite, Inspect, Trade …); target buffs and debuffs moved to the right side, debuffs below buffs, 22 px spacing |
| Naowh gear sets | Courteney: Cat, Bear and Resto sets; Gear Set Bar on, 32 px, bottom left between Top Bar and Food & Drink, evenly spaced |
| Baganator | Own categories Resto, Cat and Bear removed (the automatic gear-set categories replace them) |
| Naowh Junk Marker | Hydra Leather Legs and Greater Maul of the Tiger marked as junk (not in any set) |
| Naowh Recipe Window | Skill-up Plan, Skill-up Plan to 300, Plan by Best Sale Price, Plan Recipes You Can Buy on |
| TSM | Groups per crafter, `Vendor Cheap`, every character posts its own: see [TSM setup](../gold/tsm-setup#in-use-since-december-21-2026) |
| Keybinds | Mouse on F6–F12 (G HUB profile for WoW only), old numpad and navigation bindings removed: see [Keybind scheme](../controls/keybind-scheme) |
| Laura's bank | Tailoring materials in the bank, Linen, Wool, Coarse Thread and old cooking/herb leftovers in the bags to sell |

### Character pass (December 21, one character at a time)

Each character is checked in turn: UI and profiles, bars against the playbook, macros. Changes are small and agreed first; rotations stay manual (no one-button sequence macros).

| Character | Change |
| :--- | :--- |
| Courteney | Bars match the [Feral playbook](../playbooks/feral-druid); Maul macro gets a target finder; new `Buff` macro (Mark of the Wild, Shift = Thorns) replaces Mark of the Wild and Thorns on the side bar; Pull macro on F7 instead of the Faerie Fire spell |
| Shania | Account keybind set (was character-specific: F6–F12 and Ctrl+F now work); Hawk macro typo fixed; new Disengage (Shift: Cheetah) on F11 and FD Mount (Shift: mount) on F12; pet bar off the XP bar, centered above Bar 3 in `Personal` and `Healer`; damage meter on; Baganator was already on `Personal` |
| Flip | Mouse moved to the scheme: F6 Rage, F7 Pull, F8 Charge (kept), F9 Taunt, F10 Block, F11 Battle, F12 Def Mount (Shift: mount); Battle Shout and War Stomp to Bar 2 slots 8–9; Bar 1: Revenge on `é`, Thunder Clap on 4 (Defensive), Overpower 3 / Thunder Clap 4 / Hamstring 5 (Battle); Sunder macro: tooltip typo fixed, target finder; macro icons set to their main spell; damage meter on; Baganator already `Personal` |
| Grim | First login (level 1): Edit Mode `Personal`, six Ace addons, Baganator, Chattynator and TSM on `Personal`, Action Bars 2–4, damage meter; Opener (1), Wand (6), Pet Mount (F12); Shadow Bolt 5, Demon Skin to the side bar |
| Spark | First login: Edit Mode `Personal`, six Ace addons and Naowh switched to `Personal`, Baganator, Chattynator and TSM to `Personal`, Action Bars 2–4 on, damage meter on; spec Enhancement; macros Strike (key 1), Pull F7, Heal F10, Shield Mount F12; Healing Wave 5, Lightning Bolt 6 |
| Aura bars and macros | Macros Strike (key 1), Bless (F6), Pull (F7), Stun (F8), Heal (F10), Shield Mount (F12), each with its main spell's icon; Seal of Righteousness moved to key 3; racials stay on 8–10 |
| Macro repair (game files) | Read every character's `macros-cache.txt` with WoW closed (backup in `Documents\WoW-backups\macros-2026-12-21`). Eleven macros had lost their text (only an icon number was left), so they did nothing: Flip's Battle, Block, Def Mount, Pull, Rage and Taunt, Grim's Pet Mount, Spark's Strike, Pull, Heal and Shield Mount. Cause: the icon fix earlier that day wrote the icon into the macro text. Restored from the playbooks. Also: Shania's Multi `#showtooltop` typo fixed; question-mark icons set for Laura (Bolt, Poly), Grim (Opener) and Shania (Disengage, FD Mount, Feign). Every playbook macro now says what it does and how to test it |
| Courteney macro fixes | Pull (F7): `Faerie Fire (Feral)` does not exist in Forever, plain Faerie Fire works in every form (checked in Bear and Cat); Growl: `Bear Form` became Dire Bear Form; Cure: Abolish Poison, Shift for Remove Curse (two casts in one press never worked). Every Courteney macro checked: all other spell names exist |
| Pray bars and macros | Macros Nuke (1), Pain (`é`), Heal (5), Silence (F8), Shackle (F9), Shield (F10), Fade Mount (F12), each with its main spell's icon; shared Wand on 6 and F6; Lesser Heal off Bar 1 (the Heal macro casts it); racials on 9–10 |
| Pray | First login (level 1, Priest): six Ace addons and Naowh on `Personal`; Baganator, Chattynator and TSM on `Personal`; Edit Mode `Personal` (picked in the Edit Mode window); Action Bars 2–4 on; damage meter and auto reset on; keybinds already account-wide. RestedXP guide not picked yet; spec, bars and macros still to do |
| Aura | First login (level 1, Undead): six Ace addons (IceHUD, RareScanner, GatherMate2, Questie, Threat Plates, RestedXP settings) and Naowh on `Personal`; Baganator, Chattynator and TSM on `Personal`; Edit Mode `Personal`; Action Bars 2–4 on; damage meter and auto reset on; keybinds were already account-wide. Spec, bars and macros still to do |
| Keira | Spec Subtlety (tier list); macros SS (key 1, also on the Stealth bar), Pull F7, Gouge Sap F9, Evade F10, Sprint Mount F12, Pick Pocket F6, Stealth F11; Backstab on `é`, Gouge on 5, Attack on 9; bar 1 copied to the Stealth bar; macro icons set; damage meter on; Baganator already `Personal` |
| Account | New general macro `Wand` (finds a target, `/cast !Shoot`), shared by every caster |
| Laura | Wand on key 6 and F6; Bolt (Frostbolt with target finder) on 1; Fire Blast on `é`, Missiles 3, Fireball 5; Poly (mouseover) on F9; Curse Mount (Remove Lesser Curse, Shift: mount) on F12; F8 empty until Counterspell; `nameplateShowAll` set back to 0 after an accidental Ctrl+V (that key toggles all nameplates) |
| Account keybinds | Interact Key on Ctrl+F: stops the "Assign an Interact Key binding" tip at every login, on every character |
| ForeverBuffed | Reminder bar moved 16 units down (`barY` 252 → 236), just above Courteney's form bar; account-wide, so the same spot on every character |
| Naowh Roll Bars | On (QoL, Loot & Items); anchor `BOTTOM` at y 267, growth Up: the first roll sits just above the ForeverBuffed icon, more rolls stack upward, never over the action bars |
| TSM | New groups `Keep` (reagents, ammo, tools: never posted, sold or mailed), `Sell Food` and `Sell Consumables` (sold like the Base Group); `#Default` normal and maximum price set to the `Safe Sell` formulas; see [TSM setup](../gold/tsm-setup#in-use-since-december-21-2026) |
| TSM names | Groups and operations renamed by role instead of character: parent groups `Prof` (Alchemy, Blacksmithing, Enchanting, Leatherworking, Tailoring) and `Sell` (Consumables, Food, Proven Sellers), `Keep (Never Sell)`; operations `Send to Alchemist`/`Blacksmith`/`Enchanter`/`Leatherworker`/`Tailor`/`Main`, `Post at Market`, `Vendor When Cheap` |
| TSM categories | `Keep (Never Sell)` holds only the Skinning Knife and fishing poles; `Sell` has ten categories (Consumables, Food, Leather and Hides, Herbs, Metal and Stone, Elemental, Gems, Meat and Fish, Reagents and Tools, Quest Drops), each usable alone at the auction house and the vendor; `Proven Sellers` split into them |
| RestedXP Active Items | Item window moved next to Bar 2: left edge on the micro menu's left edge (1277), buttons level with Bar 2; saved by RestedXP at logout or `/reload` |
| Naowh Discovery quest pins | Were all off (found December 21, 2026): Quest Givers, Quest Objectives (Tracked Quests Only off) and Quests on Minimap turned on. Without them no addon showed quest objectives, because Questie's map and minimap icons are off on purpose |
| Naowh Junk Marker | Off: its "Sell your marked junk" window doubled RestedXP (grey junk) and TSM (Sell groups) |
| Edit Mode layout `Healer Role Sort` | Copy of `Healer` with party frames sorted by role (tank, healer, DPS: the game's fixed order) |
| Baganator category `Tools` | Under Equipment, before Weapon: Skinning Knife and every fishing pole (item IDs 7005, 6256, 6365, 6366, 6367, 12225, 19022, 19970), so Weapon and Armor show only gear in no set: free to sell or mail |
| Courteney gear sets | The Chief's Enforcer now in Cat and Bear |
| Naowh Talent Builds | Every leveling build from Icy Veins (WoW Forever) added, account-wide: Arms, Fury; Retribution, Protection, Holy (paladin); Marksmanship, Survival; Assassination, Combat, Subtlety; Discipline, Holy, Shadow (No Respec), Shadow (Meditation to 40), Shadow (Respec at 40); Elemental, Enhancement, Restoration (shaman); Arcane, Fire; Demonology, Destruction; Balance, Restoration (druid). Read point by point from each leveling page's talent calculator (its history, December 21, 2026), mapped to Naowh's talent nodes, and added with Naowh's own point check: every build passed, 51 points each (Shadow Meditation to 40: 31, then respec). The existing Protection (warrior), Beast Master and Frost Mage builds were identical to Icy Veins. Affliction and Feral held the same talents in a slightly older order; Affliction (Grim, level 1) was updated in place to the current Icy Veins order (same build, so a followed build stays followed). Feral keeps its old order: the difference is at levels 15 to 19 and Courteney is 53 |
| Naowh Blessing Bar | Paladins only, shared `Personal` profile. Moved out of the middle of the screen: left edge on Action Bar 4's left edge (x 440), 15 units above it (y 184), four class buttons per row so it never gets wider than Bar 4. Classes already blessed are hidden (`blessHideBlessed`), Smart Blessings on (no Might for casters, no Wisdom for warriors and rogues), Auto Buff button on (left-click: next blessing to whoever needs it most). Still used solo and in groups |
| TSM `Post at Market` | Deleted: no group or item used it, `#Default` holds the same prices |
| Naowh Plan for Other Characters | On (`statWeights.planAlts`): the BiS List, Stat Weights and the Market's Upgrades can weigh gear for another character, picked under "Plan Gear For". Each alt must log in once with Naowh on to be known; gear is as last logged out |
| GearRouter (own addon) | Step 1 installed in `AddOns\GearRouter` (December 21, 2026): inventory of every character (equipped, bags, bank, mail, soulbound or not), window `/grt` and settings. Seen by the game after the next restart. See [GearRouter](gearrouter). Undo: delete the `AddOns\GearRouter` folder and `SavedVariables\GearRouter.lua` |
| TradeSkillMaster | December 22, 2026: `Prof > Engineering` with `Send to Engineer` (Spark) added; 326 materials imported into `Prof`; `#Default` minimum price and post cap and the `Vendor When Cheap` rule changed. Undo: set the old values listed in [TSM setup](../gold/tsm-setup#default-posting-prices) back in the TSM operations; the old vendor rule was market value `first(dbmarket, dbregionmarketavg)`, maximum `120% vendorsell` |
| TradeSkillMaster | December 30, 2026: a recipes subgroup in each of the six `Prof` groups (786 recipes), mailed to the crafter with the materials, see [TSM setup](../gold/tsm-setup#recipes-go-to-their-crafter). Undo: delete the six subgroups; the recipes return to the Base Group |
| TradeSkillMaster | January 2, 2027: the six recipe groups moved up, directly under `Prof`, each with its own `Send to …` rule; 54 materials the crafters have enough of moved from `Prof` to the `Sell` categories; Copper, Bronze and Silver Bar, Coarse Stone, Tigerseye and Heavy Leather moved to `Prof > Engineering`, see [TSM setup](../gold/tsm-setup#materials-the-crafters-have-enough-of). Undo: drag the items or groups back in TSM, Groups |

### Still to do in game

| Addon | Step |
| :--- | :--- |
| Addon list | Untick GatherMate2Storage_Dragonflight, _TheWarWithin and _Midnight |
| Naowh BiS List | Defensive bear list and raid lists for Courteney; lists for the other characters |
| Damage meter | Turn on per character (Options, search "damage meter"); done: Courteney, Laura, Shania, Flip |
| Bars and macros | Set up each character from its [playbook](../playbooks/) |
| Macro icons | Courteney's `Buff` and Shania's `Disengage` and `FD Mount` still show the question mark in the macro window: set to Mark of the Wild, Disengage and Feign Death at next login |
| Laura | Train Arcane Explosion (14) and put it on key 4 |
| Characters made later | Run the first-login checklist below |

### First-login checklist for a new character

A brand-new character starts with the default UI and per-character addon profiles. Logged in on it, once:

| Step | How |
| :--- | :--- |
| Edit Mode layout | Esc → Edit Mode → Layout: `Personal` → close |
| Ace addons (IceHUD, Threat Plates, RestedXP and others) | Switch every addon that has a `Personal` profile to it; RestedXP's tracking databases stay per character |
| Forever Unit Frames | `/fuf raid`, tab General: switch off "Hide Blizzard's raid frames", because it also hides the game's slide-out group panel with Leave Party. Hide the game's own raid frames with `/run SetCVar("raidOptionIsShown","0")`, then `/reload`. Raid frame settings are per character: copy them from another character under `/fuf raid`, tab Profiles |
| Naowh Forever | Esc → Naowh Forever → Profiles: `Personal` in use |
| Baganator | `/baganator` → Profiles: `Personal` |
| Chattynator | `/chattynator` → Profiles: `Personal` → reload |
| TSM | `/tsm` → Settings → Profiles: `Personal` (the groups appear under Groups) |
| Action bars | Options → Action Bars: Action Bar 2, 3 and 4 on (5 off: it shows an empty column on the right) |
| Damage meter | Options → search "damage meter": both boxes on |
| Keybinds | Options → Keybindings: "Character Specific Keybindings" off |
| Bars and macros | From the class playbook; macro icons set to the main spell |

The Edit Mode layout only sticks when picked in the Edit Mode window's dropdown: `C_EditMode.SetActiveLayout` from a script was undone at the next reload (seen on Aura, December 21, 2026).

### Undo

Close WoW and copy the backup's `WTF` folder back over `_forever_\WTF`.

## December 29, 2026

Keira (in game): bars, keys and macros compared with the [Combat Rogue](../playbooks/combat-rogue) page, nothing on the bars had to change. Added the character macro Open Riposte, not on a bar yet. Undo: delete it in the macro window.

Later that day: a new bar layout for Keira was designed on the [Combat Rogue](../playbooks/combat-rogue#bars) page (openers on the Stealth bar, Gouge only on F9). Only the page changed, not the game. It makes the Open Riposte macro unnecessary.

At level 10 the layout went into the game: Slice and Dice on key 4 of both bars, a new Kick macro on F8. Sinister Strike stays on key 1 in Stealth until Garrote (14). Equipped Gladius in the off hand and Balanced Throwing Dagger. Undo: drag the two buttons off, delete the Kick macro.

## December 30, 2026

New screen layout, set up in game on Keira. Backup first: the whole `WTF` folder and all addons to `Documents\WoW-Forever-tools\backups\2026-12-30-voor-ui-B`.

| Addon | Change |
| :--- | :--- |
| Forever Unit Frames | Installed. Profile `Personal` on every character; `Default` cannot be deleted and holds the same settings: player and target at the bottom center with portraits, party on the left, combo points beside the player frame, threat bar under the player frame (only in a group), player frame faded out of combat |
| IceHUD | Switched off on every character, still installed |
| Threat Plates | New look in `Personal`; threat colors green, yellow and red; profiles `DRUID`, `Default` and `Courteney Ox` deleted |
| Naowh Forever | Waypoint card and edge pin off, because they covered the player frame; the bar at the top stays |
| Edit Mode | Stance bar moved to the left of the bottom bars; tooltip above the target of target (I moved it there later). `Personal` now holds what `Healer` held; `Healer` and `Healer Role Sort` deleted |
| Forever Unit Frames, later that day | Its raid frames switched off on every character, because they hid the game's slide-out group panel; player, target and the frames around them 8 higher, so the threat bar clears action bar 3 |
| Forever Unit Frames, group panel | The panel was hidden again on Keira: the addon keeps separate raid settings per theme, and Keira's 13 stored themes still had the raid frames on. "Show raid frames" and "Hide Blizzard's raid frames" are now both off on every character and in every stored theme. Seen in a party after a reload: the panel slides out and shows Leave Party |
| Bottom row, later that day | Action bars 1 to 3, stance and pet bar, XP bar, chat and damage meter 8 lower; shortcut buttons, item buttons and bag space down to the bottom edge; action bar 4 level with bar 3. Copy of the old settings: `backups\2026-12-30-voor-onderbalk` |
| Leatrix Plus | Hide stance bar on (every character): it covered action bar 4. Flip's stances, Courteney's forms and Keira's Stealth are on their action bars |
| Pet bar | Three rows between the player and target frame, because it covered the threat bar |
| Swing timer | The game's swing bars off (`showSwingTimer 0`). Naowh Forever's swing timer on in `Personal`: main hand, off hand and ranged, class color, only in combat, 126 wide, between the player and target frame under the combo points |
| Pet bar, moved again | Two rows of five at the bottom right, where the game's swing bars were |
| Naowh Forever, blessing buttons | Higher, above the ForeverBuffed icons |
| RestedXP | Active Items moved to the right, between the target frame and the swing timer; gear upgrades in Active Items switched off for every character, so it only shows what the current guide steps need |
| ForeverBuffed | Bar moved from the middle to the left of the player frame, icons 32 px, three per row, growing upwards |

Checked on Keira (test mode and a solo fight) and Courteney (threat bar in a dungeon group). Later that day every character in use was logged in and looked at: `Personal` is active and nothing overlaps, except the Questie tracker over the target of target when many quests are open (Shania, Flip). The places of the swing bars and the pet bar were checked on Keira and Shania, out of combat. Not checked yet: the swing bars in a fight, a warlock's pet bar and a shaman's totems, because Grim and Spark are level 1.

Before the profiles were deleted: a second copy of these settings in `backups\2026-12-30-voor-enkel-personal`.

### Undo

Switch IceHUD and IceHUD_Options on and Forever Unit Frames off in the addon list. For the old nameplates and Edit Mode layouts, close WoW and copy the backup back; the steps are in the backup folder.

## December 30, 2026: Keira's gear set

| What | Change |
| :--- | :--- |
| Gear set `Combat` | New, saved with nine worn pieces. Shoulders and both weapons are left out, because better ones are waiting; wearing the set does not touch those slots |
| Baganator | New category `Combat later` next to the gear sets: Dark Leather Shoulders, Meteor Shard, Beazel's Basher, Sacrificial Kris of the Bandit |
| Worn | Toughened Leather Gloves and Seal of Sylvanas |
| RestedXP junk | Flesh Piercer and Forest Leather Gloves marked; RestedXP sells them at the next merchant |

## December 31, 2026: chat channels

On Courteney, in game: the hidden channel of Forever Unit Frames is gone and the channels are back in order (1 General, 2 Trade, 3 LocalDefense, 4 Services, 5 TradeLocal). Its vote sync is off for every character.

Undo: `/fuf`, Community, click "Sync off" so that it says "Sync on".

## January 2, 2027: raid frames

Forever Unit Frames' raid frames on, in the look of the party frames, stored for every character and every theme. Seen in test mode on Courteney.

| Raid size | Cells | Groups per row | Place (raid panel X, Y) |
| :--- | :--- | :--- | :--- |
| 10 | 110 x 79 | 2 | -738, 398 |
| 20 | 110 x 38 | 2 | -738, 398 |
| 40 | 110 x 38 | 4 | -936, 398 |

- Class colors, name with health percent under it, power strip, sorted by role within each group, up to three debuffs, a colored border for a debuff I can dispel.
- Main tanks panel, raid tools bar, buff window and raid minimap button off.
- "Hide Blizzard's raid frames" stays off for the slide-out group panel. The game's own raid frames are switched off with `raidOptionIsShown 0`, a setting per character: done in game on Courteney, written into the settings files of Aura, Flip, Grim, Keira, Laura, Pray, Shania and Spark.

Not checked yet: a real raid, and whether the game keeps the setting on those eight characters.

Undo: `/fuf raid off`, `/run SetCVar("raidOptionIsShown","1")`, `/reload`. Copy of the old settings: `backups\2027-01-02-voor-raidframes`.
