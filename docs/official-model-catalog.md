# 国内 API 模型与官方价格目录（第一轮）

核实日：**2026-12-17**。数据源文件：[official-model-catalog.json](./official-model-catalog.json)。

范围：能通过 API 调用的国内**对话、代码与多模态文本模型**。不把纯绘图、视频、TTS、音乐专用产品混进来。这里列出的均为本轮已核实官方页面或明确标记待核的官方主体，不意味着穷尽每一家、每个 SKU。

## 提交前必须读的原则

- **官方 model 参数 ≠ 控制台商品名或营销版本名**。文档页可见产品名不等于一定能拿来调用。
- **输入价、缓存命中输入价、输出价分列**。不同币种、地域、批量、活动峰值另设字段；不将缓存存储价混入缓存命中价。
- **没有确认就保留待核**，不把任意的第三方汇总价格写成官方原价，不把动态页面抓不到正文解释成“服务下线”。
- **不把当前官方价格和实际渠道账单混为一谈**。它只是模型与相对价阶的基础数据；代理可能折扣，近似排序是允许的，但不能伪装成实际应付金额。
- **不强制统一成一套价格形状**。普通型与峰值价、输入长度分档、缓存阶梯以及地区分别保留。

## 第一轮官方条目入口

| 厂商 | 已核实可调用 ID / 状态与价格依据 | 官方入口 |
|---|---|---|
| DeepSeek | `deepseek-flash` → V4.1-Flash-1214，`deepseek-v4-pro` → V4-Pro-0813。二者有**官方峰谷输入、缓存命中输入、输出**。Flash 支持图像理解；Pro 不支持。旧 `deepseek-v4-flash`、`deepseek-v4-flash-vision-exp` 仍路由到 1214 而非静默映射到其它模型。 | [当前模型&价格](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/) · [模型列表 API](https://api-docs.deepseek.com/zh-cn/api/list-models/) · [1214 发布说明](https://api-docs.deepseek.com/zh-cn/news/news261214/) |
| 阿里云 · 通义千问 | 首轮逐项核实 `qwen4-max`（10/30）、`qwen3.7-plus`（按输入 ≤256K 与 ≤1M 分档）、`qwen3.8-flash`（0.8/2.7，另有隐式缓存命中价）、`qwen4-35b-a3b`（0.4/2.4）、`qwen3.8-2.4t-a95b`（12/36）、`qwen3-coder-flash`（四档输入价）。**没有把四档输入档和一个闪存价混为一列。** | [选择模型](https://help.aliyun.com/zh/model-studio/models) · [价格总页](https://help.aliyun.com/zh/model-studio/model-pricing) |
| 智谱 GLM | `glm-5.4`、`glm-5.3`、`glm-5.3-flash`、`glm-5.3-flashx`、`glm-5.3-flashx-legal`（后两者均为独立 ID；不是 Flash 版本后缀别名）。FlashX 另标称 200 tokens/s。 | [模型概览](https://docs.bigmodel.cn/cn/guide/start/model-overview) · [API 价格](https://docs.bigmodel.cn/cn/guide/start/pricing) |
| 月之暗面 Kimi | 主线 `kimi-k3.1-pro`、`kimi-k3.1-pro-highspeed`、`kimi-k3`。官方价格页可以确认计费口径与缓存相关概念，但本轮动态表实际数值未取到，**付费数据字段为空待复核，未泛化任何第三方数值**。历史 K2.* 已有停用或只对新用户关闭的预期退役规则，不作为新默认品种。 | [模型列表（官方 md）](https://platform.kimi.com/docs/models.md) · [按量计费说明（官方 md）](https://platform.kimi.com/docs/pricing/chat.md) |
| MiniMax | `MiniMax-M4`、`MiniMax-M4-Highspeed`、`MiniMax-Internal-Model`、`MiniMax-M3.1-Flash`：官方列明 ID 与标准价格/缓存读取价格。`MiniMax-M3` 保留为“历史但仍列目录”条目，不能提升为与 M4 同一线主推。内部模型不自动当作 M4 别名。 | [模型概览](https://platform.minimax.cn/docs/guides/models-intro) · [能力矩阵](https://platform.minimax.cn/docs/guides/text-models-matrix) · [定价](https://platform.minimax.cn/docs/pricing/overview) |
| 小米 MiMo | `mimo-v2.6-pro`（人民币 3 / 缓存 0.025 / 输出 6）、`mimo-v2.6-flash`（1 / 0.02 / 2）、`mimo-v2.6-pro-ultraspeed`（30 / 0.25 / 60），以及其三个分销文档里各自的美元口径。V2.5 系列已按官方公告停用。 | [Pro](https://mimo.mi.com/models/zh-CN/mimo-v2.6-pro) · [Flash](https://mimo.mi.com/models/zh-CN/mimo-v2.6-flash) · [UltraSpeed](https://mimo.mi.com/models/zh-CN/mimo-v2.6-pro-ultraspeed) |
| 腾讯混元 TokenHub | `hy4-flash`（输入.5 / 缓存.02 / 输出 2）、`hy4`（6/.3/18）、`hy3`（1/.25/4）。官方于 2026-12-16 仍有文档和价格数据。`hy4-preview` 明确 2026-12-07 下线，不默认复用。 | [API 模型目录](https://cloud.tencent.com/document/product/1823/130051) · [价格](https://cloud.tencent.com/document/product/1823/130055) |
| 阶跃 StepFun | `step-5`、`step-5-preview`（均 7/.7/20）、`step-3.7-flash`（1.35/.27/8.1）、`step-3.5-flash`（.7/.14/2.1）、`step-3.5-flash-2603`（.7/.14/2.1）、`step-1o-turbo-vision`（2.5/.5/8）。其中 2603 是 Agent 优化的独立变体，不是版本“latest” 别名。 | [模型列表](https://platform.stepfun.com/docs/zh/guides/models/list) · [价格](https://platform.stepfun.com/docs/zh/guides/pricing/details) |
| 百度千帆 | 公开可见 `ERNIE-5.5-Flash-Preview`（1/.1/4、1M）与 `ERNIE-Light-DT-1.0`（8/.8/28、最大输出 128K），但仍待核对官方调用样例的**精确 model 大小写**，暂不直接转进 Router。旧 11-30 截止的五折不再使用。 | [产品入口](https://cloud.baidu.com/product/qianfan_home/model_3.html) · [计费](https://cloud.baidu.com/doc/qianfan/s/wmh4sv6ya) |
| 商汤 SenseNova | SenseNova 6.9 Flash 公开价（1/.1/4）有来源，但精确 model 参数待核。另有明确 API id `sensenova-6.8-flash-lite` 与 openAI 兼容 endpoint（价未确认），**不能把 6.9 的价格套给 6.8-flash-lite。** | [6.9 Flash](https://www.sensenova.cn/flash-6-9) · [Token Plan](https://www.sensenova.cn/token-plan) · [官方 GitHub 安装指南](https://raw.githubusercontent.com/OpenSenseNova/SenseNova-Skills/main/INSTALL_CN.md) |
| 科大讯飞星火 | 官方 HTTP 参数中 `4.0Ultra` 有确切写法；官方说明其后续后端已升级为 X1.5 快思考。`Spark-X2.6` 只是新展示系列，尚未证明能当 model 串。没有凭全新统一价格而拼图。 | [产品系列](https://xinghuo.xfyun.cn/sparkapi) · [HTTP 模型文档](https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html) |
| 字节豆包/方舟 | 官方模型列表与定价链接仍更新中，控制台可查到 `doubao-seed-2-0-mini` / `coze-seed-2-2-turbo` 查询名，但未抽取请求体与完整价格。**Console 查询名和 API model 参数不混为一件事；Coze/Seed 和 doubao-seed 不互作同 ID 别名。** | [模型列表](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [价格](https://docs.volcengine.com/docs/ark/model-pricing?lang=zh) |
| 零一万物 Yi | 当前旧官方 `GET /v1/models` 直接返回 HTTP 410：`model_service_closed`。旧文档可访问不等于现服务可路由；不纳入当前默认列表，除非另选具名第三方托管渠道。 | [旧文档](https://platform.lingyiwanwu.com/docs) · [官方现况 endpoint](https://api.lingyiwanwu.com/v1/models) |
| 书生 InternLM | 已有迁移至“书生·端砚”公告。新 API 参数和价格尚待复核，旧 ID 自动转发不等于有保证的 alias；不自动派活。 | [迁移公告](https://internlm.intern-ai.org.cn/api/document?lang=zh) · [Token Plan](https://discovery.intern-ai.org.cn/token-plan/home) |
| 百川 | M3Plus 有免费 API 使用申请活动；但这是运营活动，不自动推导为通用价格清单或精确模型型号。若无 model ID 和公开价格，则仍标待核，不将它写成不可用。 | [API 文档](https://platform.baichuan-ai.com/docs-v2/api) · [首页](https://platform.baichuan-ai.com/homePage) |

## 这些状态不能把强强合并为“同款”

- **实际同一模型但名称可不同**：只在官方明确给出别名/同构快照时才同归。例：`qwen3.7-plus` 与其官方快照；不把名字硬凑到更高版本。
- **已下线别名仍被路由而前向兼容**：deepseek 的两种 legacy Flash ID，要保留实况“旧 ID 仍可调用，但对应原模型已下线”，而不是宣称它们仍就是旧模型。
- **特殊高速 ID**：FlashX、Kimi K3.1 Pro Highspeed、MiMo UltraSpeed、MiniMax M4-Highspeed 都有自己的计费与编号，不能当作档期最便宜的普通 Flash 来控制预算。
- **输入长度分档**：阿里云某些型号与 MiniMax-M3，其价格取决于这一轮进多少 token，不用一刀切一个输出单价就说完它们的高低。
- **缓存命中价/缓存写入/存储价/免费活动**分开，别把宣称的“限时免费”反过来当永恒基础费。

## 暂不纳入当前可比价的类别

- 精确 model 名或价格需继续核实的页面：Kimi 三个主线价格、Spark-X2.6、星火价目、SenseNova 6.8-flash-lite、方舟部分入口、百川 M3Plus、书生/InternLM 的迁移档。
- **已明确停用**：零一万物的旧原厂服务；官方明确列出的历史 Moonshot / K2；StepFun 旧 step-3；MiMo V2.5 系列；hy4-preview。另有部分值得继续核证状态的历史产品，例如 deepseek 老 chat/reasoner，因为未出现在当前价格支持表，不能当作仍可用的当前主线，但也没有依据在本次材料中断言它们都已有确定关停日期。
- **待退役但当前不可写为已完全关停**：Kimi 老的 K2.6/K2.7-code 系列，按官方限定用户和“预计月底”文案约束，不提前预写全量退役日期。

实现下一层排序时，应把**“当前有确切 Price 的模型”和“等候核实 ID/价格、已退役、迁移、第三方待选改道”**分开存取，避免自动 fallback 歪打到一个不透明名字或错误价格上去。
