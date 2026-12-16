# 构建产物依赖许可（由 esbuild metafile 生成）

上游 https://github.com/sourabhs701/tentui.com @ 16b7b41a20e5431afa08fe90354b241bfdeff886，许可 仓库无 LICENSE 文件；站内许可页为 TentUI License（source-available：可用于终端产品，禁止在市场转售组件或模板）（见 apps/web/src/app/(site)/(company)/license/page.tsx）。

## 打包进 runtime.js 的第三方包

| 包 | 版本 | 许可（package.json） |
|---|---|---|
| @number-flow/react | 0.6.2 | MIT |
| @rexa-developer/tiks | 0.3.0 | MIT |
| clsx | 2.1.1 | MIT |
| esm-env | 1.2.2 | MIT |
| framer-motion | 12.42.2 | MIT |
| lucide-react | 1.24.0 | ISC |
| motion | 12.42.2 | MIT |
| motion-dom | 12.42.2 | MIT |
| motion-utils | 12.39.0 | MIT |
| number-flow | 0.6.2 | MIT |
| react | 19.2.7 | MIT |
| react-dom | 19.2.7 | MIT |
| scheduler | 0.27.0 | MIT |
| shadcn | 4.13.0 | MIT |
| tailwind-merge | 3.6.0 | MIT |
| tailwindcss | 4.3.2 | MIT |
| tw-animate-css | 1.4.0 | MIT |
| web-haptics | 0.0.6 | MIT |

## 打包进的上游一方源码

- packages/ui/src/styles/typeset.css
- packages/ui/src/styles/globals.css
- apps/web/src/index.css
- apps/web/src/lib/utils.ts
- apps/web/src/registry/components/elastic-slider/elastic-slider.tsx
- apps/web/src/registry/examples/elastic-slider-demo.tsx
