# 美观特别新门槛：X 推荐批次正式验收（2026-12-16 第二批，`aesthetic-x-20261216b`）

> 由 `node tools/aesthetic-picks/accept.mjs` 生成 ACCEPTANCE.json，再由 `node tools/aesthetic-picks/assemble.mjs reports/aesthetic-20261216b/ACCEPTANCE.json` 生成本页；数字均由数据计算。

**独立人工验收尚未进行。** 以下“通过”只表示本站可复现的自动检查通过。

- 新增条目：7；通过正式验收：7（来源：Anime.js 2、ThreeUI 2、three.js 2、Spectral.js 1；许可状态：明确开源 7）。
- 隔离/未收：9。
- 来源多样性（由逐项数据计算）：共 7 条，单一来源/作者上限 floor(0.3×7)=2；最大来源 2 条（28.6%），最大作者 2 条（28.6%）；通过。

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
| `animejs:layered-css-transforms` | Anime.js | MIT（明确开源） | 5/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 0 | [@AKhomssi](https://x.com/AKhomssi/status/2133068100753047748) |
| `animejs:draggable-playground` | Anime.js | MIT（明确开源） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 0 | [@AKhomssi](https://x.com/AKhomssi/status/2133068100753047748) |
| `threeui:liquid-form` | ThreeUI | MIT（明确开源） | 8/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 8.64 | [@0xclayo](https://x.com/0xclayo/status/2132240846791774615) |
| `threeui:ribbon-field` | ThreeUI | MIT（明确开源） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 5.33 | [@0xclayo](https://x.com/0xclayo/status/2132240846791774615) |
| `threejs:webgl-geometry-terrain` | three.js | MIT（明确开源） | 10/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3.93 | [@gippp69](https://x.com/gippp69/status/2132802210002047053) |
| `threejs:webgl-effects-ascii` | three.js | MIT（明确开源） | 11/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 20.17 | [@gippp69](https://x.com/gippp69/status/2132802210002047053) |
| `spectral:pigment-mixer` | Spectral.js | MIT（明确开源） | 8/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 25.85 | [@0xclayo](https://x.com/0xclayo/status/2132240846791774615) |

## 隔离与未收

- `threeui:liquid-metal-button`：构建失败：✘ [ERROR] No loader is configured for ".html" files: liquid-metal-button.html?raw LiquidMetalButton.tsx:3:36: 3 │ import liquidMetalButtonSource from "./liquid-metal-button.html?raw"; ╵ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ 1 error node:child_process:1049 throw err; ^ Error: Command failed: /workspace/ui
- `morphicons:playground`：构建与脚本检查均无报错，但预览初始舞台为空，headless 下点击舞台后截图仍未见图标变形，视觉效果未能确认；不收（@0xclayo 推荐，MIT）。
- `animejs:additive-creature`：headless Chrome（swiftshader）下预览截图只有底色，粒子生物未出现（DOM 只有 3 个节点），未能确认渲染；不收。
- `animejs:timeline-refresh-starlings`：headless 下预览只显示渐变天空，椋鸟群未出现（DOM 仅 1 个节点），未能确认渲染；不收。
- `threeui:energy-orb`：headless 下只渲染出星点层，能量球着色器层不可见，未能确认渲染；不收。
- `threejs:webgl-buffergeometry-drawrange`：构建与预览正常，但本批 three.js 已有 2 条，再收会超过单一来源上限 floor(0.3×总数)；按上限未收。
- `canvas-ui (DavidHDev/canvas-ui)`：@0xclayo、@RealMarvelX 帖中推荐；组件依赖 WebGPU（vgpu），headless swiftshader 无法验证，且许可为 MIT + Commons Clause；本批不收。
- `thecreativesys「1000 shaders」`：帖中链接指向 thecreativesystem.io 的引流页，不是公开源码仓库；不收。
- `LUME (lume/lume)`：示例依赖仓库内 importmap 与本地 node_modules 布局（并内嵌只读 token 逻辑），本批未处理；不收。

## 引用原话

- @AKhomssi（2026-12-16T05:14:00.000Z）：「Lightweight animation engine for kinetic typography, SVG and UI motion.」 https://x.com/AKhomssi/status/2133068100753047748
- @0xclayo（2026-12-13T22:26:47.000Z）：「live, interactive Three.js components with full source.」 https://x.com/0xclayo/status/2132240846791774615
- @gippp69（2026-12-15T11:37:27.000Z）：「three.js → the JavaScript 3D library half the web runs on」 https://x.com/gippp69/status/2132802210002047053
- @0xclayo（2026-12-13T22:26:47.000Z）：「mix colors the way real paint mixes.」 https://x.com/0xclayo/status/2132240846791774615
