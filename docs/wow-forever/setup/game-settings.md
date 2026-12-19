# Game settings

Blizzard's own options, tab by tab. Filled in during phase 1 from `WTF\Config.wtf`, the `config-cache.wtf` of each character, and screenshots of every options page.

## How this page is made

1. Values are read from the files while the game is closed (baseline).
2. Every options tab gets a screenshot per screen, taken in the same order, top to bottom.
3. Each screenshot is matched with the values from the files. Differences are marked.
4. After phase 3 the files are read again. The difference is the changelog.

Screenshot names follow `<area>__<page>__<nr>.jpg`, for example `options__graphics__01.jpg`.

## Account-wide (`Config.wtf`)

<Badge type="warning" text="Planned" /> Graphics, raid graphics, sound, display and system.

## Per character (`config-cache.wtf`)

<Badge type="warning" text="Planned" /> Interface, controls, combat and accessibility options that differ per character.

## Keyboard

The client is played on an AZERTY keyboard: `Z` moves forward, `Q` strafes left, `A` turns left. See [Keybind scheme](../controls/keybind-scheme).
