# 站点审计与修改（2026-12-16）

范围：公开站 https://tdwhere123.github.io/UI-Vault/ 当时线上 codeSha 02930ad0，源码读取 app.js / atlas-model.mjs / index.html / export-pages.mjs。未用浏览器（回环策略禁止），以下均为源码级审计，未做视觉或交互验收。

| # | 问题 | 处理 |
|---|---|---|
| 1 | 侧栏“探索素材”把收藏分组（精选/全部/Agent工作流/图标/基础组件）与整理状态（待复核/已审页面/已审组件/交互实验）混在一列，用户看不出哪些是内容、哪些是内部审核状态 | 已修：整理状态拆为独立“按整理状态”分组 |
| 2 | 没有任何来源引用展示：条目无法说明谁推荐、为什么推荐 | 已修：新增 citations 字段（X 原帖、作者 handle、推荐原话、取自 text 或 note_tweet.text），详情“推荐来源（X）”块与卡片“X 推荐”徽标；新增“X 推荐”分组 |
| 3 | 不区分“源码+预览”与“参考（要点/截图）”，许可不明或 Pro 的内容无处安放 | 已修：entryType（source/reference），筛选“类型”，参考条目详情显示设计要点、页面元信息与“截图待安排”，不提供代码/下载 |
| 4 | 搜索把整串当一个子串，多词（如“dashboard 表格”）直接无结果；不搜许可与推荐人 | 已修：空格分词 AND；检索字段加许可、设计要点、推荐人与推荐原话 |
| 5 | 在任意分组输入搜索都会静默清空分组，提示“在全部素材中搜索”与用户所在位置不符 | 已修：仅从“精选”起搜时切到全部，其余分组内搜索保持范围 |
| 6 | 筛选、搜索、页码不进 URL：刷新、分享、从详情返回外部链接都会丢失状态 | 已修：#/browse?c=&q=&s=&f=&t=&g=&p= 写入并恢复；返回按钮回到上次浏览状态 |
| 7 | 详情“整理依据”直接打印证据路径，其中含本机绝对路径 | 已修：显示层屏蔽 + 第 8 项数据脱敏 + 全站导出扫描 |
| 8 | 已发布数据文件本身仍含本机绝对路径：122 个文件、约 1949 处 | 已修（12-16 第二轮，阿黄授权）：`scripts/local-paths.mjs` 批量改为仓库相对路径或中性占位（local-workspace/ 等），受影响哈希的测试改为对比脱敏后的基线；导出扫描全站文本与 ZIP 成员，任一命中即失败 |
| 9 | 候选缺 category 时用正则猜用途（约 96 条），存在误分可能 | 未修：需逐条人工分类，本批不扩范围 |
| 10 | 侧栏计数、版本 JSON 无引用批信息 | 已修：version.json 增 xPicks 统计（由数据生成） |
| 11 | 站内 hash 跳转（如点到 #/browse?c=X推荐）不重渲染，需刷新 | 已修：route() 在非详情 hash 上用 browseStateToApply 比对并应用状态后重渲染；hashchange 已覆盖前进后退，无需 popstate |
| 12 | #/browse?c=all&q=button+modal 结果 0 | 根因：+ 已正确解码为空格，是 AND 规则下无条目同时含两词。已修：searchItems 先全部命中，无结果时回退为部分命中并按命中词数排序，搜索框下提示 |
| 13 | 无许可状态 | 已修：licenseStatus（明确开源/受限/不明），卡片徽标、详情、筛选与 URL 状态 |
| 14 | 根目录无 LICENSE、无个人参考与下架声明 | 已修：根 LICENSE（MIT，tdwhere123，注明不覆盖第三方）、README/关于页/页脚声明 |

测试：x-picks.test.mjs 覆盖引用原文逐字核对、源码包与运行时组合、参考条目不冒充文件、X 推荐/类型筛选/多词检索、来源级引用挂接、URL 状态往返、路径屏蔽、导出守卫。limited-countable-acceptances.test.mjs 原先要求 app.js/index.html 与验收基线逐字节一致；因本次必须改站壳，改为冻结预览挂载段与沙箱 iframe 标记（其余宿主文件仍逐字节冻结）。

## 第三轮返工（2026-12-16 浏览器抽检 01dfe96e 之后）

| # | 问题 | 处理 |
|---|---|---|
| 15 | 改版前后首页视觉几乎一样 | 首页加 hero 与由目录数据生成的统计、X 推荐横幅；卡片改为统一卡片容器，预览/标题/描述/来源/徽标分行，悬停上浮；侧栏分组加分隔线与计数胶囊；搜索结果显示命中词及各词命中数并高亮；详情页两栏（左预览，右元信息卡），窄屏单栏 |
| 16 | 首页旧条目普遍显示“许可：不明” | 原因：轻目录 catalog.json 不含 license 字段。已在加载时按 items.json 同 ID 记录补齐 license；catalog.json 保持冻结哈希不变 |
| 17 | master-ui:board 徽标“明确开源”与 GitHub NOASSERTION 不一致 | 核对 5c5a65cf 的 LICENSE、packages/ui/LICENSE、site/LICENSE：库与文档示例按 MIT，条目取自 site/examples/，维持明确开源，并在详情许可行写明 NOASSERTION 原因 |
| 18 | master-ui:board 头像被 img-src data: blob: 拦截 | 上游 site/public/demo 图片原样内联为 data URI，CREDITS.md 随 ZIP；CSP 未改 |
| 19 | assistant-ui 预览包 797 KB 超限 | 在语句边界拆成两个分片，按既有 runtime.scripts 契约加载 |
| 20 | TentUI 隔离 | 组件为静态 React + Tailwind，不依赖服务端；按不明收 3 条源码条目 |
