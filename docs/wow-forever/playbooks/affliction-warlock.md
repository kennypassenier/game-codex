# Affliction Warlock

Grim Burton. DoTs, a demon, and the Forever channel **Wrack**. Build: [Icy Veins – Affliction Warlock (WoW Forever)](https://www.icy-veins.com/wow-forever/affliction-warlock-ranged-dps-pve-guide), leveling page [affliction-warlock-leveling](https://www.icy-veins.com/wow-forever/affliction-warlock-leveling).

## What is different in Forever

- **Bane of Agony** replaces Curse of Agony; one Curse and one Bane per target. **Bane of Doom** is a delayed hit.
- **Wrack** (talent, 51): a channel that makes Corruption, Siphon Life and Bane of Agony tick twice as fast; **Soul Siphon** adds 36% while all three are up.
- **Nightfall** makes the next Shadow Bolt instant (procs from Corruption, Drain Life, Drain Soul, Wrack).
- **Pandemic** adds crit damage to your DoTs. **Improved Corruption** makes Corruption instant.

## Build (talent order, 40/11/0)

| Level | Talent |
| :--- | :--- |
| 10–13 | Suppression 4 (+4% hit) |
| 14–18 | Improved Corruption 5 |
| 22–24 | Pandemic 3 |
| 25–26 | Nightfall 2 |
| 30 | Siphon Life |
| 41 | Demonic Sacrifice (Demonology) |
| 51 | Wrack |

Points not listed fill the Affliction tree toward these talents.

## Demons

| Level | Demon | Why |
| :--- | :--- | :--- |
| 1–9 | Imp | Blood Pact, ranged fire damage |
| 10–19 | Voidwalker (quest at 10) | Tanks while you DoT; Sacrifice 16, Consume Shadows 18 |
| 20–29 | Succubus or Incubus (quest at 20) | Damage; Seduction 26 on humanoids |
| 30–40 | Felhunter (quest at 30) | Devour Magic; Spell Lock 36 (grimoire) |
| 41+ | Sacrifice a Felhunter for the 2-hour buff | Summoning any demon removes the buff |

## Spells

| Train | Skip (Suggestion) |
| :--- | :--- |
| Every rank of: Shadow Bolt, Corruption, Bane of Agony, Siphon Life, Drain Life, Drain Soul (keep rank 1 for shards), Life Tap, Fear, Howl of Terror, Death Coil, Rain of Fire, Hellfire, Healthstone, Soulstone, Demon Armor, curses | Higher ranks of Immolate after 30 (Siphon Life takes its slot), Searing Pain, Soul Fire |

## Bars

### Bar 1 (fixed)

| Key | Spell |
| :--- | :--- |
| 1 | Opener: pet attack + Bane of Agony (macro) |
| 2 `é` | Corruption |
| 3 | Siphon Life (30) – before 30 Immolate |
| 4 | Drain Life; from 51 Wrack |
| 5 | Shadow Bolt (press on Nightfall) |
| 6 | Wand (shared general macro) |
| 7 (click) | Rain of Fire / Hellfire |
| 8 (click) | Howl of Terror |
| 9 (click) | Summon demon / Soulstone |

### Mouse

| Button | Key | Macro | From level |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Wand until Life Tap is trained, then Life Tap; Shift: Healthstone | 1 / when trained / 10 |
| Thumb front | F7 | Curse (Weakness, from 20 Elements); Shift: the other curse | when trained / 20 |
| Thumb back | F8 | Pet special: Spell Lock, Seduction, Suffering, Fire Shield | per demon |
| Left front | F9 | Fear (mouseover); Shift: Howl of Terror | when trained |
| Left back | F10 | Death Coil; Shift: Sacrifice (Voidwalker) | when trained / 16 |
| Scroll left | F11 | Drain Soul rank 1 (shards) | 10 |
| Scroll right | F12 | Pet attack / follow; Shift: mount | 1 |

State on Grim, December 21, 2026 (level 1): Opener on 1 casts Shadow Bolt until Bane of Agony is trained (then change its last line and tooltip to Bane of Agony); Shadow Bolt 5, Wand on 6 and F6, Pet Mount on F12; the other mouse buttons fill in as the spells are trained.

Side bar: Demon Armor (Demon Skin before), Create Healthstone, Create Soulstone, summon demons, Ritual of Summoning, Banish, Unending Breath, Detect Invisibility.

## Macros

On Grim now (checked in the game files, December 21, 2026): Opener, Pet Mount and the shared Wand. Opener still casts Shadow Bolt: change it to Bane of Agony once trained. The others below are planned.

**Opener, what it does exactly:** drops a dead or friendly target, targets the nearest enemy in front of you if you have none, sends the pet, then casts the spell. **Test:** no target near a mob, press 1: it gets targeted, the pet runs in and Shadow Bolt casts.

```lua
-- Wand (general macro, shared by every character): finds a target, never toggles the wand off
#showtooltip Shoot
/cleartarget [dead][help]
/targetenemy [noexists]
/cast !Shoot
```

**What it does, exactly:** Drops a dead or friendly target; if you then have no target, it targets the nearest enemy in front of you; starts the wand. The `!` means a second press never stops it.

**Test:** With a wand and no target, press 6: the nearest mob is targeted and the wand starts shooting.

```lua
-- Opener (key 1)
#showtooltip Bane of Agony
/cleartarget [dead][help]
/targetenemy [noexists]
/petattack
/cast Bane of Agony
```

```lua
-- Life Tap / Healthstone (F6). The stone name changes per rank: drag it in or edit it
#showtooltip
/use [mod:shift] Healthstone
/cast [nomod] Life Tap
```

```lua
-- Curses (F7)
#showtooltip
/cast [mod:shift] Curse of Weakness; Curse of the Elements
```

```lua
-- Pet special (F8)
#showtooltip
/cast [pet:Felhunter] Spell Lock; [pet:Succubus] Seduction; [pet:Voidwalker] Suffering; [pet:Imp] Fire Shield
```

```lua
-- Fear (F9)
#showtooltip
/cast [mod:shift] Howl of Terror; [@mouseover,harm,nodead][] Fear
```

```lua
-- Death Coil / Sacrifice (F10)
#showtooltip
/cast [mod:shift,pet:Voidwalker] Sacrifice; Death Coil
```

```lua
-- Drain Soul for shards (F11)
#showtooltip Drain Soul
/cast Drain Soul(Rank 1)
```

```lua
-- Pet Mount (F12): pet attack / follow; Shift: mount. Icon: Summon Imp
#showtooltip
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/petattack [nomod,@pettarget,noexists]
/petfollow [nomod,@pettarget,exists]
```

**What it does, exactly:** With Shift, a random favorite mount (or dismount). Without Shift: if the pet has no target it attacks yours, otherwise it comes back.

**Test:** Target a mob, F12: the pet attacks. F12 again: it comes back. Shift+F12 outside: a mount. Restored December 21, 2026 (the macro had lost its text).

## Level guide

| Level | New | One mob | Several mobs |
| :--- | :--- | :--- | :--- |
| 1–9 | Imp | Shadow Bolt; Immolate as opener (optional); Bane of Agony; wand to finish | One at a time |
| 10–17 | Voidwalker, Drain Soul (shards), Drain Life (14), Healthstone | Voidwalker in, Bane of Agony, Corruption, Drain Life while it ticks, Life Tap between fights | Corruption and Bane on each, Drain Life the first; Fear (F9) one add |
| 18–24 | Instant Corruption, Soulstone; Curse of the Elements and Rain of Fire (20); Succubus (20) | DoTs only on mobs that live long enough; let DoTs finish low mobs | Spread Corruption and Bane, Rain of Fire on grouped mobs |
| 25–29 | Nightfall | As 18 + instant Shadow Bolt (5) on every Nightfall | As 18 |
| 30–40 | Siphon Life, Hellfire, Felhunter | Bane, Corruption, Siphon Life, Drain Life; Shadow Bolt on Nightfall | Spread Corruption and Bane, skip Siphon Life on weak mobs; Hellfire on dungeon pulls |
| 41–50 | Demonic Sacrifice | As 30, without a pet | As 30 |
| 51–60 | Wrack | Keep Corruption, Bane and Siphon Life up; channel Wrack (4) between refreshes; Shadow Bolt only on Nightfall | As 30 |

Make a Healthstone at 10 and a Soulstone at 18; keep shards in the reagent bag; Life Tap in small amounts between DoTs.

## Related

- [Character page](../characters/grim-burton)
- [Keybind scheme](../controls/keybind-scheme)
