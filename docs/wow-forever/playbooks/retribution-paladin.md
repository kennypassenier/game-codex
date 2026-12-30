# Retribution Paladin

Aura Dern. Two-handed melee with Holy Strike, Judgement and seals, blessings and auras for the group. Sources: [Icy Veins – Retribution Paladin leveling (WoW Forever)](https://www.icy-veins.com/wow-forever/retribution-paladin-leveling) and the [DPS tier list](https://www.icy-veins.com/wow-forever/pve-tier-list-dps-specs), read December 21, 2026. Training levels: Naowh Forever's Training Planner (Forever's own trainer data).

## Why Retribution

| Spec | Icy Veins says |
| :--- | :--- |
| Retribution | A tier (DPS tier list, December 16, 2026): high single-target damage, some cleave; blessings, auras, immunities and dispels make it a solid group addition. Leveling guide: "a very solid specialization for leveling" (damage, sustain, escapes) |
| Protection | Strong for leveling (durable, easy dungeon groups as tank); Flip is already the account's tank |
| Holy | Not on the DPS list; slow solo |

## What is different in Forever

- **Holy Strike** (level 6) is the melee button, used on cooldown next to Judgement.
- **Seal of Righteousness** comes at level 10 from the trainer; level 1 starts with it already. **Seal of Fury** (10) is the tank seal.
- **Unsealed Wrath** (talent, 40), **Holy Shock** at 40 from the trainer, **Light's Vigil** at 50.
- Seal choice per Icy Veins: Seal of Command for a slow weapon and little Spell Power, Seal of Righteousness for a fast weapon or a lot of Spell Power. Seal of the Crusader to apply the Judgement debuff.

## Build

Naowh talent build `Retribution` (Icy Veins leveling order, one point per level from 10). Key points: Deflection first, Improved Judgement, Conviction, **Pursuit of Justice** (travel speed), Seal of Command, Sanctified Judgement, Vengeance, **Repentance** (crowd control), Champion of the Light, Unsealed Wrath. Total 18 Holy / 0 Protection / 33 Retribution.

## Spells by level (Forever trainer data)

| Level | New |
| :--- | :--- |
| 1 | Seal of Righteousness, Devotion Aura |
| 4 | Blessing of Might, Judgement |
| 6 | Divine Protection, Holy Light, **Holy Strike**, Seal of the Crusader |
| 8 | Hammer of Justice, Purify |
| 10 | Blessing of Protection, Lay on Hands, Righteous Fury, Seal of Fury |
| 12 | Redemption (also a class quest) |
| 14 | Blessing of Wisdom |
| 16 | Retribution Aura |
| 18 | Blessing of Freedom |
| 20 | Blessing of Kings, Consecration, Exorcism, Flash of Light |
| 22 | Concentration Aura, Seal of Justice |
| 24 | Turn Undead |
| 30 | Divine Intervention, Seal of Command, Seal of Light |
| 34 | Divine Shield |
| 38 | Seal of Wisdom |
| 40 | Holy Shield, Holy Shock |
| 42 | Cleanse |
| 44 | Hammer of Wrath (target under 20%) |
| 46 | Blessing of Sacrifice |
| 50 | Holy Wrath, Light's Vigil |
| 52–60 | Greater Blessings (Might 52, Wisdom 54, Kings 60) |

Resistance auras (Shadow 28, Frost 32, Fire 36) only when a fight needs them.

The stance bar is hidden, so put every aura you use (Devotion, Concentration) on Action Bar 4 when you learn it.

## Bars

### Bar 1 (keys 1–6, 7–9 clicked)

| Key | Spell | When |
| :--- | :--- | :--- |
| 1 | Strike: finds a target and starts attacking (macro); add `/cast Holy Strike` at 6 | now |
| 2 `é` | Judgement | 4 |
| 3 | Seal of Righteousness (Seal of Command from 30, per weapon) | now |
| 4 | Consecration | 20 |
| 5 | Seal of the Crusader | 6 |
| 6 | Exorcism (undead and demons) | 20 |
| 7–9 (click) | Racials (Cannibalize, Will of the Forsaken); Hammer of Wrath later | now |

### Mouse

| Button | Key | Macro | When |
| :--- | :--- | :--- | :--- |
| Sniper | F6 | Bless: Blessing of Might on the friend under the mouse, else yourself; Shift: Blessing of Protection | 4 (Shift: 10) |
| Thumb front | F7 | Pull: target finder, attack, Judgement | 4 |
| Thumb back | F8 | Stun: Hammer of Justice on the mouseover enemy, else the target (interrupt) | 8 |
| Left front | F9 | Repentance (talent, single-target CC) | 33 |
| Left back | F10 | Heal: Holy Light on the friend under the mouse, else yourself; Shift: Lay on Hands | 6 (Shift: 10) |
| Scroll left | F11 | Retribution Aura | 16 |
| Scroll right | F12 | Shield Mount: Divine Protection; Shift: mount (Divine Shield replaces it at 34) | Shift works now; Divine Protection at 6 |

Blessings: Naowh's Blessing Bar above Action Bar 4 (Auto Buff button and one button per class), see [Aura's page](../characters/aura-dern#blessings).

## Macros

Aura's macros (created December 21, 2026, character-specific), each with its main spell's icon. A spell that is not trained yet does nothing until you learn it.

### Strike (key 1)

```lua
#showtooltip
/cleartarget [dead][help]
/targetenemy [noexists]
/startattack
```

**What it does, exactly:** if your target is dead or friendly, it drops it; if you then have no target, it targets the nearest enemy in front of you; then it turns on auto-attack. A living enemy you already target stays your target.

**Test:** no target, stand near a mob and press 1: it gets targeted and you start swinging. Leave a corpse targeted and press 1: the next mob is picked. From 6: add the line `/cast Holy Strike` at the end; then each press also casts Holy Strike when it is off cooldown (the button shows its cooldown).

### Pull (F7)

```lua
#showtooltip Judgement
/cleartarget [dead][help]
/targetenemy [noexists]
/startattack
/cast Judgement
```

**What it does, exactly:** the same target finder as Strike, auto-attack on, then Judgement on the target. Judgement needs an active seal (key 3); without a seal the game says so.

**Test (from 4):** put up Seal of Righteousness (3), no target, press F7: the nearest mob is targeted and judged (the seal is used up, the mob takes Holy damage) and you run in attacking. Without a seal: the error "You have no seal active" or similar, which is correct.

### Stun (F8)

```lua
#showtooltip Hammer of Justice
/cast [@mouseover,harm,nodead][] Hammer of Justice
```

**What it does, exactly:** Hammer of Justice on the living enemy under the mouse; if the mouse is not on one, on your target. Stuns (and so interrupts) without switching target.

**Test (from 8):** fight mob A, put the mouse on a second mob B and press F8: B is stunned (stars over its head), A stays your target. Mouse on empty ground: your target is stunned.

### Bless (F6)

```lua
#showtooltip
/cast [mod:shift,@mouseover,help,nodead][mod:shift,@player] Blessing of Protection; [@mouseover,help,nodead][@player] Blessing of Might
```

**What it does, exactly:** without Shift, Blessing of Might on the living friendly player under the mouse, otherwise on you. With Shift, Blessing of Protection on the friend under the mouse, otherwise on you. Your target never changes.

**Test (from 4):** mouse on empty ground, F6: you get Blessing of Might (buff icon). Mouse on a friendly player or party frame, F6: they get it. From 10: Shift+F6 with the mouse on empty ground gives you Blessing of Protection (you cannot attack for its duration, so test it out of combat).

### Heal (F10)

```lua
#showtooltip
/cast [mod:shift,@mouseover,help,nodead][mod:shift,@player] Lay on Hands; [@mouseover,help,nodead][@player] Holy Light
```

**What it does, exactly:** without Shift, Holy Light on the living friend under the mouse, otherwise on you. With Shift, Lay on Hands the same way (full heal, long cooldown).

**Test (from 6):** with an enemy targeted and the mouse on empty ground, F10: you heal yourself and keep your target. Mouse on a party frame: that player is healed. From 10, Shift+F10 heals you fully and starts the long cooldown; only test it when you need it.

### Shield Mount (F12)

```lua
#showtooltip
/run if SecureCmdOptionParse("[mod:shift]") then C_MountJournal.SummonByID(0) end
/cast [nomod] Divine Protection
```

**What it does, exactly:** with Shift held, a random favorite mount (or dismount when mounted). Without Shift, Divine Protection on yourself.

**Test:** Shift+F12 outside: a mount appears (at least one favorite mount needed); again: you dismount. From 6, F12 without Shift: the Divine Protection buff appears. At 34: change `Divine Protection` to `Divine Shield`.

## Level guide

Rotation per Icy Veins: keep a blessing and a seal up, Judgement and Holy Strike on cooldown, Consecration when mana allows (about twice the mana of Judgement plus Holy Strike), Exorcism on undead and demons, Hammer of Wrath when available. Save mana for Holy Light; skip a seal or Judgement when the next swing kills.

| Level | New | One mob | Several mobs |
| :--- | :--- | :--- | :--- |
| 1–5 | Seal of Righteousness, Judgement and Blessing of Might at 4 | Seal (3), Strike (1); from 4 Pull (F7) and Bless (F6) | One at a time |
| 6–19 | Holy Strike (add to Strike), Holy Light, Seal of the Crusader, Hammer of Justice (8), Lay on Hands (10), Retribution Aura (16) | Seal, Pull (F7), Holy Strike (1) and Judgement (2) on cooldown, Heal (F10) after the fight | Stun (F8) the second mob; Divine Protection (F12) if it goes wrong |
| 20–29 | Consecration, Exorcism, Blessing of Kings, Pursuit of Justice (talent) | As above; Exorcism (6) on undead | Consecration (4) when mana allows |
| 30–43 | Seal of Command, Repentance (F9), Divine Shield at 34, Unsealed Wrath at 40 | Seal of Command (slow two-hander), Judgement + Holy Strike on cooldown | Repentance one, Consecration on the rest |
| 44–60 | Hammer of Wrath (under 20%), Holy Wrath and Light's Vigil at 50 | As above, Hammer of Wrath to finish | Consecration, Holy Wrath on undead |

## Related

- [Character page](../characters/aura-dern)
- [Keybind scheme](../controls/keybind-scheme)
