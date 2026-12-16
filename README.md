# dsh-auto-model-router

为 DeepSeek Harness（0.3.0-rc.2+）增加一个虚拟的 **Auto** provider。它在模型选择菜单里作为一个 provider 分组出现，下面的"模型"是**你已注册的其他 provider**（显示为其显示名，如「腾讯云TokenHub」）。选中 `Auto / 某provider` 后，每次请求先用一个小模型分类，再路由到该 provider 下最合适的真实模型。

## 怎么用（核心）

1. 安装并启用本插件。
2. 在会话的模型选择菜单里，会多出一个 **Auto** 分组。
3. 展开它，选择一个通道（例如**腾讯云TokenHub**）——这表示"Auto 路由限定在这个 provider 内"。
4. 之后你正常聊天。每条消息发出时：
   - 用配置的小型分类器判断 domain / difficulty / clarity / effort；
   - 按规则表在该 provider 内选出真实模型；
   - 用真实模型发请求。
5. 问助手"你是什么模型"时，它回答的是**真实干活的模型**（DSH 自己的 `{model}` 变量解析自真实请求头）——插件不改身份。

## 为什么这样设计

- **显式 opt-in**：只有你主动选了 Auto 才生效，不选就完全无感。
- **通道可控**：Auto 下面的选项是已注册 provider 的显示名，你选哪个通道，路由就只在那个 provider 内选模型——不会出现"以为在腾讯云、结果跑到别的渠道"的情况。
- **身份真实**：路由在 provider adapter 层完成，改写的是真实请求头，所以 token 计量、缓存、会话日志里的模型名都是实际模型。

## 配置（cordis.patch.yml 中本插件的 config）

```yaml
classifier:
  provider: tencent-cloud          # 分类器候选（按顺序尝试，失败换下一个）
  model: hy4-flash
  candidates:
    - { provider: tencent-cloud, model: hy4-flash }
    - { provider: tencent-cloud, model: deepseek/deepseek-flash }
    - { provider: hy4, model: hy4-flash }
  maxOutputTokens: 64              # 16–64
  timeoutMs: 6000                  # 单次分类超时
  maxInputBytes: 12000
  temperature: 0
fallbackModel: hy4-flash           # 分类失败时在该通道内用的模型
onClassifyFailure: fallback        # fallback | error
excludeModels: [glm-5.3-flash, qwen3.8-27b]  # 低清晰度任务避开
routes:
  - when: { domain: coding, difficulty: [1, 2] }
    use: hy4-flash                 # use 是"所选通道 provider 内的真实模型 id"
  - when: { domain: coding, difficulty: [4, 5] }
    use: hy4
```

### 字段说明

| 字段 | 含义 |
|---|---|
| `classifier.provider` / `model` | 分类器的默认候选（当 candidates 为空时用） |
| `classifier.candidates` | 分类器候选路由数组，按顺序尝试；超时/解析失败换下一个 |
| `classifier.maxOutputTokens` | 分类输出 token 上限（16–64） |
| `classifier.timeoutMs` | 分类超时（毫秒） |
| `fallbackModel` | 分类失败时的兜底模型 id（在所选通道内） |
| `onClassifyFailure` | `fallback`（用兜底）或 `error`（硬报错） |
| `excludeModels` | 低清晰度任务避开的模型 id |
| `costAware` | `true` 时启用成本感知切换（读内置价格表判断切换收益是否大于缓存损失） |
| `costEstimate.inputTokens` / `outputTokens` | 估算单次请求的输入/输出 token（算切换收益用） |
| `costEstimate.usdToCny` | 美元价归一到人民币的汇率 |
| `priceService` | `true` 时若检测到 dsh-cost-meter 则优先读它的实时价格（软依赖，没装也能跑） |
| `routes[].when.domain` | `coding|reasoning|writing|general|tool-heavy` |
| `routes[].when.difficulty` | 闭区间 `[min, max]`，1–5 |
| `routes[].use` | **角色**（`@flash`/`@balanced`/`@pro`）或具体模型 id；角色按所选通道实际提供的模型解析 |
| `roles` | 每个角色对应的模型 id 匹配模式（按优先级），用于在通道内选模型 |

规则按顺序匹配，第一条命中即用；都不中则 `fallbackModel`。`reasoningEffort` 由分类器输出，仅当目标模型声明支持时才设置。

### 按通道自适应（重要）

`use` 用 `@flash`/`@balanced`/`@pro` 角色时，插件会先 `ctx.llm.listModels(所选通道)` 读出该通道**实际提供**的模型，再按 `roles` 里的模式选第一个匹配的。这解决了"通道模型集不同"的问题：

- **silicon-flow 没有 hy4-flash** → `@flash` 解析到 `deepseek-ai/DeepSeek-V4.1-Flash`（该通道的 DeepSeek-flash）
- **xiaomi 官方通道只有 MiMo 系** → `@flash` → `mimo-v2.6-flash`（做分类与低难度），`@pro` → `mimo-v2.6-pro`（做高难度）
- 写死的具体 id 若在该通道不存在，也会回退到 `@flash`，不会再报 "no configured model"。

分类器同理：若配置的分类器候选都不在所选通道，会追加一个该通道的 `@flash` 模型作为兜底。

## 模型 id 与调用参数

`routes[].use` 必须写 provider 的**调用参数**（模型 id），不是营销名。例如 TokenHub 的 DeepSeek V4.1 Flash 是 `deepseek/deepseek-flash`。以 [TokenHub 模型列表](https://cloud.tencent.com/document/product/1823/130051)为准。已下线模型不要写：`hy4-preview`、`deepseek-v4.1-flash-1017`（2026-12-14 下线，改用 `deepseek/deepseek-flash`）。

## 行为细节

- **分类器输出**：`{"domain","difficulty","clarity","effort","reason"}`。`clarity: low`（指代模糊）时避开 `excludeModels`——用户实测 GLM-Flash、Qwen 某型号在模糊指令下会过度思考 10–20 分钟。
- **推理参数**：只自动选择 `reasoningEffort`（目标模型支持时）；`temperature`/`maxTokens`/`stop` 不设置（DSH 无受支持的每轮覆盖 API）。
- **路由失败**：分类全部失败 → 按 `onClassifyFailure`；目标模型无效 → 报错（不静默降级到便宜模型）。
- **goal 续跑**：对 Auto 会话同样适用——每条请求都重新分类，不会因 goal 而冻结模型。

## 成本感知切换与价格表（维护者资产）

`costAware: true` 时，插件不只按 domain/difficulty 选模型，还会比较"切换收益 vs 缓存损失"：

- 记住每个会话上一轮用的真实模型；换模型会丢 provider 侧提示词缓存（尤其跨 provider）。
- 目标更便宜：仅当每轮节省明显大于缓存重建代价、或便宜 30% 以上才切。
- 目标更贵：仅当难度确实高（4–5）才切（能力优先）。
- 切换后有 `stickyTurns` 粘滞窗口，防止在两档之间来回横跳反复清缓存。

价格来自插件内置的 `prices.js`（由 [`provider-models-prices.csv`](provider-models-prices.csv) 生成，77 行、14 个 provider）。**这是维护者资产，不暴露给用户配置**：模型更新或调价时，维护者改 CSV → 重新生成 prices.js → 发新版本，用户升级插件即可。若用户装了 `dsh-cost-meter`，`priceService: true` 时优先读它的实时价格（软依赖，未安装不影响）。

## 模型与价格依据

能力判断来自第三方独立评测（[Artificial Analysis](https://artificialanalysis.ai/leaderboards/models)、[DataLearner](https://www.datalearner.com/leaderboards/external/aa-quality-index)），不采信厂商官网自吹；价格来自官方定价页。完整调研见 `模型能力调研.md`。默认规则的关键结论：

- `hy4-flash`：最便宜（TokenHub ¥0.5/2，限时半价），对模糊指令迅速完成——分类器与低难度首选。
- `deepseek/deepseek-flash`（V4.1-Flash-1214）：AA 41、232 tok/s、闲时 ¥1/4——中难度性价比首选。
- `hy4`：AA 34.57、DeepSWE 74.9——高难度通用/Agent。
- Kimi K3.1 Pro：AA 47 但输出 ¥68/百万，性价比最差——默认不进规则。

## 已知限制

- Auto 分组下的"模型"来自当前已注册 provider；分类只在请求到达 Auto adapter 时发生，非 Auto 会话完全不受影响。
- 分类带来每轮约 1–3 秒额外延迟（可接受范围内）。
- 写作档位是按规模/综合分推断（第三方几乎无这批模型的写作实测），需按实际体验校准。
- 目标模型必须在所选通道 provider 内有定义，否则请求失败——配置规则时请核对模型 id。

## 版本

目标 DSH `^0.3.0-rc.2`（经 `Runtime.getVersion` 核实）。调研快照：2026-12-16。
