# 美观特别新门槛：X 推荐批次正式验收（2026-12-18 第三批，`aesthetic-x-20261218`）

> 由 `node tools/aesthetic-picks/accept.mjs` 生成 ACCEPTANCE.json，再由 `node tools/aesthetic-picks/assemble.mjs reports/aesthetic-20261218/ACCEPTANCE.json` 生成本页；数字均由数据计算。

**独立人工验收尚未进行。** 以下“通过”只表示本站可复现的自动检查通过。

- 新增条目：11；通过正式验收：11（来源：Hairline 3、Paper Shaders 3、Matter.js 2、cobe 1、mo.js 1、Two.js 1；许可状态：明确开源 11）。
- 隔离/未收：9。
- 来源多样性（由逐项数据计算）：共 11 条，单一来源/作者上限 floor(0.3×11)=3；最大来源 3 条（27.3%），最大作者 3 条（27.3%）；通过。

## 检查项

- `score`：tools/curation/score.mjs 分数 ≥ rules.threshold
- `sourceBuild`：originals/ 每个文件与上游固定 SHA 的 git blob 字节相同；esbuild 构建产物 runtime.js 非空
- `previewMount`：headless Chrome（--remote-debugging-pipe，仅 file://）直接打开预览：无脚本异常、DOM 非空、截图非纯色；再打开站内详情路由：详情可见、iframe 仅 allow-scripts、srcdoc 非空、显示 X 引用、无异常
- `interactionScript`：脚本化指针移动、按下拖动、点击首个可点控件后无脚本异常（像素变化另记，不作门槛）
- `license`：上游 LICENSE 在目录与 ZIP 中；THIRD-PARTY.md 列出 esbuild metafile 中全部第三方包及许可，无 UNKNOWN；ZIP 内原件与 originals/ 字节相同
- `localPaths`：预览目录内文本文件无本机路径

## 逐项结果

| ID | 来源 | 许可 | 分数/门槛 | score | sourceBuild | previewMount | interactionScript | license | localPaths | 交互像素差 | X 原帖 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `hairline:storm` | Hairline | MIT（明确开源） | 4/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 0.59 | [@RealMarvelX](https://x.com/RealMarvelX/status/2130598389641290040) |
| `hairline:deploy-liftoff` | Hairline | MIT（明确开源） | 5/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 0.84 | [@RealMarvelX](https://x.com/RealMarvelX/status/2130598389641290040) |
| `hairline:sidings` | Hairline | MIT（明确开源） | 6/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 0.04 | [@RealMarvelX](https://x.com/RealMarvelX/status/2130598389641290040) |
| `paper-shaders:mesh` | Paper Shaders | Apache-2.0（明确开源） | 7/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 35.26 | [@unpaidalpha](https://x.com/unpaidalpha/status/2133140500441866466) |
| `paper-shaders:godrays` | Paper Shaders | Apache-2.0（明确开源） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 39.65 | [@unpaidalpha](https://x.com/unpaidalpha/status/2133140500441866466) |
| `paper-shaders:liquid` | Paper Shaders | Apache-2.0（明确开源） | 7/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 8.29 | [@unpaidalpha](https://x.com/unpaidalpha/status/2133140500441866466) |
| `matterjs:cloth` | Matter.js | MIT（明确开源） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 5.48 | [@RealMarvelX](https://x.com/RealMarvelX/status/2130598389641290040) |
| `matterjs:softbody` | Matter.js | MIT（明确开源） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 0.42 | [@RealMarvelX](https://x.com/RealMarvelX/status/2130598389641290040) |
| `cobe:globe` | cobe | MIT（明确开源） | 7/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3.43 | [@naka_1717](https://x.com/naka_1717/status/2132407750667702420) |
| `mojs:bursts` | mo.js | MIT（明确开源） | 7/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 0.22 | [@AKhomssi](https://x.com/AKhomssi/status/2129971447078498587) |
| `twojs:lissajous` | Two.js | MIT（明确开源） | 7/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 15.32 | [@HoodieFade_](https://x.com/HoodieFade_/status/2127070126633541747) |

## 隔离与未收

- `tsparticles/tsparticles`：X 推荐（@cryptowluha 帖「tsParticles - particles, snow and sparks behind anything」，https://x.com/cryptowluha/status/2126438593631596921）；官方仓库已克隆并固定 814efd3b66（MIT），但为多包 workspace 单体仓库（约 916MB），本批未安装、未构建、未做预览检查，故不收。
- `Hairline 其余线稿（clearance、cursor-tab、firecrawl-reader、funnel、linear-cycle、mastra、notion、resend-belt、vercel）`：同一来源 lucasmarkes/hairline 本批已收 3 条，达到单一来源上限 floor(0.3×11)=3，再加会超上限；未收。
- `Paper Shaders 其余着色器预设`：同一来源 paper-design/shaders 本批已收 3 条，达到单一来源上限；未收。
- `theatre-js/theatre`：X 推荐列表中出现；官方仓库已克隆固定 6ea82b938e，属动画时间线编辑工具，本批未构建预览，不收。
- `pmndrs/drei、pmndrs/react-postprocessing、Alchemist0823/three.quarks`：X 检索中出现的候选；均依赖 three.js / React Three Fiber 生态，而 three.js 为前两批已收来源；本批未构建预览，为避免 three.js 系扎堆不收。
- `ingram-projects/animxyz`：X 推荐列表中出现；官方仓库已克隆固定 4d8c784d9f，属通用入场动画类库，偏普通动效，未构建预览，不收。
- `mrdoob/stats.js`：已克隆固定 71e88f6528；性能监视面板，不属于视觉出众或交互独特的审美条目，不收。
- `alchaincyf/huashu-art-motion、alexgreensh/anidoodle、gokayfem/glsl-studies`：检索中发现并克隆的候选，本批未构建、未做预览检查，不收（留待后续批次评估）。
- `animxyz/animxyz、AckerApple/three-particles、al-ro/hairline`：按名称尝试定位官方仓库时返回 404，未能核到官方仓库；不收。

## 引用原话

- @RealMarvelX（2026-12-09T09:40:15.000Z）：「Hairline → create interactive line-based figures that follow your cursor」 https://x.com/RealMarvelX/status/2130598389641290040
- @unpaidalpha（2026-12-16T10:01:41.000Z）：「zero-dependency canvas shaders you install from npm and drop in as backgrounds」 https://x.com/unpaidalpha/status/2133140500441866466
- @RealMarvelX（2026-12-09T09:40:15.000Z）：「Matter.js → add realistic physics, collisions, gravity and bouncing objects to web projects」 https://x.com/RealMarvelX/status/2130598389641290040
- @naka_1717（2026-12-14T09:30:00.000Z）：「たった5KBで回るWebGL地球儀。」 https://x.com/naka_1717/status/2132407750667702420
- @AKhomssi（2026-12-07T16:09:00.000Z）：「mo.js — Motion graphics, bursts and expressive effects」 https://x.com/AKhomssi/status/2129971447078498587
- @HoodieFade_（2026-11-29T16:00:11.000Z）：「two.js → 2D drawing for the web」 https://x.com/HoodieFade_/status/2127070126633541747
