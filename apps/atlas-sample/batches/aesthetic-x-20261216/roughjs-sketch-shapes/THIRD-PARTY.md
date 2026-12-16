# 构建产物依赖许可（由 esbuild metafile 生成）

上游 https://github.com/rough-stuff/rough @ 56a2762171b1294d643501e8d14f120db6b27bd7，许可 MIT（见 LICENSE）。

## 打包进 runtime.js 的第三方包

| 包 | 版本 | 许可（package.json） |
|---|---|---|
| hachure-fill | 0.5.2 | MIT |
| path-data-parser | 0.1.0 | MIT |
| points-on-curve | 0.2.0 | MIT |
| points-on-path | 0.2.1 | MIT |

## 打包进的上游一方源码

- src/fillers/scan-line-hachure.ts
- src/fillers/hachure-filler.ts
- src/geometry.ts
- src/fillers/zigzag-filler.ts
- src/fillers/hatch-filler.ts
- src/fillers/dot-filler.ts
- src/fillers/dashed-filler.ts
- src/fillers/zigzag-line-filler.ts
- src/fillers/filler.ts
- src/math.ts
- src/renderer.ts
- src/generator.ts
- src/canvas.ts
- src/core.ts
- src/svg.ts
- src/rough.ts
