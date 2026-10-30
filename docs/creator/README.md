# AIROBOT Studio 0.1

A self-contained browser MVP for creating a personal robot's appearance and virtual motions.

## Run

Serve `dist/` with any static HTTP server. No packages, CDN assets, or API keys are needed.

## Implemented

- Original procedural 3D concept robot with orbit, zoom and reset views.
- Three-part colors, custom color input and whole-robot palettes.
- Static pose controls and editable timed action sequences.
- Chinese keyword-to-template action compilation (local rules, not LLM generation).
- Start/pause/stop preview with named motion segments.
- Skill saving, template remixing, search and local skill deletion.
- Virtual joint sampling at approximately 10 Hz with JSON episode export.
- LocalStorage persistence, strict project validation and JSON import/export.
- Kinematic animation-format checks; original responsive design.

## Explicit boundaries

No connected robot, hardware control, actual physics simulation, policy training, AI model inference, cloud account, or server synchronization is implemented. Motion files describe this virtual robot only, and are not servo instructions. The concept mesh is not CAD or printable geometry.

Records and skills live in the current origin's browser storage. Export JSON to back them up. No user data is sent to an external service. Browser storage quotas and power-saving behavior can affect recording and persistence.

## Structure

- `dist/index.html`: semantic application shell.
- `dist/style.css`: responsive graphite / warm white / lime visual system.
- `dist/app.js`: routes, project schema, persistence, editor, recording, skill library and procedural mesh renderer. WebGL depth rendering is used when supported, with a Canvas painter fallback.

## Continuity and attribution

The earlier AIROBOT site (`https://airobot-nova.minty-lime-1051.chatgpt.site`) was reviewed. Its AIROBOT wordmark treatment, asterisk motif and “Give intelligence a body / 让智能拥有身体” narrative were continued. Its third-party Pollen reference media were intentionally not used as AIROBOT product images.

Experience reference: [LetsDuck v0.1.0-beta.8](https://github.com/1850VV/letsduck/releases/tag/v0.1.0-beta.8), especially direct robot customization and a focused creation workflow. No LetsDuck code, models, manufacturing files or brand graphics are included. Its release describes paint/export tools as usable and debug/assembly tools as preview only.

## Next integration boundary

A real-device adapter needs a separately verified robot protocol, joint mapping, limits, identity, connection lifecycle, emergency stop and hardware testing. A physics training path requires appropriate robot geometry/inertial data, environments and evaluated policies. These are future work, not latent functionality in the browser MVP.

## Model assets (0.2)

The new **建模资产** route (`#assets`) supports local binary/ASCII STL and self-contained GLB 2.0 files (32 MB / 600,000 triangles maximum). Three.js r180 is vendored for offline loading; WebGL2 renders full meshes, with a Canvas mesh/point-cloud fallback when WebGL is unavailable. Imported files live only for the current page session and are not included in project JSON, uploaded, or persisted.

The official Microduck `robot_walk.xml` (Apache-2.0) provides its 14-joint reference hierarchy. The interface can assemble matching local STL files against that description. No Microduck STL is bundled: the upstream meshes have separate CC BY-NC-SA 4.0 terms. Commercial use needs appropriate rights; software's Apache license does not override model licensing. See `dist/THIRD_PARTY_NOTICES.md`.

Validation: module syntax checks, original editor flows, official MJCF parsing and 14-joint software rendering were verified. The browser environment disables WebGL; full GPU rendering was not verified here. Local file-chooser tests timed out in the browser service, so end-to-end STL/GLB import remains unverified in this environment.

## GitHub placement

This creator workspace is published under `docs/creator/` in `Alex0AI/airobot-neo01`; the previous `docs/studio/` platform is preserved. Serve that directory over HTTP. In the GitHub copy, asset URLs and imports are relative and work under the `/creator/` subpath.
