# 构建产物依赖许可（由 esbuild metafile 生成）

上游 https://github.com/radix-ui/primitives @ fd4aefc097cf1b2194cbe5743cd7f73a0560cd45，许可 MIT（见 LICENSE）。

## 打包进 runtime.js 的第三方包

| 包 | 版本 | 许可（package.json） |
|---|---|---|
| @floating-ui/core | 1.7.5 | MIT |
| @floating-ui/dom | 1.7.6 | MIT |
| @floating-ui/react-dom | 2.1.8 | MIT |
| @floating-ui/utils | 0.2.11 | MIT |
| detect-node-es | 1.1.0 | MIT |
| get-nonce | 1.0.1 | MIT |
| react | 19.3.0 | MIT |
| react-dom | 19.3.0 | MIT |
| react-remove-scroll | 2.7.2 | MIT |
| react-remove-scroll-bar | 2.3.8 | MIT |
| react-style-singleton | 2.2.3 | MIT |
| scheduler | 0.28.0 | MIT |
| tslib | 2.8.1 | 0BSD |
| use-callback-ref | 1.3.3 | MIT |
| use-sidecar | 1.1.3 | MIT |

## 打包进的上游一方源码

- packages/react/compose-refs/src/compose-refs.tsx
- packages/react/compose-refs/src/index.ts
- packages/core/utils/src/type-checking.ts
- packages/core/utils/src/react.ts
- packages/react/slot/src/slot.tsx
- packages/react/slot/src/index.ts
- packages/react/primitive/src/primitive.tsx
- packages/react/primitive/src/index.ts
- packages/react/visually-hidden/src/visually-hidden.tsx
- packages/react/visually-hidden/src/index.ts
- packages/react/accessible-icon/src/accessible-icon.tsx
- packages/react/accessible-icon/src/index.ts
- packages/react/context/src/create-context.tsx
- packages/react/context/src/index.ts
- packages/react/collection/src/collection-legacy.tsx
- packages/react/use-layout-effect/src/use-layout-effect.tsx
- packages/react/use-layout-effect/src/index.ts
- packages/react/collection/src/ordered-dictionary.ts
- packages/react/collection/src/collection.tsx
- packages/react/collection/src/index.ts
- packages/core/utils/src/can-use-dom.ts
- packages/core/utils/src/dom.ts
- packages/core/utils/src/conditional/is-development.true.ts
- packages/core/utils/src/warning.ts
- packages/react/use-controllable-state/src/use-controllable-state.tsx
- packages/react/use-effect-event/src/use-effect-event.tsx
- packages/react/use-effect-event/src/index.ts
- packages/react/use-controllable-state/src/use-controllable-state-reducer.tsx
- packages/react/use-controllable-state/src/index.ts
- packages/react/presence/src/use-state-machine.tsx
- packages/react/presence/src/presence.tsx
- packages/react/presence/src/index.ts
- packages/react/id/src/id.tsx
- packages/react/id/src/index.ts
- packages/react/collapsible/src/collapsible.tsx
- packages/react/collapsible/src/index.ts
- packages/react/direction/src/direction.tsx
- packages/react/direction/src/index.ts
- packages/react/accordion/src/accordion.tsx
- packages/react/accordion/src/index.ts
- packages/react/use-callback-ref/src/use-callback-ref.tsx
- packages/react/use-callback-ref/src/index.ts
- packages/react/dismissable-layer/src/dismissable-layer.tsx
- packages/react/dismissable-layer/src/index.ts
- packages/react/focus-scope/src/focus-scope.tsx
- packages/react/focus-scope/src/index.ts
- packages/react/portal/src/portal.tsx
- packages/react/portal/src/index.ts
- packages/react/focus-guards/src/focus-guards.tsx
- packages/react/focus-guards/src/index.ts
- packages/core/utils/src/aria-hidden.ts
- packages/react/dialog/src/dialog.tsx
- packages/react/dialog/src/index.ts
- packages/react/alert-dialog/src/alert-dialog.tsx
- packages/react/alert-dialog/src/index.ts
- packages/react/aspect-ratio/src/aspect-ratio.tsx
- packages/react/aspect-ratio/src/index.ts
- packages/react/avatar/src/avatar.tsx
- packages/react/avatar/src/index.ts
- packages/react/use-is-hydrated/src/use-is-hydrated-legacy.ts
- packages/react/use-is-hydrated/src/use-is-hydrated.tsx
- packages/react/use-is-hydrated/src/index.ts
- packages/react/use-size/src/use-size.tsx
- packages/react/use-size/src/index.ts
- packages/react/checkbox/src/checkbox.tsx
- packages/react/checkbox/src/index.ts
- packages/react/arrow/src/arrow.tsx
- packages/react/arrow/src/index.ts
- packages/react/popper/src/popper.tsx
- packages/react/popper/src/index.ts
- packages/react/roving-focus/src/roving-focus-group.tsx
- packages/react/roving-focus/src/index.ts
- packages/react/menu/src/menu.tsx
- packages/react/menu/src/index.ts
- packages/react/context-menu/src/context-menu.tsx
- packages/react/context-menu/src/index.ts
- packages/react/dropdown-menu/src/dropdown-menu.tsx
- packages/react/dropdown-menu/src/index.ts
- packages/react/label/src/label.tsx
- packages/react/label/src/index.ts
- packages/react/form/src/form.tsx
- packages/react/form/src/index.ts
- packages/react/hover-card/src/hover-card.tsx
- packages/react/hover-card/src/index.ts
- packages/react/menubar/src/menubar.tsx
- packages/react/menubar/src/index.ts
- packages/react/use-previous/src/use-previous.tsx
- packages/react/use-previous/src/index.ts
- packages/react/navigation-menu/src/navigation-menu.tsx
- packages/react/navigation-menu/src/index.ts
- packages/core/utils/src/math.ts
- packages/react/one-time-password-field/src/one-time-password-field.tsx
- packages/react/one-time-password-field/src/index.ts
- packages/react/password-toggle-field/src/password-toggle-field.tsx
- packages/react/password-toggle-field/src/index.ts
- packages/react/popover/src/popover.tsx
- packages/react/popover/src/index.ts
- packages/react/progress/src/progress.tsx
- packages/react/progress/src/index.ts
- packages/react/radio-group/src/radio.tsx
- packages/react/radio-group/src/radio-group.tsx
- packages/react/radio-group/src/index.ts
- packages/react/scroll-area/src/use-state-machine.ts
- packages/react/scroll-area/src/scroll-area.tsx
- packages/react/scroll-area/src/index.ts
- packages/react/select/src/select.tsx
- packages/react/select/src/index.ts
- packages/react/separator/src/separator.tsx
- packages/react/separator/src/index.ts
- packages/react/slider/src/slider.tsx
- packages/react/slider/src/index.ts
- packages/react/switch/src/switch.tsx
- packages/react/switch/src/index.ts
- packages/react/tabs/src/tabs.tsx
- packages/react/tabs/src/index.ts
- packages/react/toast/src/toast.tsx
- packages/react/toast/src/index.ts
- packages/react/toggle/src/toggle.tsx
- packages/react/toggle/src/index.ts
- packages/react/toggle-group/src/toggle-group.tsx
- packages/react/toggle-group/src/index.ts
- packages/react/toolbar/src/toolbar.tsx
- packages/react/toolbar/src/index.ts
- packages/react/tooltip/src/tooltip.tsx
- packages/react/tooltip/src/index.ts
- packages/react/radix-ui/src/index.ts
- packages/react/use-escape-keydown/src/use-escape-keydown.tsx
- packages/react/use-escape-keydown/src/index.ts
- packages/react/radix-ui/src/internal.ts
- internal/test-data/foods.ts
- apps/storybook/stories/dropdown-menu.stories.module.css
- apps/storybook/stories/external-overlay.tsx
- apps/storybook/stories/dropdown-menu.stories.tsx
