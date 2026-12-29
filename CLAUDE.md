# Rules for editing the Codex

- Public repo: no raw settings files, account names or other private data. Content in English.
- Sources must be about WoW Forever, not Classic Era, Anniversary or retail.
- One fact, one place: levels and profession skills live only in `docs/wow-forever/characters/index.md`. Other pages link to it.

## Keeping pages in step

`codex/topics.json` groups pages by topic. Each topic says when it applies, which pages hold the facts, and which pages depend on them.

For every change, also one made in the game or in an addon and not in this repo:

1. `git pull`, then `npm run topics -- impact <topic>` (or a page path) lists the pages to check.
2. Update the facts page first, then read the other listed pages and correct them.
3. `npm run topics -- checked <page ...>` for pages you read that needed no change. Never mark a page you did not read.
4. `npm run topics -- stale` shows what is still open. Fix what your change caused; report the rest.
5. A new page needs a topic and a sidebar entry. The deploy fails without a topic.
