# AIROBOT robot workbench

The GitHub Pages home redirects here. `#/robot` opens the workbench and `#/learn` opens the resource academy. `/wb/robot/` and `/learn/` are static aliases. Existing Creator and Studio routes remain available; the prior product home is preserved in `/legacy/`.

## Scope

The workbench recreates the layout and dark visual system of the supplied MissionGet `/wb/robot` reference: global navigation, device toolbar, four-step flow, scene tools, interactive stage, map, task planner and right-hand operation panel. This is a new static implementation. It does not reuse an authenticated session, user account details or remote backend APIs.

- Three.js procedural service hall, outdoor deck and warehouse scenes; orbit, zoom, overhead and follow views.
- Aerial gripper, rover and arm profiles, four supply types, deterministic routes, temporary obstacle detour, pause/reset and telemetry.
- Chinese/English keyword-based task planning; unsupported instructions are rejected instead of claiming AI execution.
- Demonstration recording exports time/position/gripper samples. It does not train a model.
- Simulation receipts include provenance and limitations. No physical hardware commands are sent.
- Editorial Chinese and English, plus 106 cached machine-translated interface/resource catalogs. Language switching stays on the page. Google Translate was used to generate cached translations; missing catalogs offer an external fallback. Original courses remain in their published languages.
- Resource search combines terms, category, type, level, source language and local bookmarks. User state is browser-local with an in-memory fallback when storage is denied.

## Resource collection

`scripts/seeds.mjs` contains editorial source descriptions. `npm run crawl -- --discover` checks public pages, respects robots policies, follows at most two relevant tutorial links per seed, deduplicates URLs and writes metadata plus a crawl report. Failed/blocked checks retain the source link without pretending it was verified. No authenticated pages, paywalls or full course contents are collected. This bounded index is not an exhaustive crawl of the Internet.

The `resources.yml` GitHub Action runs daily at 02:20 UTC (10:20 Asia/Shanghai) and can be triggered manually. A successful index workflow triggers Pages deployment because ordinary GITHUB_TOKEN commits do not trigger another push workflow. See the repository Actions log and the on-site crawl report.

## Development

Node 22+: `npm ci`, `npm run dev` (http://127.0.0.1:4174/robot/), `npm test`, `npm run check`.

The only package dependency is the crawler's robots.txt parser. The website itself uses the already-vendored Three.js in `docs/creator/vendor/three/`, including its MIT license. No external model or media asset is required for the scene. Google Fonts are optional; system fonts work offline.

## Deployment

GitHub Pages serves the complete `docs/` tree. `robot-pages.yml` tests, packages and deploys it through official GitHub Pages actions. Hash routes avoid server rewrite requirements.
