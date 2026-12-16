export default [
  {
    "id": "chatui:rich-service-conversation",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "富文字客服会话与快捷短语",
    "reason": "虚构原回复；隐藏重置。可参考文字消息，不能代表完整富媒体客服体验",
    "deliveredScope": "文字会话、快捷短语、5技能卡、评价和固定延时回复；移除商品选择/图片/头像/录音，卡片原无handler按钮禁用",
    "evidence": [
      "ui-vault-581/apps/atlas-sample/batches/chatui-service-01/chat/README.md",
      "ui-vault-581/apps/atlas-sample/batches/chatui-service-01/chat/SOURCE-EVIDENCE.json"
    ]
  },
  {
    "id": "githistory:file-version-time-travel",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "代码版本历史漫游",
    "reason": "代码结果对比适合Exodus；关键动画像素与滚轮效果仍未经native",
    "deliveredScope": "原差异高亮、虚拟行、弹簧、键盘导航，3固定提交，无头像外链/更多加载",
    "evidence": [
      "ui-vault-581/apps/atlas-sample/batches/git-history-01/README.md",
      "ui-vault-581/apps/atlas-sample/batches/git-history-01/SOURCE-EVIDENCE.json"
    ]
  },
  {
    "id": "pizzicato:audio-effect-playground",
    "recommendation": "review",
    "layer": "experiment",
    "scopeLabel": "合成波形与声效参数面板",
    "reason": "声效反馈可参考，但实际可听完全未验且不是语音或原音乐演示",
    "deliveredScope": "精选Waveform/Attack-Release/Delay/LowPass四段；后两音乐改合成测试音，其他段不收",
    "evidence": [
      "ui-vault-581/apps/atlas-sample/batches/pizzicato-effects-01/audio/README.md",
      "ui-vault-581/apps/atlas-sample/batches/pizzicato-effects-01/audio/SOURCE-EVIDENCE.json"
    ]
  },
  {
    "id": "aicanvas:ai-job-cards",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "职位叠卡轮换与收藏",
    "reason": "视觉叠卡有参考价值但不是招聘工具；动画/手势native未验",
    "deliveredScope": "原9卡/品牌SVG/书签/轮换/拖阈值；原View无动作改禁用，招聘是虚构",
    "evidence": [
      "ui-vault-581/apps/atlas-sample/batches/ai-jobs-01/job-cards/README.md",
      "ui-vault-581/apps/atlas-sample/batches/ai-jobs-01/job-cards/SOURCE-EVIDENCE.json"
    ]
  },
  {
    "id": "eldora:logo-cloud-04",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "错峰品牌轨道",
    "reason": "装饰反馈非Exodus任务工具；替换轮廓破坏原视觉平衡可能性未验",
    "deliveredScope": "原3列时序/弹簧，原6品牌全部换为有授权6技术品牌SVG",
    "evidence": [
      "ui-vault-581/apps/atlas-sample/batches/eldora-logos-01/README.md",
      "ui-vault-581/apps/atlas-sample/batches/eldora-logos-01/SOURCE-EVIDENCE.json"
    ]
  },
  {
    "id": "fancy:screensaver",
    "recommendation": "review",
    "layer": "experiment",
    "scopeLabel": "fancy:screensaver",
    "reason": "原404屏保实验自身显示 page not found；动画、尺寸与参考价值待复核，不能据此判定路由404或当前渲染失败。",
    "evidence": [
      "reports/thumbnail-capture/records/fancy--screensaver.json",
      "reports/thumbnail-capture/final-closeout-summary.json"
    ],
    "evidenceStatus": "historical-failure-disputed",
    "historicalCapture": {
      "status": "failed",
      "reason": "The iframe explicitly renders “page not found” instead of the screensaver component.",
      "newBrowserVerification": false,
      "resourceContinuity": "same-581-bytes",
      "currentFailureConfirmed": false,
      "note": "保留历史 failed 原记录；原JSX反证说明 page not found 是设计文案，不是路由404。待复核动画/尺寸/参考价值，无本轮原生复验。",
      "resources": [
        {
          "path": "apps/atlas-sample/batches/fancy-next-01/screensaver.html",
          "captureSHA256": "139719649c285e0962ce641bcbb6300eebe5f7d64320623e0bd6ed2305d5ee0a",
          "snapshot581SHA256": "139719649c285e0962ce641bcbb6300eebe5f7d64320623e0bd6ed2305d5ee0a",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/fancy-next-01/runtime.css",
          "captureSHA256": "cce34d3a24574ca7548b9e424b9e8c848648fdb91dbc859d2b56e067de165dd5",
          "snapshot581SHA256": "cce34d3a24574ca7548b9e424b9e8c848648fdb91dbc859d2b56e067de165dd5",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/fancy-next-01/runtime.js",
          "captureSHA256": "0992e28dc6c0c5e8779b168b7359e691e309ef7a9a4704a74bee4ac076c35f75",
          "snapshot581SHA256": "0992e28dc6c0c5e8779b168b7359e691e309ef7a9a4704a74bee4ac076c35f75",
          "sameBytes": true
        }
      ],
      "counterEvidence": {
        "source": "audit_formity source/registry review relayed by parent",
        "registryResolution": "gD matched screensaver entry",
        "originalJSX": "Original demo h1 contains page not found and bouncing image",
        "interpretation": "Original designed 404 screensaver text, not evidence of missing route. Historical Grok failed record retained, inference disputed.",
        "routeFailureInferred": false
      }
    }
  },
  {
    "id": "smoothui:pixel-brush-canvas",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "像素画板与撤销",
    "reason": "本地笔画仍为空（0 painted pixels），空画布不算成品封面",
    "evidence": [
      "reports/thumbnail-capture/records/smoothui--pixel-brush-canvas.json",
      "reports/thumbnail-capture/final-closeout-summary.json"
    ],
    "evidenceStatus": "historical-render-failure",
    "historicalCapture": {
      "status": "failed",
      "reason": "本地笔画仍为空（0 painted pixels），空画布不算成品封面",
      "newBrowserVerification": false,
      "resourceContinuity": "same-581-bytes",
      "currentFailureConfirmed": false,
      "note": "历史截图记录，不是本轮原生复验；相同资产不保证不同宿主/视口/时机的结果相同。",
      "resources": [
        {
          "path": "apps/atlas-sample/batches/smooth-direct-01/pixel-brush-canvas.html",
          "captureSHA256": "dd7842e5a860a959b741ce042a7ef1d6cb85d774cd4bcd4de147874715938d7f",
          "snapshot581SHA256": "dd7842e5a860a959b741ce042a7ef1d6cb85d774cd4bcd4de147874715938d7f",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/smooth-direct-01/runtime.css",
          "captureSHA256": "8ab6a6ab0edd0c31408e5a3cceef0ec4fe90d563e49e4e51d0c2e0c0e35ee241",
          "snapshot581SHA256": "8ab6a6ab0edd0c31408e5a3cceef0ec4fe90d563e49e4e51d0c2e0c0e35ee241",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/smooth-direct-01/runtime.js",
          "captureSHA256": "80c05a741bcb1c1edab67a1969bb0d2fcc54c1760dcf0b8b618847a2b6cbb6eb",
          "snapshot581SHA256": "80c05a741bcb1c1edab67a1969bb0d2fcc54c1760dcf0b8b618847a2b6cbb6eb",
          "sameBytes": true
        }
      ]
    }
  },
  {
    "id": "uilayout:timeline-animation-index",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "常见问题区块滚动显现",
    "reason": "不是错文件映射。官方 timeline-animation/index.tsx 首屏就是 UI Layouts 常见问题区块目录，滚动显现才是时间线能力。中文名已改为「常见问题区块滚动显现」。保留原件，待浏览器复验滚动显现后再议，不凭旧名称淘汰。",
    "evidence": [
      "reports/thumbnail-capture/records/uilayout--timeline-animation-index.json",
      "reports/thumbnail-capture/final-closeout-summary.json"
    ],
    "evidenceStatus": "historical-render-failure",
    "historicalCapture": {
      "status": "failed",
      "reason": "Iframe screenshot is blank despite some accessibility text being present.",
      "newBrowserVerification": false,
      "resourceContinuity": "same-581-bytes",
      "currentFailureConfirmed": false,
      "note": "历史截图记录，不是本轮原生复验；相同资产不保证不同宿主/视口/时机的结果相同。",
      "resources": [
        {
          "path": "apps/atlas-sample/batches/uilayout-next-02/timeline-animation-index.html",
          "captureSHA256": "e69a33b1b694fa4a3723ac1adf40544b4ee0b2746f71f767d0aaaf594e43f461",
          "snapshot581SHA256": "e69a33b1b694fa4a3723ac1adf40544b4ee0b2746f71f767d0aaaf594e43f461",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/uilayout-next-02/runtime.css",
          "captureSHA256": "49ac10fb226d12bb57164f9e591ca75592e91aa888e6d7a6248ade5ad7a2938f",
          "snapshot581SHA256": "49ac10fb226d12bb57164f9e591ca75592e91aa888e6d7a6248ade5ad7a2938f",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/uilayout-next-02/runtime.js",
          "captureSHA256": "6b066a383be8557449bb0c2517373717b75e13eb547d0c6852c352059bd313bd",
          "snapshot581SHA256": "6b066a383be8557449bb0c2517373717b75e13eb547d0c6852c352059bd313bd",
          "sameBytes": true
        }
      ]
    }
  },
  {
    "id": "aicanvas:stack-tower",
    "recommendation": "review",
    "layer": "experiment",
    "scopeLabel": "Stack Tower · 错相字层动态雕塑",
    "reason": "partial_content_overflow",
    "evidence": [
      "reports/thumbnail-capture/records/aicanvas--stack-tower.json",
      "reports/thumbnail-capture/final-closeout-summary.json"
    ],
    "evidenceStatus": "needs-recapture",
    "historicalCapture": {
      "status": "needs_recapture",
      "reason": "partial_content_overflow",
      "newBrowserVerification": false,
      "resourceContinuity": "same-581-bytes",
      "currentFailureConfirmed": false,
      "note": "历史截图记录，不是本轮原生复验；相同资产不保证不同宿主/视口/时机的结果相同。",
      "resources": [
        {
          "path": "apps/atlas-sample/batches/aicanvas-tower-01/index.html",
          "captureSHA256": "6e5640994465d0345ecdf9f96a1aed370371f656d6c752deaa1ba1112b44d7fc",
          "snapshot581SHA256": "6e5640994465d0345ecdf9f96a1aed370371f656d6c752deaa1ba1112b44d7fc",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/aicanvas-tower-01/runtime.css",
          "captureSHA256": "fc582931e3e923a19bffc68b34935cdae7c2db62d479de13add542ae47187209",
          "snapshot581SHA256": "fc582931e3e923a19bffc68b34935cdae7c2db62d479de13add542ae47187209",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/aicanvas-tower-01/runtime.js",
          "captureSHA256": "ee4e4874d1252218f5d3d0d4d82b5e1827a67926e81a25d3a897b8dd8e7b7a0b",
          "snapshot581SHA256": "ee4e4874d1252218f5d3d0d4d82b5e1827a67926e81a25d3a897b8dd8e7b7a0b",
          "sameBytes": true
        }
      ]
    }
  },
  {
    "id": "blode:dnd-grid",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "实体面板 · 拖动缩放网格",
    "reason": "DnD grid after scroll; upper tile A still truncated at iframe top.",
    "evidence": [
      "reports/thumbnail-capture/records/blode--dnd-grid.json",
      "reports/thumbnail-capture/final-closeout-summary.json"
    ],
    "evidenceStatus": "needs-recapture",
    "historicalCapture": {
      "status": "needs_recapture",
      "reason": "DnD grid after scroll; upper tile A still truncated at iframe top.",
      "newBrowserVerification": false,
      "resourceContinuity": "same-581-bytes",
      "currentFailureConfirmed": false,
      "note": "历史截图记录，不是本轮原生复验；相同资产不保证不同宿主/视口/时机的结果相同。",
      "resources": [
        {
          "path": "apps/atlas-sample/batches/blode-spatial-01/dnd-grid/index.html",
          "captureSHA256": "ff0f949d7f0f30784fb72a4efba96f5f93928c7cf35b5b6018d61add91ec01ba",
          "snapshot581SHA256": "ff0f949d7f0f30784fb72a4efba96f5f93928c7cf35b5b6018d61add91ec01ba",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/blode-spatial-01/dnd-grid/runtime.css",
          "captureSHA256": "fbbbe2789790369b56e597b94b9979be3488d8153c013325004cb9a4a912d445",
          "snapshot581SHA256": "fbbbe2789790369b56e597b94b9979be3488d8153c013325004cb9a4a912d445",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/blode-spatial-01/dnd-grid/runtime.js",
          "captureSHA256": "657028a43d075b943e69f6a9dd56b0252873a8d5b591807236509f3931e2344e",
          "snapshot581SHA256": "657028a43d075b943e69f6a9dd56b0252873a8d5b591807236509f3931e2344e",
          "sameBytes": true
        }
      ]
    }
  },
  {
    "id": "blode:omni-color-picker",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "Omni 二维惯性主题颜色选择器",
    "reason": "partial_content_overflow",
    "evidence": [
      "reports/thumbnail-capture/records/blode--omni-color-picker.json",
      "reports/thumbnail-capture/final-closeout-summary.json"
    ],
    "evidenceStatus": "needs-recapture",
    "historicalCapture": {
      "status": "needs_recapture",
      "reason": "partial_content_overflow",
      "newBrowserVerification": false,
      "resourceContinuity": "same-581-bytes",
      "currentFailureConfirmed": false,
      "note": "历史截图记录，不是本轮原生复验；相同资产不保证不同宿主/视口/时机的结果相同。",
      "resources": [
        {
          "path": "apps/atlas-sample/batches/blode-practical-01/omni/index.html",
          "captureSHA256": "bd6ddb60aeda53e881865ef24c14010ee5343b246eb13735fdab7c4a7b54260c",
          "snapshot581SHA256": "bd6ddb60aeda53e881865ef24c14010ee5343b246eb13735fdab7c4a7b54260c",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/blode-practical-01/omni/runtime.css",
          "captureSHA256": "aeab130e3191fc2cd1c0577b509541c0fcf257f02a6426736b54999939c8e9a9",
          "snapshot581SHA256": "aeab130e3191fc2cd1c0577b509541c0fcf257f02a6426736b54999939c8e9a9",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/blode-practical-01/omni/runtime.js",
          "captureSHA256": "e7320c7a53cc828d37e58f0d1eb9263ba29a90f7dcb3b9cb28f0bb1865c9c1a8",
          "snapshot581SHA256": "e7320c7a53cc828d37e58f0d1eb9263ba29a90f7dcb3b9cb28f0bb1865c9c1a8",
          "sameBytes": true
        }
      ]
    }
  },
  {
    "id": "smoothui:image-metadata-preview",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "图片元数据展开卡",
    "reason": "Image+metadata preview after upward scroll; illustration/meta still partially clipped.",
    "evidence": [
      "reports/thumbnail-capture/records/smoothui--image-metadata-preview.json",
      "reports/thumbnail-capture/final-closeout-summary.json"
    ],
    "evidenceStatus": "needs-recapture",
    "historicalCapture": {
      "status": "needs_recapture",
      "reason": "Image+metadata preview after upward scroll; illustration/meta still partially clipped.",
      "newBrowserVerification": false,
      "resourceContinuity": "same-581-bytes",
      "currentFailureConfirmed": false,
      "note": "历史截图记录，不是本轮原生复验；相同资产不保证不同宿主/视口/时机的结果相同。",
      "resources": [
        {
          "path": "apps/atlas-sample/batches/smooth-direct-01/image-metadata-preview.html",
          "captureSHA256": "566fd1ede7c61f9a2bc0ec0543dd70afc14584ed1955c8e4ee13bed009d38259",
          "snapshot581SHA256": "566fd1ede7c61f9a2bc0ec0543dd70afc14584ed1955c8e4ee13bed009d38259",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/smooth-direct-01/runtime.css",
          "captureSHA256": "8ab6a6ab0edd0c31408e5a3cceef0ec4fe90d563e49e4e51d0c2e0c0e35ee241",
          "snapshot581SHA256": "8ab6a6ab0edd0c31408e5a3cceef0ec4fe90d563e49e4e51d0c2e0c0e35ee241",
          "sameBytes": true
        },
        {
          "path": "apps/atlas-sample/batches/smooth-direct-01/runtime.js",
          "captureSHA256": "80c05a741bcb1c1edab67a1969bb0d2fcc54c1760dcf0b8b618847a2b6cbb6eb",
          "snapshot581SHA256": "80c05a741bcb1c1edab67a1969bb0d2fcc54c1760dcf0b8b618847a2b6cbb6eb",
          "sameBytes": true
        }
      ]
    }
  },
  {
    "id": "excalidraw:local-board",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "受限本地绘图画布",
    "reason": "主要绘图机制仍完整，不是静态壳；Helvetica代Virgil明显改变手绘气质。禁保存不等于无交互价值，但不应叫完整Excalidraw服务。",
    "deliveredScope": "原绘图/选择/几何/文本/箭头/历史/画布导航；禁导入导出、媒体、库、嵌入、链接和协作",
    "evidence": [
      "ui-vault-581/apps/atlas-sample/batches/excalidraw-01/ADAPTATION.md",
      "ui-excalidraw-local/build/main.tsx"
    ]
  },
  {
    "id": "puck:official-visual-page-builder",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "原版页面构建器本地示例",
    "reason": "原Puck与5官方无媒体组件、字段编辑/复制/删除/历史保留；核心指针拖入/排序/嵌套的验收尚未闭合，合成几何测试未插入成功，不据此断言当前原生拖放已坏。",
    "deliveredScope": "原Puck与5官方无媒体blocks、Outline/字段/复制删除/历史；iframe官方关闭，宿主内容、无发布",
    "evidence": [
      "ui-vault-581/apps/atlas-sample/batches/puck-editor-01/README.md",
      "ui-puck-editor-local/src/main.tsx",
      "ui-vault-581/apps/atlas-sample/batches/puck-editor-01/SOURCE.json",
      "ui-puck-editor-local/src/main.tsx"
    ]
  },
  {
    "id": "looseleaf:peel-corner",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可揭角优惠券（原组件参考）",
    "reason": "保留原受控揭角组件；复制处理等待 clipboard 写入成功才显示 Copied，能力缺失或拒绝显示 Copy unavailable 并捕获异常，不增加剪贴板权限或替代通道。",
    "deliveredScope": "揭角优惠券交互；复制成功才显示成功状态，不可用或被拒绝时显示失败提示。",
    "evidence": [
      "ui-original241-quality-audit/focused-30.json#looseleaf:peel-corner",
      "batches/looseleaf-02/peel-corner.tsx",
      "batches/looseleaf-02/source.zip",
      "ui-looseleaf-action-fix/VERIFICATION.json",
      "ui-looseleaf-action-fix/HANDOFF.md"
    ],
    "nativeVerified": false,
    "requiresPatch": "ui-looseleaf-action-fix/FILES.json"
  },
  {
    "id": "bencho:voice-note",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "语音手势波形演示（交互实验）",
    "reason": "原声明A CONCEPT NOT A RECORDER，standIn数值波形+录制手势/播放游标。目录已写模拟/不申请麦克风，保留手势参考，不能宣称可听录音。",
    "deliveredScope": "长按模拟录音、左滑丢弃、松手回放波形；不申请真实麦克风。",
    "evidence": [
      "ui-original241-quality-audit/focused-30.json#bencho:voice-note",
      "batches/bencho-01/voice-note.tsx",
      "batches/bencho-01/source.zip"
    ],
    "nativeVerified": false
  },
  {
    "id": "looseleaf:profile-page",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "纸张个人主页（本地页面场景）",
    "reason": "原个人主页场景含Activity/Notebooks/Stickers三Tab和本地following，保留页面主体参考价值；onMessage可选，不能默认可发送。",
    "deliveredScope": "已验证奖励贴纸标签切换；资料和成就均为本地示例。",
    "evidence": [
      "ui-original241-quality-audit/focused-30.json#looseleaf:profile-page",
      "batches/looseleaf-03/profile-page.tsx",
      "batches/looseleaf-03/source.zip"
    ],
    "nativeVerified": false
  },
  {
    "id": "looseleaf:checkout-01",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "纸张结账页面（本地页面场景）",
    "reason": "保留原本地结账表单、数量与总价、校验及收据布局；操作和完成文案明确为模拟，不再声称已付款或发送确认邮件。收据图形是演示，不连接支付、订单或邮件服务。",
    "deliveredScope": "本地商品数量、总价、表单校验与模拟收据展示；仅使用虚构资料，不产生付款、订单或邮件。",
    "evidence": [
      "ui-original241-quality-audit/focused-30.json#looseleaf:checkout-01",
      "batches/looseleaf-04/checkout-01.tsx",
      "batches/looseleaf-04/source.zip",
      "ui-local-action-next-fix/VERIFICATION.json",
      "ui-local-action-next-fix/HANDOFF.md"
    ],
    "nativeVerified": false,
    "requiresPatch": "ui-local-action-next-fix/FILES.json"
  },
  {
    "id": "looseleaf:pricing-01",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "纸张定价方案（原组件参考）",
    "reason": "原月年切换+三价格卡+FAQ区块；period驱动数据，选择仅setChosen/onChoose可选，目录不发起订阅说明准确。不是完整支付服务。",
    "deliveredScope": "已验证年付切换同步价格与计费说明；不发起订阅。",
    "evidence": [
      "ui-original241-quality-audit/focused-30.json#looseleaf:pricing-01",
      "batches/looseleaf-04/pricing-01.tsx",
      "batches/looseleaf-04/source.zip"
    ],
    "nativeVerified": false
  },
  {
    "id": "looseleaf:newsletter-01",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "纸张订阅区（原组件参考）",
    "reason": "保留原信纸订阅表单及本地完成、信封状态；完成文案明确没有发送邮件或创建订阅，不冒称邮件服务成功。",
    "deliveredScope": "本地订阅表单及完成状态演示；不发送邮件、不创建订阅。",
    "evidence": [
      "ui-original241-quality-audit/focused-30.json#looseleaf:newsletter-01",
      "batches/looseleaf-05/newsletter-01.tsx",
      "batches/looseleaf-05/source.zip",
      "ui-looseleaf-action-fix/VERIFICATION.json",
      "ui-looseleaf-action-fix/HANDOFF.md"
    ],
    "nativeVerified": false,
    "requiresPatch": "ui-looseleaf-action-fix/FILES.json"
  },
  {
    "id": "looseleaf:dashboard-analytics",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "手绘数据仪表盘（本地页面场景）",
    "reason": "保留原样例图表与日期范围切换；CSV 按钮已禁用并明确提示隔离预览不提供下载，无可触发导出处理，不扩展宿主权限。",
    "deliveredScope": "本地样例指标和图表随日期范围切换；CSV 下载在此预览中明确禁用。",
    "evidence": [
      "ui-original241-quality-audit/focused-30.json#looseleaf:dashboard-analytics",
      "batches/looseleaf-05/dashboard-analytics.tsx",
      "batches/looseleaf-05/source.zip",
      "ui-local-action-next-fix/VERIFICATION.json",
      "ui-local-action-next-fix/HANDOFF.md"
    ],
    "nativeVerified": false,
    "requiresPatch": "ui-local-action-next-fix/FILES.json"
  },
  {
    "id": "bencho:generate",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "玻璃下图像显影（交互实验）",
    "reason": "原单幅生成动效实验，说明已写仅本地动画；Generate/pct用本地动画，不当模型生成工具或完整页面。",
    "deliveredScope": "点击生成，观察图像从粗到细浮现；仅本地动画。",
    "evidence": [
      "ui-original241-quality-audit/focused-30.json#bencho:generate",
      "batches/bencho-03/generate.tsx",
      "batches/bencho-03/source.zip"
    ],
    "nativeVerified": false
  },
  {
    "id": "animata:vpn-widget",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "VPN连接状态卡（交互实验）",
    "reason": "原210px级模拟状态小组件，controlled/internalConnected+switch；没有VPN服务，目录准确为模拟状态，不按全应用。",
    "deliveredScope": "切换模拟连接状态",
    "evidence": [
      "ui-original241-quality-audit/focused-30.json#animata:vpn-widget",
      "batches/animata-03/vpn-widget.tsx",
      "batches/animata-03/source.zip"
    ],
    "nativeVerified": false
  },
  {
    "id": "pannellum:synthetic-space-viewer",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原全景viewer/yaw/pitch/热点",
    "reason": "保留为合成空间交互实验，非摄影全景；实际GPU/纹理解码未验。",
    "deliveredScope": "原全景viewer/yaw/pitch/热点，六张明确原创方向SVG立方贴图。",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/pannellum-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/pannellum-01/ADAPTATION.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/pannellum-01/VERIFICATION.json"
    ]
  },
  {
    "id": "vanta:spatial-network-field",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原NET点线/相机跟随和材质数学保留",
    "reason": "是环境动效非真实Agent拓扑；GL桩不等于GPU通过，但不能仅因此降级。",
    "deliveredScope": "原NET点线/相机跟随和材质数学保留，无图片缺口。",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/spatial-gpu-02/vanta-net/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/spatial-gpu-02/vanta-net/SOURCE.json"
    ]
  },
  {
    "id": "react-three-csg:live-solid-boolean",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Updating故事Box减Sphere/逐帧布尔+Orbit；CPU真实布尔非假几何。",
    "reason": "保留几何实验；原64细分逐帧计算有具体性能优先复验点，非完整建模器。",
    "deliveredScope": "原Updating故事Box减Sphere/逐帧布尔+Orbit；CPU真实布尔非假几何。",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/csg-boolean-01/live-solid-boolean/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/csg-boolean-01/live-solid-boolean/SOURCE.json"
    ]
  },
  {
    "id": "piskel:pixel-animation-workspace",
    "recommendation": "review",
    "layer": "page",
    "scopeLabel": "原画笔/帧/图层/撤销可运行；PNG sprite/IcoMoon/Noun图标全去",
    "reason": "完整本地像素编辑有价值；大量原视觉资产替换需实看工具可辨识性，不能算原视觉复刻。",
    "deliveredScope": "原画笔/帧/图层/撤销可运行；PNG sprite/IcoMoon/Noun图标全去，改系统字样。",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/piskel-local-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/piskel-local-01/SOURCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/piskel-local-01/VERIFICATION.json"
    ]
  },
  {
    "id": "fieldplay:vector-flow-explorer",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Vue/CodeMirror GLSL/粒子积分/WebGL管线",
    "reason": "保留可编程速度场，非数据应用；真实shader/性能优先复验。",
    "deliveredScope": "原Vue/CodeMirror GLSL/粒子积分/WebGL管线，独立HSV有限替换已披露。",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/fieldplay-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/fieldplay-01/SOURCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/fieldplay-01/VERIFICATION.json"
    ]
  },
  {
    "id": "tonejs:envelope-visual-scene",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Tone包络合成与p5波形/形状",
    "reason": "主动播放才音画，停音静帧不是空壳；PCM逻辑证据非硬件听验。",
    "deliveredScope": "原Tone包络合成与p5波形/形状，四参数抽屉。",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/tone-envelope-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/tone-envelope-01/SOURCE.json"
    ]
  },
  {
    "id": "cindyjs:julia-orbit-explanation",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Julia CindyScript/Free点C/CindyGL shader",
    "reason": "固定尺寸数学交互实验，非响应式整站；原生GPU/拖点几何需实看。",
    "deliveredScope": "原Julia CindyScript/Free点C/CindyGL shader，500×500固定端口。",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/cindy-julia-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/cindy-julia-01/SOURCE.json"
    ]
  },
  {
    "id": "fancy:elastic-line",
    "recommendation": "review",
    "layer": "experiment",
    "reason": "2026-11-10 复验曾确认路径几何随拖动更新但曲线不可见。代码已去掉 pathLength:0 入场并固定可见描边，真实浏览器尚未复验，不能记通过。不凭名称淘汰。共享 runtime 变更后，同批已有 webp 与当前资源 hash 不再一致，不得盲回填，待重拍。",
    "scopeLabel": "弹性曲线排版实验",
    "deliveredScope": "官方弹性线交互仍在；描边改为默认可见，待真实浏览器确认。不是名称错误条目。",
    "evidence": [
      "/tmp/ui-fancy-adapt/src/fancy/components/physics/elastic-line.tsx",
      "/tmp/ui-fancy-adapt/src/hooks/use-dimensions.ts"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read",
    "historicalCapture": {
      "record": "ui-runtime-health-integration/reports/thumbnail-capture/records/fancy--elastic-line.json",
      "observedAt": null,
      "observationDateStatus": "原记录未提供采集日期，不以文件mtime或当前审计日期代填",
      "baseline": "77ada4cd095d383cf1e9c774f7cc1518da9b1b55",
      "renderState": "partial_content | 整 iframe contain；presentation=partial；awaiting_user_review；interaction not_tested；Expected elastic-line interaction is not visible; iframe shows only generic Fancy Components header/text.",
      "interactionAcceptance": "not_tested",
      "resourceHashesMatchCurrent": true,
      "resourceCount": 3,
      "currentNativeReproduction": false,
      "currentDOMExecution": false
    }
  },
  {
    "id": "fancy:css-box-carousel",
    "recommendation": "retain",
    "layer": "experiment",
    "reason": "原CSSBox六面本来就是文字而非填充盒体；保留3D排版/拖动与模式切换，不将无实体背景误判缺画面。",
    "scopeLabel": "CSS三维文字面与轮播实验",
    "deliveredScope": "原CSSBox六面本来就是文字而非填充盒体；保留3D排版/拖动与模式切换，不将无实体背景误判缺画面。",
    "evidence": [
      "/tmp/ui-fancy-adapt/src/fancy/examples/blocks/css-box-demo.tsx",
      "/tmp/ui-fancy-adapt/src/fancy/components/blocks/css-box.tsx"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "fancy:media-between-text",
    "recommendation": "retain",
    "layer": "component",
    "reason": "媒体默认宽度0，hover后展开30/100px；初始截帧无媒体是预期。原创本地SVG替代已披露，触屏可达性未实测。",
    "scopeLabel": "文字间悬停媒体展开",
    "deliveredScope": "媒体默认宽度0，hover后展开30/100px；初始截帧无媒体是预期。原创本地SVG替代已披露，触屏可达性未实测。",
    "evidence": [
      "/tmp/ui-fancy-adapt/src/fancy/components/blocks/media-between-text.tsx"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "cult:floating-panel",
    "recommendation": "retain",
    "layer": "component",
    "reason": "Add Note/Choose Color原触发器控制面板；初始关闭不等于加载失败，原提交只示例回调，不称笔记保存服务。",
    "scopeLabel": "浮动输入与选择面板",
    "deliveredScope": "Add Note/Choose Color原触发器控制面板；初始关闭不等于加载失败，原提交只示例回调，不称笔记保存服务。",
    "evidence": [
      "/tmp/ui-cult-adapt/src2/registry/default/example/floating-panel-demo.tsx"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "cult:side-panel",
    "recommendation": "retain",
    "layer": "component",
    "reason": "真实受控打开/关闭与Escape、焦点返回；原创文字children替代官方视频已披露，保留侧面板非视频页面。",
    "scopeLabel": "受控侧面板",
    "deliveredScope": "真实受控打开/关闭与Escape、焦点返回；原创文字children替代官方视频已披露，保留侧面板非视频页面。",
    "evidence": [
      "ui-cult-sidepanel-adapt/src/main.tsx",
      "ui-cult-sidepanel-adapt/src/ui/side-panel.tsx"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "cult:toolbar-expandable",
    "recommendation": "retain",
    "layer": "component",
    "reason": "原可展开工具栏/步骤与字段保留，Initialize/Save无部署handler；保留面板组件，不称实际部署流程，建议无动作按钮就近提示。",
    "scopeLabel": "可展开操作面板",
    "deliveredScope": "原可展开工具栏/步骤与字段保留，Initialize/Save无部署handler；保留面板组件，不称实际部署流程，建议无动作按钮就近提示。",
    "evidence": [
      "/tmp/ui-cult-adapt/src3/registry/default/example/toolbar-expandable-demo.tsx"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "cult:marketing-hero-analytics",
    "recommendation": "review",
    "layer": "component",
    "reason": "历史观察待复验，非当前故障复现：原数据生成SVG折线和60ms可见状态确实存在；Grok只见网格/部分图形尚未解释，需复验布局/opacity，不据静态源码宣称已修。",
    "scopeLabel": "数据折线营销首屏区块",
    "deliveredScope": "原数据生成SVG折线和60ms可见状态确实存在；Grok只见网格/部分图形尚未解释，需复验布局/opacity，不据静态源码宣称已修。",
    "evidence": [
      "/tmp/ui-cult-adapt/src/registry/default/ui/marketing-hero-analytics.tsx"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read",
    "historicalCapture": {
      "record": "ui-runtime-health-integration/reports/thumbnail-capture/records/cult--marketing-hero-analytics.json",
      "observedAt": null,
      "observationDateStatus": "原记录未提供采集日期，不以文件mtime或当前审计日期代填",
      "baseline": "77ada4cd095d383cf1e9c774f7cc1518da9b1b55",
      "renderState": "partial_content | 整 iframe contain；presentation=partial；awaiting_user_review；interaction not_tested；Chart area appears as grid with hero text; analytics graphic is not visibly complete.",
      "interactionAcceptance": "not_tested",
      "resourceHashesMatchCurrent": true,
      "resourceCount": 3,
      "currentNativeReproduction": false,
      "currentDOMExecution": false
    }
  },
  {
    "id": "spring:notification-hub",
    "recommendation": "retain",
    "layer": "component",
    "reason": "初始空通知为原交互起点，手动新增、3秒寿命与移除是真状态；最多6活动消息，离场可短暂额外DOM，不是系统通知服务。",
    "scopeLabel": "手动通知过渡组件",
    "deliveredScope": "初始空通知为原交互起点，手动新增、3秒寿命与移除是真状态；最多6活动消息，离场可短暂额外DOM，不是系统通知服务。",
    "evidence": [
      "ui-spring-notification-local/App.tsx",
      "ui-spring-notification-local/main.tsx"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "blode:lighting",
    "recommendation": "retain",
    "layer": "experiment",
    "reason": "原窗口/指针与阴影公式保留，原创CSS天空替视频已明示；浅色/低对比不能直接判空白，保留材质实验。",
    "scopeLabel": "窗口光影材质实验",
    "deliveredScope": "原窗口/指针与阴影公式保留，原创CSS天空替视频已明示；浅色/低对比不能直接判空白，保留材质实验。",
    "evidence": [
      "ui-blode-lighting/build/Lighting.tsx",
      "ui-blode-lighting/build/art.ts"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "blode:markers",
    "recommendation": "retain",
    "layer": "component",
    "reason": "原120px滚动揭示与<=820px章节刻度隐藏；680宽iframe/页面顶部无刻度是规则，不是加载失败。",
    "scopeLabel": "滚动阅读进度刻度",
    "deliveredScope": "原120px滚动揭示与<=820px章节刻度隐藏；680宽iframe/页面顶部无刻度是规则，不是加载失败。",
    "evidence": [
      "ui-blode-markers/build/Markers.tsx",
      "ui-blode-markers/build/markers.module.css"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "uiverse:book-material",
    "recommendation": "retain",
    "layer": "experiment",
    "reason": "原书本侧视容器高度13px、页2px，宿主默认暂停；薄条是原等待动画侧视范围，不是书籍阅读器缺页。",
    "scopeLabel": "侧视翻页等待动画",
    "deliveredScope": "原书本侧视容器高度13px、页2px，宿主默认暂停；薄条是原等待动画侧视范围，不是书籍阅读器缺页。",
    "evidence": [
      "ui-uiverse-adapt/delivery/original-book.html",
      "ui-uiverse-adapt/delivery/runtime.js"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "aicanvas:peel-corner-reveal",
    "recommendation": "review",
    "layer": "component",
    "reason": "历史观察待复验，非当前故障复现：原isOpen/hover弹簧与揭角几何保留；Grok匹配资源明确partial_interaction_failed未成功揭开，需实际输入/几何复验。虚构WiFi/QR非真实凭证。",
    "scopeLabel": "卷角揭示交互",
    "deliveredScope": "原isOpen/hover弹簧与揭角几何保留；Grok匹配资源明确partial_interaction_failed未成功揭开，需实际输入/几何复验。虚构WiFi/QR非真实凭证。",
    "evidence": [
      "ui-aicanvas-next/build/peel-corner-reveal-component.tsx"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read",
    "historicalCapture": {
      "record": "ui-runtime-health-integration/reports/thumbnail-capture/records/aicanvas--peel-corner-reveal.json",
      "observedAt": null,
      "observationDateStatus": "原记录未提供采集日期，不以文件mtime或当前审计日期代填",
      "baseline": "77ada4cd095d383cf1e9c774f7cc1518da9b1b55",
      "renderState": "partial_interaction_failed | 仅初始卷角代表态；不声称揭开动作成功",
      "interactionAcceptance": "not_tested",
      "resourceHashesMatchCurrent": true,
      "resourceCount": 3,
      "currentNativeReproduction": false,
      "currentDOMExecution": false
    }
  },
  {
    "id": "smoothui:image-generation-panel",
    "recommendation": "retain",
    "layer": "component",
    "reason": "原任务卡/提示输入保留，宿主真实本地队列/失败/Retry状态；四幅预置SVG且无模型已明示，保留任务反馈组件而非生成服务。",
    "scopeLabel": "预置图像任务状态面板",
    "deliveredScope": "原任务卡/提示输入保留，宿主真实本地队列/失败/Retry状态；四幅预置SVG且无模型已明示，保留任务反馈组件而非生成服务。",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-image-01/README.md"
    ],
    "reviewBasis": "源代码与范围说明核查；本轮未做native视觉或DOM实测",
    "sourceReadDepth": "focused-source-read"
  },
  {
    "id": "magicui:warp",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "光束透视空间（原组件参考）",
    "reason": "原WarpBackground透视CSS+宿主原创卡片文案，不是原完整营销网站。",
    "deliveredScope": "彩色光束穿过透视网格，衬托中央内容卡片。",
    "evidence": [
      "featured/warp.tsx",
      "featured/featured-source.zip!/build/src/vault/main.tsx",
      "featured/featured-source.zip!/build/src/vault/main.tsx"
    ]
  },
  {
    "id": "magicui:orbit",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "双层轨道环绕（原组件参考）",
    "reason": "原OrbitingCircles双环+宿主字符图标与V核心，图标不是品牌原件；保留轨道机制。",
    "deliveredScope": "内外轨道以不同方向和速度持续环绕。",
    "evidence": [
      "featured/orbit.tsx",
      "featured/featured-source.zip!/build/src/vault/main.tsx",
      "featured/featured-source.zip!/build/src/vault/main.tsx"
    ]
  },
  {
    "id": "magicui:neon-gradient-card",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "霓虹渐变边缘卡片（原组件参考）",
    "reason": "原渐变边框卡+标题，resize测量；不提供导航或业务操作。",
    "deliveredScope": "检查两个背景动画节点computed animationName=background-position-spin，间隔1秒background-position变化。",
    "evidence": [
      "batches/magicui-01/neon-gradient-card.tsx",
      "batches/magicui-01/source.zip!/src/demos/neon-gradient-card.tsx",
      "batches/magicui-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:animated-beam",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "流动光束连接图（原组件参考）",
    "reason": "原六路SVG渐变连接+七节点；品牌图标用NodeIcon几何标记替换，非真实平台连接。",
    "deliveredScope": "至少6条SVG路径可见；间隔1秒渐变坐标变化；缩放窗口后曲线重新贴合节点。",
    "evidence": [
      "batches/magicui-01/animated-beam.tsx",
      "batches/magicui-01/source.zip!/src/demos/animated-beam.tsx",
      "batches/magicui-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:glyph-matrix",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "字符矩阵画布（原组件参考）",
    "reason": "原2DCanvas字符阵列；probe/getContext为核心路径，无原生像素本轮不判成功或失败。",
    "deliveredScope": "canvas存在且尺寸非零；间隔1秒截图字符分布变化，鼠标/窗口变化不报错。",
    "evidence": [
      "batches/magicui-01/glyph-matrix.tsx",
      "batches/magicui-01/source.zip!/src/demos/glyph-matrix.tsx",
      "batches/magicui-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:floating-3d-particles",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "漂浮立体粒子场（原组件参考）",
    "reason": "原2DCanvas伪3D粒子，不需WebGL；Get Started是无handler装饰按钮，保背景场景不称落地流程。",
    "deliveredScope": "canvas非空；连续截图粒子位置变化，前景按钮可聚焦。",
    "evidence": [
      "batches/magicui-01/floating-3d-particles.tsx",
      "batches/magicui-01/source.zip!/src/demos/floating-3d-particles.tsx",
      "batches/magicui-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:text-3d-flip",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "立体逐字翻转（原组件参考）",
    "reason": "原分字hover翻面，鼠标事件与spring；是文字动效而非整页。",
    "deliveredScope": "鼠标移入文字，各字出现3D翻面；移出恢复；computed transform非identity。",
    "evidence": [
      "batches/magicui-02/text-3d-flip.tsx",
      "batches/magicui-02/source.zip!/src/demos/text-3d-flip.tsx",
      "batches/magicui-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:morphing-text",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "液态文字变形（原组件参考）",
    "reason": "原RAF双span模糊融合+固定9词；无输入业务，保留动效组件。",
    "deliveredScope": "间隔2秒可见文字变化；两个span的blur/opacity随帧变化。",
    "evidence": [
      "batches/magicui-02/morphing-text.tsx",
      "batches/magicui-02/source.zip!/src/demos/morphing-text.tsx",
      "batches/magicui-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:terminal",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "逐行生成终端（本地状态实验）",
    "reason": "原固定shadcn安装日志逐字/分段动画；Success只是演示文本，不执行安装。",
    "deliveredScope": "打开后命令逐字增加，随后出现多行检查结果；重载可从头播放。",
    "evidence": [
      "batches/magicui-02/terminal.tsx",
      "batches/magicui-02/source.zip!/src/demos/terminal.tsx",
      "batches/magicui-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:border-beam",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "环绕边缘光束卡片（原组件参考）",
    "reason": "原BorderBeam放在静态Login卡；Register/Login无handler且在form外。不能当登录表单流程，保持边框效果参考。",
    "deliveredScope": "computed offset-distance或transform随帧变化；email/password可输入，按钮仅演示不提交。",
    "evidence": [
      "batches/magicui-02/border-beam.tsx",
      "batches/magicui-02/source.zip!/src/demos/border-beam.tsx",
      "batches/magicui-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:sparkles-text",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "星芒闪烁标题（原组件参考）",
    "reason": "原100ms更新星芒参数的文字效果；未测真实像素/动画节奏。",
    "deliveredScope": "多个星芒SVG可见；连续截图位置/opacity/scale变化。",
    "evidence": [
      "batches/magicui-02/sparkles-text.tsx",
      "batches/magicui-02/source.zip!/src/demos/sparkles-text.tsx",
      "batches/magicui-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:kinetic-text",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "逐字响应弹性标题（原组件参考）",
    "reason": "原Nostalgia字重/间距hover效果；真实用途是排版组件。",
    "deliveredScope": "鼠标移入单个字母，对比font-weight、padding-inline与-webkit-text-stroke-width；移出恢复。",
    "evidence": [
      "batches/magicui-03/kinetic-text.tsx",
      "batches/magicui-03/source.zip!/src/demos/kinetic-text.tsx",
      "batches/magicui-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:aurora-text",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "极光流色标题（原组件参考）",
    "reason": "原渐变背景文字，单个h1；不是完整hero页面。",
    "deliveredScope": "实际承载animate-aurora的span computed animationName=aurora；间隔1秒background-position和transform变化。",
    "evidence": [
      "batches/magicui-03/aurora-text.tsx",
      "batches/magicui-03/source.zip!/src/demos/aurora-text.tsx",
      "batches/magicui-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:meteors",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "斜向流星背景（原组件参考）",
    "reason": "原30随机延时流星+标题容器，非动态内容流。",
    "deliveredScope": "等待首轮随机delay后观察30个meteor节点；computed animationName=meteor，间隔1秒transform/opacity变化。",
    "evidence": [
      "batches/magicui-03/meteors.tsx",
      "batches/magicui-03/source.zip!/src/demos/meteors.tsx",
      "batches/magicui-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:line-shadow-text",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "流动线纹阴影字（原组件参考）",
    "reason": "原data-text与伪元素阴影动画；去主题依赖固定black已由demo体现。",
    "deliveredScope": "检查data-text节点::after computed animationName=line-shadow，15s周期，间隔1秒background-position变化。",
    "evidence": [
      "batches/magicui-03/line-shadow-text.tsx",
      "batches/magicui-03/source.zip!/src/demos/line-shadow-text.tsx",
      "batches/magicui-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:interactive-grid-pattern",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "指针感应斜网格（原组件参考）",
    "reason": "原SVG格子hover setHoveredSquare，离开清空；不是自动随机栅格。",
    "deliveredScope": "鼠标移入多个SVG rect，观察目标rect fill/opacity或class变化，离开后恢复。非自动播放。",
    "evidence": [
      "batches/magicui-03/interactive-grid-pattern.tsx",
      "batches/magicui-03/source.zip!/src/demos/interactive-grid-pattern.tsx",
      "batches/magicui-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:flickering-grid",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "闪烁像素网格（原组件参考）",
    "reason": "原2DCanvas方格随机透明度；getContext必要，不能用canvas节点存在当视觉证明。",
    "deliveredScope": "canvas宽高非零，间隔1秒截图像素透明度分布变化。2D canvas，不需WebGL。",
    "evidence": [
      "batches/magicui-03/flickering-grid.tsx",
      "batches/magicui-03/source.zip!/src/demos/flickering-grid.tsx",
      "batches/magicui-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:retro-grid",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "复古透视地网（原组件参考）",
    "reason": "原WebGL渲染与CSS fallback真实存在，含contextlost/restored监听；不能只看WebGL缺失一律判空白。",
    "deliveredScope": "优先WebGL画布；若环境不支持，原组件CSS fallback仍用retro-grid-fallback-scroll动画。检查canvas像素或data-retro-grid-scroll节点transform两帧变化；明确记录走哪条路径。",
    "evidence": [
      "batches/magicui-04/retro-grid.tsx",
      "batches/magicui-04/source.zip!/src/demos/retro-grid.tsx",
      "batches/magicui-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:animated-list",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "逐条通知堆叠（原组件参考）",
    "reason": "原逐项AnimatedList，4通知复制10组共40仅演示，不是40独立来源/业务消息。",
    "deliveredScope": "打开/进入视野后等待3秒，列表可见条目数量增加且新卡opacity/transform有入场过渡。",
    "evidence": [
      "batches/magicui-04/animated-list.tsx",
      "batches/magicui-04/source.zip!/src/demos/animated-list.tsx",
      "batches/magicui-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:particles",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "指针牵引粒子（原组件参考）",
    "reason": "原2DCanvas100粒子与鼠标跟随，context资源/像素未原生复测，不按DOM宣称绘制成功。",
    "deliveredScope": "canvas尺寸非零；间隔1秒像素变化，再移动指针观察粒子位置响应。2D canvas，不需WebGL。",
    "evidence": [
      "batches/magicui-04/particles.tsx",
      "batches/magicui-04/source.zip!/src/demos/particles.tsx",
      "batches/magicui-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:hyper-text",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "解码翻字符标题（原组件参考）",
    "reason": "原hover随机字母并恢复，单句文字效果。",
    "deliveredScope": "hover Hover Me! 文本，短时间textContent出现随机字母并恢复；再次hover能重播。",
    "evidence": [
      "batches/magicui-04/hyper-text.tsx",
      "batches/magicui-04/source.zip!/src/demos/hyper-text.tsx",
      "batches/magicui-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:spinning-text",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "环形旋转文字（原组件参考）",
    "reason": "原环形字母持续旋转，固定文案，不是导航菜单。",
    "deliveredScope": "环形字母可见，外层motion节点computed transform隔1秒不同；文字布局不挤成直线。",
    "evidence": [
      "batches/magicui-04/spinning-text.tsx",
      "batches/magicui-04/source.zip!/src/demos/spinning-text.tsx",
      "batches/magicui-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:light-rays",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "柔光放射背景（原组件参考）",
    "reason": "原Motion光线+静态标题段落，无操作承诺；参考材质背景组件。",
    "deliveredScope": "等待首轮延迟后，检查多条motion光线的transform/opacity两时点变化。",
    "evidence": [
      "batches/magicui-05/light-rays.tsx",
      "batches/magicui-05/source.zip!/src/demos/light-rays.tsx",
      "batches/magicui-05/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "magicui:scroll-based-velocity",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "滚动速度文字带（原组件参考）",
    "reason": "原两行相反方向文字，useScroll速度反馈；预览增加滚动高度，iframe滚动几何本轮未原生复验。",
    "deliveredScope": "在独立预览或详情iframe内部滚动；观察两行translateX持续变化，快速滚动后速度短暂增大。预览适配增加可滚动高度。",
    "evidence": [
      "batches/magicui-05/scroll-based-velocity.tsx",
      "batches/magicui-05/source.zip!/src/demos/scroll-based-velocity.tsx",
      "batches/magicui-05/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "uilayout:drag-drag-items",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "拖拽重排列表",
    "reason": "原Reorder.Group/setItems及专用手柄，列表文案示例不是社交任务执行；Click是原外链，沙箱不承诺真实站点访问。",
    "deliveredScope": "原Reorder.Group/setItems及专用手柄，列表文案示例不是社交任务执行；Click是原外链，沙箱不承诺真实站点访问。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/01/src/demos/drag/drag-items.tsx",
      "ui-full-quality-B2-spatial/archived-source/01/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/01/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:swapy-swapy-handle",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "六块手柄交换布局",
    "reason": "原Swapy hover交换与6块彩色内容；onSwap只日志，DOM交换由引擎执行，不是假装保存布局。",
    "deliveredScope": "原Swapy hover交换与6块彩色内容；onSwap只日志，DOM交换由引擎执行，不是假装保存布局。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/01/src/demos/swapy/swapy-handle.tsx",
      "ui-full-quality-B2-spatial/archived-source/01/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/01/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:scroll-animation-sticky-hero-scroll",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "双层滚动首屏实验",
    "reason": "原200vh布局和两层scale/rotate映射，第二屏4照片已改原创SVG；顶部Scroll Please并非空白，需滚动看完整实验。",
    "deliveredScope": "原200vh布局和两层scale/rotate映射，第二屏4照片已改原创SVG；顶部Scroll Please并非空白，需滚动看完整实验。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/01/src/demos/scroll-animation/sticky-hero-scroll.tsx",
      "ui-full-quality-B2-spatial/archived-source/01/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/01/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:scroll-animation-repeat-scroll",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "重复入视网格实验",
    "reason": "500px提示区后原三列入视动画，原照片换几何SVG。首帧仅Scroll Down不是失败，媒体审美已改变，非原摄影排版。",
    "deliveredScope": "500px提示区后原三列入视动画，原照片换几何SVG。首帧仅Scroll Down不是失败，媒体审美已改变，非原摄影排版。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/01/src/demos/scroll-animation/repeat-scroll.tsx",
      "ui-full-quality-B2-spatial/archived-source/01/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/01/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:mac-genie-effect",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "Dock窗口精灵形变实验",
    "reason": "原6应用示意窗口、html-to-image快照和Canvas逐行形变/打开最小化；不是实际桌面应用。保留实验范围，快照异常路径需修，不声称当前已原生失败。",
    "deliveredScope": "原6应用示意窗口、html-to-image快照和Canvas逐行形变/打开最小化；不是实际桌面应用。保留实验范围，快照异常路径需修，不声称当前已原生失败。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/02/src/demos/mac/genie-effect.tsx",
      "ui-full-quality-B2-spatial/archived-source/02/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/02/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:linear-modal-standalone-version",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "共享布局卡片模态框",
    "reason": "原三卡点击展开、Escape/背景关闭与拖动轮播；图像明确替换原创SVG，未打开的封面不是加载失败。",
    "deliveredScope": "原三卡点击展开、Escape/背景关闭与拖动轮播；图像明确替换原创SVG，未打开的封面不是加载失败。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/02/src/demos/linear-modal/standalone-version.tsx",
      "ui-full-quality-B2-spatial/archived-source/02/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/02/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:image-reveal-image-reveal",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "鼠标跟随图像揭示",
    "reason": "原4行标签mouseenter/move设透明度与弹簧坐标；初态src空且opacity0，鼠标进入才显示原创替代SVG。键盘/触摸无对应原入口，保留指针实验。",
    "deliveredScope": "原4行标签mouseenter/move设透明度与弹簧坐标；初态src空且opacity0，鼠标进入才显示原创替代SVG。键盘/触摸无对应原入口，保留指针实验。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/02/src/demos/image-reveal/image-reveal.tsx",
      "ui-full-quality-B2-spatial/archived-source/02/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/02/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:drawer-nested-vaul-drawer",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "三级嵌套抽屉",
    "reason": "原Vaul Root与两级NestedRoot开关/拖拽；初始关闭正常，文档外链非本站导航服务。",
    "deliveredScope": "原Vaul Root与两级NestedRoot开关/拖拽；初始关闭正常，文档外链非本站导航服务。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/02/src/demos/drawer/nested-vaul-drawer.tsx",
      "ui-full-quality-B2-spatial/archived-source/02/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/02/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:drawer-responsive-header",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "响应式导航抽屉",
    "reason": "原768px breakpoint与受控HeaderDrawer/关闭按钮/导航布局；原链接只是普通a，未实现完整多页面站点。",
    "deliveredScope": "原768px breakpoint与受控HeaderDrawer/关闭按钮/导航布局；原链接只是普通a，未实现完整多页面站点。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/03/src/demos/drawer/responsive-header.tsx",
      "ui-full-quality-B2-spatial/archived-source/03/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/03/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:footers-animated-logo-footer",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "动画标志页脚区块",
    "reason": "原useInView逐字Logo、导航/社交链接和newsletter输入。提交仅FormData+reset，Send注释，成功Toast整个JSX也注释，故不是已订阅或真实接收；保留页面区块。",
    "deliveredScope": "原useInView逐字Logo、导航/社交链接和newsletter输入。提交仅FormData+reset，Send注释，成功Toast整个JSX也注释，故不是已订阅或真实接收；保留页面区块。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/03/src/demos/footers/animated-logo-footer.tsx",
      "ui-full-quality-B2-spatial/archived-source/03/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/03/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:card-product-card4",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "商品收藏卡片",
    "reason": "原爱心isActive切换；Add to cart未绑定，图片已换几何SVG而文字仍Nike Air Max/鞋图alt，不能称原鞋款媒体或电商交易。",
    "deliveredScope": "原爱心isActive切换；Add to cart未绑定，图片已换几何SVG而文字仍Nike Air Max/鞋图alt，不能称原鞋款媒体或电商交易。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/03/src/demos/card/product-card4.tsx",
      "ui-full-quality-B2-spatial/archived-source/03/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/03/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "uilayout:color-picker-raws-color-picker",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "HSV与HEX取色组件",
    "reason": "原HSV/HEX转换、面板鼠标选择与输入状态有效；剪贴板回执原未await的最小修补已独立准备，保留取色组件不因可选能力降级。",
    "deliveredScope": "原HSV/HEX转换、面板鼠标选择与输入状态有效；剪贴板回执原未await的最小修补已独立准备，保留取色组件不因可选能力降级。",
    "evidence": [
      "ui-full-quality-B2-spatial/archived-source/03/src/demos/color-picker/raws-color-picker.tsx",
      "ui-full-quality-B2-spatial/archived-source/03/src/main.tsx",
      "ui-full-quality-B2-spatial/archived-source/03/ADAPTATION.md"
    ],
    "reviewBasis": "实际demo/宿主源码范围核查，未做本轮DOM或native"
  },
  {
    "id": "cult:agent-suggest-card-stack",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "Agent建议卡堆SVG展示",
    "reason": "完整静态视觉有参考价值；Apply不是可操作按钮，不称建议执行流程。",
    "deliveredScope": "原3条建议/进度/成功混合错误状态与Apply字样全为SVG绘制，没有提交handler。",
    "evidence": "/tmp/ui-cult-adapt/src/main.tsx; /tmp/ui-cult-adapt/src/registry/default/example/agent-suggest-card-stack-demo.tsx; /tmp/ui-cult-adapt/src/registry/default/ui/agent-suggest-card-stack.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-01/ADAPTATION.md"
  },
  {
    "id": "cult:analytics-chart",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "多数据集分析曲线组件",
    "reason": "保留原图表组件，数据为fixture而非真实分析服务；历史只抓默认Clicks未测tab。",
    "deliveredScope": "原示例ecommerce等tab切换数据与标题，原图hover索引/tooltip/入场动画。",
    "evidence": "/tmp/ui-cult-adapt/src3/main.tsx; /tmp/ui-cult-adapt/src3/registry/default/example/analytics-chart-demo.tsx; /tmp/ui-cult-adapt/src3/registry/default/ui/analytics-chart.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-03/ADAPTATION.md"
  },
  {
    "id": "cult:collab-toolbar",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "协作工具栏视觉组件",
    "reason": "工具栏设计可保，但不是协同编辑器；建议显著注明图标仅展示，不能把点击无动作当协作完成。",
    "deliveredScope": "原图标按钮hover与头像排布；CollabToolbarIcon无onClick；头像换本地几何SVG。",
    "evidence": "/tmp/ui-cult-adapt/src2/main.tsx; /tmp/ui-cult-adapt/src2/registry/default/example/collab-toolbar-demo.tsx; /tmp/ui-cult-adapt/src2/registry/default/ui/collab-toolbar.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-02/ADAPTATION.md"
  },
  {
    "id": "cult:dynamic-island",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "动态岛形态切换实验",
    "reason": "真实形态实验可保，无账户功能；历史loading静帧不代表cycle失败，原生转场待验。",
    "deliveredScope": "原reducer与cycleBlobStates多阶段尺寸/内容变换；medium的Login/Join按钮无handler。",
    "evidence": "/tmp/ui-cult-adapt/src2/main.tsx; /tmp/ui-cult-adapt/src2/registry/default/example/dynamic-island-demo.tsx; /tmp/ui-cult-adapt/src2/registry/default/ui/dynamic-island.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-02/ADAPTATION.md"
  },
  {
    "id": "cult:expandable-screen",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "共享布局展开表单",
    "reason": "展开表单组件完整，不是waitlist服务；原trigger是div与关闭动画/焦点质量尚待真浏览器核查。",
    "deliveredScope": "原点击展开/close、姓名邮箱公司规模与留言表单，host捕获submit并回显不发送。",
    "evidence": "/tmp/ui-cult-adapt/src3/main.tsx; /tmp/ui-cult-adapt/src3/registry/default/example/expandable-screen-demo.tsx; /tmp/ui-cult-adapt/src3/registry/default/ui/expandable-screen.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-03/ADAPTATION.md"
  },
  {
    "id": "cult:family-drawer",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "多视图设置抽屉",
    "reason": "准确披露字段临时不持久化，原视图导航可保，不因无保存服务降级。",
    "deliveredScope": "host仅CustomViewsExample：default/settings/profile/about，Save/Update setView(default)；非同文件其它上传或删除账户demo。",
    "evidence": "ui-cult-forms/src/main.tsx; ui-cult-forms/src/registry/default/example/family-drawer-demo.tsx; ui-cult-forms/src/registry/default/ui/family-drawer.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-forms-01/README.md"
  },
  {
    "id": "cult:fluted-glass",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "长虹玻璃材质参数台",
    "reason": "保留真实材质实验，替代图明确；Grok仅默认静态capture，不等于所有参数/GPU接受。",
    "deliveredScope": "原FlutedGlass/Paper shader、预设与参数controls；5张本地原创SVG替远程素材，remote URL输入禁用；无GL显式notice。",
    "evidence": "ui-cult-glass-adapt/src/main.tsx; ui-cult-glass-adapt/src/registry/default/example/fluted-glass-demo.tsx; ui-cult-glass-adapt/src/registry/default/ui/fluted-glass.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-glass-01/README.md"
  },
  {
    "id": "cult:hero-color-panel",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "彩色面板Shader首屏组",
    "reason": "完整首屏组件组而非完整应用，营销文案/徽章原样不代表产品能力；无nativeGPU不单独降级。",
    "deliveredScope": "原Default/ConfiguredViaProps/组合API首屏展示、Paper ColorPanels与CTA；CTA本地提示不导航。",
    "evidence": "ui-gpu-heros-local/main.tsx; ui-gpu-heros-local/src/color-panels.tsx; ui-gpu-heros-local/src/hero-color-panel.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/gpu-heros-01/color-panels/README.md"
  },
  {
    "id": "cult:hero-heatmap",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "热力轮廓Shader首屏组",
    "reason": "2026-11-10 线上未改动预览补拍（hash 仅映射资格，非视觉验收）：首屏文案可见，但预期 WebGL2 热力图形区域为空白，未见明确失败提示。核心主视觉不可用，参考价值降低。按既有 review 机制可逆移出默认精选并留在待复核，源码与条目保留。不把空白 WebGL 区写成已证实的设备或引擎损坏，也不把它当作已修好。",
    "deliveredScope": "原3组Demo、原Cult/diamond矢量、原图像预处理及Paper shader，CTA仅说明。",
    "evidence": "ui-cult-image-heroes-local/main.tsx; ui-cult-image-heroes-local/src/hero-heatmap-demo.tsx; ui-cult-image-heroes-local/src/hero-heatmap.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-image-heroes-01/heatmap/README.md"
  },
  {
    "id": "cult:intro-disclosure",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "逐步介绍披露弹层",
    "reason": "完整本地导览组件可保，不是页面几何锚点tour；本地SVG替截图已明示。",
    "deliveredScope": "原desktop/mobile步骤tab/前后/完成/跳过/重开，存储改模块memory；路由被阻止。",
    "evidence": "ui-cult-next/src/main.tsx; ui-cult-next/src/registry/default/example/intro-disclosure-demo.tsx; ui-cult-next/src/registry/default/ui/intro-disclosure.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-next-01/README.md"
  },
  {
    "id": "cult:marketing-feature-code",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "网络策略营销代码区块",
    "reason": "静态section可保，非代码执行/安全产品；剪贴板不支持时缺可见错误属局部体验待改善。",
    "deliveredScope": "原标题图解/代码样例；Copy调用navigator.clipboard，失败只重置copied不提示。",
    "evidence": "/tmp/ui-cult-adapt/src/main.tsx; /tmp/ui-cult-adapt/src/registry/default/example/marketing-feature-code-demo.tsx; /tmp/ui-cult-adapt/src/registry/default/ui/marketing-feature-code.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-01/ADAPTATION.md"
  },
  {
    "id": "cult:morph-surface",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "形变反馈输入面板",
    "reason": "占位文字明确不传消息，成功是本地状态演示；保形变输入组件，建议成功文案仍显式本地。",
    "deliveredScope": "host只一个原MorphSurface非多demo；输入/展开/关闭，未传onSubmit时直接原onSuccess。",
    "evidence": "/tmp/ui-cult-adapt/src/main.tsx; /tmp/ui-cult-adapt/src/main.tsx; /tmp/ui-cult-adapt/src/registry/default/ui/morph-surface.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-01/ADAPTATION.md"
  },
  {
    "id": "cult:onboarding",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "三步本地产品引导",
    "reason": "实际步骤组件完整，插画为本地几何替代已说明，不称完成项目配置。",
    "deliveredScope": "原功能tab、角色/目标选择、Tips，完成setOpen(false)，无账户/路由。",
    "evidence": "ui-cult-next/src/main.tsx; ui-cult-next/src/registry/default/example/onboarding-demo.tsx; ui-cult-next/src/registry/default/ui/onboarding.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-next-01/README.md"
  },
  {
    "id": "cult:prompt-library",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "本地提示词检索创建",
    "reason": "选择文本有真实本地回传，保留组件；不声称已复制或发送模型。",
    "deliveredScope": "原PromptLibrary状态列表/搜索/Create，onSelect展示lastSelected；剪贴板分支明确移除。",
    "evidence": "ui-cult-next/src/main.tsx; ui-cult-next/src/registry/default/example/prompt-library-demo.tsx; ui-cult-next/src/registry/default/ui/prompt-library.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-next-01/README.md"
  },
  {
    "id": "cult:security-checkpoint",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "安全检查点装饰插画",
    "reason": "原静态插画有独立用途，ADAPTATION与Grok明确非挑战/审批，不要求伪造安全服务。",
    "deliveredScope": "原安全卡片/尺寸测量/视觉图形，无CAPTCHA验证逻辑。",
    "evidence": "/tmp/ui-cult-adapt/src/main.tsx; /tmp/ui-cult-adapt/src/registry/default/example/security-checkpoint-demo.tsx; /tmp/ui-cult-adapt/src/registry/default/ui/security-checkpoint.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-01/ADAPTATION.md"
  },
  {
    "id": "cult:three-d-carousel",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "三维图片轮播与放大",
    "reason": "原交互结构保留，素材风格变化已披露；历史默认帧未测放大，不能称视觉全验。",
    "deliveredScope": "原旋转/选中activeImg和overlay关闭，远程照片换本地SVG几何图。",
    "evidence": "/tmp/ui-cult-adapt/src2/main.tsx; /tmp/ui-cult-adapt/src2/registry/default/example/three-d-carousel-demo.tsx; /tmp/ui-cult-adapt/src2/registry/default/ui/three-d-carousel.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-02/ADAPTATION.md"
  },
  {
    "id": "cult:feature-carousel",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "四步骤特性轮播组合",
    "reason": "保原组合组件；Grok卡片低部超iframe提示裁切，优先真实视口复核，不因无真实产品输出删项。",
    "deliveredScope": "原FeatureCarousel图层/切换/样式，6图片槽绑定5本地矢量作品，不是原产品截图。",
    "evidence": "ui-cult-carousel-adapt/src/main.tsx; ui-cult-carousel-adapt/src/Demo.tsx; ui-cult-carousel-adapt/src/ui/feature-carousel.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-carousel-01/README.md"
  },
  {
    "id": "cult:tabs-illustration-vercel",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "Text/Image/Audio生成态选项卡",
    "reason": "保生成态组件非真实生成；catalog旧“源码已归档”说明滞后，应改实际本地tab范围。",
    "deliveredScope": "原activeTab/panelKey/progress、逐字文本及媒体状态插画，切换触发本地脚本。",
    "evidence": "/tmp/ui-cult-adapt/src3/main.tsx; /tmp/ui-cult-adapt/src3/registry/default/example/tabs-illustration-vercel-demo.tsx; /tmp/ui-cult-adapt/src3/registry/default/ui/tabs-illustration-vercel.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-03/ADAPTATION.md"
  },
  {
    "id": "cult:fluid-ai-workloads",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "工作负载流体SVG插画",
    "reason": "2026-11-10 线上未改动预览补拍（hash 仅映射资格，非视觉验收）：连接插画可见，但较大内容卡为空白灰占位，工作负载细节未显示。示意主体不完整，参考价值降低。按既有 review 机制可逆移出默认精选并留在待复核，源码与条目保留。不据此宣称组件已损坏，也不把空白示意当作已修好。",
    "deliveredScope": "原400×200 SVG曲线/层级/标记，示例仅传尺寸，无任务执行handler。",
    "evidence": "ui-cult-static-local/main.template.tsx; ui-cult-static-local/src/fluid-ai-workloads-demo.tsx; ui-cult-static-local/src/fluid-ai-workloads.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-static-01/fluid-ai-workloads/README.md"
  },
  {
    "id": "cult:illustration-fluid-rendering",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "流体渲染SVG插画",
    "reason": "2026-11-10 线上未改动预览补拍（hash 仅映射资格，非视觉验收）：连接插画可见，但主内容盒呈空白灰占位，预期标签未显示。示意主体不完整，参考价值降低。按既有 review 机制可逆移出默认精选并留在待复核，源码与条目保留。不据此宣称组件已损坏，也不把空白示意当作已修好。",
    "deliveredScope": "原完整SVG图形/滤镜/Shopify等装饰标记，wrapper只挂原FluidRendering。",
    "evidence": "ui-cult-static-next-local/main.template.tsx; ui-cult-static-next-local/src/illustration-fluid-rendering-demo.tsx; ui-cult-static-next-local/src/illustration-fluid-rendering.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-static-02/illustration-fluid-rendering/README.md"
  },
  {
    "id": "cult:hero-liquid-metal",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "液态金属Shader首屏组",
    "reason": "2026-11-10 线上未改动预览补拍（hash 仅映射资格，非视觉验收）：首屏文案与 CTA 可见，但预期 WebGL2 液态金属图形区域为空白，未见明确失败提示。核心主视觉不可用，参考价值降低。按既有 review 机制可逆移出默认精选并留在待复核，源码与条目保留。不把空白 WebGL 区写成已证实的设备或引擎损坏，也不把它当作已修好。",
    "deliveredScope": "原3组Demo/图像轮廓预处理/Paper着色器、原SVG资产与静态CTA。",
    "evidence": "ui-cult-image-heroes-local/main.tsx; ui-cult-image-heroes-local/src/hero-liquid-metal-demo.tsx; ui-cult-image-heroes-local/src/hero-liquid-metal.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-image-heroes-01/liquid-metal/README.md"
  },
  {
    "id": "cult:illustration-card-grid",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "三卡Gateway营销图文组件",
    "reason": "metadata明确营销示例，静态图文有效，不应因为非服务而降级。",
    "deliveredScope": "原One API key/failovers/list price三文案与Gateway子SVG，无API/计费动作。",
    "evidence": "ui-cult-static-next-local/main.template.tsx; ui-cult-static-next-local/src/illustration-card-grid-demo.tsx; ui-cult-static-next-local/src/illustration-card-grid.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-static-02/illustration-card-grid/README.md"
  },
  {
    "id": "cult:apple-keyboard",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "键盘造型与按压样式",
    "reason": "范围已明确不模拟输入，保造型组件；不作为可输入虚拟键盘推荐。",
    "deliveredScope": "原完整键帽/Tabler图标、CSS active按压，Key/TouchID没有文字输入或生物识别handler。",
    "evidence": "ui-cult-static-local/main.template.tsx; ui-cult-static-local/src/apple-keyboard-demo.tsx; ui-cult-static-local/src/apple-keyboard.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-static-01/apple-keyboard/README.md"
  },
  {
    "id": "cult:illustration-graph",
    "recommendation": "review",
    "layer": "component",
    "scopeLabel": "图结构SVG插画",
    "reason": "2026-11-10 线上未改动预览补拍（hash 仅映射资格，非视觉验收）：插画仅见中央蓝线，预期坐标轴、标签与数值均未显示。示意主体不完整，参考价值降低。按既有 review 机制可逆移出默认精选并留在待复核，源码与条目保留。不据此宣称组件已损坏，也不把缺失图形当作已修好。",
    "deliveredScope": "原节点/线条/filter的SVG与默认wrapper，不提供拖动或图数据编辑。",
    "evidence": "ui-cult-static-local/main.template.tsx; ui-cult-static-local/src/illustration-graph-demo.tsx; ui-cult-static-local/src/illustration-graph.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-static-01/illustration-graph/README.md"
  },
  {
    "id": "cult:circuit-board",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "电路技术栈营销插画",
    "reason": "保原section；catalog归档描述应更新为可看静态图与禁导航范围，不称真实技术检测。",
    "deliveredScope": "原Circuit SVG与React/Turbo/SWC介绍卡；外链由host阻止并显示status。",
    "evidence": "/tmp/ui-cult-adapt/src3/main.tsx; /tmp/ui-cult-adapt/src3/registry/default/example/circuit-board-demo.tsx; /tmp/ui-cult-adapt/src3/registry/default/ui/circuit-board.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/cult-direct-03/ADAPTATION.md"
  },
  {
    "id": "uilayout:liquid-glass-system",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "半透明展开卡组件",
    "reason": "保留原材质与展开组件；不是全套玻璃系统或运行通知服务，替代资源在页脚明确。",
    "deliveredScope": "原LiquidGlassCard过滤/blur/边框和410×90→410×335点击展开；draggable=false；宿主原创研究通知/背景/轨道SVG，不是原照片或实际任务结果。",
    "evidence": "ui-layout-final-audit/build/liquid-glass-system.tsx; ui-layout-final-audit/source/components/ui/liquid-glass.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/uilayout-direct-01/liquid-glass-system/ADAPTATION.md"
  },
  {
    "id": "uilayout:tree-code-viewer",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "文件树与代码高亮组件",
    "reason": "真实本地浏览组件可保，不是文件系统或IDE；代码片段内Sign in只是显示代码，不当可运行页面。",
    "deliveredScope": "原TreeProvider单选/目录展开与selectedFile联动，固定本地源码经Shiki高亮；copy受沙箱约束回退选择文本。",
    "evidence": "ui-layout-final-audit/build/tree-code-viewer.tsx; ui-layout-final-audit/build/tree-demo.tsx; ui-layout-final-audit/source/components/ui/tree-view-code.tsx; ui-layout-final-audit/source/components/ui/tree.tsx; ui-layout-final-audit/source/lib/shiki-highlighter.ts; ui-layout-final-audit/source/components/website/code-components/copy-button.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/uilayout-direct-01/tree-code-viewer/ADAPTATION.md"
  },
  {
    "id": "uilayout:gallery-modal-slider",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "图片墙与展开拖选组件",
    "reason": "原布局交互保留，媒体风格变化已明确；Grok只见默认网格，不能当拖动/模态视觉验收。",
    "deliveredScope": "原3列前8张图墙、共享layout展开、纵向缩略条拖选/newItem切换；原远程照片替原创SVG，关闭/Escape及焦点回返适配。",
    "evidence": "ui-uilayout-gallery/preview/src/main.tsx; ui-uilayout-gallery/preview/src/gallery.tsx; ui-uilayout-gallery/preview/src/fixtures.ts; ui-runtime-health-integration/apps/atlas-sample/batches/uilayout-gallery-01/ADAPTATION.md"
  },
  {
    "id": "uilayout:trading-price-flow",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "价格与涨跌数字动效",
    "reason": "只数值变动展示，不是交易/行情/账户；已明确固定fixture，组件完整无需金融服务。",
    "deliveredScope": "原三组numbers=[124.23,41.75,2125.95]及diffs循环，Shuffle本地递增index；NumberFlow USD/百分比、红绿pill与箭头旋转。",
    "evidence": "ui-trading-local/main.tsx; ui-trading-local/Trading.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/trading-01/price-flow/README.md"
  },
  {
    "id": "uilayout:attachment-composer",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "本地附件与文本输入组件",
    "reason": "本地真实文件输入而非预置假附件；页面明确nothing sent，保留附件准备组件，不叫聊天发送或上传完成流程。",
    "deliveredScope": "原FileUploader/Dropzone/缩略图/移除+文本input；JPEG/PNG最多4个各1MB，签名字节检查、原File对象Blob URL，解码错误移除。没有发送按钮或远程上传。",
    "evidence": "ui-uilayout-attachment-adapt/src/main.tsx; ui-uilayout-attachment-adapt/src/Scene.tsx; ui-uilayout-attachment-adapt/src/file-upload.tsx; ui-uilayout-attachment-adapt/src/local-files.ts; ui-runtime-health-integration/apps/atlas-sample/batches/uilayout-attachment-01/README.md"
  },
  {
    "id": "uilayout:terminal-intro-sequence",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "终端启动序列实验",
    "reason": "可见中文明确本地模拟日志，原序列与进度展示有用，不因没有终端服务降级。",
    "deliveredScope": "原SEQUENCE的divider/三组3000msbar/固定日志/typewriter，宿主停止、重启和完成回执；没有命令执行/Agent启动。",
    "evidence": "ui-uilayout-terminal-adapt/src/main.tsx; ui-uilayout-terminal-adapt/src/terminal-intro-sequence.tsx; ui-uilayout-terminal-adapt/src/shimmer-loader.tsx; ui-uilayout-terminal-adapt/src/typing-writter.tsx; ui-runtime-health-integration/apps/atlas-sample/batches/uilayout-terminal-01/README.md"
  },
  {
    "id": "motioncore:plasma-grid",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原版plasma-grid视觉场景",
    "reason": "原全屏GLSL噪声网格与时间uniform，不是数据看板；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "deliveredScope": "原全屏GLSL噪声网格与时间uniform，不是数据看板；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "evidence": [
      "ui-motioncore-gpu-local/src/components/plasma-grid/PlasmaGridScene.svelte",
      "ui-motioncore-gpu-local/src/components/plasma-grid/PlasmaGrid.svelte",
      "ui-motioncore-gpu-local/main.js",
      "ui-motioncore-gpu-local/manifest.json"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "motioncore:god-rays",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原版god-rays视觉场景",
    "reason": "原光束/粒噪shader时间场景，不是现实光线测量；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "deliveredScope": "原光束/粒噪shader时间场景，不是现实光线测量；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "evidence": [
      "ui-motioncore-gpu-local/src/components/god-rays/GodRaysScene.svelte",
      "ui-motioncore-gpu-local/src/components/god-rays/GodRays.svelte",
      "ui-motioncore-gpu-local/main.js",
      "ui-motioncore-gpu-local/manifest.json"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "motioncore:lava-lamp",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原版lava-lamp视觉场景",
    "reason": "原metaball融合与Fresnel材质的GPU视觉场景；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "deliveredScope": "原metaball融合与Fresnel材质的GPU视觉场景；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "evidence": [
      "ui-motioncore-gpu-local/src/components/lava-lamp/LavaLampScene.svelte",
      "ui-motioncore-gpu-local/src/components/lava-lamp/LavaLamp.svelte",
      "ui-motioncore-gpu-local/main.js",
      "ui-motioncore-gpu-local/manifest.json"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "motioncore:liquid-metal",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原版liquid-metal视觉场景",
    "reason": "原液态金属波动shader与颜色/速度uniform；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "deliveredScope": "原液态金属波动shader与颜色/速度uniform；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "evidence": [
      "ui-motioncore-gpu-local/src/components/liquid-metal/LiquidMetalScene.svelte",
      "ui-motioncore-gpu-local/src/components/liquid-metal/LiquidMetal.svelte",
      "ui-motioncore-gpu-local/main.js",
      "ui-motioncore-gpu-local/manifest.json"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "motioncore:fluid-simulation",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原版fluid-simulation视觉场景",
    "reason": "原指针splat、双缓冲RenderTarget速度/压力迭代流体，真实依赖GPU及浮点纹理能力；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "deliveredScope": "原指针splat、双缓冲RenderTarget速度/压力迭代流体，真实依赖GPU及浮点纹理能力；官方Demo仅默认props，无可见调参面板；宿主Pause/Restart为新增生命周期控件，unsupported显示错误不替假效果。原生shader编译/像素未验，旧GL桩只能说明状态和资源路径。",
    "evidence": [
      "ui-motioncore-gpu-local/src/components/fluid-simulation/FluidSimulationScene.svelte",
      "ui-motioncore-gpu-local/src/components/fluid-simulation/FluidSimulation.svelte",
      "ui-motioncore-gpu-local/main.js",
      "ui-motioncore-gpu-local/manifest.json"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "motioncore:glitter-cloth",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "闪光粒子布料实验",
    "reason": "原GlitterCloth粒子/形变shader，默认参数与宿主Pause/Restart；不是实际布料求解产品，GL不可用有失败说明，未把mockGL当真实渲染。",
    "deliveredScope": "原GlitterCloth粒子/形变shader，默认参数与宿主Pause/Restart；不是实际布料求解产品，GL不可用有失败说明，未把mockGL当真实渲染。",
    "evidence": [
      "ui-motioncore-glitter-local/src/components/glitter-cloth/GlitterClothScene.svelte",
      "ui-motioncore-glitter-local/main.js"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "motioncore:rubiks-cube",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "三维层旋转魔方实验",
    "reason": "原27块OGL几何、9块层转动commit与Orbit；本地数学/状态逻辑，不是CSS代绘。上下文失败明确停止，真实GPU/指针像素仍未验。",
    "deliveredScope": "原27块OGL几何、9块层转动commit与Orbit；本地数学/状态逻辑，不是CSS代绘。上下文失败明确停止，真实GPU/指针像素仍未验。",
    "evidence": [
      "ui-motion-cube-local/src/Scene.svelte",
      "ui-motion-cube-local/build.mjs"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "motioncore:underlay-navigation",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "底层展开导航组件",
    "reason": "原UnderlayNavigation布局与GSAP动画，children为明确原创文字Field Notes；href均本地#示意，不称原照片Demo或可用多路由网站。",
    "deliveredScope": "原UnderlayNavigation布局与GSAP动画，children为明确原创文字Field Notes；href均本地#示意，不称原照片Demo或可用多路由网站。",
    "evidence": [
      "ui-underlay-navigation-local/src/App.svelte",
      "ui-underlay-navigation-local/src/components/underlay-navigation/UnderlayNavigation.svelte"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:radial-toolbar",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "径向工具选择",
    "reason": "原开合/hover/active工具状态；选中只改变原工具标记，不操作实际编辑画布，保留本地组件展示。",
    "deliveredScope": "原开合/hover/active工具状态；选中只改变原工具标记，不操作实际编辑画布，保留本地组件展示。",
    "evidence": [
      "ui-aicanvas-adapt/build/radial-toolbar.tsx",
      "ui-aicanvas-adapt/upstream/components-workspace/radial-toolbar/index.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:task-cards",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可拨动任务卡堆",
    "reason": "原四任务order轮换/拖拽离场与预置进度计数；不标记真实任务完成，保留本地组件展示。",
    "deliveredScope": "原四任务order轮换/拖拽离场与预置进度计数；不标记真实任务完成，保留本地组件展示。",
    "evidence": [
      "ui-aicanvas-adapt/build/task-cards.tsx",
      "ui-aicanvas-adapt/upstream/components-workspace/task-cards/index.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:slide-deck",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "层叠幻灯卡片",
    "reason": "原固定SLIDES、左右拖动/页点切换与过渡；不是幻灯编辑或发布工具，保留本地组件展示。",
    "deliveredScope": "原固定SLIDES、左右拖动/页点切换与过渡；不是幻灯编辑或发布工具，保留本地组件展示。",
    "evidence": [
      "ui-aicanvas-adapt/build/slide-deck.tsx",
      "ui-aicanvas-adapt/upstream/components-workspace/slide-deck/index.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:flip-calendar",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "数字翻页日历材质",
    "reason": "原1到31循环与上下拖动翻片；不代表真实年月日/排程，也不连日历服务，保留本地组件展示。",
    "deliveredScope": "原1到31循环与上下拖动翻片；不代表真实年月日/排程，也不连日历服务，保留本地组件展示。",
    "evidence": [
      "ui-aicanvas-adapt/build/flip-calendar.tsx",
      "ui-aicanvas-adapt/upstream/components-workspace/flip-calendar/index.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:paper-wall",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "纸张渐变卡片展开",
    "reason": "原五张Sunset/Ocean等渐变色卡的堆叠/扇展、hover抬升/点击选择放大；原件本就非摄影，不虚构照片缺失。不是实际媒体管理或笔记持久化。",
    "deliveredScope": "原五张Sunset/Ocean等渐变色卡的堆叠/扇展、hover抬升/点击选择放大；原件本就非摄影，不虚构照片缺失。不是实际媒体管理或笔记持久化。",
    "evidence": [
      "ui-aicanvas-next/build/polaroid-stack.tsx",
      "ui-aicanvas-next/build/polaroid-stack-component.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:emotion-visualization",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "情绪球罐物理示意",
    "reason": "原Matter圆形emoji/罐壁及按钮交互，宿主Stop/Restart；只是视觉状态隐喻，不采集/分析用户心理或情绪。",
    "deliveredScope": "原Matter圆形emoji/罐壁及按钮交互，宿主Stop/Restart；只是视觉状态隐喻，不采集/分析用户心理或情绪。",
    "evidence": [
      "ui-aicanvas-next/build/jar-of-emotions.tsx",
      "ui-aicanvas-next/build/jar-of-emotions-component.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:charging-widget",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "双波充电状态演示",
    "reason": "原双SVG波与0→78动画/暂停循环，非真实电池API；reduced静态与宿主重播，完成百分比只预置示例。",
    "deliveredScope": "原双SVG波与0→78动画/暂停循环，非真实电池API；reduced静态与宿主重播，完成百分比只预置示例。",
    "evidence": [
      "ui-charging-widget-local/main.tsx",
      "ui-charging-widget-local/src/ChargingWidget.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:crypto-swap",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "本地兑换流程状态组件",
    "reason": "原输入/币种互换/滑点和计时success动画，随机演示行情/固定余额；宿主明显标模拟且不连钱包，不把success当交易成功。",
    "deliveredScope": "原输入/币种互换/滑点和计时success动画，随机演示行情/固定余额；宿主明显标模拟且不连钱包，不把success当交易成功。",
    "evidence": [
      "ui-crypto-swap-local/src/main.tsx",
      "ui-crypto-swap-local/src/Component.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:curious-ai",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "有机角色指针反馈",
    "reason": "原Three Icosahedron+GLSL与眼睛/指针感应；不是有真实智能的Agent。unsupported隐藏角色眼睛并明确无WebGL，非GPU替身画面。",
    "deliveredScope": "原Three Icosahedron+GLSL与眼睛/指针感应；不是有真实智能的Agent。unsupported隐藏角色眼睛并明确无WebGL，非GPU替身画面。",
    "evidence": [
      "ui-curious-adapt/main.tsx",
      "ui-curious-adapt/src/Curious.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "aicanvas:runway-loader",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "跑道起飞等待动画",
    "reason": "原飞机滑行/起飞/重置时序与主动播放停止；初始暂停有说明。纯计时状态演示，不代表实际任务进度。",
    "deliveredScope": "原飞机滑行/起飞/重置时序与主动播放停止；初始暂停有说明。纯计时状态演示，不代表实际任务进度。",
    "evidence": [
      "ui-runway-next/build/main.tsx",
      "ui-runway-next/build/component.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "reactflow:auto-layout",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "自动关系图布局",
    "reason": "原Dagre TB/LR位置更新、连线/marker与fitView；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "deliveredScope": "原Dagre TB/LR位置更新、连线/marker与fitView；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "evidence": [
      "ui-xyflow-adapt/build/auto-layout.tsx",
      "ui-xyflow-adapt/build/Layouting/index.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "reactflow:grow-nodes",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "拖线生长节点",
    "reason": "原onConnectEnd检查空白pane，screenToFlowPosition后添加节点与边；当前实现仅clientX/Y分支，不承诺移动端触摸全覆盖；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "deliveredScope": "原onConnectEnd检查空白pane，screenToFlowPosition后添加节点与边；当前实现仅clientX/Y分支，不承诺移动端触摸全覆盖；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "evidence": [
      "ui-xyflow-adapt/build/grow-nodes.tsx",
      "ui-xyflow-adapt/build/AddNodeOnEdgeDrop/index.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "reactflow:nested-groups",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "嵌套图节点分组",
    "reason": "原父节点移动、隐藏/恢复子节点、重置/换色；toObject只console日志不是导出；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "deliveredScope": "原父节点移动、隐藏/恢复子节点、重置/换色；toObject只console日志不是导出；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "evidence": [
      "ui-xyflow-adapt/build/nested-groups.tsx",
      "ui-xyflow-adapt/build/Subflow/index.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "reactflow:floating-network",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "边界浮动连线",
    "reason": "原节点位置与边界交点计算/拖动关系图，不是远程网络监控；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "deliveredScope": "原节点位置与边界交点计算/拖动关系图，不是远程网络监控；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "evidence": [
      "ui-xyflow-adapt/build/floating-network.tsx",
      "ui-xyflow-adapt/build/FloatingEdges/index.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "reactflow:text-pipeline",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "本地文本变换图",
    "reason": "原updateNodeData/useNodesData依赖传递，输入接uppercase和结果；真实本地字符串变换，不执行任意工作流或Agent；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "deliveredScope": "原updateNodeData/useNodesData依赖传递，输入接uppercase和结果；真实本地字符串变换，不执行任意工作流或Agent；原React Flow示例组件，保留本地交互，不称完整后台应用。",
    "evidence": [
      "ui-xyflow-adapt/build/text-pipeline.tsx",
      "ui-xyflow-adapt/build/UseNodesData/index.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "spatialboard:custom-nodes",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "数字乘法数据流画布",
    "reason": "原6×4 Number→Multiply→Gauge传递与按钮；usePersistentBoard适配为内存，BoardShell明确Local session only，不暗示已保存。",
    "deliveredScope": "原6×4 Number→Multiply→Gauge传递与按钮；usePersistentBoard适配为内存，BoardShell明确Local session only，不暗示已保存。",
    "evidence": [
      "ui-spatial-adapt/build/custom/App.tsx",
      "ui-spatial-adapt/build/custom/usePersistentBoard.ts",
      "ui-spatial-adapt/build/custom/BoardShell.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "spatialboard:whiteboard",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘白板工具场景",
    "reason": "原whiteboard exemplar图形/便签/连线与原SpatialBoard工具栏；本地重置和编辑，不是协作服务或真实持久白板。",
    "deliveredScope": "原whiteboard exemplar图形/便签/连线与原SpatialBoard工具栏；本地重置和编辑，不是协作服务或真实持久白板。",
    "evidence": [
      "ui-spatial-adapt/build/WhiteboardApp.tsx",
      "ui-spatial-adapt/build/whiteboard-exemplar.ts"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "spatialboard:collab",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "同页双端协作示例",
    "reason": "原两个Y.Doc/awareness及模拟延迟/离线重连；TabBridge.enable已禁用且UI说Same-page sync only，不伪称真实跨用户网络协作。",
    "deliveredScope": "原两个Y.Doc/awareness及模拟延迟/离线重连；TabBridge.enable已禁用且UI说Same-page sync only，不伪称真实跨用户网络协作。",
    "evidence": [
      "ui-spatial-adapt/build/collab/App.tsx",
      "ui-spatial-adapt/build/collab/net/tabBridge.ts",
      "ui-spatial-adapt/build/collab/ui/NetworkBar.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "leko:cara-complete-site",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "五屏视差作品集页面",
    "reason": "原Hero/Projects/About/Contact及五屏Parallax；宿主章节导航，本地项目文字与原SVG装饰，非真实作者在线业务站。",
    "deliveredScope": "原Hero/Projects/About/Contact及五屏Parallax；宿主章节导航，本地项目文字与原SVG装饰，非真实作者在线业务站。",
    "evidence": [
      "ui-cara-local/main.tsx",
      "ui-cara-local/src/components/hero.tsx",
      "ui-cara-local/src/components/projects.tsx"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:book",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "3D书封造型",
    "reason": "保留书封材质与造型，不把封面当完整电子书。",
    "deliveredScope": "原Book条纹/简版/颜色场景，宿主切换示例；没有翻页阅读器。",
    "evidence": [
      "ui-smooth-pair-local/book/src/main.tsx",
      "ui-smooth-pair-local/book/src/Scene.tsx",
      "ui-smooth-pair-local/book/src/Book.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-book-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:dither-chart",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "抖动纹理Canvas图表",
    "reason": "真实图表算法有用；历史Canvas命令/合成RGBA验证不是实际像素验收。",
    "deliveredScope": "原TRAFFIC/Visitors/Signups固定数据、原Bayeralpha与900ms绘图；宿主仅默认line示例。",
    "evidence": [
      "ui-smooth-canvas-local/main-dither-chart.tsx",
      "ui-smooth-canvas-local/src/dither-chart-demo.tsx",
      "ui-smooth-canvas-local/src/dither-chart.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-canvas-01/dither-chart/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:drawing-cursor",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "衰减绘画光标",
    "reason": "保原动效实验，不将旧命令桩说成原生指针光栅成功。",
    "deliveredScope": "原指针轨迹、随时间衰减笔迹与Clear；不是持久画布或文档编辑器。",
    "evidence": [
      "ui-smooth-canvas-local/main-drawing-cursor.tsx",
      "ui-smooth-canvas-local/src/drawing-cursor-demo.tsx",
      "ui-smooth-canvas-local/src/drawing-cursor.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-canvas-01/drawing-cursor/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:interactive-image-selector",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "图片选择与本地移除",
    "reason": "素材替代明确，保选择组件而非真实分享服务；Share通知可进一步写明未发送。",
    "deliveredScope": "5本地原创几何SVG，原多选/移除/重置；Share仅展示所选ID通知。",
    "evidence": [
      "ui-smooth-adapt/src/main.tsx",
      "ui-smooth-adapt/src/demos/interactive-image-selector.tsx",
      "ui-smooth-adapt/src/components/interactive-image-selector/index.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-direct-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:orbital-image-wheel",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "轨道图片选择轮",
    "reason": "保空间选择组件，真实触控与像素未验不单独降级。",
    "deliveredScope": "8原创几何SVG替图片，原rotation/惯性/指针键盘/activate；宿主启停。",
    "evidence": [
      "ui-smooth-atmosphere-adapt/src/main.tsx",
      "ui-smooth-atmosphere-adapt/src/demos/orbital-image-wheel.tsx",
      "ui-smooth-atmosphere-adapt/src/components/orbital-image-wheel/index.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-atmosphere-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:rich-popover",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "文章富链接弹层",
    "reason": "已声明上游文章不代表当前发布消息，保阅读组件非视频播放器。",
    "deliveredScope": "原hover/click富链接标题简介/时段，原GPT5文章fixture；host不打开外站/播放视频。",
    "evidence": [
      "ui-smooth-pair-local/rich-popover/src/main.tsx",
      "ui-smooth-pair-local/rich-popover/src/demo.tsx",
      "ui-smooth-pair-local/rich-popover/src/rich-popover.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-rich-popover-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:scrubber",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "拖动数值调节器",
    "reason": "保交互输入组件，不承诺外部设计软件控制。",
    "deliveredScope": "原Opacity/Scale/Rotation受控状态与pointer/keyboard调值；演示三个数值。",
    "evidence": [
      "ui-smooth-adapt/src/main.tsx",
      "ui-smooth-adapt/src/demos/scrubber.tsx",
      "ui-smooth-adapt/src/components/scrubber/index.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-direct-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:switchboard-card",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "灯阵卡片",
    "reason": "有效环境视觉实验，不是实体设备开关。",
    "deliveredScope": "原随机18×5灯阵和NEXT固定pattern，定时状态变化，未绑定设备按钮；host整体启停。",
    "evidence": [
      "ui-smooth-atmosphere-adapt/src/main.tsx",
      "ui-smooth-atmosphere-adapt/src/demos/switchboard-card.tsx",
      "ui-smooth-atmosphere-adapt/src/components/switchboard-card/index.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-atmosphere-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:vector-editor-toolbar",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "向量工具栏与小画布",
    "reason": "保真实本地编辑示例，原生笔/命中几何待验，不称完整矢量软件。",
    "deliveredScope": "原SVG seed shapes、工具flyout、选中/形状绘制/笔点/样式/Clear；非仅工具按钮图片。",
    "evidence": [
      "ui-smooth-adapt/src/main.tsx",
      "ui-smooth-adapt/src/demos/vector-editor-toolbar.tsx",
      "ui-smooth-adapt/src/components/vector-editor-toolbar/index.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-direct-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:wallet-card",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "钱包卡片材质与隐私",
    "reason": "不是金融账户或付款；此scope已可见明确，保原材质交互。",
    "deliveredScope": "原账户选择/余额逐字遮罩/光泽/成员展开，3虚构账户generic网络和空账户边界。",
    "evidence": [
      "ui-smooth-wallet-local/src/main.tsx",
      "ui-smooth-wallet-local/src/components/wallet-card/index.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-wallet-01/wallet-card/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "cuicui:advanced-bottom-action-menu",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "底部双入口导航",
    "reason": "不是账号密码修改，宿主显式说明，可保动效导航。",
    "deliveredScope": "原Account/Password入口展开、RadixTabs内容/Close，只有本地说明切换。",
    "evidence": [
      "ui-cuicui-pair-local/advanced/src/main.tsx",
      "ui-cuicui-pair-local/advanced/src/Scene.tsx",
      "ui-cuicui-pair-local/advanced/src/Original.tsx",
      "ui-cuicui-pair-local/advanced/src/custom-tabs-content.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/cuicui-advanced-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "cuicui:arc-color-picker",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "弧形色彩调节器",
    "reason": "本地颜色组件完整，不要求设置外部主题。",
    "deliveredScope": "原selectedColor和grainIntensity受控状态，弧形选色与颗粒度调节。",
    "evidence": [
      "ui-cuicui-adapt/src/main.tsx",
      "ui-cuicui-adapt/src/cuicui/application-ui/color-picker/arc-color-picker/arc-color-picker.variant.tsx",
      "ui-cuicui-adapt/src/cuicui/application-ui/color-picker/arc-color-picker/arc-color-picker.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/cuicui-direct-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "cuicui:react-signature",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "本地手写轨迹",
    "reason": "不是法律签署，不保存/下载；页面明确手写demo，保轨迹组件。",
    "deliveredScope": "原uiw Signature路径、Validate切只读/Reset及Clear；导出/复制按钮未挂载。",
    "evidence": [
      "ui-cuicui-adapt/src/main.tsx",
      "ui-cuicui-adapt/src/cuicui/application-ui/signature/react-signature/react-signature.variant.tsx",
      "ui-cuicui-adapt/src/cuicui/application-ui/signature/react-signature/react-signature.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/cuicui-direct-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "cuicui:messaging-like-qna",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "消息气泡FAQ",
    "reason": "不是即时聊天或模型回复；完整本地问答展示可保。",
    "deliveredScope": "原Radix单开Accordion controlled openItem，固定问答气泡与动效。",
    "evidence": [
      "ui-cuicui-adapt/src/main.tsx",
      "ui-cuicui-adapt/src/cuicui/marketing-ui/questions-and-answers/messaging-like-qna/messaging-like-qna.variant.tsx",
      "ui-cuicui-adapt/src/cuicui/marketing-ui/questions-and-answers/messaging-like-qna/messaging-like-qna.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/cuicui-direct-01/README.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "smoothui:chat-template",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "本地脚本聊天模板",
    "reason": "原完整聊天页面范围保留，明确不是模型调用；任意输入固定回复不能当智能服务。",
    "deliveredScope": "原sidebar/thread/composer、切换会话/新会话，固定chat-data回复经tool与streaming阶段。",
    "evidence": [
      "ui-smooth-chat-adapt/src/main.tsx",
      "ui-smooth-chat-adapt/src/templates/chat-template/index.tsx",
      "ui-smooth-chat-adapt/src/templates/chat-template/chat-thread.tsx",
      "ui-smooth-chat-adapt/src/templates/chat-template/chat-data.ts",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-chat-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/smooth-chat-01/runtime.js（直接读生产聊天与移动drawer分支）"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "astryx:canvas-editor",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "本地画布编辑模板",
    "reason": "原编辑面板逻辑丰富可保；不能称上传/导出/真实文档保存，核心素材替代需常驻说明。",
    "deliveredScope": "原layers/selectedID、属性/颜色/文字/缩放/chrome/doc tabs；原照片替原创SVG。文件选择只更新imageName不换图。",
    "evidence": [
      "ui-astryx-recovery/preview/src/entry-canvas-editor.tsx",
      "ui-astryx-recovery/preview/src/canvas-editor.tsx",
      "ui-runtime-health-integration/apps/atlas-sample/batches/astryx-01/ADAPTATION.md"
    ],
    "reviewBasis": "实际源与宿主范围核查；本轮未DOM/native复验"
  },
  {
    "id": "looseleaf:kanban",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "纸张便笺看板（本地页面场景）",
    "reason": "原三列看板，新增/前后移卡/拖放/清空Done均写本地notes，头像为原文字fallback；可参考完整任务面板，不是协作服务。",
    "deliveredScope": "本地便笺新增、跨列移动与清空已完成项。",
    "evidence": [
      "featured/kanban.tsx",
      "featured/featured-source.zip!/build/src/vault/main.tsx",
      "featured/featured-source.zip!/build/src/blocks/kanban-board/page.tsx"
    ]
  },
  {
    "id": "looseleaf:vocabulary",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘翻面词卡（组件参考）",
    "reason": "原四张法英词卡，前后循环时先恢复正面，翻面看答案；是学习组件不是课程应用。",
    "deliveredScope": "四张词卡前后切换和翻面。",
    "evidence": [
      "featured/vocabulary.tsx",
      "featured/featured-source.zip!/build/src/vault/main.tsx",
      "featured/featured-source.zip!/build/src/docs/examples/flip-card/03-vocabulary-deck.tsx"
    ]
  },
  {
    "id": "looseleaf:notebook",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "旅行装订清单（组件参考）",
    "reason": "原五项Packing list，前两项defaultChecked；有真实checkbox而非整本笔记编辑器。",
    "deliveredScope": "纸张清单勾选。",
    "evidence": [
      "batches/looseleaf-01/notebook.tsx",
      "batches/looseleaf-01/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-01/source.zip!/build/src/docs/examples/notebook/04-trip-planner.tsx"
    ]
  },
  {
    "id": "looseleaf:corkboard",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可移动软木板（组件参考）",
    "reason": "原四便笺受控位置+JSON读出+Reset，布局仅内存，不保存/分享至服务器。",
    "deliveredScope": "移动四张便笺、查看布局数值并重置。",
    "evidence": [
      "batches/looseleaf-01/corkboard.tsx",
      "batches/looseleaf-01/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-01/source.zip!/build/src/docs/examples/corkboard/03-saved-layout.tsx"
    ]
  },
  {
    "id": "looseleaf:desk",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "晨间书桌场景（本地页面场景）",
    "reason": "原完整晨间桌面构图，纸页/便笺/咖啡与铅笔；Reminder的Done无handler。保留静态场景，不称任务应用。",
    "deliveredScope": "完整静态纸张桌面场景；Done按钮是原外观样例。",
    "evidence": [
      "batches/looseleaf-01/desk.tsx",
      "batches/looseleaf-01/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-01/source.zip!/build/src/docs/examples/desk/04-morning-desk.tsx"
    ]
  },
  {
    "id": "looseleaf:envelope",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "交互信封收件箱（组件参考）",
    "reason": "原两封本地信件，打开更新read且同时仅一封展开；Close them all有状态处理，不收发邮件。",
    "deliveredScope": "信封展开、已读状态和关闭。",
    "evidence": [
      "batches/looseleaf-01/envelope.tsx",
      "batches/looseleaf-01/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-01/source.zip!/build/src/docs/examples/envelope/04-inbox.tsx"
    ]
  },
  {
    "id": "looseleaf:folder",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "展开文件夹（组件参考）",
    "reason": "原Tasks/Notes/Files三页签与checkbox；Add a task无handler，Files仅三个文件名文本，不是文件浏览器。",
    "deliveredScope": "文件夹页签与任务勾选；新增按钮和文件名仅作展示。",
    "evidence": [
      "batches/looseleaf-01/folder.tsx",
      "batches/looseleaf-01/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-01/source.zip!/build/src/docs/examples/folder/04-project-files.tsx"
    ]
  },
  {
    "id": "looseleaf:polaroid",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "拍立得照片墙（组件参考）",
    "reason": "原三个PolaroidImage场景house/sea/night就是绘制图形，非缺失照片占位；可保留照片墙组合参考。",
    "deliveredScope": "三张原绘制场景的拍立得纸张构图。",
    "evidence": [
      "batches/looseleaf-01/polaroid.tsx",
      "batches/looseleaf-01/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-01/source.zip!/build/src/docs/examples/polaroid/04-photo-wall.tsx"
    ]
  },
  {
    "id": "looseleaf:sketchpad",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可绘画明信片（组件参考）",
    "reason": "保留原组件参考，本轮透明修正本地动作反馈，不冒称外部操作成功。",
    "deliveredScope": "本地笔迹绘制与 JSON 复制；只有剪贴板成功才提示 Copied，缺失/拒绝明确失败。SVG 下载在隔离预览禁用，未扩权限。",
    "evidence": [
      "batches/looseleaf-02/sketchpad.tsx",
      "batches/looseleaf-02/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-02/source.zip!/build/src/docs/examples/sketchpad/05-postcard.tsx"
    ],
    "requiresPatch": "ui-local-action-third-fix/FILES.json"
  },
  {
    "id": "looseleaf:signature-pad",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘签名板（组件参考）",
    "reason": "原SignaturePad默认组合支持绘制、输入姓名模式、Clear；没有法律文书提交，不应称签署服务。已查内部mode/value/Clear路径，未做原生笔迹复验。",
    "deliveredScope": "本地笔迹/文字签名外观与清空，不签署文件。",
    "evidence": [
      "batches/looseleaf-02/signature-pad.tsx",
      "batches/looseleaf-02/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-02/source.zip!/build/src/docs/examples/signature-pad/01-default.tsx",
      "batches/looseleaf-02/source.zip!/build/src/components/ui/signature-pad.tsx"
    ]
  },
  {
    "id": "looseleaf:sticker-board",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "贴纸奖励板（组件参考）",
    "reason": "实际demo为五贴纸readOnly奖励展示，不是可拖动编辑板；原无handles/toolbar可保静态参考。",
    "deliveredScope": "五张奖励贴纸的只读纸张布局。",
    "evidence": [
      "batches/looseleaf-02/sticker-board.tsx",
      "batches/looseleaf-02/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-02/source.zip!/build/src/docs/examples/sticker-board/03-reward-chart.tsx"
    ]
  },
  {
    "id": "looseleaf:tear-off",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "可撕优惠券册（本地交互实验）",
    "reason": "原撕票受控torn+计数+New coupon重置；Coupon redeemed只是本地动画状态，不核销真实优惠券。",
    "deliveredScope": "模拟撕券、计数和彩纸效果，可重置。",
    "evidence": [
      "batches/looseleaf-02/tear-off.tsx",
      "batches/looseleaf-02/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-02/source.zip!/build/src/docs/examples/tear-off/03-coupon-book.tsx"
    ]
  },
  {
    "id": "looseleaf:ticket",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "活动票券（组件参考）",
    "reason": "原三门票卡，Scan at the door只将used设true并显示打孔，未接摄像头/二维码/票务系统。",
    "deliveredScope": "本地门票已使用状态和打孔样式切换。",
    "evidence": [
      "batches/looseleaf-02/ticket.tsx",
      "batches/looseleaf-02/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-02/source.zip!/build/src/docs/examples/ticket/04-event-tickets.tsx"
    ]
  },
  {
    "id": "looseleaf:chat-app",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "手绘聊天工作台（本地页面场景）",
    "reason": "原会话列表/消息富内容/输入完整保留；useChatApp按固定reply脚本85ms逐词与700ms步骤回显，Attach按钮只加入预置文件元数据。不是实时聊天、模型或文件上传。",
    "deliveredScope": "本地会话选择、输入、固定脚本回复/停止与示例附件。",
    "evidence": [
      "batches/looseleaf-03/chat-app.tsx",
      "batches/looseleaf-03/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-03/source.zip!/build/src/blocks/chat-app/page.tsx",
      "batches/looseleaf-03/source.zip!/build/src/blocks/chat-app/components/chat-app-thread.tsx",
      "batches/looseleaf-03/source.zip!/build/src/blocks/chat-app/components/chat-app-state.ts"
    ]
  },
  {
    "id": "looseleaf:inbox",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "纸张邮件收件箱（本地页面场景）",
    "reason": "保留原组件参考，本轮透明修正本地动作反馈，不冒称外部操作成功。",
    "deliveredScope": "本地收件箱阅读、筛选及回复列表演示；回复明确仅本地预览、没有发邮件。",
    "evidence": [
      "batches/looseleaf-03/inbox.tsx",
      "batches/looseleaf-03/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-03/source.zip!/build/src/blocks/inbox/page.tsx",
      "batches/looseleaf-03/source.zip!/build/src/blocks/inbox/components/inbox-reading-pane.tsx"
    ],
    "requiresPatch": "ui-local-action-third-fix/FILES.json"
  },
  {
    "id": "looseleaf:notes-app",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "笔记本应用（本地页面场景）",
    "reason": "原笔记列表、书架、阅读/编辑/新建/删除面板完整，commit只setNotes和可选回调；有页面参考价值，无云保存。",
    "deliveredScope": "本地笔记选择、新建、编辑与删除。",
    "evidence": [
      "batches/looseleaf-03/notes-app.tsx",
      "batches/looseleaf-03/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-03/source.zip!/build/src/blocks/notes-app/page.tsx"
    ]
  },
  {
    "id": "looseleaf:calendar-planner",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "手绘日历规划器（本地页面场景）",
    "reason": "原日历/当日议程/新增编辑删除对话框，save/remove写本地all；TODAY是样例日期，不接外部日历或邀请。",
    "deliveredScope": "示例日期日历、事件表单与本地议程管理。",
    "evidence": [
      "batches/looseleaf-03/calendar-planner.tsx",
      "batches/looseleaf-03/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-03/source.zip!/build/src/blocks/calendar-planner/page.tsx"
    ]
  },
  {
    "id": "looseleaf:file-explorer",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "文件夹资源管理器（本地页面场景）",
    "reason": "原文件夹树/路径/排序搜索/多选/新建/删除撤销完整，数据仅FileNode数组；文件激活仅选中，不读取实际内容。",
    "deliveredScope": "本地样例文件结构浏览和整理，不操作磁盘文件。",
    "evidence": [
      "batches/looseleaf-03/file-explorer.tsx",
      "batches/looseleaf-03/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-03/source.zip!/build/src/blocks/file-explorer/page.tsx"
    ]
  },
  {
    "id": "looseleaf:onboarding-01",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘新手引导（组件参考）",
    "reason": "五项清单/进度/折叠恢复有实现；步骤按钮只onAction可选，entry未提供，Start writing为#write。不是完成开户/邀请的流程。",
    "deliveredScope": "五项设置清单勾选、进度、折叠和恢复；步骤业务入口仅展示。",
    "evidence": [
      "batches/looseleaf-04/onboarding-01.tsx",
      "batches/looseleaf-04/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-04/source.zip!/build/src/blocks/onboarding-01/page.tsx",
      "batches/looseleaf-04/source.zip!/build/src/blocks/onboarding-01/components/onboarding-01-steps.tsx"
    ]
  },
  {
    "id": "looseleaf:landing-hero-02",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘产品首页首屏（组件参考）",
    "reason": "原完整hero区块+Today/This week和勾选进度小窗；Try/Book是#start/#demo占位，不是完整营销站或预约服务。",
    "deliveredScope": "纸张首屏区块与本地任务小窗，行动链接为示例。",
    "evidence": [
      "batches/looseleaf-04/landing-hero-02.tsx",
      "batches/looseleaf-04/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-04/source.zip!/build/src/blocks/landing-hero-02/page.tsx",
      "batches/looseleaf-04/source.zip!/build/src/blocks/landing-hero-02/components/landing-hero-02-window.tsx"
    ]
  },
  {
    "id": "looseleaf:testimonials-01",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘评价墙（组件参考）",
    "reason": "原静态评价墙，4.9/2300为原演示文案；#reviews不是实际评论目录。不能当真实用户背书。",
    "deliveredScope": "纸张评价墙布局和样例评分。",
    "evidence": [
      "batches/looseleaf-04/testimonials-01.tsx",
      "batches/looseleaf-04/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-04/source.zip!/build/src/blocks/testimonials-01/page.tsx"
    ]
  },
  {
    "id": "looseleaf:features-01",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "纸张功能介绍（组件参考）",
    "reason": "entry无variant参数，实际仅默认cards三卡，不是bento变体合集；协作/历史/分享是营销文案，链接为锚点。",
    "deliveredScope": "三张纸张功能说明卡，不执行协作或分享。",
    "evidence": [
      "batches/looseleaf-04/features-01.tsx",
      "batches/looseleaf-04/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-04/source.zip!/build/src/blocks/features-01/page.tsx",
      "batches/looseleaf-04/source.zip!/build/src/blocks/features-01/components/features-01-cards.tsx"
    ]
  },
  {
    "id": "looseleaf:faq-01",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘问答区（组件参考）",
    "reason": "原六问Accordion和帮助卡，包含定价/备份等虚构产品文案，mailto为.example；保阅读组件，不称真实服务承诺。",
    "deliveredScope": "六问折叠FAQ及静态帮助卡。",
    "evidence": [
      "batches/looseleaf-05/faq-01.tsx",
      "batches/looseleaf-05/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-05/source.zip!/build/src/blocks/faq-01/page.tsx",
      "batches/looseleaf-05/source.zip!/build/src/blocks/faq-01/components/faq-01-help.tsx",
      "batches/looseleaf-05/source.zip!/build/src/blocks/faq-01/components/faq-01-sheet.tsx"
    ]
  },
  {
    "id": "looseleaf:footer-01",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘页脚（组件参考）",
    "reason": "原完整页脚排版，社交和法律链接为#或.example邮件，All systems normal静态徽章；不表示实际平台健康。",
    "deliveredScope": "原纸张页脚与示例链接/状态徽章。",
    "evidence": [
      "batches/looseleaf-05/footer-01.tsx",
      "batches/looseleaf-05/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-05/source.zip!/build/src/blocks/footer-01/page.tsx"
    ]
  },
  {
    "id": "looseleaf:settings-appearance",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "手绘外观设置（本地页面场景）",
    "reason": "原受控/非受控Appearance设置+实时局部preview+provider代码；未ready主题明确disabled soon。不会改变网站全局持久设置。",
    "deliveredScope": "局部纸张、密度、方向等设置预览和代码读出。",
    "evidence": [
      "batches/looseleaf-05/settings-appearance.tsx",
      "batches/looseleaf-05/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-05/source.zip!/build/src/blocks/settings-appearance/page.tsx"
    ]
  },
  {
    "id": "looseleaf:napkin",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "餐巾纸留言（组件参考）",
    "reason": "保留原组件参考，本轮透明修正本地动作反馈，不冒称外部操作成功。",
    "deliveredScope": "本地便笺输入及预览状态；明确 not sent，不连接厨房或任何发送服务。",
    "evidence": [
      "batches/looseleaf-05/napkin.tsx",
      "batches/looseleaf-05/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-05/source.zip!/build/src/docs/examples/napkin/04-table-card.tsx"
    ],
    "requiresPatch": "ui-local-action-third-fix/FILES.json"
  },
  {
    "id": "looseleaf:receipt",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘订单收据（组件参考）",
    "reason": "原三商品数量、非负减量和实时total，收据条码是样例字符串，不支付/下单。",
    "deliveredScope": "本地数量加减与收据金额计算展示。",
    "evidence": [
      "batches/looseleaf-06/receipt.tsx",
      "batches/looseleaf-06/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-06/source.zip!/build/src/docs/examples/receipt/04-order-summary.tsx"
    ]
  },
  {
    "id": "looseleaf:seal",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "蜡封验证标记（组件参考）",
    "reason": "原verified/best/certificate三种印章构图，全是静态视觉标记而非验证服务。",
    "deliveredScope": "纸张头像徽章、商品奖章和证书印章样例。",
    "evidence": [
      "batches/looseleaf-06/seal.tsx",
      "batches/looseleaf-06/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-06/source.zip!/build/src/docs/examples/seal/03-verified-in-the-ui.tsx"
    ]
  },
  {
    "id": "looseleaf:stamp",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "文档印章（组件参考）",
    "reason": "原发票+stamp-paid静态叠印，不产生支付。此类静态材质仍有参考价值。",
    "deliveredScope": "发票上的已付印章样式演示。",
    "evidence": [
      "batches/looseleaf-06/stamp.tsx",
      "batches/looseleaf-06/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-06/source.zip!/build/src/docs/examples/stamp/03-on-a-document.tsx"
    ]
  },
  {
    "id": "looseleaf:sticker-sheet",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可剥离贴纸页（组件参考）",
    "reason": "原九贴纸sheet到board，点击/拖入和turn/size/layer/delete；删除回到sheet。真实本地编辑，非上传服务。",
    "deliveredScope": "本地贴纸剥离、摆放、旋转缩放和删除。",
    "evidence": [
      "batches/looseleaf-06/sticker-sheet.tsx",
      "batches/looseleaf-06/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-06/source.zip!/build/src/docs/examples/sticker-sheet/03-sheet-to-board.tsx"
    ]
  },
  {
    "id": "looseleaf:confetti",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "完成任务纸屑（组件参考）",
    "reason": "原三checkbox最后项触发局部Confetti，取消再勾可重播；不是任务服务。",
    "deliveredScope": "清单完成状态和彩纸动效。",
    "evidence": [
      "batches/looseleaf-06/confetti.tsx",
      "batches/looseleaf-06/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-06/source.zip!/build/src/docs/examples/confetti/03-task-done.tsx"
    ]
  },
  {
    "id": "looseleaf:lettering",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘海报字（组件参考）",
    "reason": "原Paper Club海报字形/贴纸构图，无操作承诺；保静态排版参考。",
    "deliveredScope": "手绘字体与纸张海报。",
    "evidence": [
      "batches/looseleaf-07/lettering.tsx",
      "batches/looseleaf-07/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-07/source.zip!/build/src/docs/examples/lettering/03-poster.tsx"
    ]
  },
  {
    "id": "looseleaf:signature",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "书信签名（组件参考）",
    "reason": "原固定姓名动画+Sign again以60ms重新挂载，非用户笔迹签署；此短timer未见组件内清理，属下一层资源风险而非已证加载失败。",
    "deliveredScope": "固定姓名书写动画重播，不签署真实文件。",
    "evidence": [
      "batches/looseleaf-07/signature.tsx",
      "batches/looseleaf-07/source.zip!/build/src/vault-batch/main.tsx",
      "batches/looseleaf-07/source.zip!/build/src/docs/examples/signature/03-letter.tsx"
    ]
  },
  {
    "id": "magicui:text-reveal",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "滚动逐词显影（组件参考）",
    "reason": "原单句按滚动进度逐字显现，200vh容器；无完整文章。不能仅等待加载就判断未动。",
    "deliveredScope": "滚动驱动的单句文字揭示。",
    "evidence": [
      "batches/magicui-05/text-reveal.tsx",
      "batches/magicui-05/source.zip!/src/main.tsx",
      "batches/magicui-05/source.zip!/src/demos/text-reveal.tsx"
    ]
  },
  {
    "id": "magicui:smooth-cursor",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "弹性跟随指针（组件参考）",
    "reason": "原跟随指针弹簧/旋转，触摸分支禁用；不是空白故障。",
    "deliveredScope": "桌面指针平滑跟随，触摸设备不显示。",
    "evidence": [
      "batches/magicui-05/smooth-cursor.tsx",
      "batches/magicui-05/source.zip!/src/main.tsx",
      "batches/magicui-05/source.zip!/src/demos/smooth-cursor.tsx"
    ]
  },
  {
    "id": "magicui:lens",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "局部放大镜卡片（组件参考）",
    "reason": "原Lens逻辑保留，照片已换本地原创山景SVG；两CTA无handler，仅放大镜参考，不是露营服务页。",
    "deliveredScope": "鼠标移入/移动放大本地示意插画，移出关闭。",
    "evidence": [
      "batches/magicui-05/lens.tsx",
      "batches/magicui-05/source.zip!/src/main.tsx",
      "batches/magicui-05/source.zip!/src/demos/lens.tsx"
    ]
  },
  {
    "id": "magicui:pixel-image",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "像素拼片显色（组件参考）",
    "reason": "原24格渐显与灰度过渡；默认图为本地原创SVG，非原照片。",
    "deliveredScope": "24格图像揭示和灰度过渡，素材为替代示意图。",
    "evidence": [
      "batches/magicui-05/pixel-image.tsx",
      "batches/magicui-05/source.zip!/src/main.tsx",
      "batches/magicui-05/source.zip!/src/demos/pixel-image.tsx"
    ]
  },
  {
    "id": "magicui:marquee",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "双向评价流（组件参考）",
    "reason": "原双行评论轨道/hover暂停，六头像都是同一本地通用SVG；评价是样例，不是六真实推荐。",
    "deliveredScope": "双向评论滚动与悬停暂停。",
    "evidence": [
      "batches/magicui-04/marquee.tsx",
      "batches/magicui-04/source.zip!/src/main.tsx",
      "batches/magicui-04/source.zip!/src/demos/marquee.tsx"
    ]
  },
  {
    "id": "magicui:icon-cloud",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可暂停球形图标云（组件参考）",
    "reason": "原Canvas图标球/拖动和暂停，20本地Lucide替代上游品牌图；不是新图标系列。",
    "deliveredScope": "本地通用图标球旋转、拖动、暂停。",
    "evidence": [
      "batches/magicui-06/icon-cloud.tsx",
      "batches/magicui-06/source.zip!/src/main.tsx",
      "batches/magicui-06/source.zip!/src/demos/icon-cloud.tsx"
    ]
  },
  {
    "id": "magicui:dock",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "磁性放大工具栏（组件参考）",
    "reason": "原Dock弹簧放大和Tooltip；品牌位置改通用图标，所有href#，不启动应用。",
    "deliveredScope": "Dock邻近放大与工具提示，导航为示例。",
    "evidence": [
      "batches/magicui-06/dock.tsx",
      "batches/magicui-06/source.zip!/src/main.tsx",
      "batches/magicui-06/source.zip!/src/demos/dock.tsx"
    ]
  },
  {
    "id": "magicui:highlighter",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手绘标注文字（组件参考）",
    "reason": "原rough-notation underline/highlight，非编辑器；支持测量变化重画。",
    "deliveredScope": "两种手绘文字标记动画。",
    "evidence": [
      "batches/magicui-06/highlighter.tsx",
      "batches/magicui-06/source.zip!/src/main.tsx",
      "batches/magicui-06/source.zip!/src/demos/highlighter.tsx"
    ]
  },
  {
    "id": "magicui:dotted-map",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "点阵城市标记地图（组件参考）",
    "reason": "原静态SVG世界点阵和Seoul/NYC标记；旗帜改国家代码徽标。不是地理查询服务。",
    "deliveredScope": "静态点阵世界地图与两城市标记。",
    "evidence": [
      "batches/magicui-06/dotted-map.tsx",
      "batches/magicui-06/source.zip!/src/main.tsx",
      "batches/magicui-06/source.zip!/src/demos/dotted-map.tsx"
    ]
  },
  {
    "id": "magicui:backlight",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "彩色背光卡片（组件参考）",
    "reason": "原Backlight静态滤镜，宿主加blur22/0切换；不是原上游动画。",
    "deliveredScope": "背景光晕静态组件与本地开关。",
    "evidence": [
      "batches/magicui-06/backlight.tsx",
      "batches/magicui-06/source.zip!/src/main.tsx",
      "batches/magicui-06/source.zip!/src/demos/backlight.tsx"
    ]
  },
  {
    "id": "magicui:glare-hover",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "掠光定价卡片（组件参考）",
    "reason": "原掠光套在Pro价格卡，Get started无handler；保光效不称订阅流程。",
    "deliveredScope": "悬停掠光价格卡，价格和CTA为示例。",
    "evidence": [
      "batches/magicui-06/glare-hover.tsx",
      "batches/magicui-06/source.zip!/src/main.tsx",
      "batches/magicui-06/source.zip!/src/demos/glare-hover.tsx"
    ]
  },
  {
    "id": "magicui:code-comparison",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "语法高亮代码对照（组件参考）",
    "reason": "原双栏固定代码和Shiki标注，非代码执行或编辑；成功高亮与fallback源码路径分开。",
    "deliveredScope": "固定代码的双栏高亮/增删标记和焦点效果。",
    "evidence": [
      "batches/magicui-06/code-comparison.tsx",
      "batches/magicui-06/source.zip!/src/main.tsx",
      "batches/magicui-06/source.zip!/src/demos/code-comparison.tsx"
    ]
  },
  {
    "id": "motion-primitives:toolbar-dynamic",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "动态宽度工具条（组件参考）",
    "reason": "原工具栏展开到搜索框与外点关闭；输入不检索数据，User按钮已disabled。",
    "deliveredScope": "伸缩搜索输入外观，不执行搜索。",
    "evidence": [
      "batches/motion-source/toolbar-dynamic.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/motion-04.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/components/core/toolbar-dynamic.tsx"
    ]
  },
  {
    "id": "motion-primitives:toolbar-expandable",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "弹性展开工具条（组件参考）",
    "reason": "原四面板选择、外点关闭与测量动画；Edit/View more/Manage/View Transactions均无handler，余额为样例。",
    "deliveredScope": "四类内容面板的展开/切换，不执行账号或文件操作。",
    "evidence": [
      "batches/motion-source/toolbar-expandable.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/motion-04.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/components/core/toolbar-expandable.tsx"
    ]
  },
  {
    "id": "motion-primitives:morphing-popover",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "形变输入浮层（组件参考）",
    "reason": "实际Textarea demo，Submit仅清空note和关闭，无保存或外发；保输入弹层变形参考。",
    "deliveredScope": "便笺输入弹层打开/关闭，提交仅清空本地输入。",
    "evidence": [
      "batches/motion-source/morphing-popover.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/motion-02.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/demos/morphing-popover/morphing-popover-textarea.tsx"
    ]
  },
  {
    "id": "motion-primitives:morphing-dialog",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "形变展开详情（组件参考）",
    "reason": "原共享layout卡片到dialog，原照片与介绍换本地SVG及原创说明；不是上游完整内容复刻。",
    "deliveredScope": "示意插画卡片展开为详情弹层。",
    "evidence": [
      "batches/motion-source/morphing-dialog.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/motion-01.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/demos/morphing-dialog/morphing-dialog-basic-1.tsx"
    ]
  },
  {
    "id": "motion-primitives:image-comparison",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "弹簧图片对比（组件参考）",
    "reason": "实际Spring demo enableHover，左右是本地原创深浅仪表盘SVG，不是原媒体；保比较遮罩机制。",
    "deliveredScope": "鼠标移动驱动两张示意图的弹簧分割比较。",
    "evidence": [
      "batches/motion-source/image-comparison.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/motion-02.tsx",
      "batches/motion-source/motion-primitives-source.zip!/adapted-runtime/src/demos/image-comparison/image-comparison-spring.tsx"
    ]
  },
  {
    "id": "solidglass:status-glyph",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "连续变形状态图符（组件参考）",
    "reason": "原五活动选择驱动SVG点阵figure/RAF，状态名为人工选择而非模型真实状态。",
    "deliveredScope": "五类Agent状态图符切换。",
    "evidence": [
      "batches/solidglass-01/status-glyph.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/main.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/examples/status-glyph-demo.tsx"
    ]
  },
  {
    "id": "solidglass:agent-run",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "Agent 运行与代码修改（本地交互实验）",
    "reason": "实际包装ReasoningDemo+ToolStepsDemo+DiffViewDemo；搜索8结果、HTTP404、python输出均固定样例，不执行代码，也不是模型私有思维证据。",
    "deliveredScope": "固定推演文字、工具步骤和代码差异的组合展示。",
    "evidence": [
      "batches/solidglass-01/agent-run.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/main.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/examples/reasoning-demo.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/examples/tool-steps-demo.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/examples/diff-view-demo.tsx"
    ]
  },
  {
    "id": "solidglass:ask-card",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "Agent 决策询问卡（组件参考）",
    "reason": "原二选一回答后禁用，Ask again重置；并不重跑求解器。",
    "deliveredScope": "决策问题选择、回答记录与重置。",
    "evidence": [
      "batches/solidglass-01/ask-card.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/main.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/examples/ask-card-demo.tsx"
    ]
  },
  {
    "id": "solidglass:composer",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "多模态 Agent 输入区（组件参考）",
    "reason": "原text/tags/backspace两步删除、模型/模式选项；onSubmit只清空text，Add按钮无handler，模型名称为样例。",
    "deliveredScope": "输入、标签移除和选项菜单，不发送到模型、不上传附件。",
    "evidence": [
      "batches/solidglass-01/composer.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/main.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/examples/composer-demo.tsx"
    ]
  },
  {
    "id": "solidglass:context-ring",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "上下文用量环（组件参考）",
    "reason": "原四用量值，其中一个展开parts明细；数字是固定fixture，非实际账单/上下文监测。",
    "deliveredScope": "上下文用量环及固定分类明细。",
    "evidence": [
      "batches/solidglass-01/context-ring.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/main.tsx",
      "batches/solidglass-01/solid-glass-source.zip!/adapted-runtime/src/examples/context-ring-demo.tsx"
    ]
  },
  {
    "id": "solidglass:agent-workspace",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "Agent 三栏完整工作台（本地页面场景）",
    "reason": "原多栏会话/任务/文件完整场景，本地send用定时固定回答，任务Running/Stopped仅内存；Upload只取文件名和size，不读内容/外传。不是实际Agent执行。",
    "deliveredScope": "本地会话、示例文件树、任务状态与决策交互。",
    "evidence": [
      "batches/solidglass-workspace/agent-workspace.tsx",
      "batches/solidglass-workspace/source.zip!/runnable/src/main.tsx",
      "batches/solidglass-workspace/source.zip!/runnable/src/blocks/agent-workspace.tsx"
    ]
  },
  {
    "id": "animata:led-board",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "LED点阵告示牌（组件参考）",
    "reason": "原word=copy点阵，hover显词与随机灯点；没有剪贴板操作。",
    "deliveredScope": "悬停显示copy点阵文字，不复制内容。",
    "evidence": [
      "batches/animata-01/led-board.tsx",
      "batches/animata-01/source.zip!/src/entry-1.tsx",
      "batches/animata-01/source.zip!/src/animata/card/led-board.stories.tsx"
    ]
  },
  {
    "id": "animata:card-spread",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "便笺卡片展开（组件参考）",
    "reason": "原checkbox驱动CSS卡片展开/收拢，含购物和笔记示例；不是可保存桌面。",
    "deliveredScope": "本地卡片叠放与展开。",
    "evidence": [
      "batches/animata-01/card-spread.tsx",
      "batches/animata-01/source.zip!/src/entry-1.tsx",
      "batches/animata-01/source.zip!/src/animata/card/card-spread.stories.tsx"
    ]
  },
  {
    "id": "animata:blur-stack-card",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "模糊叠层卡片（组件参考）",
    "reason": "原点击卡片splice重排层级，非路由或内容服务。",
    "deliveredScope": "点击重排叠层统计卡。",
    "evidence": [
      "batches/animata-01/blur-stack-card.tsx",
      "batches/animata-01/source.zip!/src/entry-1.tsx",
      "batches/animata-01/source.zip!/src/animata/card/blur-stack-card.stories.tsx"
    ]
  },
  {
    "id": "animata:collab-card",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "团队协作光标卡（本地交互实验）",
    "reason": "原Live·4 editing和命名光标为CSS演示，无在线参与者或协作协议。",
    "deliveredScope": "模拟多人光标和协作卡片动效。",
    "evidence": [
      "batches/animata-01/collab-card.tsx",
      "batches/animata-01/source.zip!/src/entry-1.tsx",
      "batches/animata-01/source.zip!/src/animata/card/collab-card.stories.tsx"
    ]
  },
  {
    "id": "animata:storage-widget",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "存储空间小组件（组件参考）",
    "reason": "原静态容量卡，未读取系统存储；保信息排版。",
    "deliveredScope": "样例存储容量和进度。",
    "evidence": [
      "batches/animata-01/storage-widget.tsx",
      "batches/animata-01/source.zip!/src/entry-1.tsx",
      "batches/animata-01/source.zip!/src/animata/widget/storage-widget.stories.tsx"
    ]
  },
  {
    "id": "animata:weekly-progress",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "每周阅读进度（组件参考）",
    "reason": "原默认数据的周进度分布，未接实际任务统计。",
    "deliveredScope": "静态一周进度分布。",
    "evidence": [
      "batches/animata-02/weekly-progress.tsx",
      "batches/animata-02/source.zip!/src/entry-2.tsx",
      "batches/animata-02/source.zip!/src/animata/widget/weekly-progress.stories.tsx"
    ]
  },
  {
    "id": "animata:team-clock",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "团队时区时钟（组件参考）",
    "reason": "原真实本地时钟+用户hover/选择，但城市时间只是timeDifference整数叠加，NewYork -5/London +5为样例非IANA/DST计算，头像为通用本地SVG。",
    "deliveredScope": "本地时间与示例小时偏移切换，不作准确城市时区工具。",
    "evidence": [
      "batches/animata-02/team-clock.tsx",
      "batches/animata-02/source.zip!/src/entry-2.tsx",
      "batches/animata-02/source.zip!/src/animata/widget/team-clock.stories.tsx"
    ]
  },
  {
    "id": "animata:calendar-event",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "日历日程概览（组件参考）",
    "reason": "原WorkdayGlance固定2026-05-30和四事件，最多显示两条；不是完整可编辑日历。",
    "deliveredScope": "单日样例日程摘要。",
    "evidence": [
      "batches/animata-02/calendar-event.tsx",
      "batches/animata-02/source.zip!/src/entry-2.tsx",
      "batches/animata-02/source.zip!/src/animata/widget/calendar-event.stories.tsx"
    ]
  },
  {
    "id": "animata:study-timer",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "专注时间分段卡（组件参考）",
    "reason": "原组件仅统计segments总分钟和比例，没有倒计时或开始/停止，图标button无handler。",
    "deliveredScope": "静态专注时长分布卡，不运行计时器。",
    "evidence": [
      "batches/animata-02/study-timer.tsx",
      "batches/animata-02/source.zip!/src/entry-2.tsx",
      "batches/animata-02/source.zip!/src/animata/widget/study-timer.stories.tsx"
    ]
  },
  {
    "id": "animata:alarm-clock",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "闹钟开关面板（组件参考）",
    "reason": "原两闹钟本地enabledIds开关，没有闹铃/通知调度。",
    "deliveredScope": "两项模拟闹钟开关，不触发通知。",
    "evidence": [
      "batches/animata-02/alarm-clock.tsx",
      "batches/animata-02/source.zip!/src/entry-2.tsx",
      "batches/animata-02/source.zip!/src/animata/widget/alarm-clock.stories.tsx"
    ]
  },
  {
    "id": "animata:water-tracker",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "饮水进度追踪（组件参考）",
    "reason": "原500/2000ml，点击每次250ml，到目标禁用；本地state不保存健康记录。",
    "deliveredScope": "本地饮水量步进与目标进度。",
    "evidence": [
      "batches/animata-03/water-tracker.tsx",
      "batches/animata-03/source.zip!/src/entry-3.tsx",
      "batches/animata-03/source.zip!/src/animata/widget/water-tracker.stories.tsx"
    ]
  },
  {
    "id": "animata:gooey-tabs",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "液滴导航标签（组件参考）",
    "reason": "原三标签选择与键盘状态、SVG融合滤镜；没有对应业务正文，保导航动效参考。",
    "deliveredScope": "三标签液滴选择过渡。",
    "evidence": [
      "batches/animata-03/gooey-tabs.tsx",
      "batches/animata-03/source.zip!/src/entry-3.tsx",
      "batches/animata-03/source.zip!/src/animata/tabs/gooey-tabs.stories.tsx"
    ]
  },
  {
    "id": "animata:fluid-tabs",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "流体滑块导航（组件参考）",
    "reason": "原三标签activeIndex和指示器布局变化，没有银行账户或基金内容。",
    "deliveredScope": "三标签流体指示器切换。",
    "evidence": [
      "batches/animata-03/fluid-tabs.tsx",
      "batches/animata-03/source.zip!/src/entry-3.tsx",
      "batches/animata-03/source.zip!/src/animata/tabs/fluid-tabs.stories.tsx"
    ]
  },
  {
    "id": "animata:speed-dial",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "悬浮快捷操作（组件参考）",
    "reason": "原菜单展开/键盘焦点/关闭完整；四action在实际story均()=>{}，只关闭不复制编辑分享删除。",
    "deliveredScope": "快捷菜单展开、选择和关闭；动作仅样例。",
    "evidence": [
      "batches/animata-04/speed-dial.tsx",
      "batches/animata-04/source.zip!/src/entry-4.tsx",
      "batches/animata-04/source.zip!/src/animata/fabs/speed-dial.stories.tsx"
    ]
  },
  {
    "id": "animata:boids-ecosystem",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "群体飞行生态（本地交互实验）",
    "reason": "原140个Canvas鸟群含鼠标分流算法，非静态图；核心像素需原生复验，不能因未测统一降级。",
    "deliveredScope": "鸟群运动与鼠标避让视觉实验。",
    "evidence": [
      "batches/animata-04/boids-ecosystem.tsx",
      "batches/animata-04/source.zip!/src/entry-4.tsx",
      "batches/animata-04/source.zip!/src/animata/background/boids-ecosystem.stories.tsx"
    ]
  },
  {
    "id": "animata:shooting-stars",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "流星雨背景（组件参考）",
    "reason": "原SVG/CSS星雨含reduced静止分支，非Canvas；尺寸改变重新seed。",
    "deliveredScope": "流星背景与标题场景。",
    "evidence": [
      "batches/animata-04/shooting-stars.tsx",
      "batches/animata-04/source.zip!/src/entry-4.tsx",
      "batches/animata-04/source.zip!/src/animata/background/shooting-stars.stories.tsx"
    ]
  },
  {
    "id": "animata:ring-chart",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "嵌套环形进度（组件参考）",
    "reason": "原三环10/60/40样例，size96/width20；没有实时业务数据。",
    "deliveredScope": "静态三层环形进度。",
    "evidence": [
      "batches/animata-04/ring-chart.tsx",
      "batches/animata-04/source.zip!/src/entry-4.tsx",
      "batches/animata-04/source.zip!/src/animata/graphs/ring-chart.stories.tsx"
    ]
  },
  {
    "id": "xterm:readonly-log-replay",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原Xterm与SearchAddon",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Xterm与SearchAddon；26条虚构ANSI只读日志，不是shell或真实终端会话",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/xterm-01/ADAPTATION.md"
    ]
  },
  {
    "id": "looper:radial-phase-field",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Looper Loop18 Canvas2D循环",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Looper Loop18 Canvas2D循环；原创播放/相位控制，不是业务页面",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/looper-01/radial-field/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/looper-01/radial-field/README.md"
    ]
  },
  {
    "id": "plop:ink-status-timeline",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原Plop四步状态时间线及lettering/button",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Plop四步状态时间线及lettering/button；本地演示，system字体，不是真实任务进度",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/plop-01/ink-timeline/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/plop-01/ink-timeline/README.md"
    ]
  },
  {
    "id": "plop:buddy-cast",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原Plop六角色SVG及Storybook TheCast/Sizes",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Plop六角色SVG及Storybook TheCast/Sizes；本地属性控制，不是AI助手",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/plop-buddy-01/SOURCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/plop-buddy-01/README.md"
    ]
  },
  {
    "id": "fluidkit:morph-surface",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Fluidkit曲面Bezier/spring",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Fluidkit曲面Bezier/spring；glass/flat，未接LiquidMetal/PaperShaders/caustics",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/fluidkit-01/morph-surface/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/fluidkit-01/morph-surface/README.md"
    ]
  },
  {
    "id": "fluidkit:liquid-menu",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原Fluidkit完整LiquidMenu演示页",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Fluidkit完整LiquidMenu演示页；键盘/翻转/选择，复制禁用，不执行文件操作",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/fluid-menu-01/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/fluid-menu-01/README.md"
    ]
  },
  {
    "id": "meniscus:liquid-navigation",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原Meniscus五tab/面板/液体曲线",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Meniscus五tab/面板/液体曲线；Camera等文字不是摄像头服务，system字体且无grainPNG",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/meniscus-01/liquid-navigation/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/meniscus-01/liquid-navigation/README.md"
    ]
  },
  {
    "id": "wired:handdrawn-combo",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原Wired三套组合框",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Wired三套组合框；选择/键盘/禁用与Check显示值，手绘几何未原生像素验证",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/wired-combo-01/PROVENANCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/wired-combo-01/README.md"
    ]
  },
  {
    "id": "8bitcn:quest-log",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原8bit QuestLog四任务/Accordion、active排首",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原8bit QuestLog四任务/Accordion、active排首；不推进任务状态，PressStart字体改system",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/8bit-quest-01/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/8bit-quest-01/README.md"
    ]
  },
  {
    "id": "latexcss:scholarly-article",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原LaTeX CSS文章机制/表格/注释",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原LaTeX CSS文章机制/表格/注释；system衬线字体、静态Unicode公式，原创SVG替远程照片，不是MathJax数学排版器",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/latex-01/article/SOURCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/latex-01/article/README.md"
    ]
  },
  {
    "id": "tinysynth:sound-design-console",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原TinySynth 128音色/4振荡器/AHDSR/键盘",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原TinySynth 128音色/4振荡器/AHDSR/键盘；用户触发音频，无MIDI文件/硬件；logo修复由父集成，声音未原生验收",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/tinysynth-01/SOURCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/tinysynth-01/README.md"
    ]
  },
  {
    "id": "wavedrom:timing-diagram-editor",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原WaveDrom/CodeMirror编辑及五泳道fixture",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原WaveDrom/CodeMirror编辑及五泳道fixture；真实SVG引擎，文本菜单代图标，无导出",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/wavedrom-editor-01/SOURCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/wavedrom-editor-01/README.md"
    ]
  },
  {
    "id": "siriwave:fluorescent-voice-wave",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原SiriWave iOS9曲线及参数",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原SiriWave iOS9曲线及参数；非麦克风/音频输入，Canvas像素未验",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/siriwave-01/voice-wave/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/siriwave-01/voice-wave/README.md"
    ]
  },
  {
    "id": "bubbly:ambient-bubble-surface",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Bubbly红色24圆泡预设",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Bubbly红色24圆泡预设；非整个Vue选择站，Canvas像素未验",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/bubbly-01/bubble-surface/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/bubbly-01/bubble-surface/README.md"
    ]
  },
  {
    "id": "papercss:paper-disclosure-notes",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原PaperCSS四折叠段及原CSS",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原PaperCSS四折叠段及原CSS；去Google字体，原checkbox展开机制",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/paper-01/paper-notes/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/paper-01/paper-notes/README.md"
    ]
  },
  {
    "id": "doodlecss:handdrawn-form-sheet",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原DoodleCSS完整Form与七SVG",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原DoodleCSS完整Form与七SVG；文件/密码禁用，旧input类型fallback披露",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/doodle-01/form-sheet/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/doodle-01/form-sheet/README.md"
    ]
  },
  {
    "id": "tuftecss:margin-note-essay",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原Tufte CSS边注排版",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Tufte CSS边注排版；原创中文正文/二SVG与system衬线字体，不冒称原图片或ETBook",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/tufte-01/article/SOURCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/tufte-01/article/README.md"
    ]
  },
  {
    "id": "chartxkcd:handdrawn-data-story",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原ChartXKCD Plan/Reality十月线图及tooltip/filter",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原ChartXKCD Plan/Reality十月线图及tooltip/filter；字体helper禁用，system字体非原手写字体",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/chartxkcd-01/income-line/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/chartxkcd-01/income-line/README.md"
    ]
  },
  {
    "id": "nutshell:expandable-explanation-essay",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原Nutshell递归展开泡及本地render",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Nutshell递归展开泡及本地render；固定可信文字节选，无远程URL/GIF/iframe，不是普通details替代",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/nutshell-01/inline-essay/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/nutshell-01/inline-essay/README.md"
    ]
  },
  {
    "id": "loopy:feedback-system-simulation",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原LOOPY v1.1双节点编辑/绘画/拖动/橡皮/信号传播",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原LOOPY v1.1双节点编辑/绘画/拖动/橡皮/信号传播；PNG工具图标换文字CSS，无文件/云服务，原生手势未验",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/loopy-workspace-01/SOURCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/loopy-workspace-01/README.md"
    ]
  },
  {
    "id": "vivus:drawn-camera-scene",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Vivus三快门SVG与timing/dist",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Vivus三快门SVG与timing/dist；手动播放，初始完成态；测试长度桩不能证明原生路径几何",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/vivus-01/shutter-trio/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/vivus-01/shutter-trio/README.md"
    ]
  },
  {
    "id": "poline:spatial-palette-picker",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Poline选择器与引擎",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Poline选择器与引擎；原近似HSL→LCH不是严格色彩转换，真实控件/状态",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/poline-01/palette-picker/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/poline-01/palette-picker/README.md"
    ]
  },
  {
    "id": "reactmotion:spring-ball-reorder",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原ReactMotion demo2十一球网格/弹簧",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原ReactMotion demo2十一球网格/弹簧；不承诺键盘排序，原生拖动/像素未验",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/reactmotion-01/spring-balls/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/reactmotion-01/spring-balls/README.md"
    ]
  },
  {
    "id": "learngitbranching:visual-command-lessons",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原LearnGitBranching 36关卡中英与本地Git解析/图/rebase",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原LearnGitBranching 36关卡中英与本地Git解析/图/rebase；不操作真实仓库，其他29语言移除",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/learngit-01/SOURCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/learngit-01/README.md"
    ]
  },
  {
    "id": "momentum:kinetic-countdown",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Momentum 1–60惯性滑块/倒计时",
    "reason": "在明确演示边界内保留；未发现本轮新增已证不可达核心操作或假成功。原生效果未验不等于已证明失败。",
    "deliveredScope": "原Momentum 1–60惯性滑块/倒计时；隐藏暂停保秒数，不是后台提醒",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/momentum-01/countdown/SOURCE-EVIDENCE.json",
      "ui-runtime-health-integration/apps/atlas-sample/batches/momentum-01/countdown/README.md"
    ]
  },
  {
    "id": "kokonut:receipt-printer",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "可撕纸条收据打印机（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "收据打印/撕纸物理动画；默认咖啡店虚构票据，不连接打印机或付款。",
    "evidence": [
      "batches/kokonut-01/receipt-printer.tsx",
      "batches/kokonut-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:page-flip",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可拖拽纸页翻书（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "原默认书页的翻页与单双页布局，不是文档导入阅读器。",
    "evidence": [
      "batches/kokonut-01/page-flip.tsx",
      "batches/kokonut-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:detent-dial",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "段落吸附旋钮（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "本地温度刻度旋钮，指针/键盘调整，不控制恒温器。",
    "evidence": [
      "batches/kokonut-01/detent-dial.tsx",
      "batches/kokonut-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:pull-cord",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "弹性拉绳开关（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "绳索拉动与灯开关本地状态，不接设备。",
    "evidence": [
      "batches/kokonut-01/pull-cord.tsx",
      "batches/kokonut-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:liquid-gauge",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "液面晃动容量表（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "本地百分比与液面弹簧/气泡呈现，不是实时监测。",
    "evidence": [
      "batches/kokonut-01/liquid-gauge.tsx",
      "batches/kokonut-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:split-flap-text",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "机械翻牌信息屏（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定航班提示词翻牌循环，不接航班信息。",
    "evidence": [
      "batches/kokonut-01/split-flap-text.tsx",
      "batches/kokonut-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:activity-terrain",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "活动热力地形（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定活动数据的 Canvas 地形/命中提示，不读取用户贡献记录。",
    "evidence": [
      "batches/kokonut-02/activity-terrain.tsx",
      "batches/kokonut-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:seat-map",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "交互式座位图（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "电影座位占用/层级/选择限制；Continue 未传回调，不完成订票。",
    "evidence": [
      "batches/kokonut-02/seat-map.tsx",
      "batches/kokonut-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-agent-lanes",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "多智能体执行轨道（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定多 Agent 泳道脚本和答案，暂停/进度为本地演示，不执行任务。",
    "evidence": [
      "batches/kokonut-02/ai-agent-lanes.tsx",
      "batches/kokonut-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:synced-transcript",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "播放同步逐句文稿（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "模拟文字播放时钟/速度/跟随与点击定位；无真实音频。",
    "evidence": [
      "batches/kokonut-02/synced-transcript.tsx",
      "batches/kokonut-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:spending-ring",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "消费分布圆环（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定支出分类的环形选择与明细，不读账户。",
    "evidence": [
      "batches/kokonut-02/spending-ring.tsx",
      "batches/kokonut-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:status-island",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "动态状态岛（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "上传/导出/归档的固定进度模拟，不处理文件。",
    "evidence": [
      "batches/kokonut-02/status-island.tsx",
      "batches/kokonut-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:ascii-wake",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "字符立方体拖尾（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "ASCII Canvas 指针尾迹与点击波纹，材质实验而非终端。",
    "evidence": [
      "batches/bencho-01/ascii-wake.tsx",
      "batches/bencho-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:slingshot",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "弹力带弹弓（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "弹弓球体与边界碰撞/回位物理实验。",
    "evidence": [
      "batches/bencho-01/slingshot.tsx",
      "batches/bencho-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:todo-tower",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可消除任务积木塔（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "六条本地待办的物理堆叠及 Done 移除，不同步任务服务。",
    "evidence": [
      "batches/bencho-01/todo-tower.tsx",
      "batches/bencho-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:heat-word",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "指针热力点阵（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "热感字形 Canvas 与点击换形实验。",
    "evidence": [
      "batches/bencho-01/heat-word.tsx",
      "batches/bencho-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:emoji-reactions",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "变形表情反应条（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "本地表情计数和飞行动画，不发送社交反应。",
    "evidence": [
      "batches/bencho-01/emoji-reactions.tsx",
      "batches/bencho-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:context-meter",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "上下文压缩仪表（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定上下文构成及 Compact/Undo 本地状态，不整理真实模型记忆。",
    "evidence": [
      "batches/bencho-01/context-meter.tsx",
      "batches/bencho-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:wake-slider",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "细栅栏拖曳波浪（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "滑块数值与尾波动画，独立输入实验。",
    "evidence": [
      "batches/bencho-01/wake-slider.tsx",
      "batches/bencho-01/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-diff-review",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "AI差异审阅卡（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定文件差异的流入/逐块接受拒绝/撤销，不写文件或运行测试。",
    "evidence": [
      "batches/kokonut-03/ai-diff-review.tsx",
      "batches/kokonut-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-inline-edit",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "行内AI编辑浮层（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "选中原段落、固定 demoRewrite、预览并本地应用，不调用模型。",
    "evidence": [
      "batches/kokonut-03/ai-inline-edit.tsx",
      "batches/kokonut-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-memory",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "AI记忆卡片（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定记忆条目及演示回复，可编辑/遗忘/撤销；非持久记忆。",
    "evidence": [
      "batches/kokonut-03/ai-memory.tsx",
      "batches/kokonut-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-branches",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "AI分支对话（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定对话树编辑与 demoReply 分支，非模型重新生成。",
    "evidence": [
      "batches/kokonut-03/ai-branches.tsx",
      "batches/kokonut-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-citations",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "引用出处预览（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "原引用片段预览和来源列表；链接为显式外链，iframe 开窗能力未验证。",
    "evidence": [
      "batches/kokonut-03/ai-citations.tsx",
      "batches/kokonut-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-message-queue",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "AI消息队列（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。存在本地模拟成功或空业务回调，不能当实际服务结果，需透明提示。",
    "deliveredScope": "可编辑/移除/重排/插队/暂停的本地消息队列；Done/tests pass 是脚本回复，未执行代码。",
    "evidence": [
      "batches/kokonut-03/ai-message-queue.tsx",
      "batches/kokonut-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-redact",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "敏感文本遮盖（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "本地匹配遮盖/占位符还原和固定回复，不是完整安全脱敏保证或远端模型调用。",
    "evidence": [
      "batches/kokonut-03/ai-redact.tsx",
      "batches/kokonut-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-tool-approval",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "工具调用审批卡（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定工具请求的批准/拒绝/记住选择与脚本输出，不执行命令。",
    "evidence": [
      "batches/kokonut-04/ai-tool-approval.tsx",
      "batches/kokonut-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-voice",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "AI语音波形录制演示（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "createVoiceSimulator 的录音/发送/波形状态，无麦克风或音频录制。",
    "evidence": [
      "batches/kokonut-04/ai-voice.tsx",
      "batches/kokonut-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:apple-activity-card",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "活动圆环卡片（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定活动圆环与活动数据卡，不读取健康数据。",
    "evidence": [
      "batches/kokonut-04/apple-activity-card.tsx",
      "batches/kokonut-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:ai-token-alternatives",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "词元候选替换（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定 token 候选及 demoCompose，不代表模型概率或真实采样。",
    "evidence": [
      "batches/kokonut-04/ai-token-alternatives.tsx",
      "batches/kokonut-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:boarding-pass",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "动态更新登机牌（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "默认登机牌与定时示例状态变换，不连接航班服务。",
    "evidence": [
      "batches/kokonut-04/boarding-pass.tsx",
      "batches/kokonut-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:card-flip",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "双面翻转卡（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "原正反面卡片与弹簧翻转，组件而非完整产品页。",
    "evidence": [
      "batches/kokonut-04/card-flip.tsx",
      "batches/kokonut-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:carousel-cards",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "层叠轮播卡片（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "默认旅行卡片的滚动/收藏/层级导航；选择回调未接服务，媒体需按适配记录看待。",
    "evidence": [
      "batches/kokonut-05/carousel-cards.tsx",
      "batches/kokonut-05/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:card-stack",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "拖动卡片堆（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。存在本地模拟成功或空业务回调，不能当实际服务结果，需透明提示。",
    "deliveredScope": "原印刷品 SVG 卡堆/抛掷/详情；Add to cart 可选回调未传，不能加购。",
    "evidence": [
      "batches/kokonut-05/card-stack.tsx",
      "batches/kokonut-05/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:cradle-text",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "摆球文字（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "Momentum 字母钟摆/碰撞动画实验。",
    "evidence": [
      "batches/kokonut-05/cradle-text.tsx",
      "batches/kokonut-05/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:currency-transfer",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "模拟转账进度卡（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "默认汇率/金额与自动完成转账时间线；不交易；复制仅成功后打勾，拒绝无成功反馈。",
    "evidence": [
      "batches/kokonut-05/currency-transfer.tsx",
      "batches/kokonut-05/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:halftone-background",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "半色调点阵背景（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "Canvas 半调点阵与放大镜及默认文案，非完整营销网站。",
    "evidence": [
      "batches/kokonut-05/halftone-background.tsx",
      "batches/kokonut-05/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:dot-field",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "动态点阵场（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "Canvas 点阵指针变形和默认内容，材质实验。",
    "evidence": [
      "batches/kokonut-06/dot-field.tsx",
      "batches/kokonut-06/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:flow-field",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "流线向量场（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "Canvas 流场与指针变化，非工具结果数据。",
    "evidence": [
      "batches/kokonut-06/flow-field.tsx",
      "batches/kokonut-06/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:marker-text",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "荧光标记文字（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "默认文字标记绘制/重播与完成状态，排版动效组件。",
    "evidence": [
      "batches/kokonut-06/marker-text.tsx",
      "batches/kokonut-06/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:location-picker",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "位置选择卡（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "合成街区图与本地位置选择/确认；模拟地址查找，不定位或地理编码服务。",
    "evidence": [
      "batches/kokonut-06/location-picker.tsx",
      "batches/kokonut-06/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:morph-popover",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "连续变形浮层（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。存在本地模拟成功或空业务回调，不能当实际服务结果，需透明提示。",
    "deliveredScope": "原变形反馈表单；默认 pretendSend 700ms 后 Thanks，并未发送。",
    "evidence": [
      "batches/kokonut-06/morph-popover.tsx",
      "batches/kokonut-06/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:marking-menu",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "手势径向菜单（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "方向菜单/长按/键盘选择与本地选中反馈，不执行业务命令。",
    "evidence": [
      "batches/kokonut-06/marking-menu.tsx",
      "batches/kokonut-06/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:liquid-slider",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "液态滑块（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "本地数值液态滑块与 SVG 波形/气泡，不是计量设备。",
    "evidence": [
      "batches/kokonut-07/liquid-slider.tsx",
      "batches/kokonut-07/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:liquid-glass-card",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "黑胶唱片播放器（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "原唱片转动/曲目/进度/暂停状态；仅模拟播放，无音频。",
    "evidence": [
      "batches/kokonut-07/liquid-glass-card.tsx",
      "batches/kokonut-07/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:shape-hero",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "几何图形主视觉（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "默认几何形状与标题的物理 hero 展示，不是完整网站。",
    "evidence": [
      "batches/kokonut-07/shape-hero.tsx",
      "batches/kokonut-07/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:plucked-text",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "拨弦文字（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "Good vibrations 拨弦文字波动实验。",
    "evidence": [
      "batches/kokonut-07/plucked-text.tsx",
      "batches/kokonut-07/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:scroll-index",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "滚动章节索引（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "原默认文章及 h2/h3 索引、点击/拖动定位；不是空 children，保留阅读组件。",
    "evidence": [
      "batches/kokonut-07/scroll-index.tsx",
      "batches/kokonut-07/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:slot-picker",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "时段选择器（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。存在本地模拟成功或空业务回调，不能当实际服务结果，需透明提示。",
    "deliveredScope": "固定日期可用时段/时长/拖动/键盘；未传 onBook 仍 booked，本地选择不代表预约。",
    "evidence": [
      "batches/kokonut-07/slot-picker.tsx",
      "batches/kokonut-07/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:signature-pad",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "速度感应签名板（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "Canvas 本地笔迹、Undo/Clear，不签署文书或提交。",
    "evidence": [
      "batches/kokonut-07/signature-pad.tsx",
      "batches/kokonut-07/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:stack-panel",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "层叠信息面板（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "三层工作区设置导航与本地 theme/density/alerts 状态，不改变账户设置。",
    "evidence": [
      "batches/kokonut-08/stack-panel.tsx",
      "batches/kokonut-08/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:stay-picker",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "住宿日期选择卡（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。存在本地模拟成功或空业务回调，不能当实际服务结果，需透明提示。",
    "deliveredScope": "示例夜价/日期范围及限制；未传 onReserve 仍 Reserved，不实际订房。",
    "evidence": [
      "batches/kokonut-08/stay-picker.tsx",
      "batches/kokonut-08/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:wheel-picker",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "惯性滚轮选择器（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "多列滚轮的本地吸附值、键盘/拖动，不保存服务设置。",
    "evidence": [
      "batches/kokonut-08/wheel-picker.tsx",
      "batches/kokonut-08/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:uptime-card",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "服务状态时间条（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定服务运行历史/时间条与提示，不监测生产服务。",
    "evidence": [
      "batches/kokonut-08/uptime-card.tsx",
      "batches/kokonut-08/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:timezone-planner",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "时区会议规划器（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "默认人员的时区时间窗口和最佳时间搜索，本地推算，不发邀请。",
    "evidence": [
      "batches/kokonut-08/timezone-planner.tsx",
      "batches/kokonut-08/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "kokonut:topo-background",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "等高线纹理背景（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "Canvas 等高线动态背景与默认内容，材质实验。",
    "evidence": [
      "batches/kokonut-08/topo-background.tsx",
      "batches/kokonut-08/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:action-node",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "折角自动化节点（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "节点角落操作展开/选亮，参考局部控件，不是完整节点工作流。",
    "evidence": [
      "batches/bencho-02/action-node.tsx",
      "batches/bencho-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:drag-ball",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "可挤压拖曳球（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "拖动球体形变与回弹，物理实验。",
    "evidence": [
      "batches/bencho-02/drag-ball.tsx",
      "batches/bencho-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:escape",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "躲避指针控件（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "躲避指针并最终可按的按钮，趣味交互，不是常规业务按钮。",
    "evidence": [
      "batches/bencho-02/escape.tsx",
      "batches/bencho-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:eye-tracker",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "跟随指针的双眼（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "眼睛跟随、固定短句打字与表情，非对话模型。",
    "evidence": [
      "batches/bencho-02/eye-tracker.tsx",
      "batches/bencho-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:image-accordion",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "图片伸缩手风琴（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "图片手风琴布局/邻项让位；原图已有本地 SVG 替代，不能称原照片效果。",
    "evidence": [
      "batches/bencho-03/image-accordion.tsx",
      "batches/bencho-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:liq-create",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "液态展开创建菜单（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "胶囊展开菜单，选项只关闭，不创建文件/项目。",
    "evidence": [
      "batches/bencho-03/liq-create.tsx",
      "batches/bencho-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:magnet-select",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "磁性挤压选项（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "磁性选项膨胀和挤压，局部选择控件；素材按本地替代范围。",
    "evidence": [
      "batches/bencho-03/magnet-select.tsx",
      "batches/bencho-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:palette",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "动态配色抽签卡（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "本地调色板生成与颜色过渡，不调用外部设计服务。",
    "evidence": [
      "batches/bencho-03/palette.tsx",
      "batches/bencho-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:particles",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "指针弹簧粒子（交互实验）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "指针推开粒子/点击换形的物理动效。",
    "evidence": [
      "batches/bencho-04/particles.tsx",
      "batches/bencho-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:pull",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "弹性下拉刷新卡（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "下拉阈值后切换固定读数的模拟刷新，不访问余额服务。",
    "evidence": [
      "batches/bencho-04/pull.tsx",
      "batches/bencho-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:seek",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "形变搜索入口（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "搜索入口展开/输入/短暂 busy；没有检索结果或搜索服务。",
    "evidence": [
      "batches/bencho-04/seek.tsx",
      "batches/bencho-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:slosh",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "重量感液体滑块（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "滑块液体惯性与数值变化，独立输入材质。",
    "evidence": [
      "batches/bencho-04/slosh.tsx",
      "batches/bencho-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:stacked-bars",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可重组堆叠柱状图（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "固定数据日/周柱条重组与提示，不是实时分析面板。",
    "evidence": [
      "batches/bencho-04/stacked-bars.tsx",
      "batches/bencho-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:step-player",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "分步播放进度条（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "本地步骤进度/播放暂停/节点选择，不执行实际任务或媒体。",
    "evidence": [
      "batches/bencho-04/step-player.tsx",
      "batches/bencho-04/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:time-scrubber",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "惯性时间尺（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "时间刻度拖动/甩动/吸附，局部输入组件。",
    "evidence": [
      "batches/bencho-05/time-scrubber.tsx",
      "batches/bencho-05/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:asset-swap",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "资产交换动效卡（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "默认币种/金额换算和上下互换，不连接钱包或交易；汇率为固定样例。",
    "evidence": [
      "batches/bencho-02/asset-swap.tsx",
      "batches/bencho-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:card-swap",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "景深抛卡堆（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "原照片卡堆点击/甩动换序；当前图片为本地替代 SVG，不等于原照片视觉。",
    "evidence": [
      "batches/bencho-02/card-swap.tsx",
      "batches/bencho-02/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "bencho:image-compare",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "惯性图片比较器（组件参考）",
    "reason": "保留原独立交互/展示参考，范围限定为实际默认演示。",
    "deliveredScope": "分割线惯性/弯曲图像比较；本地替代 SVG 对照，不代表真实摄影修图结果。",
    "evidence": [
      "batches/bencho-03/image-compare.tsx",
      "batches/bencho-03/source.zip!/src/main.tsx"
    ]
  },
  {
    "id": "uiverse:clock-material",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "双针是等待动效而非真实时间",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "双针是等待动效而非真实时间；原CSS、用户启动",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/uiverse-materials-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/uiverse-materials-01/clock.html"
    ]
  },
  {
    "id": "verlet:translucent-cloth",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "20×20原约束布料",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "20×20原约束布料；Canvas/指针几何既有测试为桩，非真实布料工程",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/verlet-01/ADAPTATION.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/verlet-01/index.html"
    ]
  },
  {
    "id": "mafs:bezier-construction",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原四控制点Bernstein曲线",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原四控制点Bernstein曲线；停止保t但Play重启，不假称续播",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/mafs-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/mafs-01/bezier-construction.html"
    ]
  },
  {
    "id": "zdog:spatial-houses",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原双屋SVG投影与拖转",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原双屋SVG投影与拖转；原屋几何保留，原创响应宿主",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/zdog-01/ADAPTATION.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/zdog-01/index.html"
    ]
  },
  {
    "id": "echarts:parallel-strategy-lens",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原ECharts刷选action真实active集合",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原ECharts刷选action真实active集合；原创12策略数据/宿主，不是上游整页",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/echarts-parallel-01/ADAPTATION.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/echarts-parallel-01/index.html"
    ]
  },
  {
    "id": "paperjs:boolean-material",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Paper布尔引擎与方环模型",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Paper布尔引擎与方环模型；仅并/交/差三操作，去自主环绕",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/paperjs-01/ADAPTATION.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/paperjs-01/index.html"
    ]
  },
  {
    "id": "impress:spatial-brief",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原CSS3D引擎和demo位置",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原CSS3D引擎和demo位置；六章原创文字，非上游宣传文或真实报告",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/impress-01/ADAPTATION.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/impress-01/index.html"
    ]
  },
  {
    "id": "codehike:official-scrollycoding",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原七章Scrollycoding、Selection/Scroller/Pre",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原七章Scrollycoding、Selection/Scroller/Pre；构建时高亮，代码不执行",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/codehike-01/ADAPTATION.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/codehike-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/codehike-01/index.html"
    ]
  },
  {
    "id": "openseadragon:local-space-reader",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原Viewer/HTMLDrawer/Navigator",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Viewer/HTMLDrawer/Navigator；原创单幅SVG，不是多级瓦片或上游完整页",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/openseadragon-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/openseadragon-01/index.html"
    ]
  },
  {
    "id": "spring:goo-blobs",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原goo-blobs三级useTrail/融合矩阵",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原goo-blobs三级useTrail/融合矩阵；宿主暂停与坐标适配，非流体模拟",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/spring-goo-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/spring-goo-01/index.html"
    ]
  },
  {
    "id": "speedscope:synthetic-agent-flamegraph",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原speedscope三视图/GLSL",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原speedscope三视图/GLSL；两合成trace非实测性能，GPU成功路径只替身验证",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/speedscope-01/ADAPTATION.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/speedscope-01/index.html"
    ]
  },
  {
    "id": "wgo:branching-go-study",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原WGo2.3.1阅读器/SGF分支和提子",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原WGo2.3.1阅读器/SGF分支和提子；原创9×9教学非实战录像/AI",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/wgo-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/wgo-01/index.html"
    ]
  },
  {
    "id": "revealjs:scrolling-animated-brief",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原scroll八个文字/形变/代码章节",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原scroll八个文字/形变/代码章节；两图片视频页明确排除",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/reveal-scroll-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/reveal-scroll-01/index.html"
    ]
  },
  {
    "id": "proton:gravity-well-trails",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Proton300粒子/16引力井",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Proton300粒子/16引力井；Canvas像素未验，不是物理精密工具",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/proton-gravity-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/proton-gravity-01/index.html"
    ]
  },
  {
    "id": "skeuos:tactile-controls",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原完整Skeuos控件",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原完整Skeuos控件；Save/send等为样式演示，Google字体移除",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/skeuos-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/skeuos-01/index.html"
    ]
  },
  {
    "id": "sketchbook:datepicker",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原Controlled日期选择",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Controlled日期选择；local日期，无界限故事/方向键roving，原Clear可用",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/sketchbook-date-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/sketchbook-date-01/index.html"
    ]
  },
  {
    "id": "98css:desktop-control-showcase",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原98.css37组例",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原98.css37组例；表格选行/原生控件，Tab与窗口按钮无管理逻辑",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/98css-controls-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/98css-controls-01/index.html"
    ]
  },
  {
    "id": "7css:aero-glass-showcase",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原7.css29例/10partial",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原7.css29例/10partial；Lucide替五PNG角色、system字体、非完整桌面",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/seven-css-01/aero/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/seven-css-01/aero/index.html"
    ]
  },
  {
    "id": "codrops:collaborative-type",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原第11章双文字块/脚本光标Replay",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原第11章双文字块/脚本光标Replay；非联网协作，字体/纹理未载",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/collaborative-type-01/README.md",
      "ui-collaborative-type-local/src/main.js",
      "ui-runtime-health-integration/apps/atlas-sample/batches/collaborative-type-01/index.html"
    ]
  },
  {
    "id": "neobrutalism:orbital-star-landing",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原Neobrutalism首页26星",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Neobrutalism首页26星；64指原目录数量，本地CTA只范围回执",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/neobrutalism-landing-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/neobrutalism-landing-01/index.html"
    ]
  },
  {
    "id": "m4tt72:command-navigation-site",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原Svelte命令站",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Svelte命令站；calc/convert/todo真实本地，外发命令明确不执行",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/m4tt-terminal-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/m4tt-terminal-01/index.html"
    ]
  },
  {
    "id": "hugo-paper:paper-reading-site",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原HugoPaper完整Emoji Support",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原HugoPaper完整Emoji Support；真实Hugo模板，单篇菜单主题，不是发布服务",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/hugo-paper-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/hugo-paper-01/index.html"
    ]
  },
  {
    "id": "mattertools:physical-scene-inspector",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原MatterTools Basic/Inspector/Gui",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原MatterTools Basic/Inspector/Gui；50物体与内存快照，图标CSS替换，禁文件出入",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/mattertools-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/mattertools-01/index.html"
    ]
  },
  {
    "id": "meny:folded-page-navigation",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原Meny四方向变换/遮罩",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Meny四方向变换/遮罩；原创正文与CSS纹理，非远程iframe菜单",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/fold-01/meny/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/fold-01/meny/index.html"
    ]
  },
  {
    "id": "oridomi:folded-dom-scenes",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原OriDomi clone/panel/shader折叠",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原OriDomi clone/panel/shader折叠；原创HTML纸面替原图片，reduced按钮仍可用",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/fold-01/oridomi/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/fold-01/oridomi/index.html"
    ]
  },
  {
    "id": "paperlab:physical-paper-presets",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Paperlab六纸预设子集",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Paperlab六纸预设子集；WebGL缺失明确fallback，不假冒GPU成功或全19编辑器",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/paperlab-presets-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/paperlab-presets-01/index.html"
    ]
  },
  {
    "id": "augmented-ui:cut-corner-surfaces",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原augmented-ui四角组合CSS",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原augmented-ui四角组合CSS；原创小画廊，不是原完整应用",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/augmented-gallery-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/augmented-gallery-01/index.html"
    ]
  },
  {
    "id": "nescss:pixel-message-balloons",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原NES Storybook气泡六状态",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原NES Storybook气泡六状态；system等宽替PressStart，非聊天服务",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/nes-balloons-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/nes-balloons-01/index.html"
    ]
  },
  {
    "id": "bootstra386:dos-component-language",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原BOOTSTRA十完整静态例",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原BOOTSTRA十完整静态例；Fixedsys/插件不打包，非DOS仿真",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/bootstra386-01/controls/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/bootstra386-01/controls/index.html"
    ]
  },
  {
    "id": "css-doodle:generative-pattern-surface",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原css-doodle README16格规则",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原css-doodle README16格规则；只读非在线编辑器，未用noise去除",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/cssdoodle-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/cssdoodle-01/index.html"
    ]
  },
  {
    "id": "systemcss:monochrome-control-language",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原System.css25例",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原System.css25例；system字体/原SVG，无窗口管理器",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/system-controls-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/system-controls-01/index.html"
    ]
  },
  {
    "id": "obnoxious:expressive-text-motion",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Obnoxious四动效",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Obnoxious四动效；Strobe整段移除，默认静态/Stop/reduced，非像素安全验收",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/obnoxious-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/obnoxious-01/index.html"
    ]
  },
  {
    "id": "psone:console-control-scene",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原PSone五完整章节",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原PSone五完整章节；无图标/游戏标志与未闭字体，非游戏或主机功能",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/psone-css-01/console/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/psone-css-01/console/index.html"
    ]
  },
  {
    "id": "codrops:scroll-typography-scenes",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Codrops Set1十五排版场景",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Codrops Set1十五排版场景；字体fallback明显不同，无Set2，reduced变化需重开",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/scroll-typography-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/scroll-typography-01/index.html"
    ]
  },
  {
    "id": "hanziwriter:stroke-practice-scene",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "原HanziWriter我人永三字数据/识别",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原HanziWriter我人永三字数据/识别；原轨迹匹配非预设完成，非全字库",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/hanziwriter-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/hanziwriter-01/index.html"
    ]
  },
  {
    "id": "threejs:spatial-element-table",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原Three CSS3D118元素四布局",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原Three CSS3D118元素四布局；非WebGL/化学模拟，遮挡与触控未验",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/three-css3d-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/three-css3d-01/index.html"
    ]
  },
  {
    "id": "tfplayground:decision-boundary-training",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原NN训练/特征/网络控制",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原NN训练/特征/网络控制；真实本地损失，系统符号代字体图标，非远程服务",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/tfplayground-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/tfplayground-01/index.html"
    ]
  },
  {
    "id": "iro:multi-handle-color-wheel",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "原iro demo完整布局和色轮引擎",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原iro demo完整布局和色轮引擎；原创外壳/HEX辅助，不称原轮盘有键盘导航",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/iro-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/iro-01/index.html"
    ]
  },
  {
    "id": "svgfilter:node-material-editor",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原SVGFilter完整节点/参数/预览/代码",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原SVGFilter完整节点/参数/预览/代码；原创初始链，64节点有界，外部媒体禁用",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/svgfilter-editor-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/svgfilter-editor-01/index.html"
    ]
  },
  {
    "id": "codesurfer:code-walkthrough-deck",
    "recommendation": "retain",
    "layer": "page",
    "scopeLabel": "原CodeSurfer单栏4步/双栏5步",
    "reason": "保留明确范围内的原示例/组件或原引擎场景；不因静态、无后台或未做native验收降级。范围差异单列，不冒称全站完整或原生通过。",
    "deliveredScope": "原CodeSurfer单栏4步/双栏5步；照片4步未接，非可执行代码编辑器",
    "evidence": [
      "ui-runtime-health-integration/apps/atlas-sample/batches/codesurfer-01/README.md",
      "ui-runtime-health-integration/apps/atlas-sample/batches/codesurfer-01/index.html"
    ]
  },
  {
    "id": "fancy:physics-attractor-system",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "光标引力与重力拖动实验",
    "reason": "宿主切原Attractor/Gravity两模式和重置；原Matter物理交互非真实物理测量，几何/指针像素未验。不因两个模式同条或无后台降级。",
    "deliveredScope": "宿主切原Attractor/Gravity两模式和重置；原Matter物理交互非真实物理测量，几何/指针像素未验。不因两个模式同条或无后台降级。",
    "evidence": [
      "/tmp/ui-fancy-adapt/src2/main.tsx",
      "/tmp/ui-fancy-adapt/src2/fancy/examples/physics/cursor-attractor-and-gravity-demo.tsx",
      "/tmp/ui-fancy-adapt/src2/fancy/examples/physics/gravity-demo.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "fancy:svg-path-motion",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "SVG路径移动实验",
    "reason": "原曲线路径与自动3秒元素运动、hover放大；照片已换本地原创SVG，非原摄影或业务流程。",
    "deliveredScope": "原曲线路径与自动3秒元素运动、hover放大；照片已换本地原创SVG，非原摄影或业务流程。",
    "evidence": [
      "/tmp/ui-fancy-adapt/src/main.tsx",
      "/tmp/ui-fancy-adapt/src/fancy/examples/blocks/element-along-svg-path-demo.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "fancy:parallax-floating",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "浮动图片视差实验",
    "reason": "原ParallaxFloating图层与指针偏移，媒体改本地几何图；保视差组件，不冒原照片完整场景。",
    "deliveredScope": "原ParallaxFloating图层与指针偏移，媒体改本地几何图；保视差组件，不冒原照片完整场景。",
    "evidence": [
      "/tmp/ui-fancy-adapt/src2/main.tsx",
      "/tmp/ui-fancy-adapt/src2/fancy/examples/image/parallax-floating-demo.tsx",
      "/tmp/ui-fancy-adapt/src2/fancy/components/image/parallax-floating.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "spring:springy-boxes",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "弹簧方块GPU实验",
    "reason": "原35块Three网格与每3秒随机位置/颜色/旋转弹簧过渡；reduced静止。不代表实时数据，原GPU像素未验。",
    "deliveredScope": "原35块Three网格与每3秒随机位置/颜色/旋转弹簧过渡；reduced静止。不代表实时数据，原GPU像素未验。",
    "evidence": [
      "ui-spatial-gpu-next/src/spring/App.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "blode:controls",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "本地主题参数组件",
    "reason": "原颜色/饱和度/间距等控制器和局部状态，宿主明确不改变账户设置；不是完整应用设置保存。",
    "deliveredScope": "原颜色/饱和度/间距等控制器和局部状态，宿主明确不改变账户设置；不是完整应用设置保存。",
    "evidence": [
      "ui-blode-adapt/preview/src/main.tsx",
      "ui-blode-adapt/preview/src/controls.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "blode:ios-cards",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "展开式编辑卡片",
    "reason": "原selectedId共享布局与List/Item关闭，照片替原创本地插画已明示；是编辑式内容浏览组件，不是真实内容发布。",
    "deliveredScope": "原selectedId共享布局与List/Item关闭，照片替原创本地插画已明示；是编辑式内容浏览组件，不是真实内容发布。",
    "evidence": [
      "ui-blode-spatial/build/ios-cards.tsx",
      "ui-blode-spatial/src/app/ios-cards/ios-cards-block.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "blode:sticky-notes",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "SVG绘画与卷角便签",
    "reason": "原SVG笔迹/颜色/Three卷角，store仅内存；WebGL2不可用时笔迹仍可用但明确不能卷角，不假造GPU成功。复用既往源/生命周期审计，当前再读host。",
    "deliveredScope": "原SVG笔迹/颜色/Three卷角，store仅内存；WebGL2不可用时笔迹仍可用但明确不能卷角，不假造GPU成功。复用既往源/生命周期审计，当前再读host。",
    "evidence": [
      "ui-blode-sticky/build/main.tsx",
      "ui-blode-sticky/build/src/store.ts",
      "ui-blode-sticky/build/src/sticky-notes-block.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "blode:timed-undo",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "限时撤销动作状态",
    "reason": "原10秒倒数/再次点击取消和完成后回初态，只有本地状态；宿主明确不删除账户或真实数据。",
    "deliveredScope": "原10秒倒数/再次点击取消和完成后回初态，只有本地状态；宿主明确不删除账户或真实数据。",
    "evidence": [
      "ui-blode-practical/src/undo.tsx",
      "ui-blode-practical/src/timed-undo-block.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "thinking-orbs:state-explorer",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "九态Canvas视觉反馈",
    "reason": "原ThinkingOrb引擎九状态、暂停/明暗与64/20px示例；无麦克风或模型，九态不计九族。",
    "deliveredScope": "原ThinkingOrb引擎九状态、暂停/明暗与64/20px示例；无麦克风或模型，九态不计九族。",
    "evidence": [
      "ui-thinking-orbs/vault/main.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "pqoqubbw:animated-icons",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "动画图标浏览器",
    "reason": "真实原glyph动画、搜索/精选切换/分页、hover与选择；只原系列入口，不按glyph数量当独立组件数，状态变体也非新族。",
    "deliveredScope": "真实原glyph动画、搜索/精选切换/分页、hover与选择；只原系列入口，不按glyph数量当独立组件数，状态变体也非新族。",
    "evidence": [
      "ui-animated-icons/preview/src/main.tsx",
      "ui-animated-icons/preview/src/model.ts"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "elevenlabs:matrix",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "点阵状态显示",
    "reason": "原7×7帧和数字，默认暂停、选择pulse/snake/wave或数字，非实际Agent遥测；本轮不声称真实可听或native像素验收。",
    "deliveredScope": "原7×7帧和数字，默认暂停、选择pulse/snake/wave或数字，非实际Agent遥测；本轮不声称真实可听或native像素验收。",
    "evidence": [
      "ui-elevenlabs-adapt/preview/src/entry-matrix.tsx",
      "ui-elevenlabs-adapt/preview/src/demos/matrix.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "elevenlabs:waveform",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "波形定位组件",
    "reason": "原AudioScrubber拖动/键盘时间定位，固定数学信号，不录音也不播放；本轮不声称真实可听或native像素验收。",
    "deliveredScope": "原AudioScrubber拖动/键盘时间定位，固定数学信号，不录音也不播放；本轮不声称真实可听或native像素验收。",
    "evidence": [
      "ui-elevenlabs-adapt/preview/src/entry-waveform.tsx",
      "ui-elevenlabs-adapt/preview/src/demos/waveform.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "elevenlabs:audio-player",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "本地测试音播放器",
    "reason": "原音频播放/暂停/进度/倍速组件，宿主本地产生8秒PCM提示音，无语音/云API；本轮不声称真实可听或native像素验收。",
    "deliveredScope": "原音频播放/暂停/进度/倍速组件，宿主本地产生8秒PCM提示音，无语音/云API；本轮不声称真实可听或native像素验收。",
    "evidence": [
      "ui-elevenlabs-adapt/preview/src/entry-audio-player.tsx",
      "ui-elevenlabs-adapt/preview/src/demos/audio-player.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "elevenlabs:transcript",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "逐词时间轴组件",
    "reason": "预置文字与等距时间戳对合成提示音定位，明确不是语音识别；点击词seek是真原音频元素时间操作；本轮不声称真实可听或native像素验收。",
    "deliveredScope": "预置文字与等距时间戳对合成提示音定位，明确不是语音识别；点击词seek是真原音频元素时间操作；本轮不声称真实可听或native像素验收。",
    "evidence": [
      "ui-elevenlabs-adapt/preview/src/entry-transcript.tsx",
      "ui-elevenlabs-adapt/preview/src/demos/transcript.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "winbox:task-room",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "可移动窗口工作区",
    "reason": "原WinBox移动/尺寸/最小化/重开，宿主原创checklist、真实本地reference过滤和scratchpad；关闭重开仍页内内存，不会永久保存。",
    "deliveredScope": "原WinBox移动/尺寸/最小化/重开，宿主原创checklist、真实本地reference过滤和scratchpad；关闭重开仍页内内存，不会永久保存。",
    "evidence": [
      "ui-winbox-adapt/build/main.js"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "mind-elixir:thought-map",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "本地思维导图编辑",
    "reason": "原MindElixir编辑/子节点/折叠/history与居中，宿主原创研究seed及控制条；不连接AI或远程存储。",
    "deliveredScope": "原MindElixir编辑/子节点/折叠/history与居中，宿主原创研究seed及控制条；不连接AI或远程存储。",
    "evidence": [
      "ui-mind-elixir-next/build/main.ts"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "d3-sankey:workload-flow",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "本地工作分配桑基图",
    "reason": "原D3引擎按虚构100单位计算宽度，宿主slider/聚焦/节点移动与数值表；非模型用量、账单或实时数据。",
    "deliveredScope": "原D3引擎按虚构100单位计算宽度，宿主slider/聚焦/节点移动与数值表；非模型用量、账单或实时数据。",
    "evidence": [
      "ui-sankey-adapt/build/main.js"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "shiki-magic-move:code-evolution",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "预编译代码演化讲解",
    "reason": "原ShikiMagicMove token动画、四步前后/播放停止；预编译TypeScript示例只展示不执行，不称代码编辑器。",
    "deliveredScope": "原ShikiMagicMove token动画、四步前后/播放停止；预编译TypeScript示例只展示不执行，不称代码编辑器。",
    "evidence": [
      "ui-shiki-move-adapt/src/main.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "d3-geo:context-globe",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "地理上下文旋转示意",
    "reason": "原D3正射投影/真实land地形，宿主虚构城市任务/拖转/方向键/缩放；不定位跟踪，非导航地图或真实协作状态。",
    "deliveredScope": "原D3正射投影/真实land地形，宿主虚构城市任务/拖转/方向键/缩放；不定位跟踪，非导航地图或真实协作状态。",
    "evidence": [
      "ui-globe-adapt/build/main.js"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "driver:anchor-explainer",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "真实控件锚点解释",
    "reason": "原Driver几何开洞定位，宿主原创brief/evidence/decision控件可在聚光中继续操作；批准只本地状态不发送或调度。",
    "deliveredScope": "原Driver几何开洞定位，宿主原创brief/evidence/decision控件可在聚光中继续操作；批准只本地状态不发送或调度。",
    "evidence": [
      "ui-driver-adapt/build/main.ts"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "uiverse:water-material",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "气泡开关与水滴材质",
    "reason": "原气泡checkbox真实切换，水滴仅CSS视觉，主动播放/复位；不控制真实设置，不按两种材质拆新增条目。",
    "deliveredScope": "原气泡checkbox真实切换，水滴仅CSS视觉，主动播放/复位；不控制真实设置，不按两种材质拆新增条目。",
    "evidence": [
      "ui-uiverse-adapt/delivery/water.html",
      "ui-uiverse-adapt/delivery/runtime.js"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "animata:aperture-reveal",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "滚动光圈叙事段",
    "reason": "有效滚动组件；替代图仍沿旧山景alt需修正，Plan the climb仅#plan无真实计划服务。",
    "deliveredScope": "原Primary ridge故事、640px内滚动、测量开口/clip/字幕与CTA时机；照片换几何SVG。",
    "evidence": [
      "ui-full-quality-B4-sub/extracted/animata4/src/main.tsx",
      "ui-full-quality-B4-sub/extracted/animata4/src/animata/scroll/aperture-reveal.stories.tsx",
      "ui-full-quality-B4-sub/extracted/animata4/src/animata/scroll/aperture-reveal.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "animata:stacked-sections",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "堆叠滚动段落",
    "reason": "原叙事空间组件，不要求业务后台；几何与实际滚动像素本轮未验。",
    "deliveredScope": "原Primary内滚动、多Pane sticky堆叠和缩放drama效果；系统字体替代。",
    "evidence": [
      "ui-full-quality-B4-sub/extracted/animata4/src/main.tsx",
      "ui-full-quality-B4-sub/extracted/animata4/src/animata/scroll/stacked-sections.stories.tsx",
      "ui-full-quality-B4-sub/extracted/animata4/src/animata/scroll/stacked-sections.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "animata:transaction-list",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "交易行到收据转场",
    "reason": "明确虚构金额无支付；列表详情是真本地状态，不是金融系统。",
    "deliveredScope": "原共享布局选中/返回；宿主3↔5条虚构记录，原创通用图标及卡尾0000。",
    "evidence": [
      "ui-animata-receipt-adapt/preview/src/main.tsx",
      "ui-animata-receipt-adapt/preview/src/transaction-list.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "animata:product-features",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "商品特性展示段",
    "reason": "保展示组件，不称完整商店；产品名/alt与几何替图不一致需说明，CTA宜禁用。",
    "deliveredScope": "原陶瓷标题/三卡春动画；三原产品图替几何SVG，Ready to clay无handler。",
    "evidence": [
      "ui-full-quality-B4-sub/extracted/animata1/src/main.tsx",
      "ui-full-quality-B4-sub/extracted/animata1/src/animata/hero/product-features.stories.tsx",
      "ui-full-quality-B4-sub/extracted/animata1/src/animata/hero/product-features.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "eldora:header-01",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "导航页头与移动抽屉",
    "reason": "保页头不是完整站点；原Link适配丢onClick使部分导航不执行，已声明无目标。",
    "deliveredScope": "原Navbar滚动样式、drawer及theme；Hero/Section为原占位页；链接适配禁跳转。",
    "evidence": [
      "ui-eldora-pair-local/main-header-01.tsx",
      "ui-eldora-pair-local/src/link.tsx",
      "ui-eldora-pair-local/src/header-01/page.tsx",
      "ui-eldora-pair-local/src/header-01/components/navbar.tsx",
      "ui-eldora-pair-local/src/header-01/components/nav-menu.tsx",
      "ui-eldora-pair-local/src/header-01/components/theme-toggle.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "eldora:github-inline-comments",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "代码差异行内评论",
    "reason": "本地审阅组件完整；头像已替代，评论不是远端发送。",
    "deliveredScope": "原fixed diff、打开行thread、输入追加评论、resolve/关闭；不连GitHub。",
    "evidence": [
      "/tmp/ui-eldora-adapt/src2/main.tsx",
      "/tmp/ui-eldora-adapt/src2/registry/eldoraui/github-inline-comments.tsx",
      "/tmp/ui-eldora-adapt/src2/registry/example/github-inline-comments-demo.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "eldora:logo-timeline",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "标识轨道时间线",
    "reason": "保品牌标识视觉组件，非集成服务；本轮读原demo及组件。",
    "deliveredScope": "原多行logo布局与CSS滚动/hover状态；没有真实公司合作或时间数据查询。",
    "evidence": [
      "/tmp/ui-eldora-adapt/src2/main.tsx",
      "/tmp/ui-eldora-adapt/src2/registry/eldoraui/logo-timeline.tsx",
      "/tmp/ui-eldora-adapt/src2/registry/example/logo-timeline-demo.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "eldora:novatrix-background",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "Novatrix着色器背景",
    "reason": "GPU视觉实验，不因无后台降级；本轮未原生GPU验收，错误/像素不作新增承诺。",
    "deliveredScope": "原OGL Triangle/fragment shader、时间与鼠标uniform；宿主500px背景场景。",
    "evidence": [
      "ui-gpu-heros-local/src/novatrix.tsx",
      "ui-gpu-heros-local/src/novatrix-background.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "eldora:integrations",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "图标流动集成背景",
    "reason": "名称integration指视觉展示，不连接真实服务。",
    "deliveredScope": "原6种Lucide图块随机四列、Marquee与入场动效；无连接按钮或OAuth。",
    "evidence": [
      "/tmp/ui-eldora-adapt/src/main.tsx",
      "/tmp/ui-eldora-adapt/src/registry/eldoraui/integrations.tsx",
      "/tmp/ui-eldora-adapt/src/registry/example/integrations-demo.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "eldora:map",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "地图标记悬停视觉",
    "reason": "不是可缩放/寻址真实地图，保位置标记材质实验。",
    "deliveredScope": "原固定坐标Marker悬停弹入；底图及头像全部本地原创SVG替代。",
    "evidence": [
      "/tmp/ui-eldora-adapt/src2/main.tsx",
      "/tmp/ui-eldora-adapt/src2/registry/eldoraui/map.tsx",
      "/tmp/ui-eldora-adapt/src2/registry/example/map-demo.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "eldora:architecture-animation",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "架构路径动画",
    "reason": "不执行npx或部署架构；完整原动效图可保。",
    "deliveredScope": "原SVG Registry/AI/Cobe连线与文字Motion/SMIL编排；命令是标签。",
    "evidence": [
      "/tmp/ui-eldora-adapt/src/main.tsx",
      "/tmp/ui-eldora-adapt/src/registry/eldoraui/architecture-animation.tsx",
      "/tmp/ui-eldora-adapt/src/registry/example/architecture-animation-demo.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "eldora:holographic-card",
    "recommendation": "retain",
    "layer": "experiment",
    "scopeLabel": "全息卡片光泽",
    "reason": "保材质实验非原照片卡；像素本轮未验。",
    "deliveredScope": "原pointer坐标→spring旋转/shine，原图被原创几何SVG替代；旅/創世文字。",
    "evidence": [
      "/tmp/ui-eldora-adapt/src/main.tsx",
      "/tmp/ui-eldora-adapt/src/registry/eldoraui/holographic-card.tsx",
      "/tmp/ui-eldora-adapt/src/registry/example/holographic-card-demo.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "orb:push-to-talk",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "按住说话状态示例",
    "reason": "已显式无麦克风音频或AI；有效输入状态组件。",
    "deliveredScope": "原固定转写fixture、按住/样例播放/停止、可编辑草稿/本地send列表/失败分支。",
    "evidence": [
      "ui-orb-adapt/src/main.tsx",
      "ui-orb-adapt/src/recipes/push-to-talk.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "orb:guided-onboarding",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "语音引导式本地步骤",
    "reason": "仅in-memory draft不创建服务器workspace，页面明确。",
    "deliveredScope": "原名称/可见性/审核三步，guide/apply、快照Undo、模拟fail/stop。",
    "evidence": [
      "ui-orb-adapt/src/main.tsx",
      "ui-orb-adapt/src/recipes/guided-onboarding.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "orb:document-qa",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "带引用的问答状态",
    "reason": "不是检索模型，已明示fixture；比任意输入同答更有实际规则交互。",
    "deliveredScope": "原refund/viewer/export关键词选择固定三文档答案与citations；未知query明确无匹配。",
    "evidence": [
      "ui-orb-adapt/src/main.tsx",
      "ui-orb-adapt/src/recipes/document-qa.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "beautiful-ui:prompt-bar",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "胶囊提示输入",
    "reason": "连接/模型/附件名均模拟且可见说明，无上传/外发。",
    "deliveredScope": "原输入/模型来源菜单/预列附件/模拟听写，onSend仅宿主output回显。",
    "evidence": [
      "ui-beautiful-adapt/src/main.tsx",
      "ui-beautiful-adapt/src/components/primitives/PromptBar.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  },
  {
    "id": "beautiful-ui:selection-actions",
    "recommendation": "retain",
    "layer": "component",
    "scopeLabel": "选文改写浮条",
    "reason": "有效上下文操作状态示例，已有明确固定改写说明，不冒智能编辑。",
    "deliveredScope": "原预置选文、动作菜单、thinking/stream/result、Keep本地接受及Discard；同一固定rewrite，Explain不可用。",
    "evidence": [
      "ui-beautiful-adapt/src/main.tsx",
      "ui-beautiful-adapt/src/components/primitives/SelectionActions.tsx"
    ],
    "reviewBasis": "实际入口、宿主和组件源码范围核查（部分复用既有专项审计）；本轮未 DOM/native 复验"
  }
]
