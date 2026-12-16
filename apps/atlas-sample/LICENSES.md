# 素材与依赖许可

每个条目的来源、原始版本和下载包独立记录。仓库根目录 LICENSE（MIT，tdwhere123）只覆盖本仓库自有代码，不覆盖任何第三方素材。本站仅作个人参考；认为侵权请在 https://github.com/tdwhere123/UI-Vault/issues 提出，收到即下架。

- **Looseleaf**：[MIT 原文](featured/Looseleaf-MIT.txt)。纸张、手绘界面和 Kevin Sans 字体保留上游许可。原件与演示适配分别存放。
- **Magic UI**：[MIT 原文](featured/MagicUI-MIT.txt)。注册表中的原组件与动画规则一起保存；演示中的文案、轨道符号等适配不冒充上游品牌资产。
- **Motion Primitives**：[MIT 原文](batches/motion-source/LICENSE.md)。原组件、官方示例与依赖闭包见对应源码包。
- **Solid Glass**：[MIT 原文](batches/solidglass-01/LICENSE)。Agent run 由推理、工具步骤和差异展示组成，只计一个素材，不把内部依赖拆开充数。
- **Kokonut UI**：官方 MIT 原文与构建依赖通知保存在各批次的源码 ZIP 内，条目提供准确下载链接。
- **Bencho**：官方 MIT、第三方通知与构建依赖信息保存在各批次源码 ZIP 内。原件与本地演示包装分开。
- **Animata**：官方MIT与所需依赖许可位于各批次源码包。演示中的本地SVG替换、系统字体及尺寸适配均独立说明。
- **HyperUI**：20 件保留基础素材遵循 [MIT](originals/HYPERUI-LICENSE.txt)。2026-11-11 待测预览批的 MIT 原文见 [`batches/hyperui-20261111/LICENSE.txt`](batches/hyperui-20261111/LICENSE.txt)，Chart.js 4.5.1 许可在对应源码包内；该批尚未计入已核库存。
- **IBM Plex Mono**：本地字体遵循 [SIL OFL 1.1](featured/IBM-Plex-Mono-OFL.txt)。
- **React、Motion 及其他打包依赖**：版本、锁文件、许可通知在对应源码包中。源码下载不包含 node_modules，也不等于无需安装构建工具。

前端为独立实现，没有复制 LeiBox 受限制代码。React Bits 等限制组件再分发的来源未作为可公开下载素材纳入。候选网站、不同配色和框架版本不直接增加已收录数量。

## 新增来源


Remix Icon当前官方许可限制独立图标集合的再分发，未纳入本库；未依据旧元数据替它声明Apache许可。

站壳 `shell-icons.mjs` 使用Lucide原生SVG子集，适用上方ISC及派生MIT许可；不是凭外观描摹第三方图标。导航与Tab语义参考本库已保存的HyperUI MIT原件，界面排版与性能逻辑独立实现。






- **daisyUI**：MIT 原文见 [`batches/daisyui-20261111/LICENSE.txt`](batches/daisyui-20261111/LICENSE.txt)。预览取自官方文档完整示例 HTML，样式经官方 `packages/daisyui` 库构建产物与已有 Tailwind 编译。远程演示图已换自有占位，不冒称视觉复刻。待测预览批不计入已核库存。

- **Tailwind CSS v4.3.3**：上述 HyperUI、daisyUI 预览实际在线分发的编译 CSS 适用 [官方 MIT 全文](licenses/tailwindcss-v4.3.3/LICENSE.txt)（Copyright (c) Tailwind Labs, Inc.；SHA256 `60e0b68c0f35c078eef3a5d29419d0b03ff84ec1df9c3f9d6e39a519a5ae7985`，1071 字节）。编译器短 banner 不是这份全文通知。具名绑定如下两组在线样式（Flowbite 在线样式随 2026-12-16 精选删除）：
  - HyperUI 在线 CSS [`batches/hyperui-20261111/runtime.css`](batches/hyperui-20261111/runtime.css)，SHA256 `97e0a9ac533a2fe8853abf5d41e943354142485d0590606712966750ad484a0a`（43708 字节）。
  - daisyUI 在线 CSS [`batches/daisyui-20261111/runtime.css`](batches/daisyui-20261111/runtime.css)，SHA256 `d05b5c0fe8e8a71d3f91c3b60a733cf45d964156b44f2416b9d32d8d79b79927`（133360 字节）。
  下载包内另有同一权威全文与所含 CSS hash 的绑定通知。本轮另在下列 4 个源码包内写入同一权威全文与该包 `runtime.css` hash 的绑定通知：`batches/hyperui-20261111/bundles/marketing-footers.zip`、`batches/hyperui-20261111/bundles/application-stats.zip`、`batches/hyperui-20261111/bundles/application-empty-states.zip`、`batches/daisyui-20261111/bundles/steps.zip`。（原列 7 个，另 3 个与 Flowbite 包已随 2026-12-16 精选删除，见 `reports/curation-20261216/DELETED.md`。）这不授权或关闭图像、Chart.js、Logo 或其他素材缺口。本条目只覆盖所绑定的 Tailwind 生成 CSS，不授权或关闭任何第三方 JavaScript。

- **Kokonut UI（本线扩收）**：MIT 原文见各 `batches/kokonut-20261111-*/LICENSE.txt` 与对应源码包；官方修订 `a16d64c0d99ab5c6304ebcb88860d8d8bf201fd0`。预览用已有 Vite 配方编译官方默认导出组件。`vaul`、`@radix-ui/react-dropdown-menu` 等构建依赖许可在源码包 `third-party-licenses/`。Unsplash 等未知第三方原图不随包再分发，预览已换自有占位，不冒称视觉复刻；originals/ 保留官方源文件。此前已编译但未入目录的 `card-field` / 焦散/墨水/垂幕背景仍按 2026-11-08 既有源码包接站。Kokonut UI Pro 未收录。
- **Animata（本线扩收）**：MIT 原文见各 `batches/animata-20261111-*/LICENSE.md` 与既有 `animata-0*` 源码包；官方修订 `25c27e5a874c60a56dcc1609df3b2c4f5f8456f8`。演示入口来自官方 Storybook Primary。未知第三方原图已换自有占位，不冒称视觉复刻。因缺少可闭合本地依赖而未收入的条目（如 `video-chat` 的公共照片模块路径、部分商标图）未凑数收录。
- **Magic UI（本线扩收）**：MIT 原文见既有 `batches/magicui-0*` 源码包。`dither-field` 与 `globe` 为既有官方 Vite 编译预览接站，不等于新视觉验收。未重试需额外媒体/API 或未闭合依赖的条目（如 tweet-card）。
- **Motion Primitives（本线扩收）**：MIT 原文见官方 `LICENCE.md`（已写入对应批次 `LICENSE.md` 与源码包）。预览沿用既有编译运行时，原件按官方仓库 `120f64f6ca60348e251f929e9c81f11ccbe45eda` 补入。与 Magic UI 等来源的同名组件跨源视觉去重待核。
- **Tabler（本线扩收）**：仍适用上方 Tabler 分项。本批只收不依赖 ApexCharts 的完整页面/组件（ApexCharts 官方产物超过运行时分片体积上限，且上游已说明不再是单纯 MIT，故未收看板/图表等页）。不明原图继续用自有占位。
- **Oxbow UI（本线扩收）**：仍适用上方 Oxbow 分项。本批只各收此前未收录族的一条完整官方区块（分页、标志云、通讯 CTA、密码登录）。
- **Animate UI**：官方 LICENSE 为 MIT + Commons Clause，禁止以原形式单独或打包再分发组件，已跳过。
- **Indie UI**：LICENSE.md 为 MIT，但 README Terms of Use 明确写明不可再分发教程与演示，已跳过。
- **Aceternity UI**：未能在公开 GitHub 以 `aceternity/ui` 取得官方仓库（仓库不存在），未收录。

## X 推荐批（2026-12-16）

- **Radix UI Primitives**：<https://github.com/radix-ui/primitives> @ `fd4aefc097cf1b2194cbe5743cd7f73a0560cd45`，MIT，许可状态 明确开源。原 LICENSE（LICENSE）随批次目录与 ZIP 保存；打进预览包的子依赖及其许可见各条目 `THIRD-PARTY.md`。
- **Vercel Labs UI**：<https://github.com/vercel-labs/ui> @ `21c25165af8272747d029c06a98a1269ea0db729`，Apache-2.0，许可状态 明确开源。原 LICENSE（LICENSE）随批次目录与 ZIP 保存；打进预览包的子依赖及其许可见各条目 `THIRD-PARTY.md`。
- **benday**：<https://github.com/KacemMathlouthi/benday> @ `04e05f356f83ae36426b698fb08ca5ce2e4643d8`，MIT，许可状态 明确开源。原 LICENSE（LICENSE）随批次目录与 ZIP 保存；打进预览包的子依赖及其许可见各条目 `THIRD-PARTY.md`。
- **React Bits**：<https://github.com/DavidHDev/react-bits> @ `59448805081e58b811181878cbf90924fd4bfa74`，MIT + Commons Clause，许可状态 受限。原 LICENSE（LICENSE.md）随批次目录与 ZIP 保存；打进预览包的子依赖及其许可见各条目 `THIRD-PARTY.md`。
- **Master UI**：<https://github.com/master-co/ui> @ `5c5a65cfce6197af62d35e6e8e8f8e1ea2b0bac2`，MIT（packages/ui/LICENSE；site/LICENSE 声明文档示例按 MIT），许可状态 明确开源。演示图片按上游 site/public/demo/CREDITS.md（Pexels / Unsplash 许可）原样内联为 data URI。原 LICENSE（LICENSE、packages/ui/LICENSE、site/LICENSE、packages/ui/THIRD_PARTY_NOTICES.md）随批次目录与 ZIP 保存；打进预览包的子依赖及其许可见各条目 `THIRD-PARTY.md`。
- **assistant-ui**：<https://github.com/assistant-ui/assistant-ui> @ `7cd3559dd666731848c327baaa82cae28ad177cd`，MIT。预览包 797 KB 超过 700 KB 单脚本上限，已按既有 runtime.scripts 分片契约在语句边界拆成两个分片（各 < 700 KB），收为源码条目。
- **TentUI**：<https://github.com/sourabhs701/tentui.com> @ `16b7b41a20e5431afa08fe90354b241bfdeff886`，仓库无 LICENSE 文件，站内许可页为 TentUI License（source-available），许可状态 不明；许可页原文 `apps/web/src/app/(site)/(company)/license/page.tsx` 随 ZIP 保存。组件本身是静态 React + Tailwind，不依赖其服务端，已收 3 条源码条目。
- **Master UI 许可说明**：GitHub 识别为 NOASSERTION，因根 LICENSE 是自定义说明；该说明与 site/LICENSE 写明库与文档示例按 MIT，条目取自 site/examples/，故为明确开源。
- **Libraries.dev**：<https://github.com/Jakubantalik/Libraries.dev> @ `9194b0e215390773abbc753da506b35a081ad501`，MIT，许可状态 明确开源。原 LICENSE（LICENSE）随批次目录与 ZIP 保存；打进预览包的子依赖及其许可见各条目 `THIRD-PARTY.md`。
- 以上 React 条目由本仓库脚本 `tools/react-picks/build.mjs` 在仓库外按上游锁文件安装依赖后用 esbuild 打包，是本地构建产物，不是上游官方发布包。
- **React Bits** 的 MIT + Commons Clause 限制再分发与售卖：按阿黄 2026-12-16 授权以“受限”状态收作个人参考源码条目，保留原 LICENSE.md 与版权；早先 Animate UI 因同类条款跳过的记录保持不变，未重新收录。
- 参考条目只存链接、设计要点与 X 引用，不存源码；许可不明的显示“不明”。逐项清单：仓库 `reports/x-picks-20261216/ITEMS.md`。
