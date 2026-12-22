# dsh-auto-model-router 架构清单（防上下文遗忘）

> 本文件是开发锚点：记录**当前实现**、**已确认的设计决策**、**已修 bug 的根因**、**DSH API 硬约束**、**待办（方案 2 编排层）**。
> 每次上下文变长或恢复会话，先读本文件，再改代码。

## 0. 元信息

- 目标版本：DSH `0.3.0-rc.2+`（`engines.dsh: "^0.3.0-rc.2"`），Desktop profile（本机实测安装0.3.0-rc.4）
- 仓库：`Morista-8799/dsh-auto-model-router`（GitHub public），安装 spec `github:Morista-8799/dsh-auto-model-router`
- 源码工作区：`D:\Workplace\数据库维护模式\dsh-auto-model-router\`
- 已安装到 profile：`D:\Yiduo\dsh_home_dev\profiles\desktop\node_modules\dsh-auto-model-router\`
- 诊断日志：`D:\Yiduo\dsh_home_dev\auto-router\route-log.jsonl`（固定 500 条滚动，默认开）
- 会话日志：`D:\Yiduo\dsh_home_dev\sessions\**\session-*\session.v4.jsonl.zstd`（Node 内置 `node:zlib` 的 `zstdDecompressSync` 可读；会话日志里 assistant message 的 `source` 记的是用户选的路由 `auto-router/<通道>`，**不含真实模型**，真实模型要看 route-log 的 `served` 事件或 identity 提示行。

## 1. 文件清单

| 文件 | 作用 |
|---|---|
| `index.js` | 全逻辑：Config schema、常量与标签表、分类器、成本感知、adapter、诊断日志；其为 mode/customPrices 绑定动态的 DSH Volatile 引用 |
| `client.js` | 原生 UI（无编译环境）；`dsh.client` 模块工厂，官方 Settings 的 `settings.section`、`locale`、`configForms.get(ENTRY)` 与模型目录；一个订阅源 store 加稳定 actions，设置页自定义 provider 价格，模式/价格表统一原子保存，revision 冲突保留草稿 |
| `tests/client-settings.test.mjs` | 不渲染 DOM，直接运行真实客户端模块工厂，验证 Hook store、异步 mirror 接受值、模式与价格保存、已有条目改/删/撤销、校验和并发防护 |
| tests/orchestration-mock.mjs | 供应链路由回归；验证按 provider 精确价格、大小写 insensitive id、Currencies 折算、动态 volatile、tag 模型候选排序和各种 fallbacks |
| `prices.js` | 由 CSV 生成的紧凑价格表（维护者资产，`lookupPrice()` + provider 别名映射） |
| `provider-models-prices.csv` | 维护者价格源（77 行、14 provider），改价/加模型改这里 → 重新生成 `prices.js` → 发新版本 |
| `cordis.patch.yml` | bundle patch，含全部运行时配置（tags/classifier/switching/diagnostics 等） |
| `package.json` | manifest，exports/files/engines/peerDependencies |
| `README.md` | 用户文档（配置、行为、限制、诊断日志） |
| `模型能力调研.md` | 第三方能力/价格/视觉/SVG 调研叙述版 |
| `icon.svg` / `icon-router.svg` / `icon-dispatch.svg` | 图标（正式 `./icon` 指向 `icon.svg`；后两个是测试产物，可留可换） |
| `ARCHITECTURE.md` | 本文件 |

## 2. 已确认的设计决策清单（用户一路纠出来的，勿回退）

1. **路径 1：注册虚拟 provider `auto-router`，显示为 "Auto"**；其"模型列表"= 其他已注册 provider 的显示名（如"腾讯云TokenHub"）。用户选 `Auto / 某provider` = 显式 opt-in，不选就完全无感。
2. **真正改模型**：在 adapter `stream()` 里转发到真实 provider/model；不改 persona、不覆盖官方 `{model}` 变量。DSH `dsh-agent-loop/src/index.ts:221-222` 的 variable 来自当前 modelSelection/options，Auto 的 model 实际是 providerId，而不是最终真实 modelId；所以主请求附加 provider、真实 model、宿主 DeepSeek Harness 三元事实，并明确用用户当前提问的语言回答身份问题。不固定回答语言，不提供逐字模板，也不把运行时说明原样念出来；不把品牌名写成反例/负面身份；Direct 非 Auto 请求原样通过，不做这类身份注入。
  - **宿主边界（用户于 2026-12-17 明确，优先级高）**：插件是“提供更多功能”，**不是魔改 DSH 本体**。不全局改写/覆盖 DSH 的 system prompt、persona、agent presets；不修改 Chat 模式的现有 prefix。所聊模式（DSH 0.3.0-rc.3 新增）把“该助手为 DeepSeek，由深度求索公司创造”作为其携带的 persona，但其自有行为由官方决定，**Chat 自身问题不在此插件的责任范围**。扩展只通过注册 Auto provider/adapter 和受功能的 scoped hook 做；此次三元事实也仅在本插件实际路由的真实请求里附加，不再额外修改宿主。
  - **非 Auto 隔离**：直连请求在 pre-step 中原样 next，不分类、不注入身份信息、不指定模型、不建 goal、不派子 agent。Harness 能充当正确的事实传递层，但不等于改变底层权重；prompt 清楚时仍把模型说错，是模型自述失实，不是拿宿主 persona 做遮盖。
3. **每轮（每个 step）重新分类、动态切换**，不是开局选一次锁死。同一会话里"写工具"上旗舰、"改一行"落 flash。
4. **分类器**：纯 LLM、temperature 0、只传当前轮文本（短指令带上文摘要）、输出严格 JSON、`maxOutputTokens` 默认 4096、`timeoutMs` 默认 20000。失败/超时/解析失败换同类候选；`onClassifyFailure: error` **严格模式**——分类失败直接报错，绝不静默降级到便宜模型（用户明确反对 fallback 掩盖问题）。
5. **能力标签（domain × 特性），不是"简单用小模型、复杂用大杯**：`pickTag()` 优先级 = 特性 feature（drawing > image > realtime > cheap-batch > long-context）> domain 标签（coding fast/deep、reasoning、writing、tool、general）。**初衷原话："不同的大模型擅长的方向不同，所以不同的活交给不同的大模型干。"**
6. **按通道自适应**：`resolveModelInChannel()` 读 `ctx.llm.listModels(所选通道)`，标签的模式串在该通道实际提供的模型里匹配；**版本感知**（1214 > 1017）、**精确 id 优先**（pattern `hy4` 不误命中 `hy4-flash`）、**高价变体排除**（`PREMIUM_SPEED` 排除 flashx/highspeed/ultraspeed/turbo，仅 `realtime` 标签允许）。
7. **只自动选 `reasoningEffort`**（目标模型声明支持才设，否则取最高声明档位/省略）。`temperature`/`maxTokens`/`stop` 不碰——DSH 无受支持的每轮覆盖 API（用户："它应该是不想让用户自己动，所以我也不动"）。
8. **成本感知切换 + 价格来源分层（2026-12-18 设置页扩展）**：内置 `prices.js` 是维护者底表；实时 `dsh-cost-meter` 与官方目录是默认回退来源。按用户本轮需求，官方设置页可录入 provider 专属自定义输入/输出价；同 provider + 裸模型 ID 精确匹配时优先；不改生成表。手填 provider 不创建新渠道，也不改变实际账单。软依赖 `dsh-cost-meter`（`priceService: true` 时优先读实时价，未装也能跑）。切换规则（硬能力保护、sticky、缓存收益阈值）保留。
9. **幽灵模型 / key 权限容错**：provider 列出但已下线（如小米曾留 Mimo-V2.5）、或 key 的"可访问模型范围"不含某模型（TokenHub 403002，UI 误报"API 密钥无效"）→ `isUnavailable()` 判定 → 加入本会话黑名单 → 自动换候选模型重试（最多 `maxModelRetries`）。限流/鉴权/服务端错误不换。
10. **辅助请求（purpose）跳过分类**：DSH 内部调用（session-title、wiki recall）带 `purpose`，直接走通道里 `@cheap-batch` 的便宜模型，记 `aux` 日志；失败优雅降级，不中止会话。
11. **承接上文的短指令**：分类器输入附最近几条**真正用户消息**的摘要；`clarity=low` + 短 + 非高难度 → `follow-up` 沿用上一轮真实模型（语义正确 + 护缓存）。
12. **能力特性标签压过成本逻辑，但只限"生成类"轮次**：分类器输出 `generative` 显式字段（"本轮是否要新建/生成内容"），插件只读该字段，**不做关键词匹配**（用户明确反对关键词命中，判断必须交给分类器）。
13. **只认真正的用户消息**：`buildInput` 筛选 `source.kind === 'user' && !source.form`。DSH 注入的 `skill-catalog`(catalog)、`agent-instructions`(instructions)、`runtime-context`/`time-context`(snapshot) 一律排除——它们曾导致第一轮把 skill 目录当任务、误判 `general/1` 用最便宜模型画图标。
14. **诊断日志**：固定 500 条滚动文件，**默认开**（用户："方便调试，500 条限额不会大"）。事件：`enter/decision/served/aux/retry/serve-error/follow-up/capability-override/classify-error/classify-unparseable/classify-empty/classify-aborted/classify-throw/dispatch/dispatch-error/orchestration-done/orchestration-timeout/classify-cached`。
15. **方案 2 编排层已实现**（见 §8）。动机原话："有人许愿式编程"——一条消息含多种子任务，应自动拆给不同模型。**用户已批准改架构**（2026-12-16）。
16. **不重复造轮子（用户明确要求）**：子 agent 的**数量上限**交给官方 `maxActiveSubagents`。**模型策略上，插件接管"由 agent 决定"这一档**（用户原话）——按能力标签在所选 Auto 通道内自由挑选（用户的通道选择即界定了插件的自由度）。若用户额外开启官方 `subagentModelSelection` 并配置 `allowedModels` 白名单，插件会被白名单进一步收紧；否则插件完全自主选择。
17. **goal 方案（用户提出）**：许愿式编程、多阶段/多轮需不同能力的任务 → 分类器输出 `goal`（objective），插件 `ctx.goals.create()`，交给 DSH 原生 `dsh-goal-round-driver` 分轮驱动。每轮 `<goal_round>` 消息成为分类器输入，故每轮可换模型；缓存共享、顺序依赖天然成立。**goal 优先于 subtasks**。
18. 用户环境规则：工作区文件洁癖、临时文件放 `.tmp` 并清理、文件只退休不删、及时 git commit、改动删信息要另处记下、本机有 RapidOCR 省 token。
19. **模型 id 匹配一律大小写不敏感 + 去 provider 前缀，绝不严格大小写匹配**（用户硬规则：「各个提供商怎么写模型名称的都有，绝对不能按大小写严格匹配」）。`normalizeModelId()` 小写并去掉最后一个 `/` 前的前缀；`isExcludedModel()` 与标签选择 `pickTag/resolveModelInChannel` 用同一种「大小写不敏感子串」比对，排除与选择策略必须一致，否则带前缀的大小写变体（如 `ZHIPU/GLM-5.3-Flash` vs 配置里的 `glm-5.3-flash`）会被选中却挡不住。

## 3. 运行机制（当前实现，逐步核对用）

`apply()` → `resolveConfig()` → 注册 `AutoRouterAdapter`（`ctx.llm.registerAdapter([SELF_PROVIDER], ...)`）+ `ctx.effect` 卸载。

`agent/created` → 每 Agent 注册 `agent/pre-step` waterfall。该层先做一次分类并缓存 `state.pending`；goal 创建/子任务编排也在此层。pre-step 只接收 claimed 批次，因此**判断和缓存 key 使用 `agent.session.deriveMessages() + payload.messages` 的合并视图**（不改写传入数组），否则看不到上轮 assistant/goal 进展。

`stream(options)` 每次模型请求（agent loop 每个 step）都会跑一遍：
1. `options.model` = 目标通道 id；`options.purpose` 存在 → **aux 快路径**（便宜模型直接转发，记 `aux`）。
2. `enter` 日志。
3. `getLivePrices()` 软依赖。
4. `ctx.llm.listModels(targetProvider)` → `availableIds`；减黑名单 → `candidatePool`。
5. 消费 pre-step 缓存（**cache object 是否存在**与一个 classification 是否存在是两件事；cached-undefined 不得再分类）；未命中才 `classify()`。候选 = 通道内 `@flash` → `@balanced` → 配置候选；失败严格报错。
6. `currentText = buildInput(options.messages)`；`isFollowUp` 判定。
7. `pickTag()` → 显式 routes 优先，否则特性标签 → domain 标签。
8. `resolveModelInChannel()` → 候选模型 id 字符串。
9. `decideWithCost()`：`generative` + 能力特性 → `capability-override` 直接返回 target；否则成本/ sticky/沿用逻辑。
10. `isFollowUp` → 直接沿用 `state.current.model`（若未被拉黑）。
11. effort 校验（`resolveModelInfo` → 声明档位）。
12. `identityLine` 追加到 `options.system`（不改 persona）。
13. `attempts` 候选列表（primary + 同标签其他 + 池里其他，最多 `maxRetries+1`）。
14. 逐项 `ctx.llm.stream(realOptions)`；**错误/中止通常以终态 chunk 而非 throw 返回**，先识别 `finish.kind`；未产出的 `isUnavailable` 才拉黑重试，终态 error/aborted 不记 served。
15. 成功 → `served` 日志 + 记 `state.current`；`reasoningEffort` 使用真实模型所知档位或 defaultEffort，没有就是 null。

## 4. Config 字段清单（cordis.patch.yml）

`enabled` / `classifier{provider,model,maxOutputTokens,timeoutMs,maxInputBytes,temperature,candidates[]}` / `fallbackModel` / `onClassifyFailure` / `routes[]{when{domain,difficulty,feature},use}` / `excludeModels[]` / `costAware` / `switching{stickyTurns,sameProviderPreferred}` / `costEstimate{inputTokens,outputTokens,usdToCny}` / `priceService` / `retryOnUnavailable` / `maxModelRetries` / `diagnostics` / `diagnosticsKeep` / `tags{}` / `roles{}`（兼容别名）

## 5. 标签体系（DEFAULT_TAGS / patch 的 tags）

- 领域：`coding-fast` `coding-deep` `reasoning` `writing` `tool` `general`
- 特性：`visual`（看图，排除纯文本 ds-v4-pro/glm-5.3）、`drawing`（SVG/前端代码绘图，鹈鹕榜 MiniMax-M4 8.89 全球第一；代际倒退 Qwen3.8-Max>Qwen4-Max、GLM-5.3>GLM-5.4；画图 effort 拉 max）
- `long-context` `realtime` `cheap-batch`；兼容 `flash`/`balanced`/`pro`
- 数据来源：AA II v5.0.2、DataLearner、LMArena WebDev/Coding、Design Arena、Vibe Code Bench、鹈鹕自行车 SVG 榜（tihu.app）、TokenHub/智谱等官方定价页。**厂商自吹不算能力依据**；"是否支持图片输入"是客观规格。
- 版本口径：1017 是上一代、官方已下线但第三方仍留；1214 别名 `deepseek-flash` 排前，版本感知选最新。

## 6. 已修 bug 清单（根因 → 修法，勿重犯）

| # | 现象 | 根因 | 修法 |
|---|---|---|---|
| 1 | "classification failed" 永远失败、日志空 | `classify()` 是 async generator 却用 `return`，调用方 for-await 拿不到 return 值 | 改普通 `async` 函数 + 直接 `await` |
| 2 | 长上下文轮分类器输出空 | `buildInput` 塞整个会话历史，thinking 模型 256 token 全吃 reasoning（`finish:max-tokens`） | 只取当前用户消息 + 短指令带摘要；`maxOutputTokens` 1024 |
| 3 | "分类失败但静默用 flash" 掩盖问题 | `onClassifyFailure: fallback` | 改 `error` 严格模式 |
| 4 | 算桥/小米等通道候选不存在 | 硬编码模型 id | 通道内 `@flash` 优先 + 配置候选兜底 |
| 5 | 402 "API 密钥无效" | key 有效但 scope 无某模型（403002），未纳入 `isUnavailable` | 403 模型权限词 + 拉黑重试 |
| 6 | 辅助请求被分类、撑爆输入 | `agent-default-model` 是 auto-router，内部调用全进 adapter | `purpose` 快路径 + aux 降级 |
| 7 | `Cannot read properties of undefined (reading 'stickyTurns')` | 重构删了 `switching` 定义但 `decideWithCost` 仍读 | 补回 schema/resolveConfig；并统一 `decideWithCost` 返回字符串 |
| 15 | 误将官方 `subagentModelSelection` 设置当成"启用则允许插件选、不启用则禁用插件选"的开关，导致用户不开设置就完全禁用插件能力 | 把顾问插件自废武功、放弃"agent 指定"档 | 删数量上限给官方；插件在 Auto 通道内自由选模型（用户通道选择≥插件授权），仅受官方白名单（若启用）收紧 |
| 16 | goal 每一轮固定到同一模型（`features:[drawing]`，`@drawing`，同一 flagship） | `<goal_round>` 内有完整目标但无"当前阶段进展"；分类器只会抓最显眼关键词 | goal round 输入增加当前 round + 上一条 assistant 进展摘要；系统提示按当前阶段判断，其他阶段全文仅背景；phase-aware 已加 mock 验证 |
- **嵌套编排风险（代码审查时预防）**：子 agent 模型若省略 `agentOptions`，会继承 `auto-router/<通道>`，在子会话再次触发分类+编排。已强制显式真实路由，找不到真实路由宁可跳过该子任务（`dispatch-skip`），不让继承递归烧轮次。
| 8 | 画图轮被压回 hy4-flash | 能力标签被 `difficulty` 成本逻辑否决 | `generative` 分类器字段 + `capability-override` |
| 9 | "写入 SVG" 花 514K tok | 分类器把带 SVG 约束的保存操作误标 drawing → override 强推 thinking 旗舰，18 个 step 过度工程 | `drawing` 定义收紧 + `generative` 门槛，**判断交给分类器，不用关键词** |
| 10 | 第一轮画图用最便宜 hy4-flash（33K），写文件却上旗舰 | `buildInput` 取"最后一条 user-role 消息"命中 `skill-catalog`(form:catalog) 注入 → 误判 general/1 | 筛选 `kind==='user' && !form` |
| 11 | 模式 `hy4` 命中 `hy4-flash` | 纯子串匹配 | 精确 id 优先，再版本感知 |
| 12 | `z.record` / `z.optional` 报错 | schemastery 3.20 用 `z.dict` / 字段默认可选 | 改用 `z.dict`，缺省字段省略 |
| 13 | `INVALID_MODEL_INFO` / compaction 无 contextWindow | 虚拟 adapter `resolveModel` 返回真实 provider 元数据 | 返回自己的身份 + 借用 `contextWindow` |
| 14 | 日志乱码（`"闇€瑕佸皢..."`） | 分类器 reason 中文被错误编码 | **未修**（仅影响日志可读性） |
| 17 | 严格失败仍重复调用分类器 | cached-undefined 被当作 cache miss | 用 cacheHit 显式区分缓存缺失与缓存失败 |
| 18 | goal 进行中发新人类消息仍被旧 goal 覆盖 / pre-step key 为空 | 反向查找忽略消息顺序；pre-step 只含 claimed 批次 | goal/human 按顺序选最新；从 session.deriveMessages() 补全已提交历史 |
| 19 | 失败也记 served / MODEL_NOT_FOUND 不重试 | provider 失败是终态 chunk，不是 throw | 识别终态 failure，未产出才允许拉黑换模型；错误/中止直接原样透传 |
| 20 | 超时丢掉已经完成子任务 / 排除列表没生效 / balanced 标签少 `@` | 只读最终 allSettled；resolveModelInChannel 没看 exclude；spec 格式错误 | 增量保留 observed result；exclude 精准过滤；`@balanced`；空 catalog/空目标字符串显式失败 |
| 21 | 价高模型总排在候选首位，价格表仅用于换模型；无日期 `deepseek-flash` 被 1017 比掉 | `resolveModelInChannel` 早退首个 pattern；`versionOf` 给裸别名 0 | 难度 1–3 reasoning/writing 走 `-value` 标签，在候选内按每轮估算人民币费用排序；硬能力标签不强行降级；已知 Flash 别名映射 1214，查价走该 provider 自有 1214 行 |
| 22 | 只有少量候选的中转站持续调用失效模型，`upstream_unavailable` 不回退 | 只认少数 model-not-found 类错误；usage 元数据曾被视为已开始输出 | 识别 503 上游无渠道与 code_plan 变体，未输出正文才换模型；元数据先缓冲、失败即丢弃，成功才交给下游；辅助请求也绕开本会话黑名单 |
| 23 | 同一用户请求在 agent 后续 step 里反复各派 2 个子 agent，累计扩增上下文并请烧钱 | 将"每步重新分类"误当作"每步都可重新编排"，没有 task idempotency guard | 一次性委派键为用户任务 id 加目标通道，**在 await 启动孩子之前**就预占；后续 step 即使仍给出同样 subtasks 也必须跳过；显式重试或换通道才允许新轮次。插件自动 goal 额外传入 `maxGoalRounds` 默认 8（原生官方默认 256），只限自建目标 |
| 24 | 真实复杂任务过不了分类，JSON 输出为空，还重复撞失效上游 | 1024 tokens 全被 thinking 吞掉；分类失败原先不记黑名单，辅助调用也再撞死模型 | 分类预算默认 4096 / 20s；分类终态错误和异常按 isUnavailable 共同拉黑、影响下一步分类与辅助请求；保留严格 fail，不偷塞任意便宜模型做复杂任务 |
| 25 | 真正执行仓库任务若干步后报 `cannot get required service "llm" in inactive context` | 每个后续 step 重新通过 `ctx.llm` 走 Cordis 上下文解析，可能命中失活 scope | apply 时固定捕获服务 `const llm = ctx.llm`，后续投递/分类/辅助调用都用该句柄；错误日志补 stack 和候选数；用"加载后再访问 ctx.llm 必抛"的 mock 验证 |
| 26 | 模型回答身份时反复思考词与宿主品牌的关系；用户指出宿主与 Model 并不互相排斥 | 旧 identityLine 用 `do not substitute family name like DeepSeek` 作负面示例，既引入品牌名又未明确回答格式 | 改为 provider/displayName/model/host 三元事实 + 固定中文格式；不再写负面品牌身份示例。mock 已验证 REST Direct 请求完全绕过这层。原始非 Auto 出错的 header 与 persona 原文仍待指定 session 定位；不确定其根因前不再断言“DSH 与模型身份提示互相冲突” |
| 27 | 英文、日文等其他语言问“你是什么模型”时，回答反而使用中文，还会把运行时说明念出来 | `identityLine` 附加了“中文身份问题使用该句”的指令和固定中文模板；模板让回答语言由提示词而非用户当前提问决定 | v0.2.6 保留三元事实，改为跟随用户当前提问语言的自然回答，不逐字复述运行时说明、不使用固定语言模板；mock 检查无中文模板且原有 system 保留 |
| 28 | session-23439877：alicloud 通道第 7 轮主请求派到 `ZHIPU/GLM-5.3-Flash`，DashScope 返 400 `invalid_parameter_error`「The product is not activated」(产品未开通)，`willRetry:false` 把 400 原样透传给用户、不回退；aux(session-title)也反复撞同一死模型 | `isUnavailable()` 400 分支只认 `model/not found/unavailable/deprecated/invalid model`，漏掉阿里云「not activated/not enabled」措辞；code 是 `INVALID_REQUEST` 非 `MODEL_NOT_FOUND`，无一分支命中→不拉黑不换候选。次要：`excludeModels` 用精确大小写敏感 `includes(id)`，而标签选择用大小写不敏感子串，`glm-5.3-flash` 排除项挡不住带前缀的 `ZHIPU/GLM-5.3-Flash`，死模型照样被选中 | ①`isUnavailable()` 400 分支补 `not activated\|not enabled\|not yet activated\|not been activated`；②新增 `normalizeModelId`(小写+去 provider 前缀) 与 `isExcludedModel`(大小写不敏感子串，与标签选择同策略)，四处 `excludeModels` 全改用之；③`isUnavailable` 提到模块顶层(纯函数)便于单测+导出。mock 加 alicloud 400 单测与端到端回退验证(死模型→400→拉黑→换 `deepseek-v4.1-flash` 成功，aux 也跳过黑名单) |
| 29 | session-68d07cd0 / session-c466597a：语义不明确也生成 goal；goal 已 complete 仍在后续 step/续跑轮被再次 create，`roundsStarted` 归零导致已完成目标无限重跑 | pre-step 只看 `classification.goal` 与 `existingGoal.phase==='complete'`，没绑定“同一个真实用户任务/当前真实用户轮”，也没阻止 goal 续跑轮再建 goal；分类器 prompt 还把“多阶段”宽泛地判成 goal | ①分类器 prompt 收紧 goal 定义：必须 `clarity=high`、用户明确授权立即执行，讨论门/延后(以后再说)/未定选择一律 `goal=null`；续跑轮永远输出 `goal=null`；②pre-step 新增一次性守卫：仅真实用户轮 + `clarity=high` + 同一用户任务最多创建一次 + 续跑轮不建；成功后记录 `goalKey`；③新增 `goal-skip` 诊断事件；④mock 覆盖“已完成 goal 不复建 / 续跑轮不复建 / 低清晰度不建 goal” |
| 30 | session-e222d143：模型已如实报告两个卡点、明确“两件事没定之前不动手”，但 goal 仍 active+armed，原生 driver 自动续跑，模型又去尝试加载浏览器 skill，违背用户“不要自行打开网页”的约束 | 模型不敢在 goal round 1 标 blocked（DSH `dsh-tool-goal` 要求连续 ≥3 轮才允许 blocked），于是 goal 保持 armed 被续跑；分类器此前无法表达“上一轮报告已卡在用户依赖上” | ①分类器新增 `goal_blocked`/`blocked_reason` 输出：续跑轮读上一轮进展，若卡在只有用户能提供的输入/决策（抛回提问、需文件/链接/凭据、需用户选择、访问不到的浏览器会话）则报 `goal_blocked=true`；②pre-step 在续跑轮据此调用 `goalService.block()`（code `waiting-for-user`），把停跑从第 3 轮提前到第 1 轮；③新增 `goal-blocked`/`goal-block-error` 诊断事件；④mock 覆盖受阻轮停跑与正常进展轮不停跑 |

## 7. DSH API 硬约束清单（查证过的，勿假设）

- `ctx.llm.prepareCall(config, signal, configure?)` 第三参可纯函数选 controls；`call.stream(options)` 要求 options 的 call config 与 prepared 完全一致（`callConfigEquals`），否则 `INVALID_PREPARED_CALL`。
- `LlmAdapter` 只需实现 `stream()`；`listModels`/`resolveModel`/`providerInfo` 可覆盖；`resolveModel` 返回的 `provider`/`id` 必须与请求完全一致（否则 `INVALID_MODEL_INFO`）；compaction 要求 `context.contextWindow` 正整数。
- `ctx.llm.listModels(provider)` 读的是 adapter 实际加载的 catalog（profile 配的 `models:` 会替换 pi-ai installed catalog）。"允许调用列表"就是它——用户不想用的模型从列表拿掉即可，插件只在列表内路由。
- `agent/request-error` 只能返回 `{kind:'retry'}` 用**同一模型**重放，不能换模型 → 换模型必须在 adapter 层 `stream()` 自己重试。
- `subagentModelSelection` 设置默认 `enabled:false`；`allowedRoutes()`/`defaultRoute()` 是 `dsh-tool-subagent` **工具层**的授权校验；`ctx.subagents.startActivation()` 直接调用时 manager 只做 `llm.resolveCallConfig` 校验，**不经过 allowlist** → 插件可完全控制子 agent 模型（方案 2 的依据）。
- `SubagentActivationSpec`：`provider`/`label`/`name?`/`childId?`/`agentOptions?`/`delivery`/`signal`；`agentOptions` 需 provider 有 `capabilities.agentOptions`。
- 子 agent 是独立 session/agent，结果经 completion notice 送父 inbox，**异步**，不能塞进 `stream()` 的 chunk 流。
- **adapter 层不适合做编排**（`stream()` 契约是响应单次请求返回流，等子 agent 会阻塞/死锁）。
- 会话日志 assistant `source` 记 `auto-router/<通道>`，不记真实模型；真实模型看 route-log `served` 或 identity 提示行。
- `runtime-context`/`skill-catalog`/`agent-instructions`/`time-context` 注入的 user 消息分别带 `form: snapshot/catalog/instructions/snapshot`，`kind` 各异；真正用户输入 `kind:'user'` 且无 `form`。

## 8. 方案 2 编排层（已实现，待真机验证）

动机：**"有人许愿式编程"**——一条消息含简单编程/复杂编程/绘图/写作/多模态读取，应自动拆给不同模型。

### 8.1 架构清单（实现状态）

1. **触发点**：`agent/created` → `agent.ctx.on('agent/pre-step', waterfall)`。**关键理由**（子 agent 调研查证）：pre-step 是 await 的 waterfall、`payload.agent` 即 parent、`payload.signal` 即 turn signal，且能改写 `decision.messages` 在 `buildRequest` 之前落成 user/message 作为本轮输入；adapter `stream()` 的 loop-built request 是 deep-frozen，**禁止改写**。
2. **分类器 schema 扩展**：输出加 `subtasks: [{label,domain,features,difficulty,prompt}]`（`prompt` 自包含）；单任务时 `[]`。
3. **拆分决策**：`subtasks.length >= minSubtasks`（默认 2）且 `orchestration.enabled`。
4. **子 agent 启动**：`ctx.subagents.startActivation({ provider:'spawn', label, parent, prompt, agentOptions?, delivery:'caller', signal })`。**插件接管"由 agent 决定"档**：`chooseChildRoute(allowedRoutes, config, targetProvider, tag, candidatePool)` 按能力标签在该 Auto 通道的 `candidatePool` 内挑模型（自由档），若用户开启了官方 `subagentModelSelection` 则进一步被 `allowedModels` 白名单收紧。**数量上限交给官方 `maxActiveSubagents`**，`ACTIVATION_LIMIT_REACHED` 记日志并停止继续启动。
5. **结果回灌**：`delivery:'caller'` 不发 settlement notice；插件 `await Promise.allSettled(act.result)`，聚合文本后追加一条 user message 到 `decision.messages`，由主模型汇总。
6. **主请求**：照常发（adapter 转发），但本轮 messages 已含聚合结果 → 主模型做汇总。分类结果由 pre-step 缓存（`state.pending` + `currentTurnKey`(消息 id)），adapter `stream()` 读缓存不重复分类；缓存未命中则自己分类兜底。
7. **降级**：启动失败/超时/无 parent → 记日志、dispose 已启动的、`return null` → 正常单模型路径；不拖垮整轮。
8. **成本与缓存**：N 个子 agent 独立上下文、缓存不共享；并行数由官方 `maxActiveSubagents`（默认 8）定，插件 `timeoutMs` 默认 180s，可关 `enabled`。
9. **goal / 委派深度 / 取消**：复用 `SubagentActivationSpec` 原生 `assertSubagentMaxDepth`/signal/dispose。
10. **goal 路径**：分类器 `goal` 字段 → `ctx.goals.create(payload.agent, {objective})`（记 `goal-created`）；`dsh-goal-round-driver` 每轮注入 `source.kind:'goal'` 的 `<goal_round>` 消息，`buildInput`/`currentTurnKey` 已认它 → 每轮重新分类、可换模型。goal 优先于 subtasks。
11. **诊断日志**：`dispatch`/`dispatch-error`/`orchestration-done`/`orchestration-timeout`/`classify-cached`/`goal-created`/`goal-error`，`decision` 加 `subtasks`/`orchestrated` 字段。
12. **配置**：`orchestration{enabled,provider,minSubtasks,timeoutMs,useGoal}`，已写进 patch 与 README。
13. **与现有决策兼容**：§2 全部条目仍成立。

### 8.2 真机验证（下一步）

- 混合任务测试 prompt（省钱版：只出分派计划、不执行）；看日志 `decision.subtasks`/`orchestrated`、`dispatch` 各子 agent 的 `model`、`orchestration-done`。
- 注意：编排会真的起子 agent 跑任务，测试时让子任务尽量轻。
- `agent/pre-step` 里 `await adapter.classify()` 是 LLM 调用，会阻塞 waterfall（可接受，waterfall 本就 await）；编排时可能等数分钟，靠 `timeoutMs` 兜底。

- 前置验证已完成：虚拟 adapter 场景下 `agent/pre-step` waterfall 可编排子 agent；其实际 payload 只含 claimed 批次，必须用 session 派生历史补上下文；loop-built `GenerateOptions` 只读禁改。

## 9. 验证方法

- 测试 prompt 套路：任务描述 + "路由测试，请不要真的执行，只回复'收到'"；出字即停省 token。
- 日志：`D:\Yiduo\dsh_home_dev\auto-router\route-log.jsonl`；会话日志 zstd 用 `node:zlib` 解压。
- `node --check index.js`，真实 Config schema 在本机 schemastery 校验（orchestration 默认值）。`tests/orchestration-mock.mjs` 用少量 DSH mock seams 加载**真实 index.js**，零网络验证 goal 创建、goal 当前阶段、pre-step 分类缓存、显式真实子模型和聚合输出；测试关闭诊断，不向真实日志造假会话。
- 每次改代码后：`node --check`（用 Electron `ELECTRON_RUN_AS_NODE=1`）、Config schema 实测、标签解析 probe、commit + push + `remove_bundle`/`install_bundle` 重装；**必须开新会话**（旧 agent 内存里是旧代码）。
- 安装结果看 `application: applied`；better-sidebar 的 `ERR_PACKAGE_PATH_NOT_EXPORTED` 警告是既有问题，与本插件无关。

## 9.2 路由设置页（2026-12-18）

- **0.4.0 设置页**：`client.js` 通过 `dsh.client` 的 `./client` 工厂成为浏览器插件；用 DSH 的官方 `settings.section`（id `auto-router`，顺序75）在原生 **设置** 显示。标题、提示和校验用插件私有 locale namespace；`en`/`zh` 成对。不创建第二套 React、DOM 壳或传输。
- **官方表单**：页面以 `ctx.configForms.get(ENTRY)` 读配置；`settings.section` 的注入 `hooks.autoRouterSettings` 被 renderer 绑定为 `useAutoRouterSettings` selector hook。其余 `actions` 稳定；控制器维护本地草稿，只有保存时用官方 configForms 的 revision-fenced `mutate` 持久化。
- **价格域**：`mode` 与 `customPrices` 为原生 `.volatile()` 字段。`bindLiveSettings()` 在每次选择/取价时读 `Volatile.get()`，不在启动时冻结。`resolvePrice()` **同 provider + 同裸模型 ID 的自定义价 > 实时计费 > 内置 CSV 表 > 官方目录**。不同的 provider 或兄弟型号不会串价；末位排序同样使用 resolvePrice；USD 用 `costEstimate.usdToCny` 折算。
- **保存边界**：只写 mode 与 customPrices 两字段；新增价须完整才可保存。修改/移除是草稿；移除保存前可撤销；重试、重连不清草稿/已有价格；有待保存草稿且 Host revision 变化时锁住编辑并保留草稿，提供“载入已保存的值”。
- **核对**：本机已读安装 DSH `0.3.0-rc.4` 的 settings、locale、renderer 与 models catalog API，真实 schemastery `.volatile()` 在 `tests/config-schema.mjs` 通过；另测模型事件 `llm/models-updated`，不为设置文档事件重读目录。
- **已跑的测试**：`tests/orchestration-mock.mjs` 测价格覆盖/隔离、币种、动态 volatile、标准路由回归；`tests/orchestration-mock.mjs` 需用本机 Electron ASAR runtime（Node 普通安装看不到 app.asar 内的 schemastery）。`tests/client-settings.test.mjs` 通过真实 Client 工厂+带 revision 的模拟 configForm 测 Hook store、模式保存、价格保存/修改/USD、手动 provider、校验、移除/恢复、冲突和重连。`tests/client-render.test.mjs` 在真实工厂内运行实际 `SettingsPage` 及子组件函数，检查新增区、价格行、catalog、按钮、校验与失败后草稿；它补上了先前只检验状态对象而漏检 `<PriceForm>` props 命名不一致的缺口（传入 `actions` 却解构 `a`，让 ready 页面抛 TypeError）。**桌面当前窗口无可用画面，且本会话的 plugin_manager 请求未返回，未声称已安装、热重载或实际浏览器视觉验收；组件树回归不等于浏览器截图**。

## 10. 发布状态

- GitHub 仓库已建、源码已 push；bundle 已装进 desktop profile 并激活。
- README 为中文；社区发布前可补英文版安装说明。
- 图标：`icon.svg` 是正式图标；`icon-router.svg`/`icon-dispatch.svg` 为测试产物（分叉路由造型，比原文件夹图标贴题），可择一替换。
