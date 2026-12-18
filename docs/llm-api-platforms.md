# 可调用 LLM 的平台总览（实测核实）

核实日：**2026-12-18**。价格数据源：[prices.js](../prices.js) / [provider-models-prices.csv](../provider-models-prices.csv)。

范围：**通过 API 调用大语言模型的平台**——包括官方厂商、云厂商 MaaS、第三方聚合/中转、海外推理与网关。
不把纯绘图/视频/TTS/音乐专用产品混进来。

## 核实方法

不靠口口相传的名单，而是**逐个端点实测**：

1. `GET {base}/v1/models` 一类模型列表接口，返回 200/401/403/410/404 都是证据：
   - **401 / 403** = 端点存在、需要 Key，平台确实提供该 API；
   - **200** = 模型列表公开，若能读到价格字段则直接取价；
   - **410** = 官方已关闭该服务（如零一万物 Yi 的 `model_service_closed`）；
   - **404 / fetch failed** = 该路径不存在或无响应，需另找入口。
2. 价格取各平台**官方公开的原文**（官方文档 `.md`、`llms.txt`、公开价目接口），
   每条在 `prices.js` 里带 `source` URL 与 `sourceDate`，可回溯。
3. **宁可缺价，不用错价**：没有确凿来源的记为 `null`，插件会退化为保守行为。

## 已经收录价格表的平台（25 家，1639 条）

| 平台 | 类型 | 价格条数 | 取价方式 |
|---|---|---|---|
| **腾讯云 TokenHub** | 云厂商 MaaS | 27 | 官方价目页（`.md`） |
| 腾讯云 Hy 通道（`hy4`） | 同源通道 | 3 | 继承 TokenHub 刊例价 |
| **阿里云百炼** | 云厂商 MaaS | 9 | 官方文档 |
| **火山引擎方舟** | 云厂商 MaaS | 4 | `ark/model-pricing.md` |
| **华为云 MaaS** | 云厂商 MaaS | 6 | `price-maas-0002.md` |
| **智谱 GLM** | 模型厂商 | 9 | `docs.bigmodel.cn/.../pricing.md` |
| **MiniMax 开放平台** | 模型厂商 | 5 | `minimaxi.com/pricing` |
| **小米 MiMo** | 模型厂商 | 3 | `mimo.mi.com/docs/.../pay-as-you-go.md` |
| **Kimi 开放平台** | 模型厂商 | 1 | 官方价目 |
| **PPIO 派欧云** | 推理平台 | 59 | 公开 API `/v3/openai/models` |
| **七牛云 AI 推理** | 云厂商 MaaS | 13 | 官网模型广场 |
| **硅基流动** | 推理平台 | 6 | 官方价目（部分） |
| **算桥 API（算家云）** | 第三方聚合 | 14 | `api.suanjiayun.com/modelList` |
| **OpenRouter** | 聚合 | 99 | 公开 API `/api/v1/models` |
| **Requesty Router** | 聚合/网关 | 815 | 公开 API（带价） |
| **DeepInfra** | 海外推理 | 238 | 公开 API `/models/list` |
| **OhMyGPT** | 第三方聚合 | 36 | 定价页（USD） |
| **Novita AI** | 海外推理 | 45 | 公开 API（带价） |
| **LLM7.io** | 海外网关 | 67 | 公开 API（带价） |
| **Venice AI** | 海外隐私推理 | 142 | 公开 API（带价） |
| **Chutes** | 去中心化推理 | 25 | 公开 API（带价） |
| **SambaNova Cloud** | 海外芯片云 | 4 | 公开 API（带价） |
| Together AI | 海外推理 | 3 | 官方价目 |
| Fireworks AI | 海外推理 | 2 | 官方价目 |
| AIHubMix | 聚合 | 4 | 官方价目 |

> 说明：部分平台只收录了本轮能确证的那几条价格（如硅基流动 6 条、Together 3 条），不是它的全部模型。

## 端点实测可调、但本轮未收录价格的平台

这些平台的模型接口探测返回 401/403（端点存在、需 Key），说明**确实提供 API**；
但公开价目抓不到或未核实，故价格记为 `null`（插件保守处理，不参与省钱比较）：

| 平台 | 端点探测结果 | 说明 |
|---|---|---|
| **百度千帆** | `/v2/models` → 403 | 文档站全为渲染页面，无 `.md`/`llms.txt` |
| **天翼云息壤** | `wishub-x1.ctyun.cn` → fetch failed | 端点域名待核；`ctyun.cn/llms.txt` 无价目 |
| **ModelScope 魔搭** | `api-inference.modelscope.cn/v1/models` → 200（43 个） | 列表无价；文档明说价格不在文档内 |
| **国家超算互联网** | `api.scnet.cn` → 404 | 商城 SPA，无公开价目接口 |
| **无问芯穹 Infini** | `maas/v1/models` → 401 | 需鉴权；无公开价目 |
| **Gitee AI / Moark** | `ai.gitee.com/api/v1/models` → 200（184 个） | 列表**不含价格字段** |
| **SiliconFlow API** | `/v1/models` → 401 | 有价目但需渲染页面，仅录到 6 条 |
| **DeepSeek 官方** | `api.deepseek.com/v1/models` → 401 | 官方价目另见第一轮目录 |
| **月之暗面 Kimi** | `api.moonshot.cn/v1/models` → 401 | 官方价目 |
| **智谱 Zhipu** | `open.bigmodel.cn/api/paas/v4/models` → 401 | 已入表 |
| **MiniMax** | `api.minimaxi.com/v1/models` → 401 | 已入表 |
| **阶跃 StepFun** | `api.stepfun.com/v1/models` → 401 | 价目见第一轮目录 |
| **百川 Baichuan** | `api.baichuan-ai.com/v1/models` → 401 | 公开价目未核 |
| **商汤 SenseNova** | `api.sensenova.cn/v1/llm/models` → 401 | 价目见第一轮目录（待核） |
| **讯飞星火 Spark** | `spark-api-open.xf-yun.com/v1/models` → 401 | 价目见第一轮目录 |
| **LongCat（美团）** | `api.longcat.chat/openai/v1/models` → 401 | 价目见第一轮目录 |
| **腾讯混元 Hunyuan** | `api.hunyuan.cloud.tencent.com/v1/models` → 401 | 同 TokenHub |
| **302.AI** | `api.302.ai/v1/models` → 401 | `doc.302.ai/llms.txt` 有 255KB 文档，接口需 Key |
| **DMXAPI** | `www.dmxapi.com/v1/models` → 401 | 定价页 404；未找到公开接口 |
| **AIHubMix** | `aihubmix.com/v1/models` → 200（630 个） | 列表**不带价格**，已录 4 条官方价 |
| **Together AI** | `api.together.xyz/v1/models` → 401 | 已录 3 条 |
| **Fireworks AI** | `api.fireworks.ai/inference/v1/models` → 401 | 已录 2 条 |
| **Groq** | `api.groq.com/openai/v1/models` → 403（Cloudflare） | 海外高速推理 |
| **Mistral** | `api.mistral.ai/v1/models` → 401 | 海外模型厂商 |
| **Cohere** | `api.cohere.com/v1/models` → 401 | 海外模型厂商 |
| **Perplexity** | `api.perplexity.ai/...` → 401 | 海外搜索增强 API |
| **Hyperbolic** | `api.hyperbolic.xyz/v1/models` → 401 | 海外去中心化推理 |
| **Nebius** | `api.studio.nebius.ai/v1/models` → 401 | 海外 GPU 云 |
| **Cerebras** | `api.cerebras.ai/v1/models` → 403 | 海外芯片云 |
| **OpenAI** | `api.openai.com/v1/models` → 401 | 海外模型厂商 |
| **Anthropic** | `api.anthropic.com/v1/models` → 401 | 海外模型厂商 |
| **Gemini (Google)** | `generativelanguage.googleapis.com/...` → 403 | 海外模型厂商 |
| **xAI (Grok)** | `api.x.ai/v1/models` → 401 | 海外模型厂商 |
| **Hugging Face Router** | `router.huggingface.co/v1/models` → 200（105 个） | 列表无价字段，推理网关 |
| **Lambda Labs** | `api.lambdalabs.com/v1/models` → fetch failed | 海外 GPU 云 |

## 已确认关闭/不纳入

| 平台 | 证据 |
|---|---|
| **零一万物 Yi** | `api.lingyiwanwu.com/v1/models` → **410** `model_service_closed`：原厂 API 已停 |
| 书生 InternLM | 迁移至“书生·端砚”，API 参数与价格待核 |
| 天工 Skywork | `api.skywork.cn` fetch failed，未能确认 |

## 对插件的影响

- 当前 `prices.js` 覆盖 **25 家、1639 条模型价格**（原为 18 家、270 条）。
- `mode: price`（价格优先）在更多渠道上用真实报价做排序，而不是退回「列表第一个」。
- 未覆盖的渠道价格返回 `null`，插件的成本感知逻辑**保守跳过**，不会用错数字选模型。
- 每家带 `source` + `sourceDate`，可按 URL 复核。

## 复现

```bash
# 例：重新抓取各公开模型的价目（本机 Node 直接跑）
node -e "fetch('https://router.requesty.ai/v1/models').then(r=>r.json()).then(j=>console.log(j.data.length))"
```

## 未覆盖清单（等待后续轮次）

- 百度千帆（需要渲染页面才能拿到价目）
- 天翼云息壤（端点域名待核）
- 国家超算互联网（SPA 商城）
- 无问芯穹 Infini（需鉴权）
- 302.AI / DMXAPI（需 Key 的模型接口）
- 海外厂商（OpenAI/Anthropic/Gemini/xAI 等）仅确认端点存在，未录入官方价
