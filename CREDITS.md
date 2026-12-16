# Credits

## 第五轮改版（2026-12-16，当前站壳）

当前站壳（`apps/atlas-sample/index.html`、`style.css` 及 `app.js` 中的卡片与导航结构）按 **shadcn/ui** 官网重做，直接搬用其设计 token 与组件样式：

- **shadcn/ui** — <https://github.com/shadcn-ui/ui> @ `e6e247e855b0a72d056db5645541a39399ddf6da`，MIT License，Copyright (c) 2023 shadcn。原许可全文：`apps/atlas-sample/licenses/shadcn-ui/LICENSE.md`。
  - `apps/v4/app/globals.css`：`@theme inline` 映射与 `:root` 浅色 token（颜色、`--radius`、sidebar、surface/code、selection）原样复制；base 层、`container-wrapper`、`border-grid`、`no-scrollbar` 改编。
  - `apps/v4/registry/new-york-v4/ui/button.tsx`、`input.tsx`、`tabs.tsx`、`badge.tsx`、`sidebar.tsx`：按钮（outline/ghost/secondary、sm/icon 尺寸）、输入框/下拉框、TabsList/TabsTrigger、Badge、SidebarGroupLabel 的 Tailwind 类串，用 `@apply` 搬入。
  - `apps/v4/components/site-header.tsx`、`main-nav.tsx`、`site-footer.tsx`、`docs-sidebar.tsx`、`command-menu.tsx`、`page-header.tsx`、`block-viewer.tsx`：头部、文档式侧栏（宽 56、30px 条目、0.8rem 字号）、搜索触发器与 kbd、页面标题字阶、Blocks 预览的点阵画布 / 圆角边框预览框 / 代码面板布局。
  - 未搬：Geist 字体（改用系统字体栈）、React/Radix 组件逻辑、深色主题。
- **Tailwind CSS** 4.3.0（MIT，版本取自 shadcn/ui 的 `pnpm-lock.yaml`，npm 包完整性哈希与锁文件一致）：在仓库外临时目录安装，仅用于编译；源文件 `tools/site-css/site.tailwind.css`，构建脚本 `tools/site-css/build.mjs`，产物 `apps/atlas-sample/style.css` 含 Tailwind preflight。站壳不加载任何外部运行时 CDN。

以下为此前各轮的记录，站壳样式已被上面的改版替换。

## 早期改版

站壳视觉（2026-12-16 改版）借鉴了以下 MIT 项目，仅改编配色、圆角与焦点样式等设计变量，未复制其组件代码：

- **Oat UI** — <https://github.com/knadh/oat> @ `ed922ea1b8b9d49e803f7c4790b32945e48587ee`，MIT License，Copyright (c) Kailash Nadh。参考文件 `src/css/01-theme.css`（中性色板、`--radius-*`、`--ring`）。对应改动位于 `apps/atlas-sample/style.css` 末尾的 “visual refresh” 段。

站内收录的第三方素材不在此列，它们的来源与许可见各条目详情与 `apps/atlas-sample/LICENSES.md`。

## 第三轮改版（2026-12-16）

列表、分类、搜索、详情页的视觉改版参考了以下 MIT 项目公开网站的设计语言（中性色表面、细边框、胶囊按钮与标签、卡片阴影、hero 与统计区的排布），只借鉴风格，没有复制其代码或组件：

- **shadcn/ui** — <https://github.com/shadcn-ui/ui> @ `e6e247e855b0a72d056db5645541a39399ddf6da`，MIT License。
- **daisyUI** — <https://github.com/saadeghi/daisyui> @ `6b542047b900ec4c5a864c8397afc7486883b8be`，MIT License。
- **Magic UI** — <https://github.com/magicuidesign/magicui> @ `6874efdc42dec5d5d52005743abc69bf0e8c9fe7`，MIT License。
- **Oat UI** — 同上，@ `ed922ea1b8b9d49e803f7c4790b32945e48587ee`，MIT License。

站壳不加载任何外部运行时 CDN。
