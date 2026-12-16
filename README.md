# dsh-auto-model-router

DeepSeek Harness (0.3.0-rc.2+) 的 **每轮智能模型路由** 插件：在每条用户消息进入、真实模型请求开始前，用一个小型分类器模型判断任务类型/难度/清晰度，然后把本轮会话路由到最合适的 provider/model，并自动选择推理档位（effort）。

## 它解决什么

- 简单任务用便宜的 flash 模型，复杂任务用旗舰模型——不用你手动切。
- **每轮都重新判断**：第一轮"写个 XX 工具"用旗舰出架构，第二轮"改这行代码"用 flash，第三轮 goal 自动续跑也各自判。
- 切换有**成本感知**：默认不切以保护提示词缓存（KV cache），只在跨档且收益明显时切，且切换后粘性若干轮防止来回横跳。
- **不篡改模型身份**：助手被问"你是什么模型"时，如实回答当前真正干活的模型（由 DSH 自己的 `{model}` 变量解析）。
- 分类器失败/超时/解析失败有明确的降级路径，绝不静默把复杂任务塞给便宜模型。

## 安装

插件未安装。安装方式二选一：

1. DSH 桌面端 → **Plugins** → **Add plugin** → 选择本目录（本地目录安装）；
2. 发布到 npm 后按社区插件方式安装。

安装后在 Plugins 页启用 `dsh-auto-model-router`（可能需要刷新会话生效）。

## 核心原则（实现红线）

1. **只用 `agent.model.select()` 改真实路由**，且必须在 step 准备前——通过在 `agent/inbox/inserted` 里同步调用 `agent.runMaintenance()` 拉住 driver，分类完成后再放行。
2. **绝不碰 persona / system-prompt 身份变量**。DSH 自己用 `systemPrompt.variable('model', ...)` 从 `modelSelection` 解析模型名，因此身份始终真实。
3. **不设置 `temperature` / `maxTokens` / `stop`**——DSH 当前版本只能每轮设置 `reasoningEffort`（它是 ModelSelection 的一部分），其余参数无受支持的每轮覆盖 API。
4. **goal 续跑轮同样分类**：分类器会附带 goal 目标与轮次，因此"同一个 goal 里先建架构后改 bug"也能各自选对模型。

## 配置（cordis.patch.yml）

完整示例见本目录 `cordis.patch.yml`。字段说明：

| 字段 | 默认 | 含义 |
|---|---|---|
| `enabled` | `true` | 关闭后插件不注册任何监听 |
| `classifier.candidates` | 必填 | 分类器候选路由数组，按顺序尝试；超时/解析失败换下一个 |
| `classifier.maxOutputTokens` | `64` | 分类输出上限（16–64） |
| `classifier.timeoutMs` | `6000` | 单次分类超时（毫秒） |
| `classifier.maxInputBytes` | `12000` | 分类器输入字节上限 |
| `classifier.temperature` | `0` | 分类温度 |
| `fallback` | 必填 | 路由无规则命中时的兜底路线 |
| `onClassifyFailure` | `ask` | 分类全部失败时：`ask`（问用户）/ `fallback`（用兜底）/ `keep`（保持当前） |
| `askTimeoutMs` | `60000` | 问用户的超时；超时后走兜底 |
| `routes` | `[]` | 规则数组，见下 |
| `switching.stickyTurns` | `3` | 切换后至少稳定多少轮，防横跳 |
| `switching.sameProviderPreferred` | `true` | 跨档切换时优先同 provider（保 replayState） |
| `delegation.enabled` | `false` | 是否启用"旗舰出架构→flash 实现"的委派分工 |
| `delegation.route` | 必填（启用时） | 委派子 agent 使用的 flash 路由（provider/model），写死在配置里保证可控 |
| `delegation.toolName` | `subagent` | 委派工具名（需 profile 有该工具且 `modelSelection: true`） |
| `delegation.domains` | `[coding]` | 哪些 domain 注入委派提示 |
| `delegation.minDifficulty` | `3` | 难度 ≥ 此值才注入委派提示 |
| `excludeModels` | `[]` | 低清晰度任务避开的模型（如会过度思考的型号） |

### 规则字段

```yaml
routes:
  - when:
      domain: coding          # coding | reasoning | writing | general | tool-heavy
      difficulty: [3, 5]      # 闭区间，1-5
      clarity: low            # 可选：high | medium | low
    use:
      provider: tencent-cloud
      model: deepseek/deepseek-flash
      reasoningEffort: high   # 可选：low | high | max；只在目标模型声明支持时生效
```

- 规则**按顺序**匹配，第一条命中即用；都不中则 `fallback`。
- `reasoningEffort` 会先用 `ctx.llm.resolveCallConfig()` 校验目标模型是否支持；不支持则**省略该档位**，不会让请求失败。
- `model` 必须写 **provider 的调用参数**（如 `deepseek/deepseek-flash`），不是营销名（`DeepSeek-V4.1-Flash`）。TokenHub 调用参数以[官方模型列表](https://cloud.tencent.com/document/product/1823/130051)为准。
- **已下线模型不要写进规则**：`hy4-preview`（2026-12-07 下线）、`deepseek-v4.1-flash-1017`（2026-12-14 下线，改用 `deepseek/deepseek-flash` 即 1214）。

## 分类器输出

每轮分类请求：无工具、无图片字节（只传附件元数据）、temperature 0、输出上限 16–64 token、6 秒超时。模型需返回：

```json
{
  "domain": "coding",
  "difficulty": 3,
  "clarity": "high",
  "effort": "high",
  "reason": "改一个函数，范围明确"
}
```

- `clarity`：`low` 表示指代模糊/缺上下文（"好的""把它写入"）。低清晰度任务会避开 `excludeModels` 里会过度思考的模型，并倾向 `low` effort。
- 分类器输入对承接上文的短句会附带最近 3 条用户消息摘要与 goal 目标/轮次——否则分类器也会误判。

## 模型与价格依据

模型能力判断来自第三方独立评测（[Artificial Analysis](https://artificialanalysis.ai/leaderboards/models)、[DataLearner](https://www.datalearner.com/leaderboards/external/aa-quality-index)、SWE-bench、LMArena Coding Arena），**不采信厂商官网自吹**。价格来自各 provider 官方定价页。完整调研见 `模型能力调研.md`。

默认路由的关键结论：

- `hy4-flash`：最便宜（TokenHub ¥0.5/2，且限时半价），用户实测对模糊指令迅速完成——分类器首选 + 低难度首选。
- `deepseek/deepseek-flash`（V4.1-Flash-1214）：AA 41 分、232 tok/s、闲时 ¥1/4——中难度性价比首选。
- `hy4`：AA 34.57、DeepSWE 74.9——高难度通用/Agent。
- Kimi K3.1 Pro：AA 47 但 TokenHub 输出 ¥68/百万，性价比最差——**默认不进路由表**。
- 已记录的用户实测：GLM-Flash、Qwen（疑 3.8-27B）在模糊指令下会过度思考 10–20 分钟——通过 `excludeModels` 与低清晰度 effort 规避。

> 推理参数说明：`temperature`/`maxTokens`/`stop` 在当前 DSH 无受支持的每轮覆盖 API，插件不设置；只自动选择 `reasoningEffort`。

## 已知限制

- **需要分类器模型可用**：默认候选是 `tencent-cloud/hy4-flash`。若你的 profile 没有该 provider/model，请改 `classifier.candidates`。
- **不自带 provider 密钥**：模型可用性取决于你 profile 里已配置的 provider，插件不存储凭据。
- **委派分工是"提示引导"，非强制**：`delegation.enabled: true` 时，分类为复杂 coding（难度 ≥ `minDifficulty`）会注入一段**任务级**提示（不碰身份），建议模型用 `subagent` 工具把实现交给 `delegation.route` 指定的 flash 模型；**是否委派由模型决定**。前提是你的 profile 挂载了 `dsh-tool-subagent` 且 `modelSelection: true`（DSH 0.3.0-rc.2 的 Desktop 默认 preset 已满足）。插件本身不创建 provider/工具。委派提示与主模型切换相互独立——旗舰已是当前模型时仍可委派。
- **写作档位是工程折中**：第三方写作评测几乎没有覆盖这批 2026 模型，writing 规则按综合分+规模推断，不是写作实测。
- **缓存收益因 provider 而异**：跨 provider 切换会丢失回放状态；`sameProviderPreferred` 只是降低概率，不是保证。
- 本版本为 0.1.0，建议先在非关键会话试用，再根据实际耗时校准 `difficulty` 阈值与 `excludeModels`。

## 来源与版本

- 目标 DSH 版本：`^0.3.0-rc.2`（经 `Runtime.getVersion` 核实）
- 调研快照：2026-12-16
