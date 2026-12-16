# UI-Vault

个人用的界面素材图鉴：收存开源 UI 的原样源码、许可证与依赖说明，并在站内隔离预览。

网站：<https://tdwhere123.github.io/UI-Vault/>

## 声明

- 本站与本仓库**仅作个人参考**。公开托管只是为了使用免费的 GitHub Actions 与 GitHub Pages，不提供商业服务。
- 仓库自有代码（站壳、脚本、测试）以根目录 [LICENSE](LICENSE)（MIT，Copyright (c) 2026 tdwhere123）发布。
- **收录的第三方代码、图标、字体和素材沿用各自原许可证与版权声明，不受本仓库 MIT 覆盖。** 每个条目保留上游仓库、固定提交、原始 LICENSE/NOTICE 与子依赖许可清单；许可状态分 明确开源 / 受限 / 不明 三档，受限与不明条目只供查阅，复用前请自行核对原许可。
- 任何人认为某项内容侵权或不应公开，请在 [GitHub Issues](https://github.com/tdwhere123/UI-Vault/issues) 提出；收到即下架，无需举证。

## 内容

- 主图鉴：`apps/atlas-sample/items.json`（已核库存）与 `candidate-catalog.json`（待测候选）。口径见 [apps/atlas-sample/README.md](apps/atlas-sample/README.md) 与 `COLLECTION-LEDGER.md`。
- 质量门槛（2026-12-16 起）：只收“美观特别”的条目（动效、质感、新颖布局），普通基础组件不收。规则 `tools/curation/rules.json`，打分 `node tools/curation/score.mjs`；按此删除的条目逐项列在 [reports/curation-20261216/DELETED.md](reports/curation-20261216/DELETED.md)（删前基线 `a0ed1c0b`），统计见 [SUMMARY.md](reports/curation-20261216/SUMMARY.md)。随后阿黄 12-16 21:16 决定按「美观特别」标准删除普通的正式条目：此前暂留的 40 条（已核库存内 35 条、候选 5 条）一并删除，清单见 [DELETED-formal.md](reports/curation-20261216/DELETED-formal.md)（删前基线 `135fdc10`）。
- X 推荐批：`apps/atlas-sample/x-picks.json`，由 `tools/x-picks/build.mjs` 生成；逐项清单与按许可状态的计数见 [reports/x-picks-20261216/ITEMS.md](reports/x-picks-20261216/ITEMS.md)（脚本从逐项数据统计，不手写总数）。
  - 源码条目：上游原件、固定 SHA、LICENSE、构建后的站内预览、ZIP 下载和 X 原帖引用。
  - React 源码条目（现存 Vercel Labs UI、benday、React Bits、Libraries.dev、TentUI；Radix、Master UI、assistant-ui 等已随 2026-12-16 精选删除）：在仓库外临时目录按上游锁文件安装后，用 `tools/react-picks/build.mjs` 以 esbuild 打成单文件预览；这是本地构建产物，不是上游官方发布包。ZIP 内含 `originals/`、`entry.tsx`、`SOURCE.txt`、`THIRD-PARTY.md`（打进包的子依赖及其许可）。
  - 参考条目：只有展示站、拿不到公开源码的，保留链接与设计要点，不冒充源码。
  - 隔离项：写明原因（如预览包超过 700 KB 上限、域名停放、无许可证待定）。
- 详情页显示来源、许可、许可状态、X 引用；列表可按 来源 / 形态 / 条目类型 / 许可状态 筛选，搜索多个关键词时先取全部命中，没有则列出部分命中并提示。

## 本地运行与验证

```sh
npm run build                      # 构建 + 测试
node scripts/export-pages.mjs out  # 导出到 out/，含全站内部路径扫描（含 ZIP 成员）
```

导出会在以下情况失败：任何公开文件或 ZIP 成员含本机绝对路径、内部 Notion 链接；X 推荐条目缺引用或固定版本。发布由 `.github/workflows/pages.yml` 在 main 上执行同样的构建与导出。`version.json` 记录 `codeSha` 与 `worktreeDirty`。

自动测试覆盖构建、数据合同、导出与静态结构；**不代表真实浏览器视觉或交互验收**。

## 目录

- `apps/atlas-sample/`：站点（index.html、app.js、atlas-model.mjs、style.css）、批次资源 `batches/`、许可说明 `LICENSES.md`。
- `scripts/`：导出、目录生成、路径脱敏（`local-paths.mjs`）。
- `tools/x-picks/`、`tools/react-picks/`：X 推荐批数据与构建脚本。
- `docs/`：收录规则、元数据合同、第三方政策、站点审计。
- [CREDITS.md](CREDITS.md)：站壳借鉴的设计来源。

更早的批次流水记录已从本文件移除，可在 Git 历史中查看（如 `96b28f4`）。
