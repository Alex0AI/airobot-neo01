# AIROBOT / 爱洛智能

[全站工作空间](https://alex0ai.github.io/airobot-neo01/platform/#/workbench) · [模块说明](docs/platform/README.md) · [独立后端部署](server/README.md)

新增任务、项目、日历、智能体、协作需求、商城草稿、活动、作品、消息、个人中心与学习空间。前端部署于 GitHub Pages；真实账户、同步、消息及模型能力需要单独部署后端。支付、资金托管和真机服务尚未接入。

## Robot workbench & robotics academy

[Robot workbench](https://alex0ai.github.io/airobot-neo01/) · [Robotics academy](https://alex0ai.github.io/airobot-neo01/robot/#/learn) · [Implementation notes](docs/robot/README.md)

The home page now opens the AIROBOT robot workbench, recreated from the supplied MissionGet robot-workbench reference. It includes a local Three.js rehearsal environment, supply-delivery demonstrations, a rule-based planner, demonstration recording and simulation receipts. All robot motion and telemetry are simulations; no physical device is connected.

The academy indexes public resources across eight topics, with search, filters, bookmarks and original source links. Chinese and English are editorially maintained; 106 additional machine-translated interface/resource catalogs are cached in the repository. No live translation service is needed to load those catalogs. Original learning materials remain on their providers' websites.

Run `npm ci`, `npm run dev`, `npm test` and `npm run check`. GitHub Pages deploys the complete `docs/` directory. The resource crawler runs daily at 10:20 Asia/Shanghai and stores its public-source metadata/check report. It respects robots.txt, uses a bounded seed/discovery list, and does not claim exhaustive web coverage.

Existing Studio and Creator are retained. The previous root product website is archived at [/legacy/](https://alex0ai.github.io/airobot-neo01/legacy/).

---

## The Personal Computer for Physical AI.

Physical AI 时代的个人计算平台。

[Open Platform](https://alex0ai.github.io/airobot-neo01/studio/) · [AIROBOT Console](https://alex0ai.github.io/airobot-neo01/studio/#/console/dashboard) · [Developer Docs](https://alex0ai.github.io/airobot-neo01/studio/#/docs/getting-started) · [Interactive Demo](https://alex0ai.github.io/airobot-neo01/studio/#/demo)

A complete frontend product prototype for the Physical AI development stack:

**Hardware → Teleoperation → Data Collection → Dataset → Training → Simulation → Deployment → Skills**

### What is included

- 23 public website routes, including Product, Platform, Hardware, Data Engine, Train, Simulation, Deploy and ecosystem pages.
- 16 documentation topics with navigation, search, highlighted code, copy and Previous / Next.
- 10 Console routes covering fleet, live control, datasets, training, models, simulation, deployments, skills and logs.
- Interactive ten-step workflow with connected local artifacts and browser persistence.
- Responsive design in warm cream, charcoal and yellow; original procedural concept illustrations.
- Independent API, services, mock data, types, hooks, components and configuration.

### Run locally

Requires Node.js 20+; no runtime dependencies to install.

```sh
cd docs/studio
npm run dev
# http://127.0.0.1:4173
npm test
npm run build
```

### Publish with GitHub Pages

Configure **Settings → Pages → Deploy from a branch → main → /docs**. The new platform is at **/studio/**. Hash routes support direct navigation and refresh without server rewrites. The previous product concept site remains at the root URL.

See [platform README](docs/studio/README.md) for all routes, architecture, local workflows and deployment instructions, and [backend integration boundaries](docs/studio/INTEGRATION.md) for production work.

### Prototype boundaries

All robots, telemetry, camera scenes, episodes, training curves, evaluation results and deployments are **Simulated Data**. The frontend does not connect to real robots, cloud compute, authentication or storage services. SDK / Python / ROS 2 snippets describe proposed interfaces, not a released package. Early Access downloads a local interest brief and does not submit personal information. No customers, revenue, partnerships, benchmark results or hardware availability are claimed.

### Brand architecture

AIROBOT · 爱洛智能 / AIROBOT One / AIROBOT Studio / AIROBOT Data / AIROBOT Sim / AIROBOT SDK / AIROBOT Hub.

### Validation

Six Node domain tests cover artifact lineage, command guards, persistence, denied storage and route definitions. Browser QA covers 49 routes at desktop/mobile widths and the complete interactive workflow. The platform uses original SVG illustrations; no Pollen Robotics robot photos are presented as AIROBOT hardware.

### Legacy product concept

The earlier NEO-01 concept site is preserved under `docs/`. Its third-party media references are documented in [MEDIA_ATTRIBUTION.md](MEDIA_ATTRIBUTION.md). The new platform does not depend on those media assets. Project licensing remains to be determined.


## Studio Creator — interactive robot creation workspace

[Creator source](docs/creator/) · [Hosted workspace](https://airobot-studio-one.anfalfoissotte.chatgpt.site) · [Model asset guide](docs/creator/THIRD_PARTY_NOTICES.md)

The new Creator workspace in `docs/creator/` adds appearance customization, timed motion editing, local skills, virtual joint recording and JSON project import/export. It also includes local STL/GLB preview and the official Apache-2.0 Microduck MJCF joint hierarchy. The existing `docs/studio/` platform is retained.

Microduck STL meshes are not bundled: they are separately licensed CC BY-NC-SA 4.0. The app can read matching local files that you are authorized to use. Full physics simulation, policy training and real-device deployment remain unimplemented. See the Creator README for validation status and import limitations.
