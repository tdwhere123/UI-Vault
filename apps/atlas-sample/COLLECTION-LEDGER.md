# 本线采集分账（F1/F2/F8）

记录时区：Asia/Taipei（UTC+8）。基线 `56d4a215487cf1ea3a07d1a50ae612d33e93cc3b`。工程 review 冻结 tip 为 `7be468859b88b31926148cf6f5775a75276f0ce6`。本文件在共因修复后更新，不把旧日志改名当作新绑定。

> 2026-12-16 精选删除后重算（删前基线 `a0ed1c0b0a90f8a2ba9f1fb7c1111d237e7573b7`，清单 `reports/curation-20261216/DELETED.md`）：旧源补接 22→21，重复排除 1→0（两条条目已删除）。
> 2026-12-16 正式普通条目删除后（删前基线 `135fdc1013f48f15440d4874dd9e983fcc950057`，清单 `reports/curation-20261216/DELETED-formal.md`）：现存合并条目 553（已核库存 180、候选 355、X 推荐 18），默认精选 382；「基础组件」分类变为 0 条，已从导航移除。

## 四项计数

| 分账 | 数量 | 说明 |
| --- | ---: | --- |
| 新增接站 | 554 | 本线写入 `candidate-catalog.json` 的新 ID，不等于新原件，更不是已核独立 UI |
| 旧源补接 | 21 | 基线已有源码包仅补目录接站（Animata 10、Kokonut 4、Magic UI 2、Motion 5、HyperUI 1），不计本轮新增原件 |
| 重复排除 | 0 | `oxbow:signin-password` 与 `oxbow:signin-magic-link` 字节相同，只保留一个原件身份；文件与目录条目均保留 |
| 闭包缺口 / 新原件身份上限 | 533 | 554 − 21 − 0（554 为本线历史写入数，删除后无法逐条回溯），仅为身份上限，不是已核独立或闭包合格数 |

已核新增独立 UI = 0。

2026-12-16 21:16（台北）阿黄决定按「美观特别」标准删除普通的正式条目：此前暂留待拍板的 40 条正式合格但判为普通的条目（Mantine UI 34、HyperUI 4、daisyUI 2）全部删除，其中已核库存 35 条、候选 5 条。这 40 条正是原先全部具名“已核新增独立 UI”记录，因此该计数变为 0。清单与删前基线 `135fdc1013f48f15440d4874dd9e983fcc950057` 见 `reports/curation-20261216/DELETED-formal.md`；删除前的逐条限定范围可在该基线的本文件中查看。

所有条目的排除范围、源码对照与证据摘要见 `COLLECTION-LEDGER.json`，该文件是计数唯一权威。候选原件目录保留，主图鉴库存优先去重；不迁旧5、不授精选、不改788分类规则。余20的三档为有条件通过4/不通过16；事实为partial5/合并非代表11/身份Unknown4，不折成新增资格。

## 本轮不做什么

禁止在具名限定资格以外扩数。不碰阿衡树，不 push / 发布 / 网络探针，不物理删除原件或条目，不用改几个字的已有源码重新计数。

## 本轮已修的闭包（仍非视觉验收）

- Kokonut 新包改为真实单项入口，并保留完整 Vite/lock/UI 依赖。
- Animata 新包补齐构建工程、官方 story 挂载与内部 CSS/模块源码，不只提供 compiled runtime。
- 预览适配实际消费 `window.__atlasAssets`（含查询后缀），不改 CSP。
- Tabler 不透明沙箱 `localStorage` 走单一内存降级适配，不加 `allow-same-origin`，不把平台判成功。
- 实际编译依赖保存完整原许可证；字体/图/商标 Unknown 保留。
- 21 个旧源补接批次补了与包/源码/运行绑定的真实 manifest。

<!-- aesthetic-formal:start（由 tools/aesthetic-picks/assemble.mjs 生成）-->
**正式口径（新，自 2026-12-16 起）**：按「美观特别」新门槛验收通过 39 条（React Bits 16、Hairline 3、Paper Shaders 3、Anime.js 2、ThreeUI 2、three.js 2、Matter.js 2、WebGL Fluid Simulation 1、canvas-confetti 1、Rough Notation 1、Rough.js 1、NumberFlow 1、Spectral.js 1、cobe 1、mo.js 1、Two.js 1；许可 明确开源 23、受限 16），分批：`aesthetic-x-20261216` 21 条（`reports/aesthetic-20261216/ACCEPTANCE.md`）；`aesthetic-x-20261216b` 7 条（`reports/aesthetic-20261216b/ACCEPTANCE.md`）；`aesthetic-x-20261218` 11 条（`reports/aesthetic-20261218/ACCEPTANCE.md`）。旧口径 40 条已于 2026-12-16 21:16 删除，不并入。**独立人工验收尚未进行**，本口径只表示可复现自动检查通过。
<!-- aesthetic-formal:end -->
