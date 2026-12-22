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
  maxOutputTokens: 256             # 16–1024，给保留式思考留空间
  timeoutMs: 6000                  # 单次分类超时
  maxInputBytes: 12000
  temperature: 0
fallbackModel: hy4-flash           # 分类失败时在该通道内用的模型
onClassifyFailure: error           # 严格模式：分类失败直接报错，不静默用 flash 兜底
excludeModels: [glm-5.3-flash, qwen3.8-27b]
tags:                              # 能力标签 → 候选模型 id 模式（按优先级）
  coding-fast: [deepseek-flash, deepseek-v4.1-flash, glm-5.3-flash, flash]
  coding-deep: [deepseek-v4-pro, glm-5.4, minimax-m4, qwen4-max]
  drawing: [minimax-m4, qwen3.8-max, qwen4-max, kimi-k3.1-pro, glm-5.3, glm-5.4]
  visual: [qwen4-max, kimi-k3.1-pro, glm-5.4, minimax-m4, hy4, mimo-v2.6-pro]
  # ... 完整标签见 cordis.patch.yml / index.js DEFAULT_TAGS
routes:                            # 显式覆盖（可选），大部分情况由标签逻辑自动选
  - when: { domain: general, difficulty: [1, 5], feature: drawing }
    use: '@drawing'
```

### 字段说明

| 字段 | 含义 |
|---|---|
| `classifier.*` | 分类器的候选与运行控制（超时、输出上限、温度） |
| `fallbackModel` / `onClassifyFailure` | 分类失败时的兜底策略 |
| `excludeModels` | 低清晰度任务避开的模型 id |
| `tags` | **能力标签 → 候选模型 id 模式**（按优先级），标签分领域类和特性类 |
| `routes[].when.domain` | `coding|reasoning|writing|general|tool-heavy` |
| `routes[].when.difficulty` | 闭区间 `[min, max]`，1–5 |
| `routes[].when.feature` | 可选：`image|drawing|extraction|long-context|realtime|cheap` |
| `routes[].use` | 能力标签（`@tag`）或具体模型 id |
| `mode` | `efficiency`（默认，能力优先）\| `price`（价格优先）。两种模式都把简单任务派给便宜模型；差别只在**困难任务**由谁胜出 |
| `costAware` / `costEstimate.*` / `priceService` | 成本感知切换（见下） |
| `prices.js` 的 `source` / `sourceDate` | 每条价目的出处 URL 与采集日期，排障与复核用 |
| `retryOnUnavailable` / `maxModelRetries` | 幽灵模型（provider 列出但已下线/无权限）失败时自动换模型重试（默认开，最多 3 次） |
| `diagnostics` / `diagnosticsKeep` | 诊断日志开关（默认开）；写固定大小滚动日志，默认保留最近 500 条 |
| `orchestration.{enabled,provider,minSubtasks,timeoutMs,useGoal,maxGoalRounds}` | 编排层（默认开）：混合任务生成 goal 或子任务；官方控制子 agent 数量；**同任务同通道只编排一次；自动 goal 默认最多 8 轮** |

### 两种路由目标：效率优先 / 价格优先

`mode` 决定**困难任务**由谁胜出（简单任务在两种模式下都走便宜模型，这点不随开关变）：

| | `efficiency`（默认） | `price` |
|---|---|---|
| 简单任务（难度 1–3 / `-value` / `extraction` / `cheap-batch`） | 最便宜的够用模型 | 同左 |
| 困难任务（难度 4–5） | **能力最强**的合适模型；价格只在能力相当时决定胜负 | **够用里最便宜**的模型（glm-5.3 档的活交给 hy4） |
| 更贵的模型 | 难度 4–5 时才升级 | 从不升级；宁可留在便宜的那个 |
| 模型家族（`deepseek-flash`） | 取最新版（1214） | 展开到渠道在售的所有版本，**真正最便宜**的赢（第三方 1017 < 1214） |

> **为什么价格优先要展开家族**：官方 API 只卖一个不带版本号的 `deepseek-flash`/`deepseek-pro`，官方渠道上这几代同价；第三方渠道却把 `1214`/`1017`/原始版都长期挂着卖，**价格不同**。所以「同一个 tag 模式」在官方渠道只有一个候选，在第三方渠道却有多个——效率优先取最新（能力），价格优先取最便宜（钱）。两种模式下这几个版本都仍是合法回退候选。
| 缓存重建容忍度 | 省 30% 以上才切 | 省 10% 以上就切 |
| `drawing`/`visual`/`realtime`/`long-context` | 能力优先，不省钱 | 同左（硬能力不放让步） |

「效率优先」不是「最新优先」，是**能力优先**：它照样把拷贝/抓取这类活派给便宜模型，只是困难任务会真的升到旗舰。

### 路由设计：不同活交给不同模型（核心）

分类器的 `domain` 决定任务领域，`features` 标注硬需求。插件按以下优先级选标签：

1. **特性标签优先**（硬约束）：`drawing`（画图/SVG）> `extraction`（抓取/拷贝/校验既有资产）> `visual`（看图）> `realtime` > `cheap-batch` > `long-context`

   `drawing` 与 `extraction` 是最好区分反的一对：**新建图形**才是 `drawing`；**把既有图标/图片/数据集下载、复制、改名、校验**是 `extraction`，哪怕这些文件本身就是图标。分错这一对就会用旗舰画图模型去 `cp` 文件。
2. **领域标签**：`coding`（按难度分 `coding-fast`/`coding-deep`）、`reasoning`、`writing`、`tool`、`general`
3. 显式 `routes` 规则可覆盖以上自动选择

关键数据依据（第三方独立评测）：
- **画图首选 MiniMax-M4**（鹈鹕自行车 SVG 8.89 全球第一，压过 Gemini）；且**新旗舰可能倒退**（Qwen3.8-Max 8.41 > Qwen4-Max 7.38），`drawing` 标签里前代排在前面。画图任务自动把 effort 拉到 max（Kimi K3 max 8.06 vs low 5.94）。
- **看图不能路由到 `deepseek-v4-pro` / `glm-5.3`**（纯文本不支持图片输入）。
- `coding-fast` 走便宜快的 flash，`coding-deep` 走 SWE 强的 pro/旗舰。

### 按通道自适应（重要）

标签用 `@name` 时，插件先 `ctx.llm.listModels(所选通道)` 读出该通道**实际提供**的模型，再按标签的模式列表选第一个匹配的（**版本感知**：1214 > 1017）：

- **silicon-flow 没有 hy4-flash** → `coding-fast` 解析到 `deepseek-ai/DeepSeek-V4.1-Flash`
- **第三方渠道同时供应 1017 与 1214**（TokenHub/算桥等，两者都稳定在售、价可能不同）→ 同一 tag 模式内按版本降序选 1214；1017 仍保留为回退候选，只是不抢首选。官方 API 只卖最新版，所以这条只在多渠道场景可见。
- **xiaomi 只有 MiMo 系** → `visual`/`drawing` → `mimo-v2.6-pro`，`coding-fast` → `mimo-v2.6-flash`
- 写死的具体 id 若不在该通道，也会回退到 flash 标签，不再报 "no configured model"。
- 分类器同理：候选都不在所选通道时，追加该通道的 flash 模型兜底。

## 官方价格目录与跨渠道成本排序

插件现在加载一份**按官方价格从低到高排的模型目录**（`docs/official-model-catalog.json`），来源是各厂商公开 API 定价文档。当路由需要做成本比较时：

1. **先看实时价**：已安装 `dsh-cost-meter` 且 `priceService: true` 时用插件实际费率。
2. **再查 CSV 包内表**：按 provider 名 + model id 查找已知渠道的固定价。
3. **最后用官方目录反向查**：**完全忽略 provider 名**，只凭 model id 匹配目录——无论你的 channel 叫什么名字、是不是自建中转站，只要它卖的模型在目录里就能拿到可比价格。

不依赖任何 provider 别名的硬编码或正则；不同渠道间的相对排序基于各模型的**官方刊例价**而非某个特定服务商的实际折扣。缓存命中输入价与普通输入价分列记录；峰谷时段、批量难度、活动折扣等分别标记。

目录涵盖 DeepSeek（Flash / Pro）、阿里云 Qwen（含多档输入长）、智谱 GLM、MiniMax、小米 MiMo、腾讯混元 TokenHub、阶跃 StepFun、美团 LongCat、中国电信星辰等 17 家主体的现行型号。Kimi 目前缺少公开价格数值，标为待核；零一万物旧 API、书生 InternLM 迁移中均排除。

## 模型 id 与调用参数

`routes[].use` 必须写 provider 的**调用参数**（模型 id），不是营销名。例如 TokenHub 的 DeepSeek V4.1 Flash 是 `deepseek/deepseek-flash`。以 [TokenHub 模型列表](https://cloud.tencent.com/document/product/1823/130051)为准。已下线模型不要写：`hy4-preview`、`deepseek-v4.1-flash-1017`（2026-12-14 下线，改用 `deepseek/deepseek-flash`）。

## 行为细节

- **分类器输出**：`{"domain","difficulty","clarity","effort","features":["image"],"reason"}`。`features` 含 `image`（看图）/`drawing`（画图）/`long-context`/`realtime`/`cheap`。`clarity: low`（指代模糊）时避开 `excludeModels`——用户实测 GLM-Flash、Qwen 某型号在模糊指令下会过度思考 10–20 分钟。
- **推理参数**：只自动选择 `reasoningEffort`（目标模型支持时）；`temperature`/`maxTokens`/`stop` 不设置（DSH 无受支持的每轮覆盖 API）。
- **路由失败**：分类全部失败 → 按 `onClassifyFailure`（默认 `error`，严格模式直接报错，避免"分类坏了却静默用 flash 跑复杂任务"）；目标模型无效 → 报错。
- **分类器模型**：优先用所选通道内实际存在的 flash 模型（如 tencent-cloud 的 `deepseek-flash`=1214 别名），避免硬编码 id 在该通道不存在（UNKNOWN_MODEL）。`maxOutputTokens` 默认 256，给"保留式思考"留空间——太小会导致 JSON 被思考吃掉、解析失败。分类失败的具体原因记在诊断日志（`classify-error`/`classify-unparseable`）。
- **幽灵模型（provider 列出但已下线）**：某些 key 的"获取全部模型"会带出已下架/无权限的模型名（如小米曾返回 MiMo-V2.5 系）。调用这类模型失败（`MODEL_UNSUPPORTED`/`UNKNOWN_MODEL`/404/400 model not found）时，插件把它加入本会话黑名单，自动换其他候选模型重试（最多 `maxModelRetries` 次）。**自建中转站也有专门的容错**：`503 code_plan.upstream_unavailable` / `upstream_unavailable` / "暂无可用渠道" 这类"该模型上游不可用"的错误会触发同样的重试；限流/鉴权/其它服务端错误不换模型（换了也没用）。仅收到 usage 这类元数据不算"已开始输出正文"，只要还没有模型正文，就仍可切换候选，失败候选的元数据与错误终态不会混进成功候选的输出。黑名单重启后清空，以便 provider 修复列表后能重新探测，辅助请求也会跳过已拉黑模型。
- **goal 续跑**：对 Auto 会话同样适用——每条请求都重新分类，不会因 goal 而冻结模型。
- **承接上文的短指令**（`retry`/`继续`/`改一下`）：分类器输入会附带最近几条用户消息的简短摘要；若判定为"低清晰度、短、非高难度"，直接**沿用上一轮的真实模型**（语义正确且保护缓存），并在诊断日志记 `follow-up`。这避免把"重试刚才的复杂任务"误判成简单任务而降级到 flash。

## 诊断日志（验证路由是否真的切换）

要验证"复杂任务是否真的路由到旗舰、而不是锁在 flash"：发几条不同难度的消息，然后读：

```
$DSH_HOME/auto-router/route-log.jsonl
```

每条记录一行 JSON，主要事件：
- `decision`：分类结果（domain/difficulty/features/effort）+ 标签 + 选中的模型 + 理由 + `subtasks`/`orchestrated`
- `served`：本轮实际用的模型 + effort + 是否重试
- `retry` / `serve-error`：模型调用失败被换掉或终止（含错误码）
- `dispatch` / `orchestration-done`：编排层派出的子 agent（含各自选中的模型）与聚合完成
- `classify-cached`：本轮分类结果由 pre-step 缓存提供，未重复调用分类器

日志是**固定大小滚动文件**（默认最近 500 条 ≈ 30KB），不会随时间膨胀；`diagnostics: false` 时完全不写文件。出问题打开它即可看到"分类器判了什么、选了什么、为什么换模型"。

## 编排层：许愿式编程（一条消息多个交付物）

当一条消息包含**多个独立交付物**（例如同时要简单改代码、复杂架构设计、画 SVG 图标、写发布说明、读图），分类器会输出 `subtasks` 数组，每项含 `label/domain/features/difficulty/prompt`（`prompt` 是自包含指令，因为子 agent 不继承父会话上下文）。

插件在 `agent/pre-step` waterfall 里（此时当前请求还没发给模型）：
1. 按每个子任务的能力标签在**所选通道**内解析出模型；
2. 用 `ctx.subagents.startActivation()` 起子 agent，各自带 `agentOptions`（`delivery:'caller'`，插件自己收结果）；
3. `await` 全部结果，聚合成一条 user message 追加进本轮输入，让主模型汇总成完整答复。

**与官方设置的关系（不重复造轮子）**：
- 子 agent 的**并行数量上限**、**递归深度**由 DSH 设置页"子智能体"的 `maxActiveSubagents`/`maxDepth` 管理；触顶时 `ACTIVATION_LIMIT_REACHED` 只记日志、聚合已启动的部分，优雅降级。
- 子 agent 的**默认模型**（继承亲 agent / 用户指定 / agent 指定）由官方 `subagentModelSelection` 设置管理。设置未启用时插件**完全不指定**子模型，让官方默认路由或亲 agent 继承生效；设置启用时插件只在 `allowedModels` 白名单内、按能力标签挑选（属于"agent 指定"，受白名单约束）。
- 用户显式说"开 X 个 subagent"只会让分类器输出更多子任务，**不会绕过**官方设置的上限。
- 插件**自己接管**"由 agent 决定"这一档：子任务按能力标签在**所选通道**内自由挑选模型（用户选 Auto/某通道即意味着授权插件在该通道内路由）。如果你额外开了官方"子模型选择"设置并加白名单，插件会被白名单收紧；否则插件完全接管这一档。

约束与降级：
- **续步不会重新拆任务**：同一个用户任务在同一通道已完成一次派发后，后续 agent step 即使再次得到同样的分类，也不会重新起子 agent（日志记 `orchestration-skip`）。用户显式重试或切换通道才允许新一轮派发。
- **自动创建的 goal 默认最多 8 轮**（`orchestration.maxGoalRounds`），防失控循环；只限制插件自动新建的目标，不改用户既有目标或 DSH 全局设置。
- 子 agent 用 `spawn` 后端（独立上下文，不继承父会话），所以每个子任务都要自包含描述。
- `timeoutMs` 默认 180s，超时或任一子任务失败只记日志，聚合已有的部分；整体不可用时**降级到单模型正常路径**，不会拖垮本轮。
- N 个子 agent = N 份独立上下文，**缓存不共享、成本明显上升**；不需要时把 `orchestration.enabled` 设为 false。

**goal 方案**：当分类器判定任务是长周期/多阶段/需分轮用不同能力（含先后依赖），会输出 `goal`（objective 文本），插件用 `ctx.goals.create()` 创建 goal，交给 DSH 原生的 goal round driver 分轮驱动。每轮的 `<goal_round>` 消息会被分类器读取，因此**每轮可重新分类、换用不同模型**，且同一会话缓存共享、顺序依赖天然成立。goal 优先于 subtasks（有 goal 时不并行拆）。

自动 goal 的防误触发/防环路约束：
- 只有 `clarity=high` 且是当前真实用户任务（非 goal 续跑轮）才会创建；语义不明的请求不会被强推成 goal。
- “先讨论、先写方案、以后再说”这类带暂停门/延后意图的请求，分类器输出 `goal=null`，按普通单轮处理。
- 同一个用户任务最多创建一次 goal（换通道也不重建）；goal 标记 complete 后，同一任务的后续 agent step 不会再次创建（否则会把 `roundsStarted` 重置为 0，导致已完成目标被无限重跑）。
- goal 续跑轮（`<goal_round>`）一律不再提议新 goal，避免覆盖当前 goal。
- **待用户决策自动停跑**：续跑轮分类器会读取上一轮进展报告；若任务卡在只有用户能提供/决策的依赖上（把问题抛回给用户、需要文件/链接/凭据、需要用户在多个选项间选择、浏览器/会话等外部资源插件访问不到），插件主动把 goal 标为 `blocked`，让原生 goal driver 立即停转，不再重复续跑。DSH 工具层要求连续 3 轮才允许模型自己 block，插件这一步把等待中途停止提前到第 1 轮。记 `goal-blocked` 诊断事件。
- 被跳过的原因会记录为诊断事件 `goal-skip`。


## 官方设置页（路由模式与自定义 provider 价格）

- **入口**：打开 DSH 官方 **设置 → 自动模型路由**（进入插件管理的对应插件也可编辑同一项设置）。
- **路由目标**：**效率优先**（`efficiency`，默认，困难任务允许升级（启用）到能力更强的合适模型）或 **价格优先**（`price`，选择够用模型中最便宜的合适模型）。两种模式也继续把简单任务派给便宜模型，且都保护画图、视觉、实时和长上下文等硬能力需求。
- **自定义价格**：按 **provider ID + 精确模型 ID** 分别填写输入价、输出价；支持 **CNY / USD**，单位为 **每百万 token**。只有 provider 与模型精确匹配的条目才会覆盖默认价格。大小写不敏感；模型比较时去掉最后一个 `/` 之前的前缀。兄弟型号或模糊子串不会匹配，不同 provider 之间绝不串价。
- **作用范围**：这些覆盖只用于 Auto 路由的成本估算、候选排序和切换保护，不改变 provider 的真实账单，不创建 provider，也不选择新的渠道。
- **汇率**：`USD` 按 `costEstimate.usdToCny` 折算为 CNY（默认 7.2）；这是技术配置项，需调整时可修改 cordis.patch.yml；不在前文内价格输入里混入汇率。
- **配置形式**：页面保存 `mode` 和 volatile `customPrices[]`；不需重挂载现有路由资源。`customPrices[]` 的元素形如 `{ provider, model, currency, input, output }`，编辑、新增、待删除和待保存模式作为草稿，原子提交到 DSH 官方 Settings 服务；保存后的下一轮请求生效。草稿不完整或验证失败不会提交；填写完整的新价格可以直接点保存，不需要先点“添加价格”。多窗口同时编辑会检测到 revision 冲突，保留草稿并提供“载入已保存的值”。
- provider 和模型候选项来自 DSH 实时目录；目录读取失败时仍可手填未注册/未列出的原始 ID。价格覆盖这类自定义记录并不意味着该 provider 已经配置出可调用的渠道。

例如：
```yaml
customPrices:
  - provider: tencent-cloud
    model: hy4-flash
    currency: CNY
    input: 0.5
    output: 2
```

## 成本感知切换与价格表（维护者资产）

`mode: efficiency                    # efficiency（能力优先，默认）| price（价格优先）
costAware: true` 时，插件不只按 domain/difficulty 选模型，还会比较"切换收益 vs 缓存损失"：

- **初次选择也比较价格**：难度 1–3 的推理走 `@reasoning-value`，写作走 `@writing-value`，在标签的候选内按每次调用的估算人民币成本（输入/输出单价换算）选够用的便宜模型，而不是固定拿最强最贵的那个。
- 难度 4–5 仍优先能力；`drawing` / `visual` / `realtime` / `long-context` 是硬能力需求，**不会为省钱强行降级能力**。
- 记住每个会话上一轮用的真实模型；换模型会丢 provider 侧提示词缓存（尤其跨 provider）。
- 目标更便宜：仅当每轮节省明显大于缓存重建代价、或便宜 30% 以上才切。
- 目标更贵：仅当难度确实高（4–5）才切（能力优先）。
- 切换后有 `stickyTurns` 粘滞窗口，防止在两档之间来回横跳反复清缓存。

价格来自插件内置的 `prices.js`（由 [`provider-models-prices.csv`](provider-models-prices.csv) 生成，**1688 行、34 个 provider**）。完整清单与取价方式见 [`docs/llm-api-platforms.md`](docs/llm-api-platforms.md)，跨平台价格排序见 [`docs/model-price-ranking.md`](docs/model-price-ranking.md)：DeepSeek 官方 / 百度千帆 / 阶跃 StepFun / OpenAI / Anthropic / Google Gemini / xAI Grok / Mistral / 腾讯云 TokenHub / 智谱 / 小米 MiMo / MiniMax 开放平台 / 算桥 / 硅基流动 / 阿里云百炼 / 火山方舟 / PPIO 派欧云 / 华为云 MaaS / 七牛云 / OpenRouter / Requesty / DeepInfra / OhMyGPT / Novita / LLM7 / Venice AI / Chutes / SambaNova / Together / Fireworks / AIHubMix / Kimi 开放平台。每条记录都带 `source` 与 `data_date`，来源是各厂商公开的定价文档，可回溯。**这是维护者资产，不暴露给用户配置**：模型更新或调价时，维护者改 CSV → 重新生成 prices.js → 发新版本，用户升级插件即可。若用户装了 `dsh-cost-meter`，`priceService: true` 时优先读它的实时价格（软依赖，未安装不影响）。

## 模型与价格依据

能力判断来自第三方独立评测（[Artificial Analysis](https://artificialanalysis.ai/leaderboards/models)、[DataLearner](https://www.datalearner.com/leaderboards/external/aa-quality-index)），不采信厂商官网自吹；价格来自官方定价页。完整调研见 `模型能力调研.md`。默认规则的关键结论：

- `hy4-flash`：最便宜（TokenHub ¥0.5/2，限时半价），对模糊指令迅速完成——分类器与低难度首选。
- `deepseek/deepseek-flash`（V4.1-Flash-1214）：AA 41、232 tok/s、闲时 ¥1/4——中难度性价比候选。裸 `deepseek-flash` 这类无日期别名按 1214 计，不会再被旧 1017 击败；同时出现时优先新版。价格只在所选通道的允许模型列表内比较，不跨通道强行选。
- `hy4`：AA 34.57、DeepSWE 74.9——高难度通用/Agent。
- Kimi K3.1 Pro：AA 47 但输出 ¥68/百万，性价比最差——默认不进规则。

## 已知限制

- Auto 分组下的"模型"来自当前已注册 provider；分类只在请求到达 Auto adapter 时发生，非 Auto 会话完全不受影响。
- 分类带来每轮约 1–3 秒额外延迟（可接受范围内）。
- 写作档位是按规模/综合分推断（第三方几乎无这批模型的写作实测），需按实际体验校准。
- 目标模型必须在所选通道 provider 内有定义，否则请求失败——配置规则时请核对模型 id。

## 版本

插件版本 `0.4.2`。

**0.4.2**：修复「已受阻仍因 goal 存在而续跑」的问题（真实案例 session-e222d143）：分类器新增 `goal_blocked`/`blocked_reason` 字段，续跑轮读取上一轮进展报告，若判定任务卡在只有用户能提供/决策的依赖上（抛回给用户的提问、需要文件/链接/凭据、需用户选择的选项、访问不到的浏览器/会话），插件主动把 goal 标 `blocked` 让原生 driver 立即停转，不再反复续跑。DSH 工具层原本要求连续 3 轮才允许模型自己 block，插件安全阀把这一步提前到第 1 轮。新增 `goal-blocked` 诊断事件；mock 覆盖受阻轮停跑与正常进展轮不停跑。

**0.4.1**：修复自动 goal 的重复创建循环。分类器仅在 `clarity=high` 且为用户当前真实任务时允许输出 goal；`goal_round` 续跑轮永远不再提议新 goal；“先讨论/以后再说”类延后门请求不再被自动升级成多轮 goal；同一用户任务在同一通道只创建一次，goal 标记 complete 后同一任务的后续 step 不会再创建（此前会把 `roundsStarted` 重置为 0，导致已完成目标反复重跑）。新增 `goal-skip` 诊断事件。mock 测试覆盖：已完成 goal 不复建、续跑轮不复建、低清晰度请求不建 goal。

**0.4.0**：新增 **DSH 官方设置 → 自动模型路由** 原生设置页（`settings.section` 与官方 Settings 配置读写，不是额外弹窗或单独应用）：可切换效率优先/价格优先；按 provider 精确模型 ID 录入 `CNY`/`USD` 每百万 token 输入、输出价，自定义价高于默认实时计费/内置价目/官方目录；支持保存与校验、草稿/移除恢复、revision 冲突保护。后端的 `mode` 和 `customPrices` 声明 `.volatile()`，保存下一轮即生效。文档中的「自定义定价只影响 Auto 路由成本估算，不改变 provider 实际结算」。同时修复自定义价格被实时计费覆盖的问题，并让末位候选价格排序使用同一价格解析链。

**0.3.6**：补 **百度千帆** 19 条官方价目（ERNIE-5.5-Flash、ERNIE-Light-DT、ERNIE-5.1、DeepSeek-V4.1-Flash 1214/1017、DeepSeek-V4-Pro、GLM-5.4/5.3/5.2、Qwen3.5 系列、Kimi-K2.6、MiniMax-M4、Unlimited-SVG），来源 `cloud.baidu.com/doc/qianfan/s/wmh4sv6ya`（计费页直取，含峰谷与缓存价）。平台总数 33→34、1774→1793 条。同时把 5 家「需登录才能拿价」的平台结论写进文档：天翼云息壤（模型广场 API 可确认 **155 个模型**，但 `pricing:null`、详情/价格接口 302 到登录页）、超算互联网（Nuxt SPA，`/api/v1/mall/*` 全 404）、无问芯穹（401 需 Bearer）、302.AI（`/v1/models` 带价但需 Key）、DMXAPI（New API 面板 `/api/pricing` 返回 `AUTH_UNAUTHORIZED`）。

**0.3.5**：新增 [`docs/model-price-ranking.md`](docs/model-price-ranking.md)——**跨平台价格排序**。统一折算成人民币、按插件同款「每轮 20k 输入 + 2k 输出」口径算出每轮成本，对 186 个在多平台出现的模型家族排序，并给出主流型号的最便宜/最贵平台与价差。关键发现：同一模型跨平台可差 1–17 倍（`glm-5.3` OpenRouter ¥0.030 vs SambaNova ¥0.530），但旗舰档价差只有 1.0–1.4 倍（都按刊例转售）；真正有价差的是中间档。同时做了**全平台价格一致性体检**（各家价 vs 官方价取中位数）：多数平台为 1.000–1.03 倍，算桥 0.70（真实折扣）、硅基流动 2.00（自有定价）、**LLM7 仅 0.25 倍且 41 个家族报全场最低，判定为计价口径不同，已从排序中剔除并在文档中标注**。

**0.3.4**：补齐海外官方厂商与遗漏的国内厂商价目（26 家 / 1643 条 → **33 家 / 1774 条**）：增 **xAI Grok** 7 条（`docs.grok.com/developers/pricing.md`）、**Mistral AI** 15 条（`docs.mistral.ai/llms/inference/pricing/llms.txt`）、**Perplexity Orchestrator** 52 条（`docs.perplexity.ai/docs/orchestrator/models.md`，含 openai/anthropic/google 等带前缀 id）：**OpenAI** 24 条（Standard 档全量，含长上下文价）、**Anthropic Claude** 21 条（Fable/Mythos/Opus/Sonnet/Haiku 全系 API id）、**Google Gemini** 4 条、**阶跃 StepFun** 6 条（官方 `pricing/details.md`）；Kimi 从 USD 二手价改为**官方人民币原价**（k3.1-pro ¥13/68、highspeed ¥26/136、k3 ¥20/100），并与腾讯云刊例交叉验证一致。注册 `openai`/`anthropic`/`claude`/`gemini`/`kimi`/`moonshot`/`stepfun` 等 provider 别名。CSV 同步到 1669 行。仍全部通过官方 `.md` 原文取价，未使用浏览器。

**0.3.3**：平台总览研究（见 [`docs/llm-api-platforms.md`](docs/llm-api-platforms.md)）：逐个探测各家 `/v1/models` 端点取证，新收录 **Requesty Router（815 条）、DeepInfra（238，按实时接口重建）、Venice AI（142）、LLM7.io（67）、Novita（45）、OhMyGPT（36）、Chutes（25）、SambaNova（4）** 共 8 家、1372 条报价，价目表从 18 家 / 270 条扩到 **26 家 / 1643 条**（含 DeepSeek 官方峰谷价），CSV 同步到 1538 行。文档同时记录了 34 家「端点实测可调但价目抓不到」的平台（百度千帆/天翼云/魔搭/超算/无问芯穹/302.AI/DMXAPI/OpenAI/Anthropic/Gemini 等）与已确认关闭的（零一万物 Yi 410 `model_service_closed`）。修正 DeepInfra 计价单位（原始字段是美分/token，须 ×10000 折 USD/M，再乘 discount）。注：本轮未使用浏览器——headless Edge 被沙箱的 mojo IPC 拒绝（`Check failed: 拒绝访问 (0x5)`），改用直接 HTTP 探测拿到全部公开数据。

**0.3.2**：补齐 9 个已配置通道里最后两个没有价表的：`minimax`（新增 MiniMax 开放平台表，M4 5/20、M4-Highspeed 10/40、M3.1-Flash 1/4，与 TokenHub 同价）与小米 MiMo（原先存的是 USD 二手来源，改为官方人民币 3/6、1/2，ultraspeed 30/60）。至此 profile 里 9 个 provider 全部有价可查。CSV 同步到 165 行。并行确认了若干平台的取价路线：MiniMax `minimaxi.com/pricing`、302.AI `doc.302.ai/llms.txt` 与 `/v1/models`（需 Key）均可机读；魔搭、国家超算、无问芯穹、百度千帆、DMXAPI 的价目只在需渲染的页面里，且无公开接口，故未收录，宁缺不错。

**0.3.1**：修复价格匹配把**兄弟型号**的价格张冠李戴——旧的 `lookupPrice` 用双向 `startsWith` 模糊匹配，`minimax-m3` 借走了 `minimax-m3.1-flash` 的价（2.1→1）、`kimi-k3` 借走 `kimi-k3.1-pro`（20→13）、裸 `deepseek-v4.1-flash` 借走 `-economy`（1→0.8），成本比较据此算错，再据此挑错模型。现在只把**尾部带日期/编号的 SKU** 当作同一型号的版本（`priceFamilyKey()`），语义后缀一律视为不同型号。修复 profile 里真实 provider id 查不到价表——补 `alicloud`→`aliyun-bailian`、`silicon-flow`→`siliconflow`、`xiaomi`/`zai` 等别名，缺别名会让该通道所有成本判断静默失效；新增「同价通道」回退，`hy4` 是 TokenHub 另一条 baseURL、`tokenca` 转售同一批常规定价模型，缺 id 时按 TokenHub 刊例价查。价目按官方原文大幅补全：腾讯云 27 个型号全量（`minimax-m3` 2.1/8.4、`kimi-k3` 20/100、`kimi-k2.8-preview`、`mimo-v2.6-*` 等）、新增 PPIO 派欧云 59 条（含 `qwen4-max`、`glm-5.3` 系列）、华为云 MaaS 6 条、七牛云 13 条，OpenRouter 按实时接口重建 99 条（旧表里 1017 输入价 0.036 已过期为 0.1）。CSV 同步到 160 行并修正两处含逗号未加引号的字段。

**0.3.0**：新增 `mode` 开关——`efficiency`（默认，能力优先）/ `price`（价格优先）。两者都把简单任务派给便宜模型，差别只在困难任务：效率优先要最强的合适模型，价格优先要够用里最便宜的（glm-5.3 档 → hy4），且从不把已选模型升级成更贵的；价格优先对缓存重建更宽容（省 10% 就切）。价格优先会把模型家族展开到渠道**实际在售**的所有版本（本地实测：算桥 1017 ¥1.2/4.8 比 1214 ¥1.4/5.6 便宜），效率优先仍取最新版；`hy4` 与 `hy4-flash` 属不同档位，不会被当成同一模型互换（新增 `familyKey()`）。`extraction`/`cheap-batch` 在**两种模式**下都按价格排序——拷贝这类活没有质量可挑。修复末位兜底排序的价格单位混用（内置表 `{i,o}` 与官方目录 `{input,output}` 直接相加会得 NaN 并退化成「取列表第一个」）。`resolvePrice`/末位排序对缺省 `costEstimate` 做防御。价格表按本地实测更新算桥全系价目（新增 1017/1214 分版、minimax-m3.1-flash、qwen4-max、qwen3.8-flash）。

**0.2.8**：新增 `extraction` 特征与标签：抓取/下载/拷贝/改名/校验**既有**资产是硬性省钱需求，不再被误判成 `drawing` 丢给 MiniMax-M4（真实案例 session-f74117cc：给整个「抓图标→重画图标」goal 的第一轮贴了 `drawing`，一整轮文件拷贝跑在旗舰价上）。分类器 prompt 双向加固：`generative=false` 明确涵盖抽取类动作，并要求 goal 跨阶段任务**只按第一轮**能力分类，后续画图需求不提前注入。`@tool` 重排为便宜快优先（`hy4-flash` 首位，MiniMax-M4 移出工具档）。回退链抽成纯函数 `orderAttempts()` 并改为版本感知：同一 tag 模式内按版本降序，第三方渠道同时稳定供应 1017/1214 时不会选到旧版（两者仍互为回退）。自动兜底链排除非聊天模型（`auto` 占位、TTS/ASR/OCR/嵌入/重排/3D/翻译类），一次失败不会落到答不了话的模型上。`prices.js` / CSV 补 1017、1214 的版本化定价条目。

**0.2.7**：修复 alicloud DashScope 400「The product is not activated」(产品未开通) 不回退——`isUnavailable()` 的 400 分支补认 `not activated`/`not enabled` 等措辞，命中即拉黑并换下一个候选模型重试（不再把 400 原样透传给用户）；`excludeModels` 改为与标签选择一致的「大小写不敏感 + 去 provider 前缀子串」匹配（`normalizeModelId`/`isExcludedModel`），杜绝「带前缀的大小写变体（如 `ZHIPU/GLM-5.3-Flash`）被选中、却挡不住配置里的 `glm-5.3-flash` 排除项」。`isUnavailable` 提到模块顶层便于单测。mock 新增 alicloud 400 单测与端到端回退验证。

**0.2.6**：只在 Auto 请求里附加 provider、真实 model 与宿主 DeepSeek Harness 三项事实，并要求**用用户当前提问的语言**回答身份问题；不提供固定语言的回答模板，也不逐字复述运行时说明。不使用路由的会话不做这类身份注入，也不拿品牌名当反面身份提示。分类和转发固定复用初始加载取得的 `llm` 服务句柄，避免后续 step 在失活上下文里重新解析服务；分类失败日志带调用栈和候选数量。分类默认允许最多 4096 个输出 token、20 秒，避免复杂任务把 JSON 全耗在思考上；失败仍严格报错。分类器与主转发、辅助请求共享失效模型黑名单，不反复撞已知不可用模型。目标 DSH `^0.3.0-rc.2`（经 `Runtime.getVersion` 核实）。调研快照：2026-12-16。
