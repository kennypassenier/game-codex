# Game Codex

Personal knowledge base for the games I play: builds, routes, dungeons, professions and macros, one section per game.

**Site:** <https://kennypassenier.github.io/game-codex/>

## Contents

| Section | Topics |
| :--- | :--- |
| `docs/wow-forever` | World of Warcraft: Forever |
| `docs/snippets` | Reusable code blocks such as macros, with `#region` blocks |

## Run locally

```bash
npm install
npm run docs:dev
```

The site runs at <http://localhost:5173/game-codex/>. `npm run docs:build` makes the production build.

## Keeping pages in step

`codex/topics.json` says which pages belong together. `npm run topics -- impact professions` lists the pages to check after a change, `npm run topics -- stale` lists pages whose facts changed since they were last edited or checked. Every deploy shows that list in its summary. The full routine is in [CLAUDE.md](CLAUDE.md).

## Setup

- Every game has its own folder under `docs/`, its own nav entry and its own sidebar.
- Macros and other copyable blocks live once in `docs/snippets/<game>/` and are embedded with `<<< @/snippets/<game>/<file>#<region>`.
- Pushing to `main` publishes the site through GitHub Actions.
