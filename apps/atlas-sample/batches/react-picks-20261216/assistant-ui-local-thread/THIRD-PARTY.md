# 构建产物依赖许可（由 esbuild metafile 生成）

上游 https://github.com/assistant-ui/assistant-ui @ 7cd3559dd666731848c327baaa82cae28ad177cd，许可 MIT（见 LICENSE）。

## 打包进 runtime.js 的第三方包

| 包 | 版本 | 许可（package.json） |
|---|---|---|
| @babel/runtime | 7.29.19 | MIT |
| @floating-ui/core | 1.8.0 | MIT |
| @floating-ui/dom | 1.8.0 | MIT |
| @floating-ui/react-dom | 2.1.9 | MIT |
| @floating-ui/utils | 0.2.12 | MIT |
| @radix-ui/react-accessible-icon | 1.2.3 | MIT |
| @radix-ui/react-accordion | 1.3.4 | MIT |
| @radix-ui/react-alert-dialog | 1.2.4 | MIT |
| @radix-ui/react-arrow | 1.1.20 | MIT |
| @radix-ui/react-aspect-ratio | 1.2.3 | MIT |
| @radix-ui/react-avatar | 1.3.4 | MIT |
| @radix-ui/react-checkbox | 1.4.4 | MIT |
| @radix-ui/react-collapsible | 1.2.4 | MIT |
| @radix-ui/react-collection | 1.2.3 | MIT |
| @radix-ui/react-compose-refs | 1.1.7 | MIT |
| @radix-ui/react-context | 1.3.2 | MIT |
| @radix-ui/react-context-menu | 2.4.4 | MIT |
| @radix-ui/react-dialog | 1.3.4 | MIT |
| @radix-ui/react-direction | 1.2.2 | MIT |
| @radix-ui/react-dismissable-layer | 1.2.4 | MIT |
| @radix-ui/react-dropdown-menu | 2.2.4 | MIT |
| @radix-ui/react-focus-guards | 1.2.2 | MIT |
| @radix-ui/react-focus-scope | 1.3.4 | MIT |
| @radix-ui/react-form | 0.3.3 | MIT |
| @radix-ui/react-hover-card | 1.2.4 | MIT |
| @radix-ui/react-id | 1.1.6 | MIT |
| @radix-ui/react-label | 2.1.20 | MIT |
| @radix-ui/react-menu | 2.2.4 | MIT |
| @radix-ui/react-menubar | 1.2.4 | MIT |
| @radix-ui/react-navigation-menu | 1.4.4 | MIT |
| @radix-ui/react-one-time-password-field | 0.2.4 | MIT |
| @radix-ui/react-password-toggle-field | 0.2.4 | MIT |
| @radix-ui/react-popover | 1.3.4 | MIT |
| @radix-ui/react-popper | 1.4.3 | MIT |
| @radix-ui/react-portal | 1.2.3 | MIT |
| @radix-ui/react-presence | 1.1.13 | MIT |
| @radix-ui/react-primitive | 2.2.3 | MIT |
| @radix-ui/react-progress | 1.2.4 | MIT |
| @radix-ui/react-radio-group | 1.5.4 | MIT |
| @radix-ui/react-roving-focus | 1.2.4 | MIT |
| @radix-ui/react-scroll-area | 1.4.3 | MIT |
| @radix-ui/react-select | 2.4.4 | MIT |
| @radix-ui/react-separator | 1.2.3 | MIT |
| @radix-ui/react-slider | 1.6.4 | MIT |
| @radix-ui/react-slot | 1.5.3 | MIT |
| @radix-ui/react-switch | 1.4.4 | MIT |
| @radix-ui/react-tabs | 1.2.4 | MIT |
| @radix-ui/react-toast | 1.3.4 | MIT |
| @radix-ui/react-toggle | 1.2.4 | MIT |
| @radix-ui/react-toggle-group | 1.2.4 | MIT |
| @radix-ui/react-toolbar | 1.2.4 | MIT |
| @radix-ui/react-tooltip | 1.4.4 | MIT |
| @radix-ui/react-use-callback-ref | 1.1.7 | MIT |
| @radix-ui/react-use-controllable-state | 1.3.3 | MIT |
| @radix-ui/react-use-effect-event | 0.0.7 | MIT |
| @radix-ui/react-use-escape-keydown | 1.1.8 | MIT |
| @radix-ui/react-use-is-hydrated | 0.1.5 | MIT |
| @radix-ui/react-use-layout-effect | 1.1.6 | MIT |
| @radix-ui/react-use-previous | 1.1.6 | MIT |
| @radix-ui/react-use-size | 1.1.7 | MIT |
| @radix-ui/react-visually-hidden | 1.2.16 | MIT |
| @radix-ui/utils | 0.0.5 | MIT |
| detect-node-es | 1.1.0 | MIT |
| get-nonce | 1.0.1 | MIT |
| nanoid | 6.0.2 | MIT |
| radix-ui | 1.8.4 | MIT |
| react | 19.3.1 | MIT |
| react-dom | 19.3.1 | MIT |
| react-remove-scroll | 2.7.2 | MIT |
| react-remove-scroll-bar | 2.3.9 | MIT |
| react-style-singleton | 2.2.3 | MIT |
| react-textarea-autosize | 8.5.9 | MIT |
| scheduler | 0.28.0 | MIT |
| secure-json-parse | 4.1.1 | BSD-3-Clause |
| tslib | 2.9.1 | 0BSD |
| use-callback-ref | 1.3.3 | MIT |
| use-composed-ref | 1.4.0 | MIT |
| use-isomorphic-layout-effect | 1.2.1 | MIT |
| use-latest | 1.3.0 | MIT |
| use-sidecar | 1.1.3 | MIT |
| zustand | 5.1.0 | MIT |

## 打包进的上游一方源码

- packages/tap/dist/core/helpers/execution-context.js
- packages/tap/dist/core/helpers/env.js
- packages/tap/dist/core/helpers/root.js
- packages/tap/dist/react-hooks/useMemoCache.js
- packages/tap/dist/react-shim/useReactMemoCache.js
- packages/tap/dist/react-shim/compiler-runtime.js
- packages/tap/dist/core/resource.js
- packages/tap/dist/core/withKey.js
- packages/tap/dist/react-hooks/utils/hookErrors.js
- packages/tap/dist/react-hooks/useEffect.js
- packages/tap/dist/react-hooks/useRef.js
- packages/tap/dist/core/context.js
- packages/tap/dist/core/helpers/throwAggregated.js
- packages/tap/dist/hooks/utils/depsShallowEqual.js
- packages/tap/dist/core/helpers/commit.js
- packages/tap/dist/react-hooks/useReducer.js
- packages/tap/dist/react-hooks/useState.js
- packages/tap/dist/react-hooks/useMemo.js
- packages/tap/dist/react-hooks/useCallback.js
- packages/tap/dist/react-hooks/useInsertionEffect.js
- packages/tap/dist/react-hooks/useEffectEvent.js
- packages/tap/dist/core/helpers/thenable.js
- packages/tap/dist/react-hooks/use.js
- packages/tap/dist/react-hooks/useSyncExternalStore.js
- packages/tap/dist/react-hooks/useDebugValue.js
- packages/tap/dist/react-shim/useReactEffectEvent.js
- packages/tap/dist/react-hooks/useId.js
- packages/tap/dist/react-hooks/useImperativeHandle.js
- packages/tap/dist/react-shim/index.js
- packages/tap/dist/core/react-dispatcher.js
- packages/tap/dist/core/ResourceFiber.js
- packages/tap/dist/core/scheduler.js
- packages/tap/dist/hooks/utils/useDevStrictMode.js
- packages/tap/dist/hooks/utils/useHostCell.js
- packages/tap/dist/hooks/utils/useResourceFiberHostUtils.js
- packages/tap/dist/hooks/useTapRoot.js
- packages/tap/dist/core/createTapRoot.js
- packages/tap/dist/hooks/useResource.js
- packages/tap/dist/hooks/utils/useRenderMemo.js
- packages/tap/dist/hooks/useResources.js
- packages/tap/dist/hooks/useTapHost.js
- packages/tap/dist/index.js
- packages/store/dist/utils/derived-hook.js
- packages/store/dist/utils/BaseProxyHandler.js
- packages/store/dist/utils/client-accessor.js
- packages/store/dist/utils/client-keys.js
- packages/store/dist/utils/optional-client-view.js
- packages/store/dist/utils/react-assistant-context.js
- packages/store/dist/attachTransformScopes.js
- packages/store/dist/types/events.js
- packages/store/dist/utils/tap-client-stack-context.js
- packages/store/dist/utils/tap-assistant-context.js
- packages/store/dist/utils/scoped-signal.js
- packages/store/dist/useClientResource.js
- packages/store/dist/utils/proxied-assistant-state.js
- packages/store/dist/utils/NotificationManager.js
- packages/store/dist/utils/destroy-signal-context.js
- packages/store/dist/utils/useHostDestroySignal.js
- packages/store/dist/utils/shallow-equal.js
- packages/store/dist/utils/useShallowStable.js
- packages/store/dist/utils/env.js
- packages/store/dist/useAui.js
- packages/store/dist/useAuiState.js
- packages/store/dist/useAuiEvent.js
- packages/store/dist/RenderChildrenWithAccessor.js
- packages/store/dist/AuiIf.js
- packages/store/dist/AuiConfig.js
- packages/store/dist/utils/useIsomorphicLayoutEffect.js
- packages/store/dist/AuiProvider.js
- packages/store/dist/Derived.js
- packages/store/dist/useClientLookup.js
- packages/store/dist/useClientList.js
- packages/store/dist/index.js
- packages/core/dist/internal/duplicate-detection.js
- packages/core/dist/types/message.js
- packages/core/dist/utils/record.js
- packages/core/dist/model-context/types.js
- packages/core/dist/model-context/tool.js
- packages/core/dist/utils/json/is-json.js
- packages/core/dist/utils/json/is-json-equal.js
- packages/core/dist/model-context/interactable-composer-metadata.js
- packages/core/dist/utils/shallowEqual.js
- packages/core/dist/utils/notify-event-listeners.js
- packages/core/dist/subscribable/subscribable.js
- packages/core/dist/utils/composite-context-provider.js
- packages/core/dist/model-context/registry.js
- packages/core/dist/utils/id.js
- packages/core/dist/utils/abortable-promise.js
- packages/core/dist/model-context/frame/types.js
- packages/core/dist/model-context/frame/validate.js
- packages/core/dist/model-context/frame/host.js
- packages/assistant-stream/dist/core/utils/Counter.js
- packages/assistant-stream/dist/core/utils/stream/path-utils.js
- packages/assistant-stream/dist/utils/promiseWithResolvers.js
- packages/assistant-stream/dist/core/utils/stream/merge.js
- packages/assistant-stream/dist/core/utils/stream/controller-guards.js
- packages/assistant-stream/dist/core/utils/stream/createControllerStream.js
- packages/assistant-stream/dist/core/modules/text.js
- packages/assistant-stream/dist/core/tool/ToolResponse.js
- packages/assistant-stream/dist/core/modules/tool-call.js
- packages/assistant-stream/dist/core/utils/generateId.js
- packages/assistant-stream/dist/core/modules/assistant-stream.js
- packages/assistant-stream/dist/core/AssistantStream.js
- packages/assistant-stream/dist/core/utils/stream/AssistantMetaTransformStream.js
- packages/assistant-stream/dist/core/utils/stream/PipeableTransformStream.js
- packages/assistant-stream/dist/core/serialization/data-stream/chunk-types.js
- packages/assistant-stream/dist/core/serialization/data-stream/serialization.js
- packages/assistant-stream/dist/core/serialization/data-stream/encoder.js
- packages/assistant-stream/dist/core/modules/assistant-stream-response.js
- packages/assistant-stream/dist/core/gorp/changeTree.js
- packages/assistant-stream/dist/core/gorp/GorpStreamAccumulator.js
- packages/assistant-stream/dist/core/accumulators/TimingTracker.js
- packages/assistant-stream/dist/utils/json/json-parser-backend.js
- packages/assistant-stream/dist/utils/json/fix-json.js
- packages/assistant-stream/dist/utils/json/parse-partial-json-object.js
- packages/assistant-stream/dist/utils/json/incremental-json-object-parser.js
- packages/assistant-stream/dist/core/accumulators/tool-call-part.js
- packages/assistant-stream/dist/core/accumulators/message-parts.js
- packages/assistant-stream/dist/core/accumulators/message-steps.js
- packages/assistant-stream/dist/core/accumulators/message-metadata.js
- packages/assistant-stream/dist/core/accumulators/assistant-message-accumulator.js
- packages/assistant-stream/dist/core/utils/stream/AssistantTransformStream.js
- packages/assistant-stream/dist/core/utils/stream/LineDecoderStream.js
- packages/assistant-stream/dist/core/serialization/tool-call-part-registry.js
- packages/assistant-stream/dist/core/serialization/data-stream/value-rules.js
- packages/assistant-stream/dist/core/serialization/data-stream/decoder.js
- packages/assistant-stream/dist/core/serialization/PlainText.js
- packages/assistant-stream/dist/core/utils/stream/SSEEventDecoder.js
- packages/assistant-stream/dist/core/utils/stream/SSEEventDecoderStream.js
- packages/assistant-stream/dist/core/utils/stream/SSEJson.js
- packages/assistant-stream/dist/core/serialization/assistant-transport/AssistantTransport.js
- packages/assistant-stream/dist/core/serialization/ui-message-stream/chunk-normalizer.js
- packages/assistant-stream/dist/core/serialization/ui-message-stream/UIMessageStream.js
- packages/assistant-stream/dist/utils/AsyncIterableStream.js
- packages/assistant-stream/dist/core/accumulators/AssistantMessageStream.js
- packages/assistant-stream/dist/core/utils/withPromiseOrValue.js
- packages/assistant-stream/dist/core/tool/ToolCallReader.js
- packages/assistant-stream/dist/core/tool/ToolExecutionStream.js
- packages/assistant-stream/dist/core/tool/toolResultStream.js
- packages/assistant-stream/dist/core/tool/schema-utils.js
- packages/assistant-stream/dist/core/gorp/createGorpStream.js
- packages/assistant-stream/dist/core/utils/stream/SSE.js
- packages/assistant-stream/dist/core/gorp/GorpStreamResponse.js
- packages/assistant-stream/dist/core/gorp/GorpStreamDeltaTracker.js
- packages/assistant-stream/dist/core/converters/toGenericMessages.js
- packages/assistant-stream/dist/index.js
- packages/core/dist/model-context/frame/provider.js
- packages/core/dist/adapters/attachment.js
- packages/core/dist/adapters/speech.js
- packages/core/dist/adapters/voice.js
- packages/core/dist/utils/text.js
- packages/core/dist/adapters/suggestion.js
- packages/core/dist/adapters/directive-formatter.js
- packages/core/dist/types/error.js
- packages/assistant-stream/dist/utils.js
- packages/core/dist/utils/data-url.js
- packages/core/dist/runtime/utils/stored-message-parts.js
- packages/core/dist/runtime/utils/tool-interactions.js
- packages/core/dist/runtime/utils/thread-message-like.js
- packages/core/dist/runtime/utils/streaming-timing.js
- packages/core/dist/runtime/utils/external-store-message.js
- packages/core/dist/runtime/utils/tool-call-result.js
- packages/core/dist/utils/normalizePartStatus.js
- packages/core/dist/runtime/utils/auto-status.js
- packages/core/dist/runtime/utils/message-repository.js
- packages/core/dist/runtimes/external-store/external-store-shared-options.js
- packages/core/dist/runtime/queue/queue-item.js
- packages/core/dist/runtime/queue/message-queue.js
- packages/core/dist/runtimes/remote-thread-list/adapter/in-memory.js
- packages/core/dist/runtimes/assistant-transport/utils.js
- packages/core/dist/index.js
- packages/core/dist/model-context/tool-call-text.js
- packages/core/dist/react/model-context/toolbox.js
- packages/core/dist/react/model-context/useAssistantTool.js
- packages/core/dist/react/model-context/makeAssistantTool.js
- packages/core/dist/react/model-context/useAssistantToolUI.js
- packages/core/dist/react/model-context/makeAssistantToolUI.js
- packages/core/dist/react/model-context/useAssistantDataUI.js
- packages/core/dist/react/model-context/makeAssistantDataUI.js
- packages/core/dist/react/model-context/useAssistantInstructions.js
- packages/core/dist/react/model-context/useAssistantContext.js
- packages/store/dist/utils/useReplaySafeEffect.js
- packages/store/dist/internal.js
- packages/core/dist/react/runtimes/useRuntimeAdapters.js
- packages/store/dist/createAssistantClient.js
- packages/store/dist/utils/client-facade.js
- packages/store/dist/utils/last-valid-cache.js
- packages/store/dist/utils/viewport-scroll.js
- packages/store/dist/utils/thread-viewport-anchor.js
- packages/store/dist/utils/thread-viewport-auto-scroll.js
- packages/store/dist/client.js
- packages/core/dist/store/runtime-clients/useSubscribable.js
- packages/core/dist/react/model-context/useInlineRender.js
- packages/core/dist/react/model-context/define-toolkit.js
- packages/core/dist/react/model-context/stub-tool.js
- packages/core/dist/react/model-context/external-tool.js
- packages/core/dist/react/model-context/useAuiToolOverrides.js
- packages/core/dist/react/model-context/human-tool.js
- packages/core/dist/react/model-context/provider-tool.js
- packages/core/dist/react/model-context/define-mcp-toolkit.js
- packages/core/dist/react/utils/useJSONEqual.js
- packages/core/dist/react/utils/useJSONSchemaDependency.js
- packages/core/dist/react/interactables-legacy/useAssistantInteractable.js
- packages/core/dist/react/interactables-legacy/useInteractableState.js
- packages/core/dist/react/model-context/useInteractableState.js
- packages/core/dist/react/model-context/useInteractable.js
- packages/core/dist/react/model-context/useInteractableVersions.js
- packages/core/dist/react/model-context/interactableTool.js
- packages/core/dist/react/model-context/useToolArgsStatus.js
- packages/core/dist/store/clients/model-context-client.js
- packages/core/dist/react/client/Tools.js
- packages/core/dist/react/client/DataRenderers.js
- packages/core/dist/react/interactables-legacy/interactable-model-context.js
- packages/core/dist/react/interactables-shared/useInteractablePersistenceQueue.js
- packages/core/dist/react/interactables-legacy/Interactables.js
- packages/core/dist/react/client/interactable-model-context.js
- packages/core/dist/react/client/Interactables.js
- packages/core/dist/react/providers/useLastValidCache.js
- packages/core/dist/react/providers/AttachmentByIndexProvider.js
- packages/core/dist/store/clients/thread-selection-events.js
- packages/core/dist/store/runtime-clients/createValueAccessor.js
- packages/core/dist/utils/silent-runtime-action.js
- packages/core/dist/utils/handle-runtime-action.js
- packages/core/dist/utils/handle-thread-list-action.js
- packages/core/dist/store/runtime-clients/thread-list-item-runtime-client.js
- packages/core/dist/react/providers/ThreadListItemRuntimeProvider.js
- packages/core/dist/react/providers/MessageByIndexProvider.js
- packages/core/dist/react/providers/PartByIndexProvider.js
- packages/core/dist/react/providers/TextMessagePartProvider.js
- packages/core/dist/utils/getGroupStatus.js
- packages/core/dist/store/clients/chain-of-thought-client.js
- packages/core/dist/utils/getMessagePartKeys.js
- packages/core/dist/react/providers/ChainOfThoughtByIndicesProvider.js
- packages/core/dist/react/providers/ThreadListItemByIndexProvider.js
- packages/core/dist/react/providers/ChainOfThoughtPartByIndexProvider.js
- packages/core/dist/react/providers/SuggestionByIndexProvider.js
- packages/core/dist/react/providers/QueueItemByIndexProvider.js
- packages/core/dist/runtimes/inert/InertThreadRuntimeCore.js
- packages/core/dist/runtimes/readonly/ReadonlyThreadRuntimeCore.js
- packages/core/dist/utils/report-run-failure.js
- packages/core/dist/runtime/api/attachment-runtime.js
- packages/core/dist/runtime/api/composer-runtime.js
- packages/core/dist/runtime/utils/resolveToolApprovalResponse.js
- packages/core/dist/runtime/api/message-part-runtime.js
- packages/core/dist/runtime/api/message-runtime.js
- packages/core/dist/runtime/utils/run-state.js
- packages/core/dist/runtime/utils/append-message.js
- packages/core/dist/runtime/api/thread-runtime.js
- packages/core/dist/runtime/utils/composer-event-payload.js
- packages/core/dist/store/runtime-clients/liveRef.js
- packages/core/dist/utils/getAttachmentKeys.js
- packages/core/dist/store/useAttachmentLookup.js
- packages/core/dist/store/clients/queue-item-client.js
- packages/core/dist/store/runtime-clients/attachment-runtime-client.js
- packages/core/dist/store/runtime-clients/composer-runtime-client.js
- packages/core/dist/store/clients/no-op-composer-client.js
- packages/core/dist/store/clients/thread-message-client.js
- packages/core/dist/store/clients/submission-message.js
- packages/core/dist/store/runtime-clients/message-part-runtime-client.js
- packages/core/dist/store/runtime-clients/message-runtime-client.js
- packages/core/dist/store/clients/suggestions.js
- packages/core/dist/store/clients/thread-tasks.js
- packages/core/dist/store/runtime-clients/thread-runtime-client.js
- packages/core/dist/react/providers/ReadonlyThreadProvider.js
- packages/core/dist/store/clients/runtime-adapter.js
- packages/core/dist/store/runtime-clients/useAfterStateCommit.js
- packages/core/dist/store/runtime-clients/thread-list-runtime-client.js
- packages/core/dist/react/RuntimeAdapter.js
- packages/core/dist/react/runtimes/RuntimeAdapterProvider.js
- packages/core/dist/runtime/base/base-assistant-runtime-core.js
- packages/core/dist/runtime/utils/thread-runtime-lifecycle.js
- packages/core/dist/runtimes/external-store/external-store-thread-list-runtime-core.js
- packages/core/dist/runtime/utils/load-earlier.js
- packages/core/dist/runtimes/external-store/thread-message-converter.js
- packages/core/dist/runtimes/external-store/reconcile-host-messages.js
- packages/core/dist/runtime/utils/external-message-conversion.js
- packages/core/dist/types/attachment.js
- packages/core/dist/runtime/utils/attachment-add-operations.js
- packages/core/dist/runtime/utils/composer-submission.js
- packages/core/dist/runtime/utils/attachment-send-operations.js
- packages/core/dist/runtime/base/dictation-session.js
- packages/core/dist/runtime/base/base-composer-runtime-core.js
- packages/core/dist/runtime/base/default-thread-composer-runtime-core.js
- packages/core/dist/runtime/utils/composer-edit-draft.js
- packages/core/dist/runtime/base/default-edit-composer-runtime-core.js
- packages/core/dist/runtime/base/speech-session.js
- packages/core/dist/runtime/base/voice-session.js
- packages/core/dist/runtime/base/base-thread-runtime-core.js
- packages/core/dist/runtime/utils/tool-call-tree.js
- packages/core/dist/runtimes/tool-invocations/ToolInvocationTracker.js
- packages/core/dist/utils/run-lease.js
- packages/core/dist/runtimes/external-store/external-store-thread-runtime-core.js
- packages/core/dist/runtimes/external-store/external-store-runtime-core.js
- packages/core/dist/runtime/api/thread-list-item-runtime.js
- packages/core/dist/runtimes/remote-thread-list/empty-thread-core.js
- packages/core/dist/runtime/api/thread-list-runtime.js
- packages/core/dist/runtime/api/assistant-runtime.js
- packages/core/dist/react/runtimes/external-store-history-copy.js
- packages/core/dist/react/runtimes/RemoteThreadRuntimeHostContext.js
- packages/core/dist/react/runtimes/useExternalStoreRuntime.js
- packages/core/dist/react/runtimes/useExternalStoreSharedOptions.js
- packages/core/dist/react/runtimes/external-message-converter.js
- packages/core/dist/react/runtimes/createMessageConverter.js
- packages/core/dist/react/runtimes/useStreamingTiming.js
- packages/core/dist/runtime/utils/runtime-extras-brand.js
- packages/core/dist/react/runtimes/createRuntimeExtras.js
- packages/core/dist/react/runtimes/RemoteThreadResource.js
- packages/core/dist/runtimes/remote-thread-list/thread-list-destroyed.js
- packages/core/dist/react/runtimes/RemoteThreadListHookInstanceManager.js
- packages/core/dist/runtimes/remote-thread-list/optimistic-state.js
- packages/core/dist/runtimes/remote-thread-list/thread-mutation-queue.js
- packages/core/dist/runtimes/remote-thread-list/remote-thread-state.js
- packages/core/dist/runtimes/remote-thread-list/adapter-changed.js
- packages/core/dist/runtimes/remote-thread-list/title.js
- packages/core/dist/runtimes/remote-thread-list/title-generation.js
- packages/core/dist/utils/invoke-user-callback.js
- packages/core/dist/react/runtimes/RemoteThreadListThreadListRuntimeCore.js
- packages/tap/dist/react-hooks/useRefreshScope.js
- packages/tap/dist/internal.js
- packages/core/dist/react/runtimes/remote-thread-list-client/ClientThreadListRuntimeCore.js
- packages/core/dist/store/env.js
- packages/core/dist/react/client/InMemoryThreadList.js
- packages/core/dist/react/client/AdaptedRemoteThread.js
- packages/core/dist/react/client/remote-thread-list-mutation.js
- packages/core/dist/react/client/RemoteThreadList.js
- packages/core/dist/react/runtimes/remote-thread-list-client/RemoteThreadListRuntimeThread.js
- packages/core/dist/react/runtimes/remote-thread-list-client/RemoteThreadListRuntimeThreads.js
- packages/core/dist/react/runtimes/useRemoteThreadListRuntime.js
- packages/cloud/dist/cloudResponse.js
- packages/cloud/dist/AssistantCloudThreadMessages.js
- packages/cloud/dist/AssistantCloudEvents.js
- packages/cloud/dist/AssistantCloudScores.js
- packages/cloud/dist/baseUrl.js
- packages/cloud/dist/AssistantCloudAuthStrategy.js
- packages/cloud/dist/version.js
- packages/cloud/dist/AssistantCloudAPI.js
- packages/cloud/dist/generateThreadTitle.js
- packages/cloud/dist/runTelemetry.js
- packages/cloud/dist/AssistantCloudAuthTokens.js
- packages/cloud/dist/AssistantCloudProjectThreadMessages.js
- packages/cloud/dist/AssistantCloudThreadRuns.js
- packages/cloud/dist/AssistantCloudThreads.js
- packages/cloud/dist/AssistantCloudProjectThreads.js
- packages/cloud/dist/AssistantCloudProjects.js
- packages/cloud/dist/AssistantCloudRuns.js
- packages/cloud/dist/AssistantCloudFiles.js
- packages/cloud/dist/AssistantCloud.js
- packages/cloud/dist/CloudRunReporter.js
- packages/cloud/dist/CloudEngagementReporter.js
- packages/cloud/dist/RunLeaseManager.js
- packages/cloud/dist/CloudMessagePersistence.js
- packages/cloud/dist/FormattedCloudPersistence.js
- packages/cloud/dist/instrumentMcpSampling.js
- packages/cloud/dist/index.js
- packages/core/dist/react/runtimes/cloud/auiV0.js
- packages/core/dist/react/runtimes/cloud/engagementEvents.js
- packages/core/dist/react/runtimes/cloud/runLeases.js
- packages/cloud/dist/ai-sdk/index.js
- packages/core/dist/react/runtimes/cloud/runTelemetry.js
- packages/core/dist/react/runtimes/keyedThreadListItem.js
- packages/core/dist/react/runtimes/cloud/CloudHistoryScope.js
- packages/core/dist/react/runtimes/cloud/cloudRunStatus.js
- packages/core/dist/react/runtimes/cloud/FormattedCloudHistory.js
- packages/core/dist/react/runtimes/cloud/copyCloudBranch.js
- packages/core/dist/react/runtimes/cloud/cloudRunningThreads.js
- packages/core/dist/react/runtimes/cloud/AssistantCloudThreadHistoryAdapter.js
- packages/core/dist/utils/image-media-type.js
- packages/core/dist/utils/wire-media.js
- packages/core/dist/react/runtimes/cloud/CloudFileAttachmentAdapter.js
- packages/core/dist/react/runtimes/cloud/sdkIdentity.js
- packages/core/dist/react/runtimes/cloud/createCloudThreadListAdapter.js
- packages/core/dist/react/runtimes/cloud/useCloudThreadListAdapter.js
- packages/core/dist/react/runtimes/cloud/useCloudThreadListRuntime.js
- packages/core/dist/react/runtimes/assistant-transport/commandQueue.js
- packages/core/dist/react/runtimes/assistant-transport/replayBoundaryStream.js
- packages/core/dist/react/runtimes/assistant-transport/useLatestRef.js
- packages/core/dist/react/runtimes/assistant-transport/runManager.js
- packages/core/dist/react/runtimes/assistant-transport/useConvertedState.js
- packages/core/dist/react/runtimes/assistant-transport/useAssistantTransportRuntime.js
- packages/core/dist/react/adapters/storageCodec.js
- packages/core/dist/react/adapters/LocalStorageThreadListAdapter.js
- packages/core/dist/react/adapters/TitleGenerationAdapter.js
- packages/core/dist/react/AssistantProvider.js
- packages/core/dist/utils/hasMessageId.js
- packages/core/dist/react/providers/MessageByIdProvider.js
- packages/core/dist/react/primitives/thread/ThreadMessages.js
- packages/core/dist/react/utils/getMessageQuote.js
- packages/core/dist/react/primitives/generativeUI/GenerativeUI.js
- packages/core/dist/utils/resolveToolRender.js
- packages/core/dist/utils/groupMessageParts.js
- packages/core/dist/utils/getDataRenderer.js
- packages/core/dist/react/primitives/message/MessageParts.js
- packages/core/dist/react/utils/groupParts.js
- packages/core/dist/react/primitives/message/MessageGroupedParts.js
- packages/core/dist/react/utils/threadRows.js
- packages/core/dist/react/primitives/thread/ThreadRow.js
- packages/core/dist/react/primitives/message/MessageQuote.js
- packages/core/dist/react/primitives/message/MessageAttachments.js
- packages/core/dist/react/primitives/composer/ComposerAttachments.js
- packages/core/dist/react/primitives/composer/ComposerQueue.js
- packages/core/dist/react/primitives/threadList/ThreadListItems.js
- packages/core/dist/react/primitives/chainOfThought/ChainOfThoughtParts.js
- packages/core/dist/react/primitives/part/PartMessages.js
- packages/core/dist/react/primitives/messagePart/MessagePartInProgress.js
- packages/core/dist/react/primitives/threadListItem/ThreadListItemTitle.js
- packages/core/dist/utils/getSuggestionKeys.js
- packages/core/dist/react/primitives/thread/ThreadSuggestions.js
- packages/core/dist/react/primitives/composer/ComposerIf.js
- packages/core/dist/react/primitive-hooks/useThreadMessages.js
- packages/core/dist/react/primitive-hooks/useThreadMessageIds.js
- packages/core/dist/react/primitive-hooks/useThreadIsRunning.js
- packages/core/dist/react/primitive-hooks/useThreadIsEmpty.js
- packages/core/dist/store/primitive-predicates.js
- packages/core/dist/react/primitive-hooks/useComposerSend.js
- packages/core/dist/react/primitive-hooks/useComposerResume.js
- packages/core/dist/react/primitive-hooks/useComposerCancel.js
- packages/core/dist/react/primitive-hooks/useComposerDictate.js
- packages/core/dist/react/primitive-hooks/useComposerAddAttachment.js
- packages/core/dist/react/primitive-hooks/useMessageReload.js
- packages/core/dist/react/primitive-hooks/useMessageBranching.js
- packages/core/dist/store/copy-feedback-session.js
- packages/core/dist/react/primitive-hooks/useActionBarCopy.js
- packages/core/dist/react/primitive-hooks/useActionBarEdit.js
- packages/core/dist/react/primitive-hooks/useActionBarReload.js
- packages/core/dist/react/primitive-hooks/useActionBarResume.js
- packages/core/dist/react/primitive-hooks/useActionBarRefreshRun.js
- packages/core/dist/react/primitive-hooks/useActionBarFeedback.js
- packages/core/dist/react/primitive-hooks/useActionBarSpeak.js
- packages/core/dist/react/primitive-hooks/useActionBarStopSpeaking.js
- packages/core/dist/react/primitive-hooks/useVoice.js
- packages/core/dist/react/primitive-hooks/useBranchPickerNext.js
- packages/core/dist/react/primitive-hooks/useBranchPickerPrevious.js
- packages/core/dist/react/primitive-hooks/useSuggestionTrigger.js
- packages/core/dist/react/primitive-hooks/useThreadListItemArchive.js
- packages/core/dist/react/primitive-hooks/useThreadListItemDelete.js
- packages/core/dist/react/primitive-hooks/useThreadListItemUnarchive.js
- packages/core/dist/react/primitive-hooks/useThreadListItemTrigger.js
- packages/core/dist/react/primitive-hooks/useThreadListNew.js
- packages/core/dist/react/primitive-hooks/useThreadListLoadMore.js
- packages/core/dist/react/primitive-hooks/useEditComposerCancel.js
- packages/core/dist/react/primitive-hooks/useEditComposerSend.js
- packages/core/dist/react/primitive-hooks/useMessageError.js
- packages/core/dist/react/AssistantRuntimeProvider.js
- packages/core/dist/runtimes/local/should-continue.js
- packages/core/dist/runtimes/local/local-thread-runtime-core.js
- packages/core/dist/runtimes/local/local-thread-list-runtime-core.js
- packages/core/dist/runtimes/local/local-runtime-core.js
- packages/core/dist/react/runtimes/useLocalRuntime.js
- packages/core/dist/react/index.js
- packages/react/src/adapters/OpenAIRealtimeVoiceAdapter.ts
- packages/core/dist/utils/isCompositionKey.js
- packages/core/dist/utils/threadEscape.js
- packages/core/dist/utils/bindMessageHover.js
- packages/core/dist/utils/measureContentInsetHeight.js
- packages/core/dist/utils/composer-attachment-dom.js
- packages/core/dist/utils/acquireScrollLock.js
- packages/core/dist/utils/nextEnabledTrigger.js
- packages/core/dist/utils/json/stable-stringify-tool-args.js
- packages/core/dist/utils/json/tool-call-input.js
- packages/core/dist/utils/abortable-iterable.js
- packages/core/dist/runtime/utils/history-write-chain.js
- packages/core/dist/runtime/utils/pending-tool-calls.js
- packages/core/dist/runtime/utils/staged-run.js
- packages/core/dist/runtime/utils/abortable-thread-load.js
- packages/core/dist/react/runtimes/cloud/createCloudThreadListAdapterCreateFallback.js
- packages/core/dist/runtime/utils/message-repository-session.js
- packages/core/dist/store/provider-bindings.js
- packages/core/dist/internal.js
- packages/react/src/adapters/gemini-live/audio.ts
- packages/react/src/adapters/GeminiLiveVoiceAdapter.ts
- packages/react/src/assistant-transport.ts
- packages/react/src/context/stores/ThreadViewport.ts
- packages/react/src/context/react/utils/createContextHook.ts
- packages/react/src/context/react/utils/createContextStoreHook.ts
- packages/react/src/context/react/ThreadViewportContext.ts
- packages/react/src/context/ReadonlyStore.ts
- packages/react/src/context/providers/ThreadViewportProvider.tsx
- packages/react/src/devtools/DevToolsHooks.ts
- packages/react/src/legacy-runtime/AssistantRuntimeProvider.tsx
- packages/react/src/context/providers/ThreadListItemProvider.tsx
- packages/react/src/context/providers/MessageByIndexProvider.tsx
- packages/react/src/context/providers/SuggestionByIndexProvider.tsx
- packages/react/src/context/providers/PartByIndexProvider.tsx
- packages/react/src/context/providers/AttachmentByIndexProvider.tsx
- packages/react/src/context/providers/TextMessagePartProvider.tsx
- packages/core/dist/store/clients/single-thread-list.js
- packages/core/dist/store/clients/external-composer.js
- packages/core/dist/store/clients/external-thread.js
- packages/core/dist/store/index.js
- packages/react/src/context/providers/MessageProvider.tsx
- packages/react/src/context/providers/ChainOfThoughtByIndicesProvider.tsx
- packages/react/src/context/index.ts
- packages/react/src/model-context/makeAssistantVisible.tsx
- packages/react/src/model-context/frame/useAssistantFrameHost.ts
- packages/react/src/utils/Primitive.tsx
- packages/core/dist/store/internal.js
- packages/react/src/primitives/actionBar/useActionBarFloatStatus.ts
- packages/react/src/primitives/actionBar/ActionBarInteractionContext.ts
- packages/react/src/primitives/actionBar/ActionBarRoot.tsx
- packages/react/src/primitives/actionBar/ActionBarCopy.tsx
- packages/react/src/utils/createActionButton.tsx
- packages/react/src/primitives/actionBar/ActionBarReload.ts
- packages/react/src/primitives/actionBar/ActionBarResume.ts
- packages/react/src/primitives/actionBar/ActionBarRefreshRun.ts
- packages/react/src/primitives/actionBar/ActionBarEdit.ts
- packages/react/src/primitives/actionBar/ActionBarSpeak.ts
- packages/react/src/primitives/actionBar/ActionBarStopSpeaking.tsx
- packages/react/src/primitives/actionBar/ActionBarFeedbackPositive.tsx
- packages/react/src/primitives/actionBar/ActionBarFeedbackNegative.tsx
- packages/react/src/primitives/actionBar/ActionBarExportMarkdown.tsx
- packages/react/src/primitives/actionBar.ts
- packages/react/src/primitives/actionBarMore/scope.ts
- packages/react/src/primitives/actionBarMore/ActionBarMoreRoot.tsx
- packages/react/src/primitives/dropdownMenuRenderPrimitives.ts
- packages/react/src/primitives/actionBarMore/ActionBarMoreTrigger.tsx
- packages/react/src/primitives/actionBarMore/ActionBarMoreContent.tsx
- packages/react/src/primitives/actionBarMore/ActionBarMoreItem.tsx
- packages/react/src/primitives/actionBarMore/ActionBarMoreSeparator.tsx
- packages/react/src/primitives/actionBarMore.ts
- packages/react/src/primitives/assistantModal/scope.ts
- packages/react/src/primitives/assistantModal/AssistantModalRoot.tsx
- packages/react/src/primitives/assistantModal/popoverRenderPrimitives.ts
- packages/react/src/primitives/assistantModal/AssistantModalTrigger.tsx
- packages/react/src/primitives/assistantModal/AssistantModalContent.tsx
- packages/react/src/primitives/assistantModal/AssistantModalAnchor.tsx
- packages/react/src/primitives/assistantModal.ts
- packages/react/src/primitives/attachment/AttachmentRoot.tsx
- packages/react/src/primitives/attachment/AttachmentThumb.tsx
- packages/react/src/primitives/attachment/AttachmentName.tsx
- packages/react/src/primitives/attachment/AttachmentRemove.ts
- packages/react/src/primitives/attachment.ts
- packages/react/src/primitives/branchPicker/BranchPickerNext.ts
- packages/react/src/primitives/branchPicker/BranchPickerPrevious.ts
- packages/react/src/primitives/branchPicker/BranchPickerCount.tsx
- packages/react/src/primitives/branchPicker/BranchPickerNumber.tsx
- packages/react/src/primitives/branchPicker/BranchPickerRoot.tsx
- packages/react/src/primitives/branchPicker.ts
- packages/react/src/primitives/chainOfThought/ChainOfThoughtRoot.tsx
- packages/react/src/primitives/chainOfThought/ChainOfThoughtAccordionTrigger.tsx
- packages/react/src/primitives/chainOfThought/ChainOfThoughtParts.tsx
- packages/react/src/primitives/chainOfThought.ts
- packages/react/src/primitives/composer/ComposerSend.ts
- packages/react/src/primitives/composer/ComposerCompactContext.tsx
- packages/react/src/primitives/composer/composerInputSelector.ts
- packages/react/src/primitives/composer/ComposerRoot.tsx
- packages/react/src/utils/hooks/useOnScrollToBottom.ts
- packages/react/src/utils/hooks/useMediaQuery.ts
- packages/react/src/primitives/composer/ComposerInputPluginContext.tsx
- packages/react/src/primitives/thread/ThreadRootElementContext.ts
- packages/react/src/primitives/composer/useComposerCancelWithFocus.ts
- packages/react/src/primitives/composer/useComposerRunStartFocusGuard.ts
- packages/react/src/primitives/composer/trigger/TriggerPopoverRootContext.tsx
- packages/react/src/primitives/composer/useComposerInputState.ts
- packages/react/src/primitives/composer/ComposerInput.tsx
- packages/react/src/primitives/composer/ComposerResume.ts
- packages/react/src/primitives/composer/ComposerCancel.ts
- packages/react/src/primitives/composer/ComposerAddAttachment.ts
- packages/react/src/primitives/composer/ComposerAttachments.tsx
- packages/react/src/primitives/composer/ComposerAttachmentDropzone.tsx
- packages/react/src/primitives/composer/ComposerDictate.ts
- packages/react/src/primitives/composer/ComposerStopDictation.ts
- packages/react/src/primitives/composer/ComposerDictationTranscript.tsx
- packages/react/src/primitives/composer/ComposerIf.ts
- packages/react/src/primitives/composer/ComposerQuote.tsx
- packages/react/src/primitives/composer/ComposerQueue.tsx
- packages/react/src/primitives/composer/trigger/detectTrigger.ts
- packages/react/src/primitives/composer/trigger/triggerDetectionResource.ts
- packages/react/src/primitives/composer/trigger/triggerKeyboardResource.ts
- packages/react/src/primitives/composer/trigger/matchesTriggerItemQuery.ts
- packages/react/src/primitives/composer/trigger/triggerNavigationResource.ts
- packages/react/src/primitives/composer/trigger/triggerSelectionResource.ts
- packages/react/src/primitives/composer/trigger/TriggerPopoverResource.ts
- packages/react/src/primitives/composer/trigger/TriggerPopover.tsx
- packages/react/src/primitives/composer/trigger/TriggerPopoverCategories.tsx
- packages/react/src/primitives/composer/trigger/TriggerPopoverItems.tsx
- packages/react/src/primitives/composer/trigger/TriggerPopoverBack.tsx
- packages/react/src/primitives/composer/trigger/TriggerPopoverAction.tsx
- packages/react/src/primitives/composer/trigger/TriggerPopoverDirective.tsx
- packages/react/src/primitives/composer/trigger/index.ts
- packages/react/src/primitives/composer.ts
- packages/react/src/primitives/queueItem/QueueItemText.tsx
- packages/react/src/primitives/queueItem/QueueItemSteer.ts
- packages/react/src/primitives/queueItem/QueueItemRemove.ts
- packages/react/src/primitives/queueItem.ts
- packages/react/src/primitives/messagePart/useMessagePartText.ts
- packages/react/src/utils/smooth/SmoothContext.tsx
- packages/react/src/utils/smooth/useSmooth.ts
- packages/react/src/primitives/messagePart/MessagePartText.tsx
- packages/react/src/primitives/messagePart/useMessagePartImage.ts
- packages/react/src/primitives/messagePart/MessagePartImage.tsx
- packages/react/src/primitives/messagePart/MessagePartInProgress.ts
- packages/react/src/primitives/messagePart.ts
- packages/react/src/primitives/error/ErrorRoot.tsx
- packages/react/src/primitives/error/ErrorMessage.tsx
- packages/react/src/primitives/error.ts
- packages/react/src/utils/hooks/useManagedRef.ts
- packages/react/src/primitives/thread/topAnchor/topAnchorUtils.ts
- packages/react/src/primitives/message/MessageRoot.tsx
- packages/react/src/primitives/message/MessageParts.tsx
- packages/react/src/primitives/message/MessageIf.ts
- packages/react/src/primitives/message/MessageAttachments.tsx
- packages/react/src/primitives/message/MessageError.ts
- packages/react/src/primitives/message/MessagePartsGrouped.tsx
- packages/react/src/primitives/message.ts
- packages/react/src/primitives/thread/ThreadRoot.tsx
- packages/react/src/primitives/thread/ThreadEmpty.ts
- packages/react/src/primitives/thread/ThreadIf.ts
- packages/react/src/utils/useIsomorphicLayoutEffect.ts
- packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts
- packages/react/src/utils/hooks/useSizeHandle.ts
- packages/react/src/primitives/thread/topAnchor/computeTopAnchorSlack.ts
- packages/react/src/primitives/thread/topAnchor/createReserveObservers.ts
- packages/react/src/primitives/thread/topAnchor/mountTopAnchorReserve.ts
- packages/react/src/primitives/thread/topAnchor/useTopAnchorReserve.ts
- packages/react/src/primitives/thread/topAnchor/topAnchorTurn.ts
- packages/react/src/primitives/thread/ThreadViewport.tsx
- packages/react/src/primitives/thread/ThreadViewportFooter.tsx
- packages/react/src/primitives/thread/ThreadMessages.tsx
- packages/react/src/primitives/thread/ThreadScrollToBottom.ts
- packages/react/src/primitives/thread/ThreadLoadEarlier.tsx
- packages/react/src/primitives/thread/ThreadSuggestion.ts
- packages/react/src/primitives/thread/ThreadSuggestions.tsx
- packages/core/dist/react/primitive-hooks/useThreadResume.js
- packages/core/dist/react/primitives/message/MessageIf.js
- packages/core/dist/react/primitives/thread/ThreadIf.js
- packages/core/dist/react/internal.js
- packages/react/src/primitives/thread/ThreadResume.ts
- packages/react/src/primitives/thread.ts
- packages/react/src/primitives/suggestion/SuggestionTitle.tsx
- packages/react/src/primitives/suggestion/SuggestionDescription.tsx
- packages/react/src/primitives/suggestion/SuggestionTrigger.ts
- packages/react/src/primitives/suggestion.ts
- packages/react/src/primitives/threadList/ThreadListNew.tsx
- packages/react/src/primitives/threadList/ThreadListItems.tsx
- packages/react/src/primitives/threadList/ThreadListLoadMore.tsx
- packages/react/src/primitives/threadListFocusGroup.ts
- packages/react/src/primitives/threadList/ThreadListRoot.tsx
- packages/react/src/primitives/threadList.ts
- packages/react/src/primitives/threadListItem/ThreadListItemRoot.tsx
- packages/react/src/primitives/threadListItem/ThreadListItemArchive.ts
- packages/react/src/primitives/threadListItem/ThreadListItemUnarchive.ts
- packages/react/src/primitives/threadListItem/ThreadListItemDelete.ts
- packages/react/src/primitives/threadListItem/ThreadListItemTrigger.tsx
- packages/react/src/primitives/threadListItem/ThreadListItemTitle.tsx
- packages/react/src/primitives/threadListItem.ts
- packages/react/src/primitives/threadListItemMore/scope.ts
- packages/react/src/primitives/threadListItemMore/ThreadListItemMoreRoot.tsx
- packages/react/src/primitives/threadListItemMore/ThreadListItemMoreTrigger.tsx
- packages/react/src/primitives/threadListItemMore/ThreadListItemMoreContent.tsx
- packages/react/src/primitives/threadListItemMore/ThreadListItemMoreItem.tsx
- packages/react/src/primitives/threadListItemMore/ThreadListItemMoreSeparator.tsx
- packages/react/src/primitives/threadListItemMore.ts
- packages/react/src/utils/getSelectionMessageId.ts
- packages/react/src/primitives/selectionToolbar/SelectionToolbarRoot.tsx
- packages/react/src/primitives/selectionToolbar/SelectionToolbarQuote.tsx
- packages/react/src/primitives/selectionToolbar.ts
- packages/react/src/primitives/messagePart/useMessagePartReasoning.ts
- packages/react/src/primitives/messagePart/useMessagePartSource.ts
- packages/react/src/primitives/messagePart/useMessagePartFile.ts
- packages/react/src/primitives/messagePart/useMessagePartData.ts
- packages/react/src/primitives/reasoning/useScrollLock.ts
- packages/react/src/hooks/useMessageQuote.ts
- packages/react/src/hooks/useMessageTiming.ts
- packages/react/src/hooks/useToolCallElapsed.ts
- packages/react/src/unstable/useMessageStallDetection.ts
- packages/react/src/internal.ts
- packages/react/src/unstable/useModelContextSnapshot.ts
- packages/react/src/unstable/useMentionAdapter.ts
- packages/react/src/unstable/useSlashCommandAdapter.ts
- packages/react/src/unstable/useLiveCompletionAdapter.ts
- packages/react/src/unstable/useComposerInputHistory.ts
- packages/react/src/unstable/useComposerInput.ts
- packages/react/src/unstable/useComposerRunStartFocusGuard.ts
- packages/react/src/cloud-renderer/CloudRendererHost.tsx
- packages/react/src/mcp-apps/types.ts
- packages/react/src/mcp-apps/bridge.ts
- packages/safe-content-frame/dist/index.js
- packages/react/src/sandbox-host/SandboxHost.tsx
- packages/react/src/mcp-apps/csp.ts
- packages/react/src/mcp-apps/app-frame.tsx
- packages/react/src/mcp-apps/utils.ts
- packages/react/src/mcp-apps/McpAppRenderer.tsx
- packages/react/src/mcp-apps/McpAppsRemoteHost.ts
- packages/react/src/mcp-apps/index.ts
- packages/react/src/unstable/webmcp/webmcp-host.ts
- packages/react/src/unstable/webmcp/convertTools.ts
- packages/react/src/unstable/webmcp/WebMcpRegistrationResource.ts
- packages/react/src/unstable/webmcp/useWebMcpProvider.ts
- packages/react/src/index.ts
