# UI-Vault · 关于与声明

网站：<https://tdwhere123.github.io/UI-Vault/>

## 声明

- 本站与本仓库**仅作个人参考**。公开托管只是为了使用免费的 GitHub Actions 与 GitHub Pages，不提供商业服务。
- 仓库自有代码（站壳、脚本、测试）以根目录 [LICENSE](https://github.com/tdwhere123/UI-Vault/blob/main/LICENSE)（MIT，Copyright (c) 2026 tdwhere123）发布。
- **收录的第三方代码、图标、字体和素材沿用各自原许可证与版权声明，不受本仓库 MIT 覆盖。** 每个条目保留上游仓库、固定提交、原始 LICENSE/NOTICE 与子依赖许可清单；许可状态分 明确开源 / 受限 / 不明 三档，受限与不明条目只供查阅，复用前请自行核对原许可。
- 任何人认为某项内容侵权或不应公开，请在 [GitHub Issues](https://github.com/tdwhere123/UI-Vault/issues) 提出；收到即下架，无需举证。

## 收录了什么

- **已核库存**（`items.json`）：已核库存现为 180（180 件精选界面＋0 件基础素材；2026-12-16 按“美观特别”门槛删除普通条目，图标系列已全部删除，见 `reports/curation-20261216/DELETED.md`；同日 21:16 阿黄决定按「美观特别」标准删除普通的正式条目，其中已核库存删除 35 条，见 `reports/curation-20261216/DELETED-formal.md`）。
- **待测候选**（`candidate-catalog.json`）：可预览、可下载源码包，但未经真实浏览器验收，不计入库存。
- **X 推荐批**（`x-picks.json`）：源码条目、参考条目与隔离项分列；逐项清单与许可状态计数见仓库 `reports/x-picks-20261216/ITEMS.md`。

每个条目提供隔离运行预览、上游来源与固定版本、原件代码和源码下载。原件与演示适配分开；下载包含源文件、依赖锁或子依赖许可清单与许可证，不含 node_modules。静态展示项不冒充交互；演示不连接真实账号、支付或后台。

## 许可状态

- **明确开源**：上游仓库带 MIT / Apache-2.0 / ISC / BSD / OFL 等明确许可证。
- **受限**：有许可证但附加限制（如 React Bits 的 MIT + Commons Clause），或限非商用等。
- **不明**：上游未附许可证、许可字段为 NOASSERTION，或只有帖子口头声明。

受限与不明条目照样保留原 LICENSE、版权与出处，只供个人参考；如有异议见上方下架说明。

## 计数口径

- 新增接站 554（新目录 ID；含 collection-20261111-j 新增 52 条 Mantine UI 官方示例）
- 旧源补接 21（2026-12-16 删除后按现存标记重算；基线已有源码只补接站，不计新原件）
- 重复排除 1（Oxbow 两个登录页同字节）
- 新原件身份上限 533（554 − 21 − 0，重复排除条目已随精选删除；554 为本线历史写入数，无法逐条回溯已删部分，故此上限只是历史上限；不是已核独立或闭包合格数，不能称为目标完成）
- 已核新增独立 UI 0：原 40 条具名限定范围记录（Mantine UI、HyperUI、daisyUI）全部属于 2026-12-16 21:16 删除的普通正式条目，已随 `reports/curation-20261216/DELETED-formal.md` 删除；原因：阿黄 12-16 21:16 决定按「美观特别」标准删除普通的正式条目。删除前的记录可在基线 `135fdc10` 查看。

## 使用

- 左侧按用途分类；“X推荐”“审核状态”是独立入口。
- 搜索支持多个关键词（空格或 + 分隔）：优先显示同时包含全部关键词的条目；没有时列出包含任一关键词的条目，命中词多的排前，并在搜索框下提示。
- 筛选、分类、搜索和页码写在网址 hash 里，可直接分享；站内跳转和前进后退无需刷新即生效。
- 列表卡片最多同时运行一个隔离预览；进入详情后才可交互。

<!-- aesthetic-formal:start（由 tools/aesthetic-picks/assemble.mjs 生成）-->
**正式口径（新，自 2026-12-16 起）**：按「美观特别」新门槛验收通过 39 条（React Bits 16、Hairline 3、Paper Shaders 3、Anime.js 2、ThreeUI 2、three.js 2、Matter.js 2、WebGL Fluid Simulation 1、canvas-confetti 1、Rough Notation 1、Rough.js 1、NumberFlow 1、Spectral.js 1、cobe 1、mo.js 1、Two.js 1；许可 明确开源 23、受限 16），分批：`aesthetic-x-20261216` 21 条（`reports/aesthetic-20261216/ACCEPTANCE.md`）；`aesthetic-x-20261216b` 7 条（`reports/aesthetic-20261216b/ACCEPTANCE.md`）；`aesthetic-x-20261218` 11 条（`reports/aesthetic-20261218/ACCEPTANCE.md`）。旧口径 40 条已于 2026-12-16 21:16 删除，不并入。**独立人工验收尚未进行**，本口径只表示可复现自动检查通过。
<!-- aesthetic-formal:end -->
