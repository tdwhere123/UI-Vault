# 美观特别新门槛：X 推荐批次正式验收（2026-12-16，`aesthetic-x-20261216`）

> 由 `node tools/aesthetic-picks/accept.mjs` 生成 ACCEPTANCE.json，再由 `node tools/aesthetic-picks/assemble.mjs reports/aesthetic-20261216/ACCEPTANCE.json` 生成本页；数字均由数据计算。

**独立人工验收尚未进行。** 以下“通过”只表示本站可复现的自动检查通过。

- 新增条目：21；通过正式验收：21（来源：React Bits 16、WebGL Fluid Simulation 1、canvas-confetti 1、Rough Notation 1、Rough.js 1、NumberFlow 1；许可状态：受限 16、明确开源 5）。
- 隔离/未收：1。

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
| `reactbits:silk` | React Bits | MIT + Commons Clause（受限） | 11/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 64.22 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:iridescence` | React Bits | MIT + Commons Clause（受限） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 5.5 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:threads` | React Bits | MIT + Commons Clause（受限） | 8/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 32.65 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:liquidchrome` | React Bits | MIT + Commons Clause（受限） | 11/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 60.86 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:balatro` | React Bits | MIT + Commons Clause（受限） | 11/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 23.45 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:galaxy` | React Bits | MIT + Commons Clause（受限） | 11/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 2.85 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:lightning` | React Bits | MIT + Commons Clause（受限） | 10/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 10.42 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:letterglitch` | React Bits | MIT + Commons Clause（受限） | 10/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 2.14 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:liquidether` | React Bits | MIT + Commons Clause（受限） | 11/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 19.95 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:faultyterminal` | React Bits | MIT + Commons Clause（受限） | 11/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 34.8 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:fuzzytext` | React Bits | MIT + Commons Clause（受限） | 10/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 0.94 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:glitchtext` | React Bits | MIT + Commons Clause（受限） | 11/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3.71 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:metaballs` | React Bits | MIT + Commons Clause（受限） | 10/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 19.2 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:electricborder` | React Bits | MIT + Commons Clause（受限） | 10/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 2.78 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:gooeynav` | React Bits | MIT + Commons Clause（受限） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 0 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `reactbits:folder` | React Bits | MIT + Commons Clause（受限） | 8/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 4.34 | [@zhouluobo](https://x.com/zhouluobo/status/2130145342028906831) |
| `webgl-fluid:simulation` | WebGL Fluid Simulation | MIT（明确开源） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 54.77 | [@0xsoul](https://x.com/0xsoul/status/2124865716721516648) |
| `canvas-confetti:bursts` | canvas-confetti | ISC（明确开源） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 1.37 | [@cryptowluha](https://x.com/cryptowluha/status/2126438593631596921) |
| `rough-notation:annotations` | Rough Notation | MIT（明确开源） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 1.11 | [@cryptowluha](https://x.com/cryptowluha/status/2126438593631596921) |
| `roughjs:sketch-shapes` | Rough.js | MIT（明确开源） | 9/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 9.76 | [@0xsoul](https://x.com/0xsoul/status/2124865716721516648) |
| `number-flow:odometer` | NumberFlow | MIT（明确开源） | 4/2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 3.93 | [@cryptowluha](https://x.com/cryptowluha/status/2126438593631596921) |

## 隔离与未收

- `typed.js`：未收：@cryptowluha 帖中推荐（「Typed.js - headlines that type themselves out」），但固定 SHA b2d6a7d9 的 LICENSE.txt 已改为 GPL-3.0，另附商业许可文件；与本站随包再分发的条款需另核，本批不收。

## 引用原话

- @zhouluobo（2026-12-08T03:40:00.000Z）：「动效和交互组件特别全，每个都给了 JS/TS 加 CSS/Tailwind 四种版本。」 https://x.com/zhouluobo/status/2130145342028906831
- @0xsoul（2026-11-23T14:00:39.000Z）：「WebGL Fluid → smoke and ink that really move」 https://x.com/0xsoul/status/2124865716721516648
- @cryptowluha（2026-11-27T22:10:42.000Z）：「canvas-confetti - a confetti burst on every win」 https://x.com/cryptowluha/status/2126438593631596921
- @cryptowluha（2026-11-27T22:10:42.000Z）：「Rough Notation - hand-drawn circles and underlines that draw in」 https://x.com/cryptowluha/status/2126438593631596921
- @0xsoul（2026-11-23T14:00:39.000Z）：「Rough.js → gives anything a hand-drawn feel」 https://x.com/0xsoul/status/2124865716721516648
- @cryptowluha（2026-11-27T22:10:42.000Z）：「NumberFlow - prices and stats that roll like a slot machine」 https://x.com/cryptowluha/status/2126438593631596921
