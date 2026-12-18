# 跨平台模型价格排序（实测，2026-12-18）

数据源：[prices.js](../prices.js)（33 家、1774 条，均带 source 与 sourceDate）。

## 排序口径

- **统一换算成人民币**：USD 按 `usdToCny = 7.2` 折算（与插件 `costEstimate.usdToCny` 同口径）。
- **每轮成本** = 输入价 × 20k/1M + 输出价 × 2k/1M（与插件 `costEstimate` 假设一致），这样不同输入/输出配比的模型可以横向比较。
- **只比同一模型在不同平台的价**，不做「跨模型谁更强」的判断——那是能力问题，见 [`模型能力调研.md`](../模型能力调研.md)。
- 家族归一化会去掉 provider 前缀与 `z-ai/`、`zhipu/` 等厂商前缀，所以 `z-ai/glm-5.3`、`glm-5.3`、`ZHIPU/GLM-5.3` 视为同一模型。

## 主流模型的跨平台价差（已剔除 LLM7，见下节）

| 模型 | 平台数 | 最便宜 | 最贵 | 价差 |
|---|---|---|---|---|
| `deepseek-v4.1-flash-1017` | 10 | ¥0.0106 (ohmygpt) | ¥0.1309 (requesty) | 12.4x |
| `deepseek-v4.1-flash-1214` | 12 | ¥0.0106 (ohmygpt) | ¥0.0694 (requesty) | 6.6x |
| `deepseek-v4.1-flash` | 12 | ¥0.0141 (openrouter) | ¥0.0936 (requesty) | 6.6x |
| `deepseek-v4-pro` | 8 | ¥0.1170 (deepseek-official) | ¥0.2880 (siliconflow) | 2.5x |
| `glm-5.3` | 14 | ¥0.0302 (openrouter) | ¥0.5299 (sambanova) | 17.5x |
| `glm-5.3-flash` | 12 | ¥0.0108 (suanqiao) | ¥0.0374 (requesty) | 3.5x |
| `glm-5.4` | 14 | ¥0.1512 (suanqiao) | ¥0.2650 (requesty) | 1.8x |
| `kimi-k3.1-pro` | 12 | ¥0.1464 (openrouter) | ¥0.6480 (requesty) | 4.4x |
| `kimi-k3` | 10 | ¥0.2566 (openrouter) | ¥0.8100 (venice) | 3.2x |
| `minimax-m4` | 10 | ¥0.0980 (suanqiao) | ¥0.1998 (venice) | 2.0x |
| `minimax-m3.1-flash` | 9 | ¥0.0140 (suanqiao) | ¥0.0605 (sambanova) | 4.3x |
| `mimo-v2.6-pro` | 9 | ¥0.0360 (suanqiao) | ¥0.0752 (requesty) | 2.1x |
| `mimo-v2.6-flash` | 9 | ¥0.0120 (suanqiao) | ¥0.0242 (requesty) | 2.0x |
| `hy4` | 10 | ¥0.0780 (ppio) | ¥0.1951 (venice) | 2.5x |
| `hy4-flash` | 7 | ¥0.0140 (tencent-cloud) | ¥0.0141 (requesty) | 1.0x |
| `qwen4-max` | 8 | ¥0.2600 (suanqiao) | ¥0.2808 (chutes) | 1.1x |
| `qwen3.8-max` | 7 | ¥0.2780 (ohmygpt) | ¥0.3744 (requesty) | 1.3x |
| `qwen3.8-flash` | 7 | ¥0.0118 (suanqiao) | ¥0.0298 (requesty) | 2.5x |
| `step-5` | 10 | ¥0.1800 (stepfun) | ¥0.2000 (aihubmix) | 1.1x |
| `gpt-6.3-astra` | 5 | ¥1.5552 (ohmygpt) | ¥1.7280 (requesty) | 1.1x |
| `claude-sonnet-5-5` | 6 | ¥0.4320 (anthropic-official) | ¥0.4320 (venice) | 1.0x |
| `gemini-4-carbon` | 6 | ¥0.7776 (ohmygpt) | ¥1.0800 (venice) | 1.4x |
| `grok-4.7` | 4 | ¥0.3744 (xai-official) | ¥0.3744 (requesty) | 1.0x |
| `mistral-5-flash` | 2 | ¥0.0389 (mistral-official) | ¥0.0389 (requesty) | 1.0x |

### 读法

- **同一模型在不同平台可以差 1–17 倍**。例如 `glm-5.3` 在 OpenRouter ¥0.030/轮，在 SambaNova ¥0.530/轮（17.5×）。
- 最常见的便宜档几乎没价差：`hy4-flash` 7 家平台都是 ¥0.014/轮；但 `glm-5.3-flash` 从算桥 ¥0.0108 到 Requesty ¥0.0374（3.5×）。
- **旗舰档（gpt-6.3 / claude-sonnet-5-5 / gemini-4-carbon / grok-4.7）价差很小（1.0–1.4×）**，因为基本都是按官方刊例转售，没有折扣空间。
- 真正有价差的是**中间档**：`deepseek-v4.1-flash` 系列、`glm-5.3`、`kimi-k3`、`minimax` 系。

## 数据质量问题：LLM7.io 的价格不可信

`llm7` 在 186 个可比家族里 **41 个报出全场最低价**，且与官方价严重背离：

| 模型 | LLM7 报价 | 官方价 | 倍数 |
|---|---|---|---|
| `claude-opus-4-6` | $0.07/M | $5.00/M | **0.014×** |
| `gpt-5.6-sol` | $0.12/M | $5.00/M | 0.024× |
| `glm-5.3` | $0.09/M | $1.11/M(¥8) | 0.08× |
| `deepseek-v4.1-flash` | $0.02/M | $0.139/M(¥1) | 0.14× |

它的接口确实自述 `unit: "1M tokens"`、`currency: "USD"`，不是换算错误。全平台一致性体检（拿各家价与官方价对比、取中位数）：

| 平台 | 可比模型数 | 中位比（vs 官方） | 判读 |
|---|---|---|---|
| perplexity-gateway / deepinfra / venice / ppio / qiniu-ai / hy4 | 3–44 | **1.000** | 按刊例转售 |
| openrouter / requesty / together | 3–197 | 1.029 | 加价 3% |
| ohmygpt | 27 | 0.900 | 有折扣 |
| suanqiao | 12 | 0.700 | 折扣 7 折（已核实为真实折扣价） |
| novita | 26 | 1.260 | 加价 26% |
| siliconflow | 6 | 2.000 | 自有定价，比官方贵一倍（非错误） |
| sambanova / fireworks | 2 | 2.2–2.5 | 样本少 |
| **llm7** | **48** | **0.250** | **疑似计价口径不同或额度制，不采信** |

**结论**：`llm7` 的价格保留在表内（接口原样返回，可复核），但**没有纳入上面的排序**，也不建议让价格优先模式按它做决策。

## 与插件的关系

插件内部**不做跨平台比价**——它只能在「你在模型菜单里选中的那个通道」内选模型。所以上面的跨平台价差，是给你**手动选通道**时参考的：

| 你的需求 | 建议通道 |
|---|---|
| 日常便宜、稳定、国内直连 | 腾讯云 TokenHub（`hy4-flash` ¥0.014/轮，全表最便宜的可用档） |
| 要 DeepSeek 且想省钱 | 算桥（`deepseek-v4.1-flash-1017` 折扣价）或 TokenHub |
| 要 GLM 中间档 | 算桥（`glm-5.3-flash` ¥0.0108）优于官方直连 |
| 要海外旗舰 | OpenRouter / Requesty（价差 <5%） |
| 大批量、可容忍延迟 | 算桥折扣档 |

插件内的同通道排序已经生效：`mode: price` 时按每轮成本升序选模型，`mode: efficiency` 时仅对简单任务（难度≤3、`-value`、`extraction`、`cheap-batch`）按价格选。

## 复核方式

```bash
# 单通道内的价格排序（插件实际行为）
node -e "import('./prices.js').then(m=>{for(const id of ['hy4-flash','deepseek/deepseek-flash','glm-5.4']) console.log(id, m.lookupPrice('tencent-cloud', id))})"
```
