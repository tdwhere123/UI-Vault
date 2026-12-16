# 构建产物依赖许可（由 esbuild metafile 生成）

上游 https://github.com/KacemMathlouthi/benday @ 04e05f356f83ae36426b698fb08ca5ce2e4643d8，许可 MIT（见 LICENSE）。

## 打包进 runtime.js 的第三方包

| 包 | 版本 | 许可（package.json） |
|---|---|---|
| react | 19.2.8 | MIT |
| react-dom | 19.2.8 | MIT |
| scheduler | 0.27.0 | MIT |

## 打包进的上游一方源码

- registry/ui/benday/dom.ts
- registry/ui/benday/presets.ts
- registry/ui/benday/renderer.ts
- registry/ui/benday/bake.ts
- registry/ui/benday/use-dot-map.ts
- registry/ui/benday.tsx
- apps/web/public/benday-mark.svg
