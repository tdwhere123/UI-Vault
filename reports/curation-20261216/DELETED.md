# 删除清单（2026-12-16 美观特别门槛）

由 tools/curation/score.mjs + tools/curation/rules.json 生成，数字全部来自 scores.json。

- 删除前基线：a0ed1c0b0a90f8a2ba9f1fb7c1111d237e7573b7（找回：git checkout a0ed1c0b0a90f8a2ba9f1fb7c1111d237e7573b7 -- <路径>）
- 打分总数 1474；保留 576（其中精选 536、正式合格待拍板 40）；删除 898
- 删除路径单元 1009 个（整批目录 161 个），见 DELETED.json 的 removedPaths

## 按来源

| 来源 | 删除 |
|---|---|
| Meta AstryX | 102 |
| assistant-ui Elements | 68 |
| Tabler | 60 |
| Oxbow UI | 53 |
| HyperUI | 51 |
| Flowbite | 47 |
| Meraki UI | 44 |
| Mamba UI | 36 |
| Tailwind Starter Kit | 35 |
| Uiverse Galaxy | 35 |
| AI Elements | 27 |
| Oat UI | 25 |
| AdminLTE | 23 |
| daisyUI | 23 |
| Mantine UI | 21 |
| UI Layouts | 17 |
| Tailblocks | 14 |
| Prompt Kit | 10 |
| AstryX | 10 |
| CopilotKit | 10 |
| Windmill Dashboard | 9 |
| Tailark | 8 |
| Kibo | 8 |
| Affect UI | 6 |
| Radix UI Primitives | 6 |
| Notus Tailwind JS | 5 |
| Master UI | 5 |
| Tremor Blocks | 4 |
| Tambo | 3 |
| Kokonut UI | 3 |
| Phosphor Icons | 2 |
| SmoothUI | 2 |
| Coss UI | 2 |
| Shadcn Admin | 2 |
| Tailwind Nextjs Starter Blog | 2 |
| Plate | 2 |
| Lucide | 1 |
| Tabler Icons | 1 |
| Heroicons | 1 |
| Octicons | 1 |
| Bootstrap Icons | 1 |
| Agent Elements | 1 |
| Cult UI | 1 |
| Eldora UI | 1 |
| LekoArts | 1 |
| Cuicui | 1 |
| AI Canvas free library | 1 |
| CodeMirror Merge | 1 |
| JSONEditor | 1 |
| UIW Markdown Editor | 1 |
| ReactGrid | 1 |
| formBuilder | 1 |
| Emoji Mart (Missive) | 1 |
| vis-timeline | 1 |
| Annotorious | 1 |
| MiniSearch | 1 |
| Markmap | 1 |
| jsondiffpatch | 1 |
| venn.js | 1 |
| Mozilla PDF.js | 1 |
| RRule.js | 1 |
| Uppy Dashboard | 1 |
| ByteDance IconPark | 1 |
| React Awesome Query Builder | 1 |
| Pixelarticons | 1 |
| SurveyJS Form Library | 1 |
| TOAST UI Image Editor | 1 |
| React Piano | 1 |
| FullCalendar | 1 |
| RapiDoc | 1 |
| RecogitoJS | 1 |
| React PDF Highlighter | 1 |
| bpmn-js | 1 |
| TimelineJS3 | 1 |
| Ionicons | 1 |
| minipaint | 1 |
| OpenMoji | 1 |
| React Arborist | 1 |
| BlockNote | 1 |
| Pepicons | 1 |
| DMN-js | 1 |
| Diff2Html | 1 |
| Fluent UI System Icons | 1 |
| Formity | 1 |
| React Avatar Editor | 1 |
| shadcn/ui | 1 |
| Milkdown Crepe | 1 |
| Mermaid Live Editor | 1 |
| Novel | 1 |
| React Page | 1 |
| SVAR React Gantt | 1 |
| React Mosaic | 1 |
| cmdk | 1 |
| Radix Icons | 1 |
| Iconoir | 1 |
| Akar Icons | 1 |
| Eva Icons | 1 |
| Material Symbols | 1 |
| Majesticons | 1 |
| Actual Budget | 1 |
| Memos | 1 |
| Chainlit | 1 |
| JupyterLab | 1 |
| BookStack | 1 |
| drawDB | 1 |
| Bruno | 1 |
| Flowbite Admin Dashboard | 1 |
| Game Icons | 1 |
| Bytesize Icons | 1 |
| liqui-design | 1 |
| Mapbox Maki | 1 |
| JSON Crack · official extension scene | 1 |
| Quartz v4 | 1 |
| Hugo Terminal | 1 |
| Chirpy | 1 |
| flag-icons | 1 |
| SVGOMG | 1 |
| BeepBox | 1 |
| Miniflux | 1 |
| wallabag | 1 |
| SilverBullet | 1 |
| Font Awesome Free | 1 |
| Twemoji (jdecked community continuation) | 1 |
| Twine | 1 |
| Zulip | 1 |
| Health Icons | 1 |
| Netron | 1 |
| Mono Icons | 1 |
| seeing-svg-filter | 1 |
| Reactive Resume | 1 |
| Animata | 1 |
| Land-book | 1 |
| 60fps | 1 |
| Recent | 1 |
| Cosmos | 1 |
| Eyecannndy | 1 |
| Hoverstat.es | 1 |
| Typewolf | 1 |
| Unsection | 1 |
| Spotted in Prod | 1 |
| Dead Simple Sites | 1 |
| header.design | 1 |
| Jiro | 1 |
| Fonts In Use | 1 |
| Abduzeedo | 1 |
| Interface Lineage | 1 |
| Designeer | 1 |
| MicroKit | 1 |
| Motiq | 1 |
| Shadcn Studio | 1 |
| 21st.dev | 1 |
| Wonderlist | 1 |
| Vercel Labs UI | 1 |
| assistant-ui | 1 |

## 逐项

| ID | 来源 | 标题 | 理由 |
|---|---|---|---|
| hyperui:application-accordions | HyperUI | 折叠问答 | 得分 -5（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-2 基础组件词 faq,accordion |
| hyperui:application-toggles | HyperUI | 设置开关 | 得分 -6（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-3 基础组件词 复选,开关,toggle,设置 |
| hyperui:application-radio-groups | HyperUI | 选项卡片 | 得分 -5（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-2 基础组件词 单选,radio |
| hyperui:application-range-inputs | HyperUI | 范围滑块 | 得分 -3（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；+1 动效/质感词 拖拽；-1 基础组件词 input |
| hyperui:application-checkboxes | HyperUI | 勾选控件 | 得分 -5（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-2 基础组件词 复选,checkbox |
| hyperui:application-inputs | HyperUI | 文本输入 | 得分 -5（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-2 基础组件词 表单,input |
| hyperui:application-selects | HyperUI | 下拉选择 | 得分 -5（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-2 基础组件词 下拉,select |
| hyperui:application-quantity-inputs | HyperUI | 数量输入 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-1 基础组件词 input |
| hyperui:application-tables | HyperUI | 数据表格 | 得分 -6（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-3 基础组件词 表格,table,后台 |
| hyperui:application-details-list | HyperUI | 信息明细 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-1 基础组件词 list |
| hyperui:application-progress-bars | HyperUI | 进度指示 | 得分 -5（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-2 基础组件词 进度条,progress |
| hyperui:application-timelines | HyperUI | 时间线 | 得分 -3（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格 |
| hyperui:application-vertical-menu | HyperUI | 纵向导航 | 得分 -3（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格 |
| hyperui:application-tabs | HyperUI | 标签导航 | 得分 -5（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-2 基础组件词 标签页,tabs |
| hyperui:application-button-groups | HyperUI | 分组按钮 | 得分 -5（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-2 基础组件词 按钮,button |
| hyperui:marketing-stats | HyperUI | 指标区块 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-1 基础组件词 stats |
| hyperui:marketing-newsletter-signup | HyperUI | 邮件订阅区块 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-1 基础组件词 表单 |
| hyperui:marketing-contact-forms | HyperUI | 联系表单 | 得分 -5（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-2 基础组件词 表单,form |
| hyperui:marketing-announcements | HyperUI | 公告栏 | 得分 -3（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格 |
| hyperui:marketing-polls | HyperUI | 投票表单 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-1 克制产品风格；-1 基础组件词 表单 |
| ai-elements:chain-of-thought | AI Elements | 研究工作流步骤 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:confirmation | AI Elements | 人工审批决策卡 | 得分 -2（门槛 2）：-1 克制产品风格；-1 基础组件词 按钮 |
| ai-elements:plan | AI Elements | 智能体执行计划 | 得分 0（门槛 2）：-1 克制产品风格；+1 动效/质感词 simulat |
| ai-elements:queue | AI Elements | 待处理任务队列 | 得分 -2（门槛 2）：-1 克制产品风格；-1 基础组件词 列表 |
| ai-elements:file-tree | AI Elements | 智能体项目文件树 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:terminal | AI Elements | 流式运行终端 | 得分 1（门槛 2）：-1 克制产品风格；+2 动效/质感词 终端,terminal |
| ai-elements:agent | AI Elements | 智能体配置与工具清单 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:tool | AI Elements | 工具调用输入与输出 | 得分 0（门槛 2）：-1 克制产品风格；+1 动效/质感词 simulat |
| ai-elements:task | AI Elements | 项目任务检查轨迹 | 得分 -2（门槛 2）：-1 克制产品风格；-1 基础组件词 列表 |
| ai-elements:sources | AI Elements | 检索证据来源列表 | 得分 -2（门槛 2）：-1 克制产品风格；-1 基础组件词 列表 |
| ai-elements:inline-citation | AI Elements | 行内引用与来源轮播 | 得分 -2（门槛 2）：-1 克制产品风格；-1 基础组件词 徽标 |
| ai-elements:checkpoint | AI Elements | 工作区检查点恢复 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:question | AI Elements | 智能体澄清问题与多选 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:test-results | AI Elements | 智能体测试结果面板 | 得分 0（门槛 2）：-1 克制产品风格；+1 动效/质感词 模拟 |
| ai-elements:schema-display | AI Elements | 接口结构参数浏览器 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:model-selector | AI Elements | 模型选择与搜索器 | 得分 -3（门槛 2）：-1 克制产品风格；-2 基础组件词 按钮,select |
| ai-elements:context | AI Elements | 上下文词元预算 | 得分 0（门槛 2）：-1 克制产品风格；+1 动效/质感词 模拟 |
| ai-elements:attachments | AI Elements | 智能体附件预览与移除 | 得分 -2（门槛 2）：-1 克制产品风格；-1 基础组件词 按钮 |
| ai-elements:commit | AI Elements | 智能体代码变更提交卡 | 得分 0（门槛 2）：-1 克制产品风格；+1 动效/质感词 模拟 |
| ai-elements:package-info | AI Elements | 依赖升级提案 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:artifact | AI Elements | 可切换源码的生成产物 | 得分 -1（门槛 2）：-1 克制产品风格；+1 动效/质感词 simulat；-1 基础组件词 toggle |
| ai-elements:sandbox | AI Elements | 工具执行沙箱结果 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:stack-trace | AI Elements | 异常堆栈定位器 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:environment-variables | AI Elements | 环境变量脱敏浏览 | 得分 -2（门槛 2）：-1 克制产品风格；-1 基础组件词 按钮 |
| ai-elements:prompt-input | AI Elements | 智能体任务输入框 | 得分 -4（门槛 2）：-1 克制产品风格；-3 基础组件词 按钮,输入框,input,开关 |
| ai-elements:conversation | AI Elements | 自动跟随的会话时间线 | 得分 -1（门槛 2）：-1 克制产品风格 |
| ai-elements:web-preview | AI Elements | 智能体生成网页预览 | 得分 -2（门槛 2）：-1 克制产品风格；-1 基础组件词 按钮 |
| icons:lucide | Lucide | 轻盈线条图标系列 | 得分 -4（门槛 2）：-4 静态图标集；+1 动效/质感词 翻页；-1 基础组件词 select |
| icons:tabler | Tabler Icons | 细线界面图标系列 | 得分 -5（门槛 2）：-4 静态图标集；+1 动效/质感词 翻页；-2 基础组件词 table,select |
| icons:ph | Phosphor Icons | 多字重几何图标系列 | 得分 -4（门槛 2）：-4 静态图标集；+1 动效/质感词 翻页；-1 基础组件词 select |
| icons:heroicons | Heroicons | 简洁界面图标系列 | 得分 -4（门槛 2）：-4 静态图标集；+1 动效/质感词 翻页；-1 基础组件词 select |
| icons:octicon | Octicons | 代码协作图标系列 | 得分 -4（门槛 2）：-4 静态图标集；+1 动效/质感词 翻页；-1 基础组件词 select |
| icons:bi | Bootstrap Icons | 通用界面图标系列 | 得分 -4（门槛 2）：-4 静态图标集；+1 动效/质感词 翻页；-1 基础组件词 select |
| tailark:mist-features-four | Tailark | 浮层编辑器与智能调度区块 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tailark；-1 克制产品风格；-2 基础组件词 按钮,列表 |
| tailark:mist-features-ten | Tailark | 营销智能助手拼贴布局 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailark；-1 克制产品风格 |
| tailark:veil-features-three | Tailark | 动态功能切换区 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailark；-1 克制产品风格；+1 动效/质感词 动画 |
| tailark:veil-hero-section-four-hero-section | Tailark | 智能工具菜单首屏 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailark；-1 克制产品风格 |
| tailark:veil-integrations-two | Tailark | 轨道集成展示 | 得分 1（门槛 2）：-2 组件库/模板来源 Tailark；+2 风格标签 几何空间；-1 克制产品风格；+2 动效/质感词 动画,轨道 |
| tailark:dusk-features-three | Tailark | 客户上下文三联卡 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailark；-1 克制产品风格 |
| tailark:dusk-integrations-one | Tailark | 暗色应用连接目录 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailark；-1 克制产品风格 |
| tailark:dusk-hero-section-eight | Tailark | 家庭预算叠层首屏 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailark；-1 克制产品风格 |
| affectui:decision-inbox | Affect UI | 待决策收件箱 | 得分 -2（门槛 2）：-2 组件库/模板来源 Affect UI |
| affectui:email-draft | Affect UI | 智能体邮件草稿审阅 | 得分 -1（门槛 2）：-2 组件库/模板来源 Affect UI；+1 动效/质感词 模拟 |
| affectui:smart-recommendation | Affect UI | 方案推荐与取舍 | 得分 -2（门槛 2）：-2 组件库/模板来源 Affect UI |
| affectui:comment-thread | Affect UI | 人机协作批注线程 | 得分 -2（门槛 2）：-2 组件库/模板来源 Affect UI |
| affectui:notification-stack | Affect UI | 智能体结果通知卡叠层 | 得分 -2（门槛 2）：-2 组件库/模板来源 Affect UI |
| affectui:tool-call-card | Affect UI | 工具调用分组与失败重试 | 得分 -1（门槛 2）：-2 组件库/模板来源 Affect UI；+1 动效/质感词 模拟 |
| agent-elements:research-workflow | Agent Elements | 研究代理证据与子任务工作流 | 得分 -2（门槛 2）：-2 组件库/模板来源 Agent Elements |
| cult:ai-instructions | Cult UI | 可组合智能指令管理 | 得分 1（门槛 2）：+3 展示型来源 Cult UI；-2 基础组件词 开关,设置 |
| eldora:pricing-02 | Eldora UI | 三档功能对照表 | 人工修正：普通三档定价表；得分 2（门槛 2）：+3 展示型来源 Eldora UI；-1 基础组件词 pricing |
| leko:jodie-complete-site | LekoArts | 非对称设计图集与项目阅读 | 得分 1（门槛 2）：+1 独立项目展示件 |
| uilayout:gallery-modal-slider | UI Layouts | 素材墙与纵向胶片预览 | 得分 -1（门槛 2）：-2 组件库/模板来源 UI Layouts；+2 风格标签 空间感；+1 动效/质感词 drag；-2 基础组件词 按钮,modal |
| uilayout:trading-price-flow | UI Layouts | 价格与涨跌流动 | 得分 -1（门槛 2）：-2 组件库/模板来源 UI Layouts；+1 动效/质感词 motion |
| uilayout:attachment-composer | UI Layouts | 本地图片附件输入 | 得分 -2（门槛 2）：-2 组件库/模板来源 UI Layouts |
| uilayout:tree-code-viewer | UI Layouts | 文件树与代码联动 | 得分 -2（门槛 2）：-2 组件库/模板来源 UI Layouts |
| uilayout:drag-drag-items | UI Layouts | 拖动元素布局 | 得分 -1（门槛 2）：-2 组件库/模板来源 UI Layouts；+1 动效/质感词 drag |
| uilayout:swapy-swapy-handle | UI Layouts | 拖柄交换布局 | 得分 -2（门槛 2）：-2 组件库/模板来源 UI Layouts |
| uilayout:scroll-animation-sticky-hero-scroll | UI Layouts | 吸附首屏滚动展示 | 得分 -1（门槛 2）：-2 组件库/模板来源 UI Layouts；+1 动效/质感词 animat |
| uilayout:scroll-animation-repeat-scroll | UI Layouts | 重复滚动动效 | 得分 0（门槛 2）：-2 组件库/模板来源 UI Layouts；+2 动效/质感词 动效,animat |
| uilayout:timeline-animation-index | UI Layouts | 常见问题区块滚动显现 | 得分 -1（门槛 2）：-2 组件库/模板来源 UI Layouts；+1 动效/质感词 animat |
| uilayout:mac-genie-effect | UI Layouts | 窗口收缩精灵动效 | 得分 -1（门槛 2）：-2 组件库/模板来源 UI Layouts；+1 动效/质感词 动效 |
| uilayout:linear-modal-standalone-version | UI Layouts | 快捷操作模态框 | 得分 -3（门槛 2）：-2 组件库/模板来源 UI Layouts；-1 基础组件词 modal |
| uilayout:image-reveal-image-reveal | UI Layouts | 图片揭示动效 | 得分 -1（门槛 2）：-2 组件库/模板来源 UI Layouts；+1 动效/质感词 动效 |
| uilayout:drawer-nested-vaul-drawer | UI Layouts | 嵌套抽屉 | 得分 -2（门槛 2）：-2 组件库/模板来源 UI Layouts |
| uilayout:drawer-responsive-header | UI Layouts | 响应式页头抽屉 | 得分 -2（门槛 2）：-2 组件库/模板来源 UI Layouts |
| uilayout:footers-animated-logo-footer | UI Layouts | 动态标识页脚 | 得分 -3（门槛 2）：-2 组件库/模板来源 UI Layouts；+1 动效/质感词 animat；-2 基础组件词 页脚,footer |
| uilayout:card-product-card4 | UI Layouts | 商品展示卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 UI Layouts |
| uilayout:color-picker-raws-color-picker | UI Layouts | 原生色彩选择器 | 得分 -2（门槛 2）：-2 组件库/模板来源 UI Layouts |
| kibo:calendar | Kibo | 事件月历与月份导航 | 得分 -2（门槛 2）：-2 组件库/模板来源 Kibo |
| kibo:deck | Kibo | 可拖拽卡组导航 | 得分 0（门槛 2）：-2 组件库/模板来源 Kibo；+2 动效/质感词 motion,拖拽 |
| kibo:dialog-stack | Kibo | 多层对话框流程 | 得分 -4（门槛 2）：-2 组件库/模板来源 Kibo；-2 基础组件词 表单,对话框 |
| kibo:editor | Kibo | 完整富文本编辑器 | 得分 -4（门槛 2）：-2 组件库/模板来源 Kibo；-2 基础组件词 表格,列表 |
| kibo:gantt | Kibo | 可拖动甘特规划 | 得分 -2（门槛 2）：-2 组件库/模板来源 Kibo |
| kibo:image-crop | Kibo | 本地图片裁剪 | 得分 -1（门槛 2）：-2 组件库/模板来源 Kibo；+1 动效/质感词 canvas |
| kibo:table | Kibo | 复合排序项目表 | 得分 -5（门槛 2）：-2 组件库/模板来源 Kibo；-3 基础组件词 表格,table,头像 |
| kibo:tree | Kibo | 可展开选择的资源树 | 得分 -2（门槛 2）：-2 组件库/模板来源 Kibo |
| smoothui:job-listing-component | SmoothUI | 虚构职位目录与详情 | 得分 1（门槛 2）：+3 展示型来源 SmoothUI；+1 动效/质感词 motion；-3 基础组件词 按钮,列表,list |
| smoothui:pinned-list | SmoothUI | 可固定任务与对话列表 | 得分 1（门槛 2）：+3 展示型来源 SmoothUI；-2 基础组件词 列表,list |
| cuicui:dynamic-settings | Cuicui | 动态设置面板 | 得分 0（门槛 2）：+3 展示型来源 Cuicui；-3 基础组件词 按钮,后台,设置,settings |
| aicanvas:new-project-modal | AI Canvas free library | 本地项目表单 | 人工修正：普通表单弹窗；得分 2（门槛 2）：+3 展示型来源 AI Canvas free library；+1 动效/质感词 canvas；-2 基础组件词 表单,modal |
| astryx:ai-chat | Meta AstryX | 对话与文档双栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| astryx:ai-chat-landing | Meta AstryX | 灵感输入工作台 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| astryx:ide | Meta AstryX | 可伸缩开发工作区 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| astryx:kanban-board | Meta AstryX | 拖拽任务看板 | 得分 -1（门槛 2）：-2 组件库/模板来源 Meta AstryX；+1 动效/质感词 拖拽 |
| assistant-elements:elicitation-form | assistant-ui Elements | 工具追问表单 | 得分 -5（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-3 基础组件词 表单,form,开关 |
| assistant-elements:question-flow | assistant-ui Elements | 多步骤问答流 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:option-list | assistant-ui Elements | 对话选项确认 | 得分 -4（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-2 基础组件词 单选,list |
| assistant-elements:reviewable-diff | assistant-ui Elements | 逐块代码差异审阅 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:image-gallery | assistant-ui Elements | 图片画廊与灯箱 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:artifact-card | assistant-ui Elements | 流式产物卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:approval-card | assistant-ui Elements | 工具操作审批 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:comparison-card | assistant-ui Elements | 方案对比卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:memory-chips | assistant-ui Elements | 可遗忘记忆标签 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:agent-plan | assistant-ui Elements | 智能体执行计划 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:todo-list | assistant-ui Elements | 动态待办清单 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 list |
| assistant-elements:file-tree | assistant-ui Elements | 变更文件树 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:checkpoint-history | assistant-ui Elements | 检查点恢复 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:message-queue | assistant-ui Elements | 待发送消息队列 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:conversation-search | assistant-ui Elements | 会话内搜索定位 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:data-table | assistant-ui Elements | 可排序数据表 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 table |
| assistant-elements:document-reference | assistant-ui Elements | 文档页码引用 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:edit-message | assistant-ui Elements | 消息编辑与取消 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:feedback-dialog | assistant-ui Elements | 反馈收集表单 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 表单 |
| assistant-elements:command-palette | assistant-ui Elements | 命令搜索面板 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:model-picker | assistant-ui Elements | 模型选择列表 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 列表 |
| assistant-elements:reasoning-effort | assistant-ui Elements | 推理预算档位 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:message-branches | assistant-ui Elements | 消息分支切换 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:draft-restore | assistant-ui Elements | 未发送草稿恢复 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:quote-reply | assistant-ui Elements | 划词引用回复 | 得分 -1（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；+1 动效/质感词 模拟 |
| assistant-elements:prompt-library | assistant-ui Elements | 提示词资料库 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:settings-panel | assistant-ui Elements | 会话参数设置 | 得分 -5（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-3 基础组件词 开关,设置,settings |
| assistant-elements:permission-grant | assistant-ui Elements | 权限范围确认 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:mcp-server-panel | assistant-ui Elements | 工具协议服务状态面板 | 得分 -1（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；+1 动效/质感词 模拟 |
| assistant-elements:composer-attachments | assistant-ui Elements | 带附件的消息编辑器 | 得分 -1（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；+1 动效/质感词 模拟 |
| assistant-elements:message-attachment | assistant-ui Elements | 消息附件富显示 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:tool-call | assistant-ui Elements | 工具调用详情 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:tool-error | assistant-ui Elements | 工具失败重试 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:tool-group | assistant-ui Elements | 并行工具组 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:terminal-block | assistant-ui Elements | 逐行终端输出 | 得分 0（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；+2 动效/质感词 终端,terminal |
| assistant-elements:retrieval-chunks | assistant-ui Elements | 检索片段列表 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 列表 |
| assistant-elements:sources | assistant-ui Elements | 来源展开面板 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 列表 |
| assistant-elements:schedule-card | assistant-ui Elements | 定时任务卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:agent-card | assistant-ui Elements | 智能体身份与能力名片 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:agent-handoff | assistant-ui Elements | 智能体交接说明 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:background-inbox | assistant-ui Elements | 后台任务收件箱 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 后台 |
| assistant-elements:job-progress | assistant-ui Elements | 分阶段任务进度 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 progress |
| assistant-elements:onboarding | assistant-ui Elements | 产品引导步骤 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:regenerate-menu | assistant-ui Elements | 消息重生成菜单 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:recommendation-card | assistant-ui Elements | 建议采纳卡片 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 设置 |
| assistant-elements:thread-list | assistant-ui Elements | 会话列表管理 | 得分 -5（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-3 基础组件词 按钮,列表,list |
| assistant-elements:thread-search | assistant-ui Elements | 跨会话搜索 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:shared-conversation | assistant-ui Elements | 共享对话阅读 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 按钮 |
| assistant-elements:subagent-list | assistant-ui Elements | 并行子智能体状态 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 list |
| assistant-elements:task-card | assistant-ui Elements | 任务详情卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:stopped-run | assistant-ui Elements | 中断输出富显示 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:context-breakdown | assistant-ui Elements | 上下文占用分解 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:confidence-marker | assistant-ui Elements | 结论置信标记 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:research-report | assistant-ui Elements | 研究报告生成态 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:spec-sheet | assistant-ui Elements | 参数规格单 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:timeline | assistant-ui Elements | 事件时间线 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| tambo:form | Tambo | 动态任务表单 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tambo；-2 基础组件词 表单,form |
| tambo:elicitation | Tambo | 工具协议澄清与批准 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tambo |
| tambo:graph | Tambo | 交互图表 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tambo |
| promptkit:chain-of-thought | Prompt Kit | 分段推理折叠 | 得分 -2（门槛 2）：-2 组件库/模板来源 Prompt Kit |
| promptkit:steps | Prompt Kit | 工具步骤轨迹 | 得分 -2（门槛 2）：-2 组件库/模板来源 Prompt Kit |
| promptkit:response-stream | Prompt Kit | 流式文本播放器 | 得分 -2（门槛 2）：-2 组件库/模板来源 Prompt Kit |
| promptkit:jsx-preview | Prompt Kit | 组件代码实时预览 | 得分 -2（门槛 2）：-2 组件库/模板来源 Prompt Kit |
| promptkit:composer | Prompt Kit | 拖放附件编辑器 | 得分 -1（门槛 2）：-2 组件库/模板来源 Prompt Kit；+1 动效/质感词 模拟 |
| promptkit:loader | Prompt Kit | 轻量运行状态 | 得分 -1（门槛 2）：-2 组件库/模板来源 Prompt Kit；+1 动效/质感词 动画 |
| promptkit:thinking-bar | Prompt Kit | 思考状态控制条 | 得分 -2（门槛 2）：-2 组件库/模板来源 Prompt Kit |
| promptkit:system-message | Prompt Kit | 系统状态提示 | 得分 -3（门槛 2）：-2 组件库/模板来源 Prompt Kit；-1 基础组件词 警告 |
| promptkit:feedback-bar | Prompt Kit | 即时反馈栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Prompt Kit |
| promptkit:source | Prompt Kit | 悬浮来源胶囊 | 得分 -2（门槛 2）：-2 组件库/模板来源 Prompt Kit |
| assistant-elements:chart | assistant-ui Elements | 流式面积图 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:diagram | assistant-ui Elements | 可缩放架构示意图 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:math-block | assistant-ui Elements | 分步数学推导 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:web-preview | assistant-ui Elements | 网页预览容器 | 得分 -3（门槛 2）：-2 组件库/模板来源 assistant-ui Elements；-1 基础组件词 按钮 |
| assistant-elements:map-answer | assistant-ui Elements | 对话路线示意 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:code-runner | assistant-ui Elements | 代码运行回执 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:computer-use | assistant-ui Elements | 计算机操作操作轨迹 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:cost-meter | assistant-ui Elements | 成本明细分解 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:flow-graph | assistant-ui Elements | 执行流程图 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:score-breakdown | assistant-ui Elements | 加权评分明细 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:trace-waterfall | assistant-ui Elements | 执行轨迹瀑布图 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| assistant-elements:web-search | assistant-ui Elements | 搜索结果流 | 得分 -2（门槛 2）：-2 组件库/模板来源 assistant-ui Elements |
| phosphor:duotone-exodus | Phosphor Icons | 几何双色图标精选 | 得分 -3（门槛 2）：-4 静态图标集；+4 动效/质感词 3d,glass,flip,wave；-3 基础组件词 form,input,表格,table |
| astryx:file-explorer | AstryX | 分栏文件浏览器 | 得分 -2（门槛 2）：-2 组件库/模板来源 AstryX |
| astryx:library | AstryX | 素材库浏览与筛选 | 得分 -2（门槛 2）：-2 组件库/模板来源 AstryX |
| astryx:messaging-shell | AstryX | 团队消息与线程外壳 | 得分 -2（门槛 2）：-2 组件库/模板来源 AstryX |
| astryx:settings-dialog | AstryX | 分区设置面板 | 得分 -4（门槛 2）：-2 组件库/模板来源 AstryX；-2 基础组件词 设置,settings |
| astryx:table-filter | AstryX | 多条件任务表格 | 得分 -3（门槛 2）：-2 组件库/模板来源 AstryX；+1 动效/质感词 模拟；-2 基础组件词 表格,table |
| astryx:table-inbox | AstryX | 工单式收件箱 | 得分 -3（门槛 2）：-2 组件库/模板来源 AstryX；-1 基础组件词 table |
| astryx:table-tree | AstryX | 树形资源表格 | 得分 -3（门槛 2）：-2 组件库/模板来源 AstryX；+1 动效/质感词 模拟；-2 基础组件词 表格,table |
| astryx:work-item-detail | AstryX | 任务详情与关联信息 | 得分 -2（门槛 2）：-2 组件库/模板来源 AstryX |
| astryx:editor | AstryX | 区块式页面编辑器 | 得分 -3（门槛 2）：-2 组件库/模板来源 AstryX；-1 基础组件词 按钮 |
| astryx:incident-console | AstryX | 事件排障控制台 | 得分 -3（门槛 2）：-2 组件库/模板来源 AstryX；-1 基础组件词 按钮 |
| exodus-workbench:merge | CodeMirror Merge | 双栏差异合并工作台 | 得分 1（门槛 2）：+1 独立项目展示件 |
| exodus-workbench:json | JSONEditor | 结构化配置工作台 | 得分 1（门槛 2）：+1 独立项目展示件 |
| uiw:markdown-workbench | UIW Markdown Editor | 标记文档源码与预览编辑 | 得分 1（门槛 2）：+1 独立项目展示件 |
| reactgrid:task-workbench | ReactGrid | 可编辑任务数据工作台 | 得分 1（门槛 2）：+1 独立项目展示件 |
| formbuilder:local-designer | formBuilder | 本地表单设计与填写 | 得分 -1（门槛 2）：+1 独立项目展示件；-2 基础组件词 表单,form |
| emoji-mart:local-message-studio | Emoji Mart (Missive) | 本地表情检索与消息草稿 | 得分 1（门槛 2）：+1 独立项目展示件 |
| vis-timeline:local-task-planner | vis-timeline | 分组时序计划 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 表单 |
| annotorious:visual-notes | Annotorious | 图像区域批注工作台 | 得分 1（门槛 2）：+1 独立项目展示件 |
| minisearch:local-document-retrieval | MiniSearch | 本地全文资料检索工作台 | 得分 1（门槛 2）：+1 独立项目展示件 |
| markmap:markdown-workbench | Markmap | 本地标记文档文档导图 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 form |
| jsondiffpatch:reversible-structure-review | jsondiffpatch | 可逆补丁 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 form |
| venn:evidence-overlap | venn.js | 证据集合交汇与精确交集 | 得分 1（门槛 2）：+1 独立项目展示件 |
| pdfjs:local-text-reader | Mozilla PDF.js | 便携文档本地文本深阅与检索 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 分页 |
| rrule:recurrence-workbench | RRule.js | 协调世界时重复排程工作台 | 得分 1（门槛 2）：+1 独立项目展示件 |
| uppy:local-attachment-preparation | Uppy Dashboard | 本地批量附件准备 | 得分 0（门槛 2）：+1 独立项目展示件；+1 动效/质感词 模拟；-2 基础组件词 dashboard,列表 |
| iconpark:multicolor-exodus | ByteDance IconPark | 多彩图标精选 | 得分 -3（门槛 2）：-4 静态图标集；+4 动效/质感词 动效,纸张,音频,audio；-3 基础组件词 form,表格,table,分页 |
| react-awesome-query-builder:nested-document-conditions | React Awesome Query Builder | 嵌套条件构造 | 得分 1（门槛 2）：+1 独立项目展示件 |
| pixelarticons:exodus-pixel-family | Pixelarticons | 像素图标精选 | 得分 -2（门槛 2）：-4 静态图标集；+4 动效/质感词 像素,pixel,复古,drag；-2 基础组件词 form,分页 |
| surveyjs:project-decision-survey | SurveyJS Form Library | 动态项目决策问卷 | 得分 -1（门槛 2）：+1 独立项目展示件；-2 基础组件词 表单,form |
| toast-ui:local-image-studio | TOAST UI Image Editor | 本地图片编辑工作台 | 得分 1（门槛 2）：+1 独立项目展示件 |
| react-piano:local-note-keyboard | React Piano | 本地音高键盘 | 得分 1（门槛 2）：+1 独立项目展示件；+1 动效/质感词 音频；-1 基础组件词 开关 |
| fullcalendar:local-week-planner | FullCalendar | 协调世界时周时段规划 | 得分 -1（门槛 2）：+1 独立项目展示件；-2 基础组件词 表单,后台 |
| rapidoc:offline-api-reader | RapiDoc | 离线接口文档阅读器 | 得分 1（门槛 2）：+1 独立项目展示件 |
| recogito:text-report-annotations | RecogitoJS | 文本批注阅读室 | 得分 1（门槛 2）：+1 独立项目展示件 |
| react-pdf-highlighter:local-evidence-notes | React PDF Highlighter | 原版式证据批注 | 得分 1（门槛 2）：+1 独立项目展示件 |
| bpmn-js:local-review-modeler | bpmn-js | 业务流程建模器 | 得分 1（门槛 2）：+1 独立项目展示件 |
| timelinejs:research-story | TimelineJS3 | 研究故事时间线 | 得分 1（门槛 2）：+1 独立项目展示件 |
| ionicons:complete-series | Ionicons | 移动界面图标系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| minipaint:original-layered-paint-workspace | minipaint | 原版多图层绘画工作区 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 开关 |
| cossui:group-chat-demo | Coss UI | 本地完整群聊状态演示 | 得分 -1（门槛 2）：-2 组件库/模板来源 Coss UI；+1 动效/质感词 模拟 |
| openmoji:exodus-selection | OpenMoji | 粗描边彩色表情图标精选 | 得分 -6（门槛 2）：-4 静态图标集；-2 基础组件词 分页,select |
| cossui:event-type-ordering | Coss UI | 原版目录排序、撤销与显隐 | 得分 -2（门槛 2）：-2 组件库/模板来源 Coss UI |
| react-arborist:budget-hierarchy | React Arborist | 可重排预算树 | 得分 1（门槛 2）：+1 独立项目展示件 |
| blocknote:document-comments-workspace | BlockNote | 原版块文档与评论工作区 | 得分 1（门槛 2）：+1 独立项目展示件 |
| pepicons:exodus-selection | Pepicons | 复古三风格图标精选 | 得分 -4（门槛 2）：-4 静态图标集；+2 动效/质感词 手绘,复古；-2 基础组件词 分页,select |
| dmn-js:decision-table-editor | DMN-js | 原版决策规则表编辑器 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 table |
| diff2html:multi-file-patch-reader | Diff2Html | 原版多文件变更阅读 | 得分 1（门槛 2）：+1 独立项目展示件 |
| fluent-system-color:exodus-selection | Fluent UI System Icons | 柔和彩色图标精选 | 得分 -4（门槛 2）：-4 静态图标集；+1 动效/质感词 渐变；-1 基础组件词 select |
| formity:branching-loop-interview | Formity | 条件循环访谈 | 得分 -1（门槛 2）：+1 独立项目展示件；-2 基础组件词 form,list |
| copilotkit:repo-doctor-tool-approval | CopilotKit | 工具请求审批与文件差异 | 得分 -2（门槛 2）：-2 组件库/模板来源 CopilotKit |
| copilotkit:trip-intake-itinerary | CopilotKit | 旅行需求与逐日行程 | 得分 -3（门槛 2）：-2 组件库/模板来源 CopilotKit；-1 基础组件词 表单 |
| copilotkit:discourse-evidence-report | CopilotKit | 论点分布与引用阅读报告 | 得分 -3（门槛 2）：-2 组件库/模板来源 CopilotKit；-1 基础组件词 头像 |
| copilotkit:resume-job-match | CopilotKit | 简历样例校验与职位结果 | 得分 -3（门槛 2）：-2 组件库/模板来源 CopilotKit；-1 基础组件词 表单 |
| copilotkit:presentation-coauthor | CopilotKit | 文字幻灯片与讲稿编辑 | 得分 -3（门槛 2）：-2 组件库/模板来源 CopilotKit；-1 基础组件词 分页 |
| copilotkit:research-sections-canvas | CopilotKit | 分节研究报告编辑画布 | 得分 0（门槛 2）：-2 组件库/模板来源 CopilotKit；+2 动效/质感词 canvas,模拟 |
| react-avatar-editor:crop-studio | React Avatar Editor | 本地头像裁切与旋转 | 得分 -1（门槛 2）：+1 独立项目展示件；-2 基础组件词 avatar,头像 |
| shadcn-examples:mail-workspace | shadcn/ui | 三栏邮件阅读工作区 | 得分 -2（门槛 2）：-2 组件库/模板来源 shadcn/ui |
| shadcn-admin:conversation-workspace | Shadcn Admin | 双栏会话工作区 | 得分 -4（门槛 2）：-2 组件库/模板来源 Shadcn Admin；-2 基础组件词 admin,设置 |
| shadcn-admin:settings-workspace | Shadcn Admin | 分区资料与偏好设置页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Shadcn Admin；-3 基础组件词 admin,设置,settings |
| tailwind-blog:tagged-editorial-archive | Tailwind Nextjs Starter Blog | 标签归档浏览页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Nextjs Starter Blog；-1 基础组件词 分页 |
| tailwind-blog:editorial-reader | Tailwind Nextjs Starter Blog | 长文阅读与上下篇导航 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Nextjs Starter Blog；-1 基础组件词 分页 |
| milkdown:crepe-document-workspace | Milkdown Crepe | 原块文档编辑 | 得分 1（门槛 2）：+1 独立项目展示件 |
| mermaid-live:diagram-authoring-workspace | Mermaid Live Editor | 原图表编写工作区 | 得分 1（门槛 2）：+1 独立项目展示件 |
| novel:selection-writing-workspace | Novel | 选区编辑与模拟写作 | 得分 1（门槛 2）：+1 独立项目展示件；+1 动效/质感词 模拟；-1 基础组件词 select |
| plate:document-revisions | Plate | 文档版本与差异比较 | 得分 1（门槛 2）：+1 独立项目展示件 |
| plate:structured-stream-replay | Plate | 结构化标记文档逐块回放工作台 | 得分 1（门槛 2）：+1 独立项目展示件 |
| react-page:multilingual-cell-editor | React Page | 多语言单元内容编辑器 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 表单 |
| copilotkit:flight-choice-confirmation | CopilotKit | 虚构航班选择与确认 | 得分 -2（门槛 2）：-2 组件库/模板来源 CopilotKit |
| copilotkit:connected-tool-results | CopilotKit | 工具执行结果富卡片 | 得分 -3（门槛 2）：-2 组件库/模板来源 CopilotKit；-1 基础组件词 列表 |
| copilotkit:a2ui-document-surfaces | CopilotKit | 便携文档分析的双栏生成式界面 | 得分 -2（门槛 2）：-2 组件库/模板来源 CopilotKit |
| copilotkit:research-artifact-workspace | CopilotKit | 研究任务与产物阅读工作区 | 得分 -2（门槛 2）：-2 组件库/模板来源 CopilotKit |
| svar:gantt-task-editor | SVAR React Gantt | 任务甘特图与依赖编辑 | 得分 1（门槛 2）：+1 独立项目展示件 |
| react-mosaic:tabbed-workspace | React Mosaic | 多窗口标签工作台 | 得分 1（门槛 2）：+1 独立项目展示件；+1 动效/质感词 终端；-1 基础组件词 表格 |
| cmdk:raycast-command-menu | cmdk | 桌面快捷搜索与子命令菜单 | 得分 1（门槛 2）：+1 独立项目展示件 |
| radix-icons:official-series | Radix Icons | 十五像素紧凑界面图标系列 | 得分 -4（门槛 2）：-4 静态图标集；+1 动效/质感词 像素；-1 基础组件词 分页 |
| iconoir:official-series | Iconoir | 轻线条语义图标系列 | 得分 -4（门槛 2）：-4 静态图标集 |
| akar-icons:official-series | Akar Icons | 圆润细线图标系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| eva-icons:official-series | Eva Icons | 双风格界面图标系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| material-symbols:official-series | Material Symbols | 材质设计符号系列 | 得分 -4（门槛 2）：-4 静态图标集；+1 动效/质感词 像素；-1 基础组件词 分页 |
| majesticons:official-series | Majesticons | 线条与实心图标系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| actual:budget-automation-editor | Actual Budget | 目标预算规则编辑面板 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 表单 |
| memos:personal-knowledge-timeline | Memos | 即写即读知识时间线 | 得分 1（门槛 2）：+1 独立项目展示件 |
| tremor-blocks:partition-allocation | Tremor Blocks | 分区容量配置 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tremor Blocks |
| tremor-blocks:workspace-package-application | Tremor Blocks | 工作区套餐申请表 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tremor Blocks；-2 基础组件词 表单,注册 |
| tremor-blocks:audit-evidence-reader | Tremor Blocks | 审计证据阅读器 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tremor Blocks；-1 基础组件词 列表 |
| tremor-blocks:portfolio-performance-report | Tremor Blocks | 多资产走势与明细报告 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tremor Blocks；-2 基础组件词 form,表格 |
| chainlit:execution-message-tree | Chainlit | 嵌套执行步骤与富消息 | 得分 1（门槛 2）：+1 独立项目展示件 |
| jupyterlab:notebook-document-scene | JupyterLab | 本地笔记本文档与单元编辑 | 得分 1（门槛 2）：+1 独立项目展示件 |
| bookstack:shelf-book-organization | BookStack | 书架双列表编排 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 列表 |
| drawdb:relational-schema-workspace | drawDB | 关系结构画布与字段编辑 | 得分 1（门槛 2）：+1 独立项目展示件 |
| bruno:request-response-workspace | Bruno | 请求参数与示例响应 | 得分 1（门槛 2）：+1 独立项目展示件 |
| mantine-ui:authentication-flow | Mantine UI | 登录与注册表单 | 得分 -5（门槛 2）：-2 组件库/模板来源 Mantine UI；-3 基础组件词 表单,登录,注册 |
| mantine-ui:contact-information-form | Mantine UI | 联系信息与留言表单 | 得分 -4（门槛 2）：-2 组件库/模板来源 Mantine UI；-2 基础组件词 表单,form |
| mantine-ui:responsive-mega-navigation | Mantine UI | 响应式大型导航菜单 | 得分 -4（门槛 2）：-2 组件库/模板来源 Mantine UI；-2 基础组件词 按钮,登录 |
| flowbite-admin:pricing-comparison-faq-page | Flowbite Admin Dashboard | 套餐定价、功能对照与购买常见问题整页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Flowbite Admin Dashboard；-3 基础组件词 开关,定价,pricing,faq |
| game-icons:attributed-symbol-family | Game Icons | 叙事剪影图标系列 | 得分 -3（门槛 2）：-4 静态图标集；+2 动效/质感词 游戏,game；-1 基础组件词 分页 |
| bytesize-icons:official-series | Bytesize Icons | 极简小尺寸图标系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| liqui:glass-form | liqui-design | 玻璃质感表单 | 得分 1（门槛 2）：+1 独立项目展示件；+2 动效/质感词 玻璃,glass；-2 基础组件词 表单,form |
| maki:cartographic-poi-family | Mapbox Maki | 地图语义图标系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| jsoncrack:structured-data-atlas | JSON Crack · official extension scene | 结构化数据原文与图谱查看器 | 得分 1（门槛 2）：+1 独立项目展示件 |
| quartz-v4:linked-knowledge-garden | Quartz v4 | 笔记目录搜索与双向链接 | 得分 1（门槛 2）：+1 独立项目展示件 |
| hugo-terminal:terminal-editorial-site | Hugo Terminal | 终端风格作者文章 | 得分 1（门槛 2）：+1 独立项目展示件；+2 动效/质感词 终端,terminal；-2 基础组件词 按钮,页脚 |
| chirpy:longform-knowledge-site | Chirpy | 长文知识阅读与分级目录 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 form |
| flag-icons:country-symbol-family | flag-icons | 国家与地区旗帜系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| svgomg:vector-optimization-inspector | SVGOMG | 矢量图优化检查台 | 得分 1（门槛 2）：+1 独立项目展示件 |
| beepbox:pattern-song-composer | BeepBox | 格点旋律与音色编排器 | 得分 1（门槛 2）：+1 独立项目展示件 |
| miniflux:feed-reading-workspace | Miniflux | 订阅列表与全文阅读 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 列表 |
| wallabag:saved-article-reading | wallabag | 文章精读与主题侧栏 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 后台 |
| silverbullet:document-navigation-workspace | SilverBullet | 标记文档与目录导航 | 得分 0（门槛 2）：+1 独立项目展示件；-1 基础组件词 后台 |
| fontawesome-free:interface-symbol-family | Font Awesome Free | 实心界面符号系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| twemoji:color-emoji-family | Twemoji (jdecked community continuation) | 彩色表情符号系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| twine:branching-story-map | Twine | 分支故事地图与段落编辑 | 得分 1（门槛 2）：+1 独立项目展示件 |
| zulip:topic-organized-collaboration | Zulip | 话题分层协作消息场景 | 得分 1（门槛 2）：+1 独立项目展示件 |
| healthicons:clinical-research-symbol-family | Health Icons | 医疗信息图标系列 | 得分 -5（门槛 2）：-4 静态图标集；-1 基础组件词 分页 |
| netron:model-structure-explorer | Netron | 模型结构与张量属性查看器 | 得分 1（门槛 2）：+1 独立项目展示件 |
| mono-icons:compact-outline-family | Mono Icons | 轻量圆角线性符号系列 | 得分 -4（门槛 2）：-4 静态图标集 |
| seeing-svg:filter-stage-inspector | seeing-svg-filter | 滤镜阶段检查器 | 得分 1（门槛 2）：+1 独立项目展示件 |
| reactive-resume:paper-design-editor | Reactive Resume | 网页简历模板预览 | 得分 1（门槛 2）：+1 独立项目展示件 |
| astryx:contact-form | Meta AstryX | 联系申请表单 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 表单,form |
| astryx:documentation-technical | Meta AstryX | 技术文档导航 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| astryx:settings-sidebar | Meta AstryX | 侧栏个人设置 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 开关,设置,settings |
| astryx:dashboard-scorecard | Meta AstryX | 指标计分看板 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 dashboard |
| astryx:table-grouped | Meta AstryX | 分组数据表格 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 表格,table |
| astryx:form-wizard | Meta AstryX | 多步骤表单向导 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 表单,form,注册 |
| astryx-core:button | Meta AstryX | 按钮组件 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 按钮,button |
| astryx-core:card | Meta AstryX | 卡片组件 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| astryx-core:segmented-control | Meta AstryX | 分段选择器 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| astryx-core:calendar | Meta AstryX | 波斯历日历 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| astryx-core:popover | Meta AstryX | 最近文件浮层 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 开关 |
| astryx-core:drawer | Meta AstryX | 侧边抽屉组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 开关 |
| astryx-core:field | Meta AstryX | 字段组合组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:layout | Meta AstryX | 内容布局组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:markdown | Meta AstryX | 富文本排版组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:timer | Meta AstryX | 计时器组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:banner | Meta AstryX | 横幅提示组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:avatar | Meta AstryX | 头像与群组组件 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 avatar,头像,后台 |
| astryx-core:bottom-sheet | Meta AstryX | 底部抽屉组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:checkbox | Meta AstryX | 复选框组件 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 复选,checkbox,后台 |
| astryx-core:dialog | Meta AstryX | 对话框组件 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 对话框,后台 |
| astryx-core:indicator | Meta AstryX | 状态指示器组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:power-search | Meta AstryX | 条件搜索组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:number-input | Meta AstryX | 数字输入组件 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 input,后台 |
| astryx-core:radio | Meta AstryX | 单选按钮组件 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 按钮,单选,radio,后台 |
| astryx-core:selector | Meta AstryX | 选择器组件 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 select,后台 |
| astryx-core:slider | Meta AstryX | 滑块组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:switch | Meta AstryX | 开关组件 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 开关,后台 |
| astryx-core:text-area | Meta AstryX | 多行文本输入组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:text-input | Meta AstryX | 单行文本输入组件 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 input,后台 |
| astryx-core:time-input | Meta AstryX | 时间输入组件 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 input,后台 |
| astryx-core:pagination | Meta AstryX | 分页组件 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 分页,pagination,后台 |
| astryx-core:progress-bar | Meta AstryX | 进度条组件 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 进度条,progress,后台 |
| astryx-core:badge | Meta AstryX | 标签徽章 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 badge,后台 |
| astryx-core:blockquote | Meta AstryX | 引用段落 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:breadcrumbs | Meta AstryX | 面包屑导航 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 面包屑,breadcrumb,后台 |
| astryx-core:code | Meta AstryX | 行内代码 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:divider | Meta AstryX | 分隔线 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:empty-state | Meta AstryX | 空内容状态 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:kbd | Meta AstryX | 快捷键提示 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:skeleton | Meta AstryX | 加载骨架 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 骨架,skeleton,后台 |
| astryx-core:spinner | Meta AstryX | 加载指示器 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 spinner,后台 |
| astryx-core:status-dot | Meta AstryX | 状态圆点 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx:documentation-design | Meta AstryX | 设计系统文档 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx:table-collapsible | Meta AstryX | 可折叠分组分析表 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 table,后台 |
| astryx:table-comparison | Meta AstryX | 模型规格比较表 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 table,后台 |
| astryx:table-page | Meta AstryX | 账单明细工作区 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 table,后台 |
| astryx:dashboard-alert-rail | Meta AstryX | 告警与服务分析 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 alert,后台,dashboard |
| astryx:dashboard-cohort-funnel | Meta AstryX | 队列漏斗分析 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 后台,dashboard |
| astryx:form-wizard-dialog | Meta AstryX | 定期报告三步向导 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 form,后台 |
| astryx:form-wizard-inline | Meta AstryX | 连续集成设置流程 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 form,后台,设置 |
| astryx:dashboard-progress | Meta AstryX | 项目阶段与进度 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 progress,后台,dashboard |
| astryx:dashboard-comparison | Meta AstryX | 用户分析比较 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 后台,dashboard |
| astryx:dashboard-composition | Meta AstryX | 资产构成仪表板 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 后台,dashboard |
| astryx:documentation | Meta AstryX | 组件文档落地页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:collapsible | Meta AstryX | 折叠内容 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:dropdown-menu | Meta AstryX | 下拉与更多菜单 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 下拉,dropdown,后台 |
| astryx-core:context-menu | Meta AstryX | 右键上下文菜单 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:tabs | Meta AstryX | 选项卡 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 tabs,后台 |
| astryx-core:stepper | Meta AstryX | 步骤导航 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:list | Meta AstryX | 交互列表 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 后台,列表,list |
| astryx-core:metadata-list | Meta AstryX | 元数据列表 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 后台,列表,list |
| astryx-core:token | Meta AstryX | 可移除标签 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:date-input | Meta AstryX | 日期输入 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 input,后台 |
| astryx-core:code-block | Meta AstryX | 代码块 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:citation | Meta AstryX | 来源引用 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:timestamp | Meta AstryX | 时间戳 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:tooltip | Meta AstryX | 悬浮提示 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 tooltip,后台 |
| astryx-core:hover-card | Meta AstryX | 悬浮信息卡 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:info-tip | Meta AstryX | 可固定说明提示 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:toolbar | Meta AstryX | 工具栏 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:text | Meta AstryX | 文字排版 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:icon | Meta AstryX | 语义图标 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:link | Meta AstryX | 链接组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:scrollable-area | Meta AstryX | 滚动内容区 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:outline | Meta AstryX | 文档大纲 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:typeahead | Meta AstryX | 单选搜索输入 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 单选,后台 |
| astryx-core:tokenizer | Meta AstryX | 多选标签输入 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:toast | Meta AstryX | 短消息提示 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:command-palette | Meta AstryX | 命令选择面板 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:file-input | Meta AstryX | 本地文件选择 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 input,后台 |
| astryx-core:thumbnail | Meta AstryX | 缩略图占位组件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:tree-list | Meta AstryX | 树形列表 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 后台,列表,list |
| astryx-core:table | Meta AstryX | 数据表格 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 表格,table,后台 |
| astryx-core:app-shell | Meta AstryX | 应用布局与导航 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:carousel | Meta AstryX | 横向内容轮播 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:overflow-list | Meta AstryX | 溢出收纳列表 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 后台,列表,list |
| astryx-core:resizable | Meta AstryX | 可调整分栏 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:chat | Meta AstryX | 本地消息与输入 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；-1 基础组件词 后台 |
| astryx-core:lightbox | Meta AstryX | 图像放大与浏览 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| astryx:settings | Meta AstryX | 双栏账户设置示例 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 登录,设置,settings |
| astryx:login-card | Meta AstryX | 登录校验与失败反馈 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meta AstryX；-3 基础组件词 登录,login,设置 |
| astryx:dashboard | Meta AstryX | 用户活动与参与概览 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 后台,dashboard |
| astryx:form-wizard-vertical | Meta AstryX | 出版草稿分步校验 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 表单,form |
| astryx:form-two-column | Meta AstryX | 双栏咨询表单 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meta AstryX；-2 基础组件词 表单,form |
| astryx:login-sso | Meta AstryX | 企业登录分支演示 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meta AstryX；+1 动效/质感词 模拟；-2 基础组件词 登录,login |
| astryx:checkout-wizard | Meta AstryX | 购物结账分步校验 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| astryx:detail-page | Meta AstryX | 订单详情与活动侧栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meta AstryX |
| hyperui:application-breadcrumbs | HyperUI | 面包屑路径 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-2 基础组件词 面包屑,breadcrumb |
| hyperui:application-dropdown | HyperUI | 下拉菜单 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-2 基础组件词 下拉,dropdown |
| hyperui:application-file-uploaders | HyperUI | 文件上传 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:application-filters | HyperUI | 筛选条件 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:application-loaders | HyperUI | 加载指示 | 得分 -1（门槛 2）：-2 组件库/模板来源 HyperUI；+1 动效/质感词 动画 |
| hyperui:application-pagination | HyperUI | 分页导航 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-2 基础组件词 分页,pagination |
| hyperui:application-steps | HyperUI | 步骤条 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:application-textareas | HyperUI | 多行输入 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:application-toasts | HyperUI | 通知条 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:application-media | HyperUI | 媒体对象 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:application-side-menu | HyperUI | 应用侧栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:application-charts | HyperUI | 收入趋势图 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-banners | HyperUI | 营销横幅 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-feature-grids | HyperUI | 功能卖点网格 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-headers | HyperUI | 站点顶栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-logo-clouds | HyperUI | 标识墙 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-pricing | HyperUI | 定价方案 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-2 基础组件词 定价,pricing |
| hyperui:marketing-blog-cards | HyperUI | 博文卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-cards | HyperUI | 文章人物卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-carts | HyperUI | 购物车列表 | 得分 -3（门槛 2）：-2 组件库/模板来源 HyperUI；-1 基础组件词 列表 |
| hyperui:marketing-ctas | HyperUI | 行动号召区块 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-product-cards | HyperUI | 商品卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-product-collections | HyperUI | 商品陈列 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-sections | HyperUI | 图文介绍区块 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-team-sections | HyperUI | 团队介绍 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:marketing-testimonials | HyperUI | 用户评价 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:templates-analytics-dashboard | HyperUI | 分析看板整页 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-2 基础组件词 头像,dashboard |
| hyperui:templates-portfolio | HyperUI | 作品集整页 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:templates-saas-landing-page | HyperUI | 订阅服务落地页 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:templates-storefront | HyperUI | 商店首页 | 得分 -2（门槛 2）：-2 组件库/模板来源 HyperUI |
| hyperui:templates-support-inbox | HyperUI | 客服收件箱整页 | 得分 -4（门槛 2）：-2 组件库/模板来源 HyperUI；-2 基础组件词 头像,列表 |
| merakiui:cookies-banner | Meraki UI | 隐私同意条 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:error-404 | Meraki UI | 404找不到页面 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:skeleton-card | Meraki UI | 卡片骨架屏 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 骨架,skeleton |
| merakiui:sign-in | Meraki UI | 登录页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 表单,登录 |
| merakiui:sign-up | Meraki UI | 注册页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 表单,注册 |
| merakiui:sign-in-select-user | Meraki UI | 选择账户登录 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meraki UI；-3 基础组件词 select,登录,头像 |
| merakiui:alerts-error | Meraki UI | 全宽错误提示 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 alert |
| merakiui:email-invite | Meraki UI | 邀请邮件 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:email-verification | Meraki UI | 验证码邮件 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:email-news | Meraki UI | 新闻邮件 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:email-notification | Meraki UI | 通知邮件 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:hero-pattern | Meraki UI | 图案背景首屏 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 按钮 |
| merakiui:form-search | Meraki UI | 搜索框 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 form |
| merakiui:form-account-settings | Meraki UI | 账户设置表单 | 得分 -5（门槛 2）：-2 组件库/模板来源 Meraki UI；-3 基础组件词 表单,form,设置,settings |
| merakiui:blog-single-post | Meraki UI | 博文阅读页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| mambaui:weather-1 | Mamba UI | 城市天气卡 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:weather-2 | Mamba UI | 紧凑天气卡 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:weather-3 | Mamba UI | 多日天气预报 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:review-1 | Mamba UI | 评分评论卡 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 头像 |
| mambaui:review-2 | Mamba UI | 条目式评价列表 | 得分 -4（门槛 2）：-2 组件库/模板来源 Mamba UI；-2 基础组件词 头像,列表 |
| mambaui:review-3 | Mamba UI | 评分分布卡 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 头像 |
| mambaui:profile-1 | Mamba UI | 用户资料卡 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 头像 |
| mambaui:profile-2 | Mamba UI | 紧凑资料条 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 头像 |
| mambaui:profile-3 | Mamba UI | 个人主页区块 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:profile-4 | Mamba UI | 封面式个人页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:article-1 | Mamba UI | 长文阅读页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:article-2 | Mamba UI | 侧栏长文页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:article-3 | Mamba UI | 居中短文页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:article-4 | Mamba UI | 图文短讯 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:news-1 | Mamba UI | 新闻杂志栅格 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:news-2 | Mamba UI | 新闻封面墙 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:news-3 | Mamba UI | 头条新闻列 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:gallery-1 | Mamba UI | 错落图片廊 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:gallery-2 | Mamba UI | 均匀图片廊 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:slider-1 | Mamba UI | 区间滑动条 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 后台 |
| mambaui:slider-2 | Mamba UI | 单值滑动条 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 后台 |
| mambaui:snackbar-1 | Mamba UI | 底部提示条 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:snackbar-3 | Mamba UI | 带操作提示条 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 按钮 |
| mambaui:snackbar-5 | Mamba UI | 图标提示条 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:login-4 | Mamba UI | 分栏登录页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Mamba UI；-3 基础组件词 表单,登录,login |
| mambaui:login-5 | Mamba UI | 插图式注册页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Mamba UI；-3 基础组件词 表单,login,注册 |
| mambaui:contact-1 | Mamba UI | 分栏联系表单 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 表单 |
| mambaui:contact-2 | Mamba UI | 居中联系表单 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 表单 |
| mambaui:contact-3 | Mamba UI | 卡片联系表单 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 表单 |
| mambaui:form-1 | Mamba UI | 分段资料表单 | 得分 -4（门槛 2）：-2 组件库/模板来源 Mamba UI；-2 基础组件词 表单,form |
| mambaui:carousel-1 | Mamba UI | 横向图片轮播 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 按钮 |
| mambaui:carousel-2 | Mamba UI | 全幅图片轮播 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 按钮 |
| mambaui:cart-2 | Mamba UI | 购物袋结算卡 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mamba UI |
| mambaui:blog-1 | Mamba UI | 杂志博客首页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 列表 |
| mambaui:blog-3 | Mamba UI | 三列博客列表 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 列表 |
| mambaui:blog-5 | Mamba UI | 图文博客列表 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mamba UI；-1 基础组件词 列表 |
| tailblocks:gallery-a | Tailblocks | 拼贴图片廊 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:gallery-b | Tailblocks | 横幅图片廊 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:gallery-c | Tailblocks | 网格图片廊 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:ecommerce-a | Tailblocks | 商品网格陈列 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:ecommerce-b | Tailblocks | 商品详情块 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:ecommerce-c | Tailblocks | 商品规格卡 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:content-a | Tailblocks | 双栏图文块 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:content-b | Tailblocks | 图文混排块 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:content-c | Tailblocks | 条目说明块 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:content-d | Tailblocks | 引用说明块 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:content-e | Tailblocks | 分步说明块 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:content-f | Tailblocks | 通栏图文块 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:content-g | Tailblocks | 对页图文块 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| tailblocks:content-h | Tailblocks | 多图故事块 | 得分 0（门槛 2）：-2 组件库/模板来源 Tailblocks；+2 动效/质感词 3d,3D |
| flowbite:bottom-navigation | Flowbite | 底部导航 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:chat-bubble | Flowbite | 会话气泡 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:chat-voice-note | Flowbite | 语音消息条 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:chat-file-attachment | Flowbite | 聊天文件附件 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:chat-url-preview | Flowbite | 聊天链接预览 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:datepicker | Flowbite | 日期选择 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:date-range-picker | Flowbite | 日期范围选择 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:device-mockups | Flowbite | 设备外形框 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:drawer | Flowbite | 抽屉面板 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:drawer-contact | Flowbite | 抽屉联系表单 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 表单 |
| flowbite:jumbotron | Flowbite | 巨幕介绍 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:list-features | Flowbite | 功能列表组 | 得分 -4（门槛 2）：-2 组件库/模板来源 Flowbite；-2 基础组件词 列表,list |
| flowbite:list-stats | Flowbite | 统计列表 | 得分 -5（门槛 2）：-2 组件库/模板来源 Flowbite；-3 基础组件词 stats,列表,list |
| flowbite:mega-menu | Flowbite | 大型导航菜单 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:popover-profile | Flowbite | 资料弹出层 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 头像 |
| flowbite:popover-company | Flowbite | 公司资料弹出层 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:qr-code | Flowbite | 二维码卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:qr-share-profile | Flowbite | 分享资料二维码 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 头像 |
| flowbite:rating-advanced | Flowbite | 详细评分卡 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:rating-score | Flowbite | 分数评级卡 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:timeline-grouped | Flowbite | 分组时间线 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:floating-label | Flowbite | 浮动标签输入 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 输入框 |
| flowbite:phone-input | Flowbite | 电话号码输入 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 input |
| flowbite:phone-otp | Flowbite | 验证码输入 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:number-stepper | Flowbite | 数字步进输入 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 按钮 |
| flowbite:timepicker | Flowbite | 时间选择 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:timepicker-range | Flowbite | 时间范围选择 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:file-dropzone | Flowbite | 拖放上传区 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:search-location | Flowbite | 地点搜索 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:search-advanced | Flowbite | 高级搜索 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:search-voice | Flowbite | 语音搜索 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:toggle-card | Flowbite | 开关卡片 | 得分 -4（门槛 2）：-2 组件库/模板来源 Flowbite；-2 基础组件词 开关,toggle |
| tsk:transactions-table | Tailwind Starter Kit | 交易明细表 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-1 基础组件词 table |
| tsk:members-table | Tailwind Starter Kit | 成员管理表 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-2 基础组件词 table,头像 |
| tsk:sortable-table | Tailwind Starter Kit | 可排序表 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-1 基础组件词 table |
| tsk:sidebar-with-search | Tailwind Starter Kit | 带搜索侧栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:sidebar-with-cta | Tailwind Starter Kit | 带行动区侧栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:multi-level-sidebar | Tailwind Starter Kit | 多级侧栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:dropdown-notification | Tailwind Starter Kit | 通知下拉 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-3 基础组件词 下拉,dropdown,列表 |
| tsk:dropdown-search | Tailwind Starter Kit | 搜索下拉 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-2 基础组件词 下拉,dropdown |
| tsk:dropdown-profile | Tailwind Starter Kit | 账户下拉 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-3 基础组件词 下拉,dropdown,头像 |
| tsk:dropdown-nested | Tailwind Starter Kit | 嵌套下拉 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-2 基础组件词 下拉,dropdown |
| tsk:notification-menu | Tailwind Starter Kit | 通知菜单 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-1 基础组件词 列表 |
| tsk:navbar-with-search | Tailwind Starter Kit | 带搜索顶栏 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-1 基础组件词 navbar |
| tsk:modal-notification | Tailwind Starter Kit | 通知对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-2 基础组件词 modal,对话框 |
| tsk:modal-with-form | Tailwind Starter Kit | 表单对话框 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-3 基础组件词 表单,form,modal,对话框 |
| tsk:modal-with-image | Tailwind Starter Kit | 配图对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-2 基础组件词 modal,对话框 |
| tsk:modal-long | Tailwind Starter Kit | 长内容对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-2 基础组件词 modal,对话框 |
| tsk:subscription-popover | Tailwind Starter Kit | 订阅弹出层 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:contact-popover | Tailwind Starter Kit | 联系弹出层 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:rating-with-comment | Tailwind Starter Kit | 带评论评分 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:select-countries | Tailwind Starter Kit | 国家选择 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-1 基础组件词 select |
| tsk:range-two-thumbs | Tailwind Starter Kit | 双滑块区间 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:slider-with-ticks | Tailwind Starter Kit | 刻度滑块 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:stepper-with-content | Tailwind Starter Kit | 带说明步骤条 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:chatbox-textarea | Tailwind Starter Kit | 聊天输入框 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-1 基础组件词 输入框 |
| tsk:comment-box | Tailwind Starter Kit | 评论输入框 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-1 基础组件词 输入框 |
| tsk:activities-timeline | Tailwind Starter Kit | 活动时间线 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-1 基础组件词 头像 |
| tsk:timeline-with-avatar | Tailwind Starter Kit | 带头像时间线 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-2 基础组件词 avatar,头像 |
| tsk:booking-card | Tailwind Starter Kit | 预订卡片 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:masonry-gallery | Tailwind Starter Kit | 瀑布流图库 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:gallery-with-tab | Tailwind Starter Kit | 分类图库 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit |
| tsk:input-validation | Tailwind Starter Kit | 校验输入 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-1 基础组件词 input |
| tsk:input-with-button | Tailwind Starter Kit | 带按钮输入 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-3 基础组件词 按钮,button,input |
| tsk:list-with-avatar | Tailwind Starter Kit | 带头像列表 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-3 基础组件词 avatar,头像,列表,list |
| tsk:footer-sitemap | Tailwind Starter Kit | 站点地图页脚 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-2 基础组件词 页脚,footer |
| tsk:collapse-list | Tailwind Starter Kit | 折叠列表 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tailwind Starter Kit；-2 基础组件词 列表,list |
| merakiui:tables-invoices | Meraki UI | 发票表格 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 表格,table |
| merakiui:tables-filters-search | Meraki UI | 筛选搜索表 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 表格,table |
| merakiui:tables-files | Meraki UI | 文件列表 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 table,列表 |
| merakiui:email-welcome | Meraki UI | 欢迎邮件 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:contact-map | Meraki UI | 地图联系页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:contact-side | Meraki UI | 分栏联系页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:password-show | Meraki UI | 显示密码输入 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:card-number | Meraki UI | 卡号输入 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:input-date | Meraki UI | 日期输入 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 input |
| merakiui:modal-steps | Meraki UI | 分步对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 modal,对话框 |
| merakiui:navbar-commerce | Meraki UI | 商店导航栏 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 导航栏,navbar |
| merakiui:navbar-categories | Meraki UI | 分类导航栏 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 导航栏,navbar |
| merakiui:portfolio-filter | Meraki UI | 作品筛选廊 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:portfolio-hover | Meraki UI | 悬停作品廊 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:pricing-period | Meraki UI | 周期切换定价 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 定价,pricing |
| merakiui:hero-commerce | Meraki UI | 商店首屏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:testimonials-slider | Meraki UI | 评价滑动 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 头像 |
| merakiui:teams-filter | Meraki UI | 团队筛选 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 头像 |
| merakiui:cta-form | Meraki UI | 行动号召表单 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 表单,form |
| merakiui:cta-image | Meraki UI | 配图行动号召 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:sidebar-search-card | Meraki UI | 带搜索与卡片侧栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:testimonials-fullpage | Meraki UI | 整页评价 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 头像 |
| merakiui:teams-side | Meraki UI | 双栏团队 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 头像 |
| merakiui:faq-side-links | Meraki UI | 侧链问答 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 faq |
| merakiui:blog-with-related | Meraki UI | 博文与相关阅读 | 得分 -3（门槛 2）：-2 组件库/模板来源 Meraki UI；-1 基础组件词 列表 |
| merakiui:features-image-list | Meraki UI | 图文功能列表 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 列表,list |
| merakiui:hero-slide | Meraki UI | 滑动首屏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| merakiui:modal-multi-invites | Meraki UI | 批量邀请对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Meraki UI；-2 基础组件词 modal,对话框 |
| merakiui:contact-grid-image | Meraki UI | 配图联系网格 | 得分 -2（门槛 2）：-2 组件库/模板来源 Meraki UI |
| windmill:dashboard | Windmill Dashboard | 仪表盘首页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Windmill Dashboard；-1 基础组件词 dashboard |
| windmill:tables | Windmill Dashboard | 数据表页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Windmill Dashboard；-2 基础组件词 table,dashboard |
| windmill:cards | Windmill Dashboard | 卡片总览页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Windmill Dashboard；-1 基础组件词 dashboard |
| windmill:forms | Windmill Dashboard | 表单页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Windmill Dashboard；-3 基础组件词 表单,form,dashboard |
| windmill:modals | Windmill Dashboard | 对话框页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Windmill Dashboard；-3 基础组件词 modal,对话框,dashboard |
| windmill:create-account | Windmill Dashboard | 创建账户页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Windmill Dashboard；-2 基础组件词 表单,dashboard |
| windmill:forgot-password | Windmill Dashboard | 找回密码页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Windmill Dashboard；-2 基础组件词 表单,dashboard |
| windmill:blank | Windmill Dashboard | 应用空白壳 | 得分 -3（门槛 2）：-2 组件库/模板来源 Windmill Dashboard；-1 基础组件词 dashboard |
| oxbow:commandbar-01 | Oxbow UI | 命令面板 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:commandbar-04 | Oxbow UI | 自动化命令面板 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:commandbar-05 | Oxbow UI | 带预览的搜索命令条 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:flyout-features | Oxbow UI | 功能介绍飞出层 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:flyout-shop | Oxbow UI | 商店分类飞出层 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:notification-update | Oxbow UI | 版本更新提示 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:notification-upload | Oxbow UI | 上传进度通知 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:sidebar-knowledge | Oxbow UI | 知识工作区侧栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:sidebar-support | Oxbow UI | 客服控制台侧栏 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:modal-plan | Oxbow UI | 方案选择对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 modal,对话框 |
| oxbow:modal-profile-setup | Oxbow UI | 完善资料对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 modal,对话框 |
| oxbow:modal-organization | Oxbow UI | 创建组织对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 modal,对话框 |
| oxbow:modal-onboarding | Oxbow UI | 入门引导对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 modal,对话框 |
| oxbow:modal-date-range | Oxbow UI | 日期范围对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 modal,对话框 |
| oxbow:signin-magic-link | Oxbow UI | 魔法链接登录 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 登录 |
| oxbow:input-card-group | Oxbow UI | 支付卡信息组 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 input |
| oxbow:empty-kanban | Oxbow UI | 看板空状态 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:navbar-version | Oxbow UI | 文档版本顶栏 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 navbar |
| oxbow:category-preview | Oxbow UI | 商品分类预览 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:product-details-tabs | Oxbow UI | 带页签的商品详情 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 tabs |
| oxbow:bento-grid | Oxbow UI | 协作功能宫格 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:landing-banking | Oxbow UI | 银行业务落地页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:landing-collab | Oxbow UI | 协作落地页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:pricing-page | Oxbow UI | 定价整页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 定价,pricing |
| oxbow:feature-compare | Oxbow UI | 功能对比表 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:gallery-lightbox | Oxbow UI | 灯箱图片廊 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:cta-desktop-app | Oxbow UI | 桌面应用下载号召 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:empty-playlist | Oxbow UI | 播放列表空状态 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 列表,list |
| oxbow:empty-survey | Oxbow UI | 问卷空状态 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:empty-product-lines | Oxbow UI | 多产品线空状态 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:input-domain-group | Oxbow UI | 域名输入组 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 input |
| oxbow:input-price-range | Oxbow UI | 价格区间输入 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 input |
| oxbow:feature-inspector | Oxbow UI | 样式检查提示 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| notus:dashboard | Notus Tailwind JS | 管理看板整页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Notus Tailwind JS；-1 基础组件词 dashboard |
| notus:tables | Notus Tailwind JS | 管理表格页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Notus Tailwind JS；-2 基础组件词 表格,table |
| notus:settings | Notus Tailwind JS | 账户设置整页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Notus Tailwind JS；-2 基础组件词 设置,settings |
| notus:profile | Notus Tailwind JS | 个人资料整页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Notus Tailwind JS |
| notus:landing | Notus Tailwind JS | 产品故事落地页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Notus Tailwind JS |
| windmill:charts | Windmill Dashboard | 图表页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Windmill Dashboard；-1 基础组件词 dashboard |
| adminlte:invoice | AdminLTE | 发票整页 | 得分 0（门槛 2）：-2 组件库/模板来源 AdminLTE；+3 动效/质感词 3d,3D,打印；-1 基础组件词 admin |
| adminlte:projects | AdminLTE | 项目管理列表 | 得分 -2（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-2 基础组件词 admin,列表 |
| adminlte:search-results | AdminLTE | 站内搜索结果页 | 得分 -1（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-1 基础组件词 admin |
| adminlte:theme-customize | AdminLTE | 主题定制页 | 得分 -1（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-1 基础组件词 admin |
| adminlte:file-manager | AdminLTE | 树状文件管理器 | 得分 -2（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-2 基础组件词 admin,列表 |
| tabler:billing | Tabler | 订阅账单管理 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:pay | Tabler | 课程结算页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tabler；-2 基础组件词 表单,table |
| tabler:two-step-verification | Tabler | 两步验证流程 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:activity | Tabler | 动态时间线 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:trial-ended | Tabler | 试用结束页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:logs | Tabler | 系统日志页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tabler；-2 基础组件词 table,列表 |
| adminlte:dashboard | AdminLTE | 管理控制台整页 | 得分 -2（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-2 基础组件词 dashboard,admin |
| adminlte:inbox | AdminLTE | 文件夹邮件收件箱 | 得分 -2（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-2 基础组件词 admin,列表 |
| adminlte:compose | AdminLTE | 写信页 | 得分 -1（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-1 基础组件词 admin |
| adminlte:calendar | AdminLTE | 行事历整页 | 得分 -1（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-1 基础组件词 admin |
| adminlte:chat | AdminLTE | 管理端会话页 | 得分 -2（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-2 基础组件词 admin,列表 |
| adminlte:kanban | AdminLTE | 分栏任务看板 | 得分 -1（门槛 2）：-2 组件库/模板来源 AdminLTE；+3 动效/质感词 3d,拖拽,3D；-2 基础组件词 table,admin |
| adminlte:gallery | AdminLTE | 筛选相册页 | 得分 -1（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-1 基础组件词 admin |
| adminlte:faq | AdminLTE | 问答整页 | 得分 -3（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-3 基础组件词 faq,手风琴,admin |
| adminlte:pricing | AdminLTE | 方案价格页 | 得分 -2（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-2 基础组件词 pricing,admin |
| adminlte:profile | AdminLTE | 个人主页 | 得分 -2（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-2 基础组件词 头像,admin |
| adminlte:settings | AdminLTE | 系统设置页 | 得分 -3（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-3 基础组件词 表单,admin,设置,settings |
| adminlte:users | AdminLTE | 用户目录页 | 得分 -3（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-3 基础组件词 头像,admin,列表 |
| adminlte:wizard | AdminLTE | 分步表单页 | 得分 -2（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-2 基础组件词 表单,admin |
| adminlte:login | AdminLTE | 后台卡片登录页 | 得分 -3（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-3 基础组件词 表单,登录,login,后台 |
| adminlte:register | AdminLTE | 后台卡片注册页 | 得分 -3（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-3 基础组件词 表单,注册,后台,admin |
| adminlte:forgot-password | AdminLTE | 后台找回密码页 | 得分 -3（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-3 基础组件词 表单,后台,admin |
| adminlte:chartjs | AdminLTE | 图表分析页 | 得分 -1（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-1 基础组件词 admin |
| adminlte:editors | AdminLTE | 富文本编辑页 | 得分 -1（门槛 2）：-2 组件库/模板来源 AdminLTE；+2 动效/质感词 3d,3D；-1 基础组件词 admin |
| tabler:chat | Tabler | 团队会话页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:invoice | Tabler | 对账单据页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:users | Tabler | 成员目录页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tabler；-2 基础组件词 table,头像 |
| tabler:search-results | Tabler | 检索结果页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:job-listing | Tabler | 职位检索页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 table,列表,list |
| tabler:tasks | Tabler | 任务看板工作台 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:tasks-list | Tabler | 任务列表页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 table,列表,list |
| tabler:onboarding | Tabler | 产品引导页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:pricing | Tabler | 定价卡片页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 table,定价,pricing |
| tabler:pricing-table | Tabler | 定价对照表页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 table,定价,pricing |
| tabler:profile | Tabler | 资料主页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tabler；-2 基础组件词 table,头像 |
| tabler:settings | Tabler | 账户设置页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 table,设置,settings |
| tabler:faq | Tabler | 常见问题页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tabler；-2 基础组件词 table,faq |
| tabler:wizard | Tabler | 分步开通页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:signatures | Tabler | 签字确认页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:terms-of-service | Tabler | 服务条款页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:sign-in | Tabler | 工作台登录页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 表单,table,登录 |
| tabler:sign-up | Tabler | 工作台注册页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 表单,table,注册 |
| tabler:forgot-password | Tabler | 工作台找回密码页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tabler；-2 基础组件词 表单,table |
| tabler:fullcalendar | Tabler | 日程总览页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:gallery | Tabler | 相册页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:email-inbox | Tabler | 邮件收件箱 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:datatables | Tabler | 数据表页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tabler；-2 基础组件词 table,list |
| oxbow:product-list | Oxbow UI | 商品列表区块 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 列表,list |
| oxbow:blog-entries | Oxbow UI | 文章列表区块 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 列表 |
| oxbow:blog-content | Oxbow UI | 文章正文区块 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:contact | Oxbow UI | 联系表单区块 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 表单 |
| oxbow:team | Oxbow UI | 团队介绍区块 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:faq | Oxbow UI | 问答区块 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 faq |
| oxbow:testimonials | Oxbow UI | 评价墙区块 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:signup | Oxbow UI | 邮箱注册页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 表单,注册 |
| oxbow:timeline | Oxbow UI | 历程时间线区块 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| tabler:dropzone | Tabler | 文件投放区 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:tour | Tabler | 功能导览 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:sortable | Tabler | 可排序列表 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；+1 动效/质感词 拖拽；-2 基础组件词 table,列表 |
| tabler:cookie-banner | Tabler | 隐私同意条 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| flowbite:accordion | Flowbite | 折叠问答 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 accordion |
| flowbite:carousel | Flowbite | 走马灯 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:gallery | Flowbite | 图片廊 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:modal | Flowbite | 默认对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 Flowbite；-2 基础组件词 modal,对话框 |
| flowbite:navbar | Flowbite | 顶部导航 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 navbar |
| flowbite:sidebar | Flowbite | 侧栏导航 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:speed-dial | Flowbite | 快捷操作钮组 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:stepper | Flowbite | 流程步骤条 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:table | Flowbite | 基础数据表 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 table |
| flowbite:tabs | Flowbite | 静态页签 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 tabs |
| flowbite:footer | Flowbite | 页脚 | 得分 -4（门槛 2）：-2 组件库/模板来源 Flowbite；-2 基础组件词 页脚,footer |
| flowbite:banner | Flowbite | 顶部通知条 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:toast | Flowbite | 轻提示 | 得分 -2（门槛 2）：-2 组件库/模板来源 Flowbite |
| flowbite:dropdown | Flowbite | 下拉菜单 | 得分 -4（门槛 2）：-2 组件库/模板来源 Flowbite；-2 基础组件词 下拉,dropdown |
| flowbite:profile-card | Flowbite | 用户资料卡 | 得分 -3（门槛 2）：-2 组件库/模板来源 Flowbite；-1 基础组件词 头像 |
| daisyui:chat | daisyUI | 对话消息条 | 得分 -3（门槛 2）：-2 组件库/模板来源 daisyUI；-1 基础组件词 头像 |
| daisyui:carousel | daisyUI | 图片轮播 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:file-input | daisyUI | 文件选择器 | 得分 -3（门槛 2）：-2 组件库/模板来源 daisyUI；-1 基础组件词 input |
| daisyui:drawer | daisyUI | 侧栏抽屉 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:dropdown | daisyUI | 下拉清单 | 得分 -4（门槛 2）：-2 组件库/模板来源 daisyUI；-2 基础组件词 下拉,dropdown |
| daisyui:fab | daisyUI | 悬浮操作钮组 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:footer | daisyUI | 站点页脚 | 得分 -4（门槛 2）：-2 组件库/模板来源 daisyUI；-2 基础组件词 页脚,footer |
| daisyui:hero | daisyUI | 首屏介绍 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:hover-gallery | daisyUI | 悬停切换图廊 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:megamenu | daisyUI | 巨型菜单 | 得分 -1（门槛 2）：-2 组件库/模板来源 daisyUI；+1 动效/质感词 game |
| daisyui:modal | daisyUI | 模态对话框 | 得分 -4（门槛 2）：-2 组件库/模板来源 daisyUI；-2 基础组件词 modal,对话框 |
| daisyui:navbar | daisyUI | 带菜单顶栏 | 得分 -3（门槛 2）：-2 组件库/模板来源 daisyUI；-1 基础组件词 navbar |
| daisyui:otp | daisyUI | 一次性验证码 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:dock | daisyUI | 底部应用坞 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:collapse | daisyUI | 折叠面板 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:tabs | daisyUI | 静态页签 | 得分 -3（门槛 2）：-2 组件库/模板来源 daisyUI；-1 基础组件词 tabs |
| daisyui:table | daisyUI | 数据表 | 得分 -3（门槛 2）：-2 组件库/模板来源 daisyUI；-1 基础组件词 table |
| daisyui:timeline | daisyUI | 历程时间线 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:toast | daisyUI | 通知条 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:stat | daisyUI | 指标卡组 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:rating | daisyUI | 星级评分 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:filter | daisyUI | 筛选条 | 得分 -2（门槛 2）：-2 组件库/模板来源 daisyUI |
| daisyui:list | daisyUI | 歌曲列表 | 得分 -4（门槛 2）：-2 组件库/模板来源 daisyUI；-2 基础组件词 列表,list |
| oxbow:footer | Oxbow UI | 页脚区块 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 页脚,footer |
| oxbow:stats | Oxbow UI | 指标统计区块 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 stats |
| oxbow:steps | Oxbow UI | 步骤说明区块 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:table | Oxbow UI | 应用表格区块 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 表格,table |
| oxbow:tabs | Oxbow UI | 应用页签区块 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 tabs |
| oxbow:banner | Oxbow UI | 应用横幅 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:hero | Oxbow UI | 营销首屏区块 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| kokonut:avatar-picker | Kokonut UI | 头像生成选择 | 得分 1（门槛 2）：+3 展示型来源 Kokonut UI；-2 基础组件词 avatar,头像 |
| kokonut:profile-dropdown | Kokonut UI | 资料下拉菜单 | 得分 1（门槛 2）：+3 展示型来源 Kokonut UI；-2 基础组件词 下拉,dropdown |
| kokonut:inline-alert | Kokonut UI | 行内警告条 | 得分 1（门槛 2）：+3 展示型来源 Kokonut UI；-2 基础组件词 警告,alert |
| animata:avatar-list | Animata | 头像列表 | 得分 1（门槛 2）：+3 展示型来源 Animata；+1 动效/质感词 animat；-3 基础组件词 avatar,头像,列表,list |
| tabler:auth-lock | Tabler | 锁屏页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:error-404 | Tabler | 404 页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:error-maintenance | Tabler | 维护页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:datagrid | Tabler | 数据网格 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:carousel | Tabler | 走马灯页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:hover-gallery | Tabler | 悬停画廊 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:music | Tabler | 音乐页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:marketing-about | Tabler | 营销关于页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:marketing-real-estate | Tabler | 地产营销页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:marketing-testimonials | Tabler | 评价页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:settings-plan | Tabler | 方案设置页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 table,设置,settings |
| tabler:tracking | Tabler | 物流追踪页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:password-strength | Tabler | 密码强度 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:confetti | Tabler | 纸屑庆祝 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tabler；+1 动效/质感词 confetti；-1 基础组件词 table |
| oxbow:pagination | Oxbow UI | 分页 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oxbow UI；-2 基础组件词 分页,pagination |
| oxbow:logo-cloud | Oxbow UI | 标志云 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:cta-newsletter | Oxbow UI | 通讯订阅号召 | 得分 -2（门槛 2）：-2 组件库/模板来源 Oxbow UI |
| oxbow:signin-password | Oxbow UI | 魔法链接登录（重复条目，不计新原件） | 得分 -3（门槛 2）：-2 组件库/模板来源 Oxbow UI；-1 基础组件词 登录 |
| tabler:marketing | Tabler | 营销总页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:marketing-pricing | Tabler | 营销定价页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 table,定价,pricing |
| tabler:mockup-browser | Tabler | 浏览器外壳 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:scroll-spy | Tabler | 滚动定位导航 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:error-500 | Tabler | 500 页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:clipboard | Tabler | 剪贴板复制 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:offcanvas | Tabler | 侧滑面板 | 得分 -2（门槛 2）：-2 组件库/模板来源 Tabler；+1 动效/质感词 canvas；-1 基础组件词 table |
| tabler:segmented-control | Tabler | 分段控件 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:accordion | Tabler | 手风琴 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 table,手风琴,accordion |
| tabler:tabs | Tabler | 页签 | 得分 -4（门槛 2）：-2 组件库/模板来源 Tabler；-2 基础组件词 table,tabs |
| tabler:steps | Tabler | 步骤条 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:toasts | Tabler | 轻提示 | 得分 -3（门槛 2）：-2 组件库/模板来源 Tabler；-1 基础组件词 table |
| tabler:pagination | Tabler | 分页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Tabler；-3 基础组件词 table,分页,pagination |
| mantine-ui:dnd-list-handle | Mantine UI | 带手柄的可拖放列表 | 得分 -5（门槛 2）：-2 组件库/模板来源 Mantine UI；-3 基础组件词 表格,列表,list |
| mantine-ui:double-header | Mantine UI | 多层页头 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mantine UI |
| mantine-ui:dropzone-button | Mantine UI | 带按钮的拖放上传 | 得分 -4（门槛 2）：-2 组件库/模板来源 Mantine UI；-2 基础组件词 按钮,button |
| mantine-ui:faq-simple | Mantine UI | 简易常见问题 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mantine UI；-1 基础组件词 faq |
| mantine-ui:faq-with-bg | Mantine UI | 带背景的常见问题 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mantine UI；-1 基础组件词 faq |
| mantine-ui:features-asymmetrical | Mantine UI | 非对称功能介绍 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mantine UI |
| mantine-ui:features-cards | Mantine UI | 卡片式功能介绍 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mantine UI |
| mantine-ui:footer-simple | Mantine UI | 简易页脚 | 得分 -4（门槛 2）：-2 组件库/模板来源 Mantine UI；-2 基础组件词 页脚,footer |
| mantine-ui:footer-social | Mantine UI | 带社交图标的页脚 | 得分 -4（门槛 2）：-2 组件库/模板来源 Mantine UI；-2 基础组件词 页脚,footer |
| mantine-ui:header-search | Mantine UI | 带搜索的页头 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mantine UI |
| mantine-ui:hero-text | Mantine UI | 文字主视觉区 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mantine UI |
| mantine-ui:navbar-links-group | Mantine UI | 可折叠链接组导航 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mantine UI；-1 基础组件词 navbar |
| mantine-ui:navbar-simple | Mantine UI | 简易导航 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mantine UI；-1 基础组件词 navbar |
| mantine-ui:not-found-title | Mantine UI | 404 页面 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mantine UI |
| mantine-ui:server-error | Mantine UI | 500 页面 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mantine UI |
| mantine-ui:server-overload | Mantine UI | 503 页面 | 得分 -2（门槛 2）：-2 组件库/模板来源 Mantine UI |
| mantine-ui:stats-grid-icons | Mantine UI | 带差异图标的统计网格 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mantine UI；-1 基础组件词 stats |
| mantine-ui:table-of-contents | Mantine UI | 目录 | 得分 -3（门槛 2）：-2 组件库/模板来源 Mantine UI；-1 基础组件词 table |
| uiverse:buttons-0x-sarthak-hungry-penguin-30 | Uiverse Galaxy | 按钮组件一 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 按钮,button,表单 |
| uiverse:buttons-0xnihilism-fast-cat-82 | Uiverse Galaxy | 按钮组件二 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 按钮,button,表单 |
| uiverse:buttons-0xnihilism-helpless-rattlesnake-54 | Uiverse Galaxy | 按钮组件三 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 按钮,button,表单 |
| uiverse:buttons-0xnihilism-pretty-fireant-33 | Uiverse Galaxy | 按钮组件四 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 按钮,button,表单 |
| uiverse:buttons-0xnihilism-quiet-dog-6 | Uiverse Galaxy | 按钮组件五 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 按钮,button,表单 |
| uiverse:checkboxes-010binary-empty-falcon-21 | Uiverse Galaxy | 复选组件一 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,复选,checkbox |
| uiverse:checkboxes-3bdel3ziz-t-angry-grasshopper-50 | Uiverse Galaxy | 复选组件二 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,复选,checkbox |
| uiverse:checkboxes-aiviiid-hungry-robin-21 | Uiverse Galaxy | 复选组件三 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,复选,checkbox |
| uiverse:checkboxes-akaspidey01-itchy-wombat-76 | Uiverse Galaxy | 复选组件四 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,复选,checkbox |
| uiverse:checkboxes-abanoubmagdy1-ugly-dog-26 | Uiverse Galaxy | 复选组件五 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,复选,checkbox |
| uiverse:forms-3bdel3ziz-t-helpless-wasp-32 | Uiverse Galaxy | 表单组件一 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,form |
| uiverse:forms-admin12121-shy-gecko-42 | Uiverse Galaxy | 表单组件二 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,form,admin |
| uiverse:forms-amit-dasit-stale-snail-53 | Uiverse Galaxy | 表单组件三 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,form |
| uiverse:forms-anthonypreite-cowardly-cougar-44 | Uiverse Galaxy | 表单组件四 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,form |
| uiverse:forms-cksunandh-purple-zebra-43 | Uiverse Galaxy | 表单组件五 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,form |
| uiverse:inputs-0xnihilism-calm-baboon-55 | Uiverse Galaxy | 输入组件一 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,input |
| uiverse:inputs-0xnihilism-silly-quail-9 | Uiverse Galaxy | 输入组件二 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,input |
| uiverse:inputs-0xnihilism-wise-lizard-57 | Uiverse Galaxy | 输入组件三 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,input |
| uiverse:inputs-1osm-pretty-frog-15 | Uiverse Galaxy | 输入组件四 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,input |
| uiverse:inputs-abanoubmagdy1-afraid-yak-99 | Uiverse Galaxy | 输入组件五 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,input |
| uiverse:radio-buttons-3bdel3ziz-t-gentle-vampirebat-46 | Uiverse Galaxy | 单选组件一 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 button,表单,单选,radio |
| uiverse:radio-buttons-3bdel3ziz-t-lucky-bullfrog-15 | Uiverse Galaxy | 单选组件二 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 button,表单,单选,radio |
| uiverse:radio-buttons-3bdel3ziz-t-tough-deer-65 | Uiverse Galaxy | 单选组件三 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 button,表单,单选,radio |
| uiverse:radio-buttons-admin12121-cold-bobcat-20 | Uiverse Galaxy | 单选组件四 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 button,表单,单选,radio |
| uiverse:radio-buttons-amit-dasit-neat-turkey-32 | Uiverse Galaxy | 单选组件五 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 button,表单,单选,radio |
| uiverse:toggle-switches-3bdel3ziz-t-honest-deer-30 | Uiverse Galaxy | 开关组件一 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,开关,toggle |
| uiverse:toggle-switches-aiviiid-spicy-horse-27 | Uiverse Galaxy | 开关组件二 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,开关,toggle |
| uiverse:toggle-switches-abanoubmagdy1-fluffy-octopus-90 | Uiverse Galaxy | 开关组件三 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,开关,toggle |
| uiverse:toggle-switches-abanoubmagdy1-pink-panda-32 | Uiverse Galaxy | 开关组件四 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,开关,toggle |
| uiverse:toggle-switches-abanoubmagdy1-ugly-dodo-38 | Uiverse Galaxy | 开关组件五 | 得分 0（门槛 2）：+3 展示型来源 Uiverse Galaxy；-3 基础组件词 表单,开关,toggle |
| uiverse:tooltips-cksunandh-afraid-snail-51 | Uiverse Galaxy | 提示组件一 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,tooltip |
| uiverse:tooltips-dyls00-afraid-newt-19 | Uiverse Galaxy | 提示组件二 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,tooltip |
| uiverse:tooltips-g4b413l-dry-turtle-84 | Uiverse Galaxy | 提示组件三 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,tooltip |
| uiverse:tooltips-invacui-smart-kangaroo-41 | Uiverse Galaxy | 提示组件四 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,tooltip |
| uiverse:tooltips-javierrocadev-rude-seahorse-6 | Uiverse Galaxy | 提示组件五 | 得分 1（门槛 2）：+3 展示型来源 Uiverse Galaxy；-2 基础组件词 表单,tooltip |
| oat:accordion | Oat UI | Oat 折叠问答 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oat UI；-2 基础组件词 表单,accordion |
| oat:alert | Oat UI | Oat 提示横幅 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oat UI；-2 基础组件词 表单,alert |
| oat:avatar | Oat UI | Oat 头像与头像组 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,avatar,头像 |
| oat:badge | Oat UI | Oat 徽标标签 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,徽标,badge |
| oat:breadcrumb | Oat UI | Oat 面包屑路径 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,面包屑,breadcrumb |
| oat:button | Oat UI | Oat 按钮变体、尺寸与按钮组 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 按钮,button,表单 |
| oat:card | Oat UI | Oat 信息卡片 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oat UI；-1 基础组件词 表单 |
| oat:dialog | Oat UI | Oat 原生模态对话框 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,form,对话框 |
| oat:dropdown | Oat UI | Oat 下拉菜单与弹层 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,下拉,dropdown |
| oat:form | Oat UI | Oat 表单控件全集 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,form,input |
| oat:meter | Oat UI | Oat 度量条 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oat UI；-1 基础组件词 表单 |
| oat:pagination | Oat UI | Oat 分页器 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,分页,pagination |
| oat:progress | Oat UI | Oat 进度条 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,进度条,progress |
| oat:sidebar | Oat UI | Oat 可折叠侧边栏布局 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oat UI；-1 基础组件词 表单 |
| oat:skeleton | Oat UI | Oat 骨架屏占位 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,骨架,skeleton |
| oat:spinner | Oat UI | Oat 加载指示器 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oat UI；-2 基础组件词 表单,spinner |
| oat:switch | Oat UI | Oat 开关 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oat UI；-2 基础组件词 表单,开关 |
| oat:table | Oat UI | Oat 数据表格 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,表格,table |
| oat:tabs | Oat UI | Oat 标签页切换 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,标签页,tabs |
| oat:taginput | Oat UI | Oat 标签输入 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oat UI；-2 基础组件词 表单,input |
| oat:toast | Oat UI | Oat 通知 Toast | 得分 -3（门槛 2）：-2 组件库/模板来源 Oat UI；-1 基础组件词 表单 |
| oat:tooltip | Oat UI | Oat 悬停提示 | 得分 -4（门槛 2）：-2 组件库/模板来源 Oat UI；-2 基础组件词 表单,tooltip |
| oat:typography | Oat UI | Oat 排版基线 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oat UI；-1 基础组件词 表单 |
| oat:upload | Oat UI | Oat 文件上传区 | 得分 -3（门槛 2）：-2 组件库/模板来源 Oat UI；-1 基础组件词 表单 |
| oat:kitchensink-dashboard | Oat UI | Oat 组件全家桶仪表盘页 | 得分 -5（门槛 2）：-2 组件库/模板来源 Oat UI；-3 基础组件词 表单,表格,统计卡,对话框 |
| xref:land-book | Land-book | Land-book 落地页灵感库 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:60fps | 60fps | 60fps iOS 动效拆帧库 | 得分 0（门槛 2）：-3 参考条目无预览；+2 类别 视觉与动效；+1 动效/质感词 动效 |
| xref:recent-design | Recent | Recent 设计灵感流 | 得分 -4（门槛 2）：-3 参考条目无预览；-1 基础组件词 sign in |
| xref:cosmos | Cosmos | Cosmos 灵感收藏空间 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:eyecannndy | Eyecannndy | Eyecannndy 视觉技法库 | 得分 0（门槛 2）：-3 参考条目无预览；+2 类别 视觉与动效；+1 动效/质感词 动效 |
| xref:hoverstates | Hoverstat.es | Hoverstat.es 另类网页设计 | 得分 0（门槛 2）：-3 参考条目无预览；+2 类别 视觉与动效；+1 动效/质感词 动效 |
| xref:typewolf | Typewolf | Typewolf 字体搭配参考 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:unsection | Unsection | Unsection 网页区块参考 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:spotted-in-prod | Spotted in Prod | Spotted in Prod iOS 精选交互 | 得分 0（门槛 2）：-3 参考条目无预览；+2 类别 视觉与动效；+1 动效/质感词 动效 |
| xref:dead-simple-sites | Dead Simple Sites | Dead Simple Sites 极简网站集 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:header-design | header.design | header.design 动效首屏库 | 得分 1（门槛 2）：-3 参考条目无预览；+4 动效/质感词 动效,3d,webgl,3D |
| xref:jiro | Jiro | Jiro 设计提示词库 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:fonts-in-use | Fonts In Use | Fonts In Use 字体应用档案 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:abduzeedo | Abduzeedo | Abduzeedo 设计案例 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:interface-lineage | Interface Lineage | Interface Lineage 界面模式库 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:designeer | Designeer | Designeer 设计资源精选 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:microkit | MicroKit | MicroKit 微交互合集 | 得分 -5（门槛 2）：-3 参考条目无预览；-2 基础组件词 按钮,标签页 |
| xref:motiq | Motiq | Motiq 动效 React 组件 | 得分 0（门槛 2）：-3 参考条目无预览；+2 类别 视觉与动效；+1 动效/质感词 动效 |
| xref:shadcn-studio-blocks | Shadcn Studio | Shadcn Studio 区块 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:21st-dev | 21st.dev | 21st.dev 组件社区 | 得分 -3（门槛 2）：-3 参考条目无预览 |
| xref:wonderlist | Wonderlist | Wonderlist Figma 网站模板 | 得分 -4（门槛 2）：-3 参考条目无预览；-1 基础组件词 list |
| radix:dialog | Radix UI Primitives | Radix 对话框（带样式） | 得分 -3（门槛 2）：-2 组件库/模板来源 Radix UI Primitives；-1 基础组件词 对话框 |
| radix:dropdown-menu | Radix UI Primitives | Radix 下拉菜单 | 得分 -4（门槛 2）：-2 组件库/模板来源 Radix UI Primitives；-2 基础组件词 下拉,dropdown |
| radix:slider | Radix UI Primitives | Radix 滑块 | 得分 -2（门槛 2）：-2 组件库/模板来源 Radix UI Primitives |
| radix:popover | Radix UI Primitives | Radix 弹出层 | 得分 -2（门槛 2）：-2 组件库/模板来源 Radix UI Primitives |
| radix:accordion | Radix UI Primitives | Radix 折叠面板 | 得分 -3（门槛 2）：-2 组件库/模板来源 Radix UI Primitives；-1 基础组件词 accordion |
| radix:select | Radix UI Primitives | Radix 选择器 | 得分 -3（门槛 2）：-2 组件库/模板来源 Radix UI Primitives；-1 基础组件词 select |
| vercel-ui:tabs | Vercel Labs UI | Vercel UI 标签页 | 得分 1（门槛 2）：+3 展示型来源 Vercel Labs UI；-2 基础组件词 标签页,tabs |
| master-ui:board | Master UI | Master UI 看板拖拽示例页 | 得分 -1（门槛 2）：-2 组件库/模板来源 Master UI；+1 动效/质感词 拖拽 |
| master-ui:messaging | Master UI | Master UI 消息会话示例页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Master UI |
| master-ui:multi-step | Master UI | Master UI 多步表单示例页 | 得分 -3（门槛 2）：-2 组件库/模板来源 Master UI；-1 基础组件词 表单 |
| master-ui:filter-bar | Master UI | Master UI 筛选栏示例页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Master UI |
| master-ui:file-upload | Master UI | Master UI 文件上传示例页 | 得分 -2（门槛 2）：-2 组件库/模板来源 Master UI |
| assistant-ui:local-thread | assistant-ui | assistant-ui 本地运行时对话线程 | 得分 1（门槛 2）：+1 独立项目展示件 |
