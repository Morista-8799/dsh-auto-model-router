/**
 * dsh-auto-model-router — bundled price table (MAINTAINER ASSET).
 * Generated from provider-models-prices.csv on 2026-12-18.
 * DO NOT edit by hand; update the CSV and regenerate. Prices are public list
 * prices from each provider's official pricing page; snapshot date per row is
 * in the source CSV. Unit: per 1M tokens. i=input, o=output, c=currency, n=display name, d=note.
 */
export const PRICE_TABLE = {
  "deepseek-official": {
    "name": "DeepSeek 开放平台",
    "source": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
    "sourceDate": "2026-12-18",
    "models": {
      "deepseek-flash": { "i": 1, "o": 4, "c": "CNY", "d": "空闲时段;高峰2/8;缓存命中0.02/0.04" },
      "deepseek-v4-pro": { "i": 4.5, "o": 13.5, "c": "CNY", "d": "空闲时段;高峰9/27;缓存命中0.15/0.30" },
      "deepseek-v4-flash": { "i": 1, "o": 4, "c": "CNY", "d": "legacy ID 转发到 V4.1-Flash-1214 计费" },
      "deepseek-v4-flash-vision-exp": { "i": 1, "o": 4, "c": "CNY" },
    }
  },
  "tencent-cloud": {
    "name": "腾讯云TokenHub",
    "models": {
      "hy4-flash": {
        "i": 0.5,
        "o": 2,
        "c": "CNY",
        "n": "Hy4 flash",
        "d": "限时5折已于2026-11-30结束现为目录价"
      },
      "hy4": {
        "i": 6,
        "o": 18,
        "c": "CNY",
        "n": "Hy4",
        "d": "限时5折至2026-12-31"
      },
      "hy3": {
        "i": 1,
        "o": 4,
        "c": "CNY",
        "n": "Hy3"
      },
      "hy-mt3-pro": {
        "i": 0.5,
        "o": 2,
        "c": "CNY",
        "n": "Hy-MT3-Pro",
        "d": "翻译专用"
      },
      "hy-mt3-lite": {
        "i": 0.3,
        "o": 1.2,
        "c": "CNY",
        "n": "Hy-MT3-Lite",
        "d": "翻译专用"
      },
      "deepseek-v4.1-flash-economy": {
        "i": 0.8,
        "o": 3.2,
        "c": "CNY",
        "n": "DeepSeek V4.1 Flash 经济版",
        "d": "空闲时段价高峰翻倍(1.6/6.4)"
      },
      "deepseek/deepseek-flash": {
        "i": 1,
        "o": 4,
        "c": "CNY",
        "n": "DeepSeek-V4.1-Flash-1214 原厂直供",
        "d": "空闲时段价高峰翻倍(2/8)"
      },
      "deepseek-v4.1-flash-1214": {
        "i": 1,
        "o": 4,
        "c": "CNY",
        "n": "DeepSeek-V4.1-Flash-1214",
        "d": "与deepseek/deepseek-flash同价同物；空闲时段高峰翻倍(2/8)"
      },
      "deepseek-v4.1-flash-1017": {
        "i": 1,
        "o": 4,
        "c": "CNY",
        "n": "DeepSeek-V4.1-Flash-1017",
        "d": "TokenHub仍稳定提供；官方渠道已下线但第三方渠道在售"
      },
      "glm-5.3": {
        "i": 8,
        "o": 28,
        "c": "CNY",
        "n": "GLM-5.3"
      },
      "glm-5.3-flash": {
        "i": 0.8,
        "o": 2.8,
        "c": "CNY",
        "n": "GLM-5.3-Flash"
      },
      "glm-5.3-flashx": {
        "i": 2,
        "o": 7,
        "c": "CNY",
        "n": "GLM-5.3-FlashX"
      },
      "minimax-m4": {
        "i": 5,
        "o": 20,
        "c": "CNY",
        "n": "MiniMax-M4"
      },
      "minimax-m4-highspeed": {
        "i": 10,
        "o": 40,
        "c": "CNY",
        "n": "MiniMax-M4-Highspeed",
        "d": "低延迟版"
      },
      "minimax-m3.1-flash": {
        "i": 1,
        "o": 4,
        "c": "CNY",
        "n": "MiniMax-M3.1-Flash"
      },
      "minimax-m3": {
        "i": 2.1,
        "o": 8.4,
        "c": "CNY",
        "n": "MiniMax-M3",
        "d": "输入(0,512k]价;512k+为4.2/16.8"
      },
      "glm-5.4": {
        "i": 8,
        "o": 28,
        "c": "CNY",
        "n": "GLM-5.4"
      },
      "glm-5.2": {
        "i": 8,
        "o": 28,
        "c": "CNY",
        "n": "GLM-5.2"
      },
      "kimi-k3": {
        "i": 20,
        "o": 100,
        "c": "CNY",
        "n": "Kimi K3",
        "d": "K3.1 Pro 更便宜(13/68)，注意别混"
      },
      "kimi-k2.8-preview": {
        "i": 6.5,
        "o": 27,
        "c": "CNY",
        "n": "Kimi K2.8 Preview"
      },
      "kimi-k2.7-code": {
        "i": 6.5,
        "o": 27,
        "c": "CNY",
        "n": "Kimi K2.7 Code"
      },
      "mimo-v2.6-pro": {
        "i": 3,
        "o": 6,
        "c": "CNY",
        "n": "MiMo-V2.6-Pro",
        "d": "TokenHub 加价前的小米原价；同 mimo-official"
      },
      "mimo-v2.6-flash": {
        "i": 1,
        "o": 2,
        "c": "CNY",
        "n": "MiMo-V2.6-Flash"
      },
      "deepseek-v4-pro-0813": {
        "i": 4.5,
        "o": 13.5,
        "c": "CNY",
        "n": "DeepSeek-V4-Pro-0813",
        "d": "空闲时段;高峰9/27"
      },
      "deepseek-v4.1-flash": {
        "i": 1,
        "o": 4,
        "c": "CNY",
        "n": "DeepSeek-V4.1-Flash",
        "d": "与1017/1214同为1/4(官方同价);高峰2/8"
      },
      "step-5": {
        "i": 7,
        "o": 20,
        "c": "CNY",
        "n": "Step 5"
      },
      "kimi-k3.1-pro": {
        "i": 13,
        "o": 68,
        "c": "CNY",
        "n": "Kimi K3.1 Pro",
        "d": "输出价全场最贵"
      }
    }
  },
  "hy4": {
    "name": "腾讯云(Hy通道)",
    "models": {
      "hy4-flash": {
        "i": 0.5,
        "o": 2,
        "c": "CNY",
        "n": "Hy4 flash",
        "d": "同 tencent-cloud 通道不同baseURL"
      },
      "hy4": {
        "i": 6,
        "o": 18,
        "c": "CNY",
        "n": "Hy4",
        "d": "限时5折至2026-12-31"
      },
      "minimax-m3.1-flash": {
        "i": 1,
        "o": 4,
        "c": "CNY",
        "n": "MiniMax-M3.1-Flash"
      }
    }
  },
  "zhipu-official": {
    "name": "智谱开放平台",
    "models": {
      "glm-5.4": {
        "i": 8,
        "o": 28,
        "c": "CNY",
        "n": "GLM-5.4",
        "d": "缓存命中2元"
      },
      "glm-4.7": {
        "i": 2,
        "o": 8,
        "c": "CNY",
        "n": "GLM-4.7",
        "d": "输入[0,32K)+输出<0.2K档;超出3/14"
      },
      "glm-5.3": {
        "i": 8,
        "o": 28,
        "c": "CNY",
        "n": "GLM-5.3",
        "d": "缓存命中2元"
      },
      "glm-5.3-flash": {
        "i": 0.8,
        "o": 2.8,
        "c": "CNY",
        "n": "GLM-5.3-Flash",
        "d": "缓存命中0.23元"
      },
      "glm-5.3-flashx": {
        "i": 2,
        "o": 7,
        "c": "CNY",
        "n": "GLM-5.3-FlashX",
        "d": "缓存命中0.57元"
      },
      "glm-5.2": {
        "i": 8,
        "o": 28,
        "c": "CNY",
        "n": "GLM-5.2"
      },
      "glm-5.1": {
        "i": 6,
        "o": 24,
        "c": "CNY",
        "n": "GLM-5.1",
        "d": "输入<32K价"
      },
      "glm-5-turbo": {
        "i": 5,
        "o": 22,
        "c": "CNY",
        "n": "GLM-5-Turbo",
        "d": "输入<32K价"
      },
      "glm-5": {
        "i": 4,
        "o": 18,
        "c": "CNY",
        "n": "GLM-5",
        "d": "输入<32K价"
      }
    }
  },
  "siliconflow": {
    "name": "硅基流动",
    "models": {
      "deepseek-ai/DeepSeek-V4.1-Flash": {
        "i": 2,
        "o": 8,
        "c": "CNY",
        "n": "DeepSeek-V4.1-Flash",
        "d": "0-2点/8-24点价;2-8点半价(1/4)"
      },
      "deepseek-ai/DeepSeek-V4-Flash": {
        "i": 3,
        "o": 9,
        "c": "CNY",
        "n": "DeepSeek-V4-Flash",
        "d": "高峰期;2-8点低谷1.5/4.5"
      },
      "deepseek-ai/DeepSeek-V4-Pro": {
        "i": 12,
        "o": 24,
        "c": "CNY",
        "n": "DeepSeek-V4-Pro"
      },
      "zai-org/GLM-5.3": {
        "i": 8,
        "o": 28,
        "c": "CNY",
        "n": "GLM-5.3"
      },
      "zai-org/GLM-5.3-Flash": {
        "i": 0.8,
        "o": 2.8,
        "c": "CNY",
        "n": "GLM-5.3-Flash"
      },
      "moonshotai/Kimi-K2.7-Code": {
        "i": 6.5,
        "o": 27,
        "c": "CNY",
        "n": "Kimi-K2.7-Code",
        "d": "非K3系"
      }
    }
  },
  "suanqiao": {
    "name": "算桥API(算家云)",
    "models": {
      "deepseek-v4.1-flash-1214": {
        "i": 1.4,
        "o": 5.6,
        "c": "CNY",
        "n": "DeepSeek-V4.1-Flash-1214",
        "d": "折扣价(原价2/8);积分计价推测1积分≈1元未证实"
      },
      "deepseek-v4.1-flash-1017": {
        "i": 1.2,
        "o": 4.8,
        "c": "CNY",
        "n": "DeepSeek-V4.1-Flash-1017",
        "d": "折扣价(原价2/8);比1214便宜;原始版本仍在售"
      },
      "minimax-m3.1-flash": {
        "i": 0.5,
        "o": 2,
        "c": "CNY",
        "n": "MiniMax-M3.1-Flash",
        "d": "折扣价(原价1/4)"
      },
      "qwen4-max": {
        "i": 7,
        "o": 21,
        "c": "CNY",
        "n": "Qwen4-Max",
        "d": "折扣价(原价10/30)"
      },
      "qwen3.8-flash": {
        "i": 0.44,
        "o": 1.485,
        "c": "CNY",
        "n": "Qwen3.8-Flash",
        "d": "折扣价(原价0.8/2.7)"
      },
      "qwen4-max": {
        "i": 10,
        "o": 30,
        "c": "CNY",
        "n": "Qwen4-Max",
        "d": "官方刊例价(PPIO/阿里云同价);算桥折后7/21"
      },
      "qwen3.8-max": {
        "i": 12,
        "o": 36,
        "c": "CNY",
        "n": "Qwen3.8-Max",
        "d": "官方刊例价"
      },
      "qwen3.8-27b": {
        "i": 3,
        "o": 12,
        "c": "CNY",
        "n": "Qwen3.8-27B",
        "d": "视觉语言模型;1M上下文"
      },
      "deepseek-v4-pro-0813": {
        "i": 6.3,
        "o": 18.9,
        "c": "CNY",
        "n": "DeepSeek-V4-Pro-0813",
        "d": "折扣价(原价9/27)"
      },
      "glm-5.4": {
        "i": 5.6,
        "o": 19.6,
        "c": "CNY",
        "n": "GLM-5.4",
        "d": "折扣价(原价8/28)"
      },
      "glm-5.3-flash": {
        "i": 0.4,
        "o": 1.4,
        "c": "CNY",
        "n": "GLM-5.3-Flash",
        "d": "折扣价(原价0.8/2.8)"
      },
      "kimi-k3.1-pro": {
        "i": 9.1,
        "o": 47.6,
        "c": "CNY",
        "n": "Kimi K3.1 Pro",
        "d": "折扣价(原价13/68)"
      },
      "minimax-m4": {
        "i": 3.5,
        "o": 14,
        "c": "CNY",
        "n": "MiniMax-M4",
        "d": "折扣价(原价5/20)"
      },
      "mimo-v2.6-flash": {
        "i": 0.5,
        "o": 1,
        "c": "CNY",
        "n": "MiMo-V2.6-Flash",
        "d": "折扣价(原价1/2)"
      },
      "mimo-v2.6-pro": {
        "i": 1.5,
        "o": 3,
        "c": "CNY",
        "n": "MiMo-V2.6-Pro",
        "d": "折扣价(原价3/6)"
      }
    }
  },
  "aliyun-bailian": {
    "name": "阿里云百炼",
    "models": {
      "deepseek-v4.1-flash": {
        "i": 1,
        "o": 4,
        "c": "CNY",
        "n": "DeepSeek-V4.1-Flash",
        "d": "空闲时段价;忙时2/8"
      },
      "deepseek-v4-pro-0813": {
        "i": 4.5,
        "o": 13.5,
        "c": "CNY",
        "n": "DeepSeek-V4-Pro-0813",
        "d": "空闲时段价;忙时9/27"
      },
      "glm-5.4": {
        "i": 8,
        "o": 28,
        "c": "CNY",
        "n": "GLM-5.4"
      },
      "qwen4-max": {
        "i": 10,
        "o": 30,
        "c": "CNY",
        "n": "Qwen4-Max",
        "d": "百炼刊例价"
      },
      "qwen3.8-27b": {
        "i": 3,
        "o": 12,
        "c": "CNY",
        "n": "Qwen3.8-27B",
        "d": "视觉语言模型"
      },
      "kimi-k3.1-pro": {
        "i": 13,
        "o": 68,
        "c": "CNY",
        "n": "Kimi K3.1 Pro",
        "d": "缓存命中1.3"
      },
      "minimax-m4": {
        "i": 5,
        "o": 20,
        "c": "CNY",
        "n": "MiniMax-M4"
      },
      "mimo-v2.6-pro-ultraspeed": {
        "i": 30,
        "o": 60,
        "c": "CNY",
        "n": "MiMo-V2.6-Pro-UltraSpeed",
        "d": "高速版"
      },
      "step-5": {
        "i": 7,
        "o": 20,
        "c": "CNY",
        "n": "Step 5"
      }
    }
  },
  "volcengine-ark": {
    "name": "火山引擎方舟",
    "models": {
      "glm-5.4": {
        "i": 8,
        "o": 28,
        "c": "CNY",
        "n": "GLM-5.4",
        "d": "缓存命中2元"
      },
      "kimi-k3.1-pro": {
        "i": 13,
        "o": 68,
        "c": "CNY",
        "n": "Kimi K3.1 Pro",
        "d": "缓存命中1.3元"
      },
      "deepseek-v4.1-flash": {
        "i": 1,
        "o": 4,
        "c": "CNY",
        "n": "DeepSeek-V4.1-Flash",
        "d": "空闲时段价;峰2/8"
      },
      "deepseek-v4-pro": {
        "i": 9,
        "o": 27,
        "c": "CNY",
        "n": "DeepSeek-V4-Pro",
        "d": "正式版"
      }
    }
  },
  "openrouter": {
    "name": "OpenRouter",
    "source": "https://openrouter.ai/api/v1/models",
    "sourceDate": "2026-12-18",
    "models": {
      "deepseek/deepseek-v4.1-flash-1214": {
        "i": 0.034,
        "o": 0.46,
        "c": "USD"
      },
      "qwen/qwen4-35b-a3b": {
        "i": 0.02,
        "o": 0.15,
        "c": "USD"
      },
      "minimax/minimax-m4": {
        "i": 0.8,
        "o": 3.1,
        "c": "USD"
      },
      "z-ai/glm-5.4": {
        "i": 1.4,
        "o": 4.4,
        "c": "USD"
      },
      "~moonshotai/kimi-pro-latest": {
        "i": 0.207,
        "o": 8.1,
        "c": "USD"
      },
      "stepfun/step-5": {
        "i": 1,
        "o": 2.7,
        "c": "USD"
      },
      "xiaomi/mimo-v2.6-flash-mopd": {
        "i": 0.5,
        "o": 1,
        "c": "USD"
      },
      "tencent/hy4-flash": {
        "i": 0.07,
        "o": 0.281,
        "c": "USD"
      },
      "qwen/qwen4-max": {
        "i": 1.425,
        "o": 4.275,
        "c": "USD"
      },
      "tencent/hy4": {
        "i": 0.417,
        "o": 1.2505,
        "c": "USD"
      },
      "z-ai/glm-5.3-flashx-legal": {
        "i": 0.37,
        "o": 1.25,
        "c": "USD"
      },
      "moonshotai/kimi-k3.1-pro": {
        "i": 0.207,
        "o": 8.1,
        "c": "USD"
      },
      "minimax/minimax-m3.1-flash": {
        "i": 0.15,
        "o": 0.6,
        "c": "USD"
      },
      "deepseek/deepseek-v4.1-flash-1017": {
        "i": 0.1,
        "o": 0.4,
        "c": "USD"
      },
      "z-ai/glm-5.3-prime": {
        "i": 1.68,
        "o": 5.28,
        "c": "USD"
      },
      "qwen/qwen3.8-max-prime": {
        "i": 4,
        "o": 12,
        "c": "USD"
      },
      "xiaomi/mimo-v2.6-pro-ultraspeed": {
        "i": 4.35,
        "o": 8.7,
        "c": "USD"
      },
      "xiaomi/mimo-v2.6-flash": {
        "i": 0.14,
        "o": 0.28,
        "c": "USD"
      },
      "xiaomi/mimo-v2.6-pro": {
        "i": 0.435,
        "o": 0.87,
        "c": "USD"
      },
      "qwen/qwen3.8-omni-flash": {
        "i": 0.15,
        "o": 0.47,
        "c": "USD"
      },
      "z-ai/glm-5.3-flashx": {
        "i": 0.37,
        "o": 1.25,
        "c": "USD"
      },
      "~deepseek/deepseek-pro-latest": {
        "i": 1.32,
        "o": 3.96,
        "c": "USD"
      },
      "~deepseek/deepseek-flash-latest": {
        "i": 0.034,
        "o": 0.46,
        "c": "USD"
      },
      "deepseek/deepseek-v4.1-flash": {
        "i": 0.05,
        "o": 0.48,
        "c": "USD"
      },
      "qwen/qwen3.8-max-0902": {
        "i": 2,
        "o": 6,
        "c": "USD"
      },
      "~z-ai/glm-flash-latest": {
        "i": 0.074,
        "o": 0.24,
        "c": "USD"
      },
      "qwen/qwen3.8-flash": {
        "i": 0.15,
        "o": 0.47,
        "c": "USD"
      },
      "z-ai/glm-5.3-flash": {
        "i": 0.074,
        "o": 0.24,
        "c": "USD"
      },
      "deepseek/deepseek-v4-flash-vision-exp": {
        "i": 0.2156,
        "o": 0.6468,
        "c": "USD"
      },
      "~z-ai/glm-latest": {
        "i": 1.4,
        "o": 4.4,
        "c": "USD"
      },
      "z-ai/glm-5.3": {
        "i": 0.0697,
        "o": 1.4,
        "c": "USD"
      },
      "qwen/qwen3.8-27b": {
        "i": 0.45,
        "o": 3,
        "c": "USD"
      },
      "qwen/qwen3.8-2.4t-a95b": {
        "i": 2,
        "o": 6,
        "c": "USD"
      },
      "deepseek/deepseek-v4-pro-0813": {
        "i": 1.32,
        "o": 3.96,
        "c": "USD"
      },
      "~deepseek/deepseek-v4-flash-latest": {
        "i": 0.06,
        "o": 0.18,
        "c": "USD"
      },
      "deepseek/deepseek-v4-flash-0731": {
        "i": 0.06,
        "o": 0.18,
        "c": "USD"
      },
      "qwen/qwen3.7-flash": {
        "i": 0.03,
        "o": 0.13,
        "c": "USD"
      },
      "moonshotai/kimi-k3": {
        "i": 0.192,
        "o": 15.9,
        "c": "USD"
      },
      "z-ai/glm-5.2": {
        "i": 0.62,
        "o": 2.42,
        "c": "USD"
      },
      "moonshotai/kimi-k2.7-code": {
        "i": 0.63,
        "o": 3.5,
        "c": "USD"
      },
      "qwen/qwen3.7-plus": {
        "i": 0.32,
        "o": 1.28,
        "c": "USD"
      },
      "minimax/minimax-m3": {
        "i": 0.3,
        "o": 1.2,
        "c": "USD"
      },
      "stepfun/step-3.7-flash": {
        "i": 0.2,
        "o": 1.15,
        "c": "USD"
      },
      "qwen/qwen3.7-max": {
        "i": 1.475,
        "o": 4.425,
        "c": "USD"
      },
      "~moonshotai/kimi-latest": {
        "i": 0.192,
        "o": 15.9,
        "c": "USD"
      },
      "qwen/qwen3.5-plus-20260420": {
        "i": 0.3,
        "o": 1.8,
        "c": "USD"
      },
      "qwen/qwen3.6-flash": {
        "i": 0.1875,
        "o": 1.125,
        "c": "USD"
      },
      "qwen/qwen3.6-35b-a3b": {
        "i": 0.12,
        "o": 0.9,
        "c": "USD"
      },
      "qwen/qwen3.6-27b": {
        "i": 0.32,
        "o": 3.2,
        "c": "USD"
      },
      "deepseek/deepseek-v4-pro": {
        "i": 0.888188,
        "o": 1.5082,
        "c": "USD"
      },
      "deepseek/deepseek-v4-flash": {
        "i": 0.09,
        "o": 0.18,
        "c": "USD"
      },
      "moonshotai/kimi-k2.6": {
        "i": 0.65,
        "o": 3.41,
        "c": "USD"
      },
      "z-ai/glm-5.1": {
        "i": 1.4,
        "o": 4.4,
        "c": "USD"
      },
      "qwen/qwen3.6-plus": {
        "i": 0.325,
        "o": 1.95,
        "c": "USD"
      },
      "z-ai/glm-5v-turbo": {
        "i": 1.2,
        "o": 4,
        "c": "USD"
      },
      "minimax/minimax-m2.7": {
        "i": 0.6,
        "o": 1.8,
        "c": "USD"
      },
      "z-ai/glm-5-turbo": {
        "i": 1.2,
        "o": 4,
        "c": "USD"
      },
      "qwen/qwen3.5-9b": {
        "i": 0.085,
        "o": 0.125,
        "c": "USD"
      },
      "qwen/qwen3.5-35b-a3b": {
        "i": 0.065,
        "o": 0.75,
        "c": "USD"
      },
      "qwen/qwen3.5-27b": {
        "i": 0.26,
        "o": 2.6,
        "c": "USD"
      },
      "qwen/qwen3.5-122b-a10b": {
        "i": 0.26,
        "o": 2.08,
        "c": "USD"
      },
      "qwen/qwen3.5-flash-02-23": {
        "i": 0.065,
        "o": 0.26,
        "c": "USD"
      },
      "qwen/qwen3.5-plus-02-15": {
        "i": 0.26,
        "o": 1.56,
        "c": "USD"
      },
      "qwen/qwen3.5-397b-a17b": {
        "i": 0.45,
        "o": 3,
        "c": "USD"
      },
      "minimax/minimax-m2.5": {
        "i": 0.3,
        "o": 1.2,
        "c": "USD"
      },
      "z-ai/glm-5": {
        "i": 1,
        "o": 3.2,
        "c": "USD"
      },
      "qwen/qwen3-coder-next": {
        "i": 0.12,
        "o": 0.8,
        "c": "USD"
      },
      "moonshotai/kimi-k2.5": {
        "i": 0.5,
        "o": 2.5,
        "c": "USD"
      },
      "z-ai/glm-4.7-flash": {
        "i": 0.0605,
        "o": 0.4,
        "c": "USD"
      },
      "z-ai/glm-4.7": {
        "i": 0.6,
        "o": 2.2,
        "c": "USD"
      },
      "z-ai/glm-4.6v": {
        "i": 0.3,
        "o": 0.9,
        "c": "USD"
      },
      "deepseek/deepseek-v3.2": {
        "i": 0.26,
        "o": 0.38,
        "c": "USD"
      },
      "qwen/qwen3-vl-8b-instruct": {
        "i": 0.25,
        "o": 0.75,
        "c": "USD"
      },
      "qwen/qwen3-vl-30b-a3b-instruct": {
        "i": 0.15,
        "o": 0.6,
        "c": "USD"
      },
      "z-ai/glm-4.6": {
        "i": 0.5,
        "o": 2,
        "c": "USD"
      },
      "deepseek/deepseek-v3.2-exp": {
        "i": 0.27,
        "o": 0.41,
        "c": "USD"
      },
      "qwen/qwen3-vl-235b-a22b-instruct": {
        "i": 0.21,
        "o": 1.9,
        "c": "USD"
      },
      "deepseek/deepseek-v3.1-terminus": {
        "i": 0.27,
        "o": 1,
        "c": "USD"
      },
      "qwen/qwen3-coder-flash": {
        "i": 0.195,
        "o": 0.975,
        "c": "USD"
      },
      "qwen/qwen3-next-80b-a3b-instruct": {
        "i": 0.1,
        "o": 1.1,
        "c": "USD"
      },
      "deepseek/deepseek-chat-v3.1": {
        "i": 0.25,
        "o": 0.95,
        "c": "USD"
      },
      "z-ai/glm-4.5v": {
        "i": 0.6,
        "o": 1.8,
        "c": "USD"
      },
      "qwen/qwen3-coder-30b-a3b-instruct": {
        "i": 0.15,
        "o": 0.6,
        "c": "USD"
      },
      "qwen/qwen3-30b-a3b-instruct-2507": {
        "i": 0.1,
        "o": 0.3,
        "c": "USD"
      },
      "z-ai/glm-4.5": {
        "i": 0.6,
        "o": 2.2,
        "c": "USD"
      },
      "z-ai/glm-4.5-air": {
        "i": 0.2,
        "o": 1.1,
        "c": "USD"
      },
      "qwen/qwen3-coder": {
        "i": 0.3,
        "o": 1,
        "c": "USD"
      },
      "qwen/qwen3-235b-a22b-2507": {
        "i": 0.09,
        "o": 0.55,
        "c": "USD"
      },
      "tngtech/deepseek-r1t2-chimera": {
        "i": 1,
        "o": 2.625,
        "c": "USD"
      },
      "deepseek/deepseek-r1-0528": {
        "i": 0.5,
        "o": 2.15,
        "c": "USD"
      },
      "qwen/qwen3-30b-a3b": {
        "i": 0.12,
        "o": 0.5,
        "c": "USD"
      },
      "qwen/qwen3-14b": {
        "i": 0.12,
        "o": 0.24,
        "c": "USD"
      },
      "qwen/qwen3-32b": {
        "i": 0.08,
        "o": 0.28,
        "c": "USD"
      },
      "deepseek/deepseek-chat-v3-0324": {
        "i": 0.25,
        "o": 1,
        "c": "USD"
      },
      "qwen/qwen2.5-vl-72b-instruct": {
        "i": 0.8,
        "o": 1,
        "c": "USD"
      },
      "qwen/qwen-plus": {
        "i": 0.26,
        "o": 0.78,
        "c": "USD"
      },
      "deepseek/deepseek-chat": {
        "i": 0.32,
        "o": 0.89,
        "c": "USD"
      },
      "qwen/qwen-2.5-coder-32b-instruct": {
        "i": 0.66,
        "o": 1,
        "c": "USD"
      },
      "qwen/qwen-2.5-72b-instruct": {
        "i": 0.36,
        "o": 0.4,
        "c": "USD"
      }
    }
  },
  "deepinfra": {
    "name": "DeepInfra",
    "source": "https://api.deepinfra.com/models/list",
    "sourceDate": "2026-12-18",
    "models": {
      "inclusionAI/Ling-3.0-flash-Fin": { "i": 0.06, "o": 0.18, "c": "USD" },
      "tencent/Hy3": { "i": 0.13, "o": 0.53, "c": "USD" },
      "Sao10K/L3-8B-Lunaris-v1-Turbo": { "i": 0.04, "o": 0.05, "c": "USD" },
      "deepseek-ai/DeepSeek-R1": { "i": 0.7, "o": 2.4, "c": "USD" },
      "NousResearch/Hermes-3-Llama-3.1-405B": { "i": 1, "o": 1, "c": "USD" },
      "moonshotai/Kimi-K2-Instruct": { "i": 0.5, "o": 2, "c": "USD" },
      "openai/gpt-oss-120b": { "i": 0.037, "o": 0.17, "c": "USD" },
      "deepseek-ai/DeepSeek-V4-Flash": { "i": 0.09, "o": 0.18, "c": "USD" },
      "mistralai/Mistral-Small-24B-Instruct-2501": { "i": 0.05, "o": 0.08, "c": "USD" },
      "google/gemini-3.1-pro": { "i": 2, "o": 12, "c": "USD" },
      "meta-llama/Llama-3.2-90B-Vision-Instruct": { "i": 0.35, "o": 0.4, "c": "USD" },
      "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16": { "i": 1, "o": 5, "c": "USD" },
      "moonshotai/Kimi-K2.5": { "i": 0.45, "o": 2.25, "c": "USD" },
      "mistralai/Mixtral-8x7B-Instruct-v0.1": { "i": 0.54, "o": 0.54, "c": "USD" },
      "Qwen/Qwen2.5-72B-Instruct": { "i": 0.36, "o": 0.4, "c": "USD" },
      "mistralai/Mistral-Small-3.2-24B-Instruct-2506": { "i": 0.075, "o": 0.2, "c": "USD" },
      "zai-org/GLM-5.3": { "i": 0.5625, "o": 2.5, "c": "USD", "d": "已含38%折扣" },
      "Qwen/Qwen3.5-35B-A3B": { "i": 0.14, "o": 1, "c": "USD" },
      "Sao10K/L3.3-70B-Euryale-v2.3": { "i": 0.85, "o": 0.85, "c": "USD" },
      "mistralai/Mistral-7B-Instruct-v0.2": { "i": 0.055, "o": 0.055, "c": "USD" },
      "google/gemma-3-12b-it": { "i": 0.05, "o": 0.15, "c": "USD" },
      "deepseek-ai/DeepSeek-OCR": { "i": 0.03, "o": 0.1, "c": "USD" },
      "meta-llama/Meta-Llama-3.1-70B-Instruct": { "i": 0.4, "o": 0.4, "c": "USD" },
      "Qwen/Qwen3-Next-80B-A3B-Instruct": { "i": 0.09, "o": 1.1, "c": "USD" },
      "meta-llama/Llama-3.2-3B-Instruct": { "i": 0.02, "o": 0.02, "c": "USD" },
      "meta-llama/Meta-Llama-3-8B-Instruct": { "i": 0.03, "o": 0.04, "c": "USD" },
      "deepseek-ai/DeepSeek-V3.2-Exp": { "i": 0.21, "o": 0.32, "c": "USD" },
      "meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo": { "i": 0.02, "o": 0.04, "c": "USD" },
      "Qwen/Qwen3-Coder-480B-A35B-Instruct": { "i": 0.4, "o": 1.6, "c": "USD" },
      "Qwen/Qwen3-VL-235B-A22B-Instruct": { "i": 0.2, "o": 0.88, "c": "USD" },
      "meta-llama/Meta-Llama-3-70B-Instruct": { "i": 0.3, "o": 0.4, "c": "USD" },
      "google/gemma-3-4b-it": { "i": 0.05, "o": 0.1, "c": "USD" },
      "anthropic/claude-opus-5": { "i": 5, "o": 25, "c": "USD" },
      "Qwen/Qwen2-72B-Instruct": { "i": 0.35, "o": 0.4, "c": "USD" },
      "nvidia/Nemotron-4-340B-Instruct": { "i": 4.2, "o": 4.2, "c": "USD" },
      "zai-org/GLM-5": { "i": 0.6, "o": 2.08, "c": "USD" },
      "mistralai/Mistral-7B-Instruct-v0.3": { "i": 0.028, "o": 0.054, "c": "USD" },
      "microsoft/phi-4": { "i": 0.07, "o": 0.14, "c": "USD" },
      "Gryphe/MythoMax-L2-13b": { "i": 0.4, "o": 0.4, "c": "USD" },
      "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B": { "i": 0.5, "o": 2.2, "c": "USD" },
      "google/gemma-4-26B-A4B-it": { "i": 0.07, "o": 0.34, "c": "USD" },
      "zai-org/GLM-4.7": { "i": 0.4, "o": 1.75, "c": "USD" },
      "nvidia/Nemotron-3-Nano-30B-A3B": { "i": 0.05, "o": 0.2, "c": "USD" },
      "Qwen/Qwen3-VL-8B-Thinking": { "i": 0.18, "o": 2.09, "c": "USD" },
      "microsoft/WizardLM-2-8x22B": { "i": 0.48, "o": 0.48, "c": "USD" },
      "ByteDance/Seed-2.0-code": { "i": 0.5, "o": 3, "c": "USD" },
      "Qwen/Qwen3.8-27B": { "i": 0.15, "o": 1.875, "c": "USD", "d": "已含25%折扣" },
      "Sao10K/L3-70B-Euryale-v2.1": { "i": 0.7, "o": 0.8, "c": "USD" },
      "MiniMaxAI/MiniMax-M2.5": { "i": 0.15, "o": 1.15, "c": "USD" },
      "deepseek-ai/DeepSeek-V4.1-Flash": { "i": 0.14, "o": 0.42, "c": "USD", "d": "已含30%折扣" },
      "allenai/olmOCR-2": { "i": 0.14, "o": 0.8, "c": "USD" },
      "deepseek-ai/DeepSeek-V3.1": { "i": 0.25, "o": 0.95, "c": "USD" },
      "deepseek-ai/DeepSeek-Prover-V2-671B": { "i": 0.5, "o": 2.18, "c": "USD" },
      "stepfun-ai/Step-3.7-Flash": { "i": 0.16, "o": 0.92, "c": "USD", "d": "已含20%折扣" },
      "ibm-granite/granite-4.2-3b": { "i": 0.03, "o": 0.12, "c": "USD" },
      "meta-llama/Meta-Llama-3.1-8B-Instruct": { "i": 0.02, "o": 0.05, "c": "USD" },
      "Qwen/Qwen2.5-Coder-32B-Instruct": { "i": 0.06, "o": 0.15, "c": "USD" },
      "XiaomiMiMo/MiMo-V2.5": { "i": 0.133, "o": 0.266, "c": "USD", "d": "已含5%折扣" },
      "deepseek-ai/DeepSeek-V3.2": { "i": 0.26, "o": 0.38, "c": "USD" },
      "Qwen/QVQ-72B-Preview": { "i": 0.25, "o": 0.5, "c": "USD" },
      "Phind/Phind-CodeLlama-34B-v2": { "i": 0.6, "o": 0.6, "c": "USD" },
      "nvidia/NVIDIA-Nemotron-3-Super-120B-A12B": { "i": 0.075, "o": 0.4, "c": "USD" },
      "Qwen/Qwen3-VL-235B-A22B-Thinking": { "i": 0.45, "o": 3.49, "c": "USD" },
      "google/gemma-4-E4B-it": { "i": 0.02, "o": 0.1, "c": "USD" },
      "bigcode/starcoder2-15b-instruct-v0.1": { "i": 0.15, "o": 0.15, "c": "USD" },
      "anthropic/claude-3-7-sonnet-latest": { "i": 3.3, "o": 16.5, "c": "USD" },
      "Qwen/Qwen3-Max": { "i": 1.2, "o": 6, "c": "USD" },
      "Qwen/Qwen3.7-Max": { "i": 2.5, "o": 7.5, "c": "USD" },
      "thinkingmachines/Inkling-2-Small": { "i": 0.3, "o": 1, "c": "USD" },
      "deepreinforce-ai/Ornith-1.0-35B": { "i": 0.1, "o": 0.75, "c": "USD" },
      "zai-org/GLM-4.6": { "i": 0.5, "o": 2, "c": "USD" },
      "google/gemini-3.1-flash-lite": { "i": 0.25, "o": 1.5, "c": "USD" },
      "XiaomiMiMo/MiMo-V2.6-Flash": { "i": 0.14, "o": 0.28, "c": "USD" },
      "Qwen/Qwen3-235B-A22B-Instruct-2507": { "i": 0.09, "o": 0.55, "c": "USD" },
      "meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8": { "i": 0.2, "o": 0.8, "c": "USD" },
      "mistralai/Mistral-Small-3.1-24B-Instruct-2503": { "i": 0.05, "o": 0.1, "c": "USD" },
      "deepseek-ai/DeepSeek-R1-Distill-Qwen-32B": { "i": 0.27, "o": 0.27, "c": "USD" },
      "RadixArk/DaisyRose-27B": { "i": 0.2, "o": 2.5, "c": "USD" },
      "meta-llama/Llama-3.3-70B-Instruct-Turbo": { "i": 0.1, "o": 0.32, "c": "USD" },
      "Qwen/Qwen3.8-Flash": { "i": 0.113, "o": 0.382, "c": "USD" },
      "nvidia/NVIDIA-Nemotron-3.5-Lightning": { "i": 0.06, "o": 0.16, "c": "USD" },
      "NovaSky-AI/Sky-T1-32B-Preview": { "i": 0.12, "o": 0.18, "c": "USD" },
      "mistralai/Mistral-7B-Instruct-v0.1": { "i": 0.055, "o": 0.055, "c": "USD" },
      "deepseek-ai/DeepSeek-R1-Turbo": { "i": 1, "o": 3, "c": "USD" },
      "google/gemma-4-31B-it-turbo": { "i": 0.09, "o": 0.34, "c": "USD" },
      "openai/gpt-oss-120b-Turbo": { "i": 0.15, "o": 0.6, "c": "USD" },
      "anthropic/claude-opus-5-5": { "i": 4, "o": 20, "c": "USD" },
      "Qwen/Qwen3.8-2.4T-A95B": { "i": 2, "o": 6, "c": "USD" },
      "Qwen/Qwen3-Coder-30B-A3B-Instruct": { "i": 0.07, "o": 0.26, "c": "USD" },
      "Qwen/Qwen3-VL-4B-Instruct": { "i": 0.1, "o": 0.6, "c": "USD" },
      "Qwen/Qwen3-VL-30B-A3B-Instruct": { "i": 0.15, "o": 0.6, "c": "USD" },
      "Sao10K/L3-8B-Lunaris-v1": { "i": 0.03, "o": 0.06, "c": "USD" },
      "google/gemini-2.5-flash": { "i": 0.3, "o": 2.5, "c": "USD" },
      "tencent/Hy4": { "i": 0.834, "o": 2.501, "c": "USD" },
      "microsoft/Phi-3-medium-4k-instruct": { "i": 0.14, "o": 0.14, "c": "USD" },
      "KoboldAI/LLaMA2-13B-Tiefighter": { "i": 0.1, "o": 0.1, "c": "USD" },
      "meta-llama/Llama-Guard-3-8B": { "i": 0.055, "o": 0.055, "c": "USD" },
      "cognitivecomputations/dolphin-2.6-mixtral-8x7b": { "i": 0.24, "o": 0.24, "c": "USD" },
      "meta-models/Muse-Glimmer-30B": { "i": 0.3, "o": 1.2, "c": "USD" },
      "zai-org/GLM-5.3-Flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "openai/gpt-oss-20b": { "i": 0.03, "o": 0.14, "c": "USD" },
      "mistralai/Mixtral-8x22B-Instruct-v0.1": { "i": 0.65, "o": 0.65, "c": "USD" },
      "moonshotai/Kimi-K2-Instruct-0905": { "i": 0.4, "o": 2, "c": "USD" },
      "Qwen/Qwen3.5-27B": { "i": 0.26, "o": 2.6, "c": "USD" },
      "Qwen/Qwen3-VL-4B-Thinking": { "i": 0.1, "o": 1, "c": "USD" },
      "Qwen/Qwen3-235B-A22B": { "i": 0.18, "o": 0.54, "c": "USD" },
      "nvidia/NVIDIA-Nemotron-Nano-12B-v2-VL": { "i": 0.2, "o": 0.6, "c": "USD" },
      "deepseek-ai/DeepSeek-V3-0324-Turbo": { "i": 1, "o": 3, "c": "USD" },
      "google/gemini-3.7-flash": { "i": 0.75, "o": 3.75, "c": "USD" },
      "allenai/olmOCR-7B-0725-FP8": { "i": 0.27, "o": 1.5, "c": "USD" },
      "deepseek-ai/DeepSeek-R1-0528-Turbo": { "i": 1, "o": 3, "c": "USD" },
      "nvidia/Llama-3.3-Nemotron-Super-49B-v1.5": { "i": 0.4, "o": 0.4, "c": "USD" },
      "meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo": { "i": 0.4, "o": 0.4, "c": "USD" },
      "anthropic/claude-opus-4-7": { "i": 5, "o": 25, "c": "USD" },
      "mattshumer/Reflection-Llama-3.1-70B": { "i": 0.35, "o": 0.4, "c": "USD" },
      "deepseek-ai/DeepSeek-V3-0324": { "i": 0.24, "o": 0.9, "c": "USD" },
      "Sao10K/L3.1-70B-Euryale-v2.2": { "i": 0.85, "o": 0.85, "c": "USD" },
      "openchat/openchat_3.5": { "i": 0.055, "o": 0.055, "c": "USD" },
      "meta-llama/Meta-Llama-3.1-405B-Instruct": { "i": 0.8, "o": 0.8, "c": "USD" },
      "deepseek-ai/DeepSeek-V4-Flash-Vision-Exp": { "i": 0.2156, "o": 0.6468, "c": "USD", "d": "已含51%折扣" },
      "google/gemma-4-31B-it-Ultra": { "i": 0.27, "o": 0.76, "c": "USD" },
      "zai-org/GLM-5.2": { "i": 0.5625, "o": 1.8, "c": "USD", "d": "已含25%折扣" },
      "Qwen/Qwen4-35B-A3B": { "i": 0.06, "o": 0.36, "c": "USD" },
      "mistralai/Devstral-Small-2505": { "i": 0.06, "o": 0.12, "c": "USD" },
      "deepseek-ai/DeepSeek-V3": { "i": 0.32, "o": 0.89, "c": "USD" },
      "Qwen/Qwen3-Max-Thinking": { "i": 1.2, "o": 6, "c": "USD" },
      "MiniMaxAI/MiniMax-M2.1": { "i": 0.27, "o": 0.95, "c": "USD" },
      "mistralai/Mistral-Nemo-Instruct-2407": { "i": 0.029, "o": 0.03, "c": "USD" },
      "PaddlePaddle/PaddleOCR-VL-0.9B": { "i": 0.14, "o": 0.8, "c": "USD" },
      "MiniMaxAI/MiniMax-M2.7": { "i": 0.25, "o": 1, "c": "USD" },
      "deepseek-ai/DeepSeek-R1-Distill-Llama-70B": { "i": 0.7, "o": 0.8, "c": "USD" },
      "anthropic/claude-4-opus": { "i": 16.5, "o": 82.5, "c": "USD" },
      "anthropic/claude-sonnet-4-6": { "i": 3, "o": 15, "c": "USD" },
      "allenai/olmOCR-2-7B-1025": { "i": 0.09, "o": 0.19, "c": "USD" },
      "deepinfra/airoboros-70b": { "i": 0.7, "o": 0.9, "c": "USD" },
      "allenai/olmOCR-7B-1025": { "i": 0.14, "o": 0.8, "c": "USD" },
      "moonshotai/Kimi-K2-Thinking": { "i": 0.47, "o": 2, "c": "USD" },
      "google/gemma-4-31B-it": { "i": 0.2, "o": 0.4, "c": "USD" },
      "google/gemini-2.0-flash-001": { "i": 0.1, "o": 0.4, "c": "USD" },
      "thinkingmachines/Inkling-2-Mini": { "i": 0.075, "o": 0.3, "c": "USD" },
      "microsoft/WizardLM-2-7B": { "i": 0.055, "o": 0.055, "c": "USD" },
      "nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning": { "i": 0.2, "o": 0.8, "c": "USD" },
      "Qwen/Qwen3.6-35B-A3B": { "i": 0.1, "o": 0.95, "c": "USD" },
      "google/gemma-2-27b-it": { "i": 0.27, "o": 0.27, "c": "USD" },
      "moonshotai/Kimi-K3.1-Pro": { "i": 1.9, "o": 9.5, "c": "USD", "d": "已含5%折扣" },
      "allenai/olmOCR-7B-0825": { "i": 0.14, "o": 0.8, "c": "USD" },
      "XiaomiMiMo/MiMo-V2.6-Pro": { "i": 0.387, "o": 0.783, "c": "USD", "d": "已含10%折扣" },
      "deepseek-ai/DeepSeek-R1-0528": { "i": 0.5, "o": 2.15, "c": "USD" },
      "google/gemma-1.1-7b-it": { "i": 0.07, "o": 0.07, "c": "USD" },
      "MiniMaxAI/MiniMax-M2": { "i": 0.254, "o": 1.02, "c": "USD" },
      "meta-llama/Llama-3.2-1B-Instruct": { "i": 0.005, "o": 0.01, "c": "USD" },
      "Qwen/Qwen3.6-27B": { "i": 0.32, "o": 3.2, "c": "USD" },
      "google/gemini-2.5-pro": { "i": 1.25, "o": 10, "c": "USD" },
      "tencent/Hy4-preview": { "i": 0.834, "o": 2.501, "c": "USD" },
      "anthropic/claude-sonnet-5-5": { "i": 2, "o": 10, "c": "USD" },
      "Qwen/Qwen3.5-4B": { "i": 0.03, "o": 0.15, "c": "USD" },
      "MiniMaxAI/MiniMax-M2.7-Turbo": { "i": 0.38, "o": 1.7, "c": "USD" },
      "stepfun-ai/Step-3.5-Flash": { "i": 0.09, "o": 0.3, "c": "USD" },
      "Austism/chronos-hermes-13b-v2": { "i": 0.13, "o": 0.13, "c": "USD" },
      "anthropic/claude-fable-5": { "i": 10, "o": 50, "c": "USD" },
      "Qwen/Qwen3.8-Max": { "i": 1.65, "o": 4.951, "c": "USD" },
      "nvidia/NVIDIA-Nemotron-Nano-9B-v2": { "i": 0.04, "o": 0.16, "c": "USD" },
      "Qwen/Qwen2-7B-Instruct": { "i": 0.055, "o": 0.055, "c": "USD" },
      "openai/gpt-oss-120b-Ultra": { "i": 0.2, "o": 0.95, "c": "USD" },
      "Qwen/Qwen4-Max": { "i": 1.413, "o": 4.24, "c": "USD" },
      "google/gemma-3-27b-it": { "i": 0.08, "o": 0.16, "c": "USD" },
      "Qwen/Qwen3.5-122B-A10B": { "i": 0.29, "o": 2.4, "c": "USD" },
      "thinkingmachines/Inkling": { "i": 0.95, "o": 4.05, "c": "USD" },
      "openchat/openchat-3.6-8b": { "i": 0.055, "o": 0.055, "c": "USD" },
      "openbmb/MiniCPM-Llama3-V-2_5": { "i": 0.34, "o": 0.34, "c": "USD" },
      "Qwen/Qwen3-VL-30B-A3B-Thinking": { "i": 0.29, "o": 0.99, "c": "USD" },
      "Qwen/Qwen3.5-9B": { "i": 0.1, "o": 0.15, "c": "USD" },
      "Qwen/Qwen2.5-Coder-7B": { "i": 0.025, "o": 0.05, "c": "USD" },
      "inclusionAI/Ling-3.0-flash-VL": { "i": 0.06, "o": 0.18, "c": "USD" },
      "moonshotai/Kimi-K2.5-Turbo": { "i": 0.6, "o": 3, "c": "USD" },
      "allenai/Olmo-3.1-32B-Instruct": { "i": 0.2, "o": 0.6, "c": "USD" },
      "google/codegemma-7b-it": { "i": 0.07, "o": 0.07, "c": "USD" },
      "Qwen/Qwen2.5-7B-Instruct": { "i": 0.04, "o": 0.1, "c": "USD" },
      "Qwen/Qwen2.5-VL-32B-Instruct": { "i": 0.2, "o": 0.6, "c": "USD" },
      "moonshotai/Kimi-K2.6": { "i": 0.75, "o": 3.5, "c": "USD" },
      "zai-org/GLM-5.1": { "i": 1.05, "o": 3.5, "c": "USD" },
      "tencent/Hy4-flash": { "i": 0.07, "o": 0.281, "c": "USD" },
      "NousResearch/Hermes-3-Llama-3.1-70B": { "i": 0.7, "o": 0.7, "c": "USD" },
      "XiaomiMiMo/MiMo-V2.5-Pro": { "i": 0.39, "o": 1.17, "c": "USD", "d": "已含61%折扣" },
      "deepseek-ai/DeepSeek-V4.1-Flash-1017": { "i": 0.098, "o": 0.294, "c": "USD", "d": "已含51%折扣" },
      "meta-llama/Llama-3.2-11B-Vision-Instruct": { "i": 0.345, "o": 0.345, "c": "USD" },
      "deepseek-ai/DeepSeek-V4.1-Flash-1214": { "i": 0.098, "o": 0.294, "c": "USD", "d": "已含51%折扣" },
      "anthropic/claude-haiku-4-5": { "i": 1, "o": 5, "c": "USD" },
      "nvidia/NVIDIA-Nemotron-3.5-Super-VL": { "i": 0.15, "o": 0.5, "c": "USD" },
      "meta-llama/Llama-3.3-70B-Instruct": { "i": 0.23, "o": 0.4, "c": "USD" },
      "deepseek-ai/DeepSeek-V3.1-Terminus": { "i": 0.27, "o": 0.95, "c": "USD" },
      "mistralai/Devstral-Small-2507": { "i": 0.07, "o": 0.28, "c": "USD" },
      "inclusionAI/Ling-3.2-flash": { "i": 0.3, "o": 0.9, "c": "USD" },
      "zai-org/GLM-4.5": { "i": 0.38, "o": 1.6, "c": "USD" },
      "meta-llama/Llama-4-Maverick-17B-128E-Instruct-Turbo": { "i": 0.5, "o": 0.5, "c": "USD" },
      "MiniMaxAI/MiniMax-M3": { "i": 0.28, "o": 1.1, "c": "USD" },
      "moonshotai/Kimi-K2.7-Code": { "i": 0.68, "o": 3.4, "c": "USD" },
      "google/gemma-2-9b-it": { "i": 0.03, "o": 0.06, "c": "USD" },
      "Qwen/Qwen3.5-2B": { "i": 0.02, "o": 0.1, "c": "USD" },
      "Qwen/Qwen3.5-397B-A17B": { "i": 0.45, "o": 3, "c": "USD" },
      "meta-llama/Llama-Guard-4-12B": { "i": 0.18, "o": 0.18, "c": "USD" },
      "inclusionAI/LingSante-3.1-air-VL": { "i": 0.12, "o": 0.36, "c": "USD" },
      "meta-llama/Llama-2-13b-chat-hf": { "i": 0.13, "o": 0.13, "c": "USD" },
      "anthropic/claude-sonnet-5": { "i": 3, "o": 15, "c": "USD" },
      "Qwen/Qwen3-14B": { "i": 0.12, "o": 0.24, "c": "USD" },
      "Qwen/Qwen3.5-0.8B": { "i": 0.01, "o": 0.05, "c": "USD" },
      "Gryphe/MythoMax-L2-13b-turbo": { "i": 0.13, "o": 0.13, "c": "USD" },
      "nvidia/Llama-3.1-Nemotron-70B-Instruct": { "i": 1.2, "o": 1.2, "c": "USD" },
      "anthropic/claude-4-sonnet": { "i": 3.3, "o": 16.5, "c": "USD" },
      "Qwen/Qwen3-30B-A3B": { "i": 0.12, "o": 0.5, "c": "USD" },
      "Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo": { "i": 0.3, "o": 1, "c": "USD" },
      "microsoft/Phi-4-multimodal-instruct": { "i": 0.05, "o": 0.1, "c": "USD" },
      "thinkingmachines/Inkling-Small": { "i": 0.45, "o": 1.2, "c": "USD" },
      "Qwen/Qwen3-VL-8B-Instruct": { "i": 0.18, "o": 0.69, "c": "USD" },
      "ibm-granite/granite-4.2-8b": { "i": 0.06, "o": 0.25, "c": "USD" },
      "Qwen/QwQ-32B-Preview": { "i": 0.12, "o": 0.18, "c": "USD" },
      "zai-org/GLM-4.5-Air": { "i": 0.2, "o": 1.1, "c": "USD" },
      "deepseek-ai/DeepSeek-V4-Flash-0731": { "i": 0.06, "o": 0.18, "c": "USD" },
      "cognitivecomputations/dolphin-2.9.1-llama-3-70b": { "i": 0.35, "o": 0.4, "c": "USD" },
      "anthropic/claude-opus-4-8": { "i": 5, "o": 25, "c": "USD" },
      "google/gemini-3.5-flash": { "i": 1.5, "o": 9, "c": "USD" },
      "lizpreciatior/lzlv_70b_fp16_hf": { "i": 0.35, "o": 0.4, "c": "USD" },
      "ibm-granite/granite-4.2-30b": { "i": 0.16, "o": 0.65, "c": "USD" },
      "Qwen/Qwen3-235B-A22B-Thinking-2507": { "i": 0.23, "o": 2.3, "c": "USD" },
      "meta-llama/Llama-2-70b-chat-hf": { "i": 0.64, "o": 0.8, "c": "USD" },
      "stepfun-ai/Step-5-Preview": { "i": 1, "o": 2.7, "c": "USD" },
      "deepseek-ai/DeepSeek-V4-Pro-0813": { "i": 1.3, "o": 2.6, "c": "USD" },
      "Qwen/QwQ-32B": { "i": 0.15, "o": 0.4, "c": "USD" },
      "ByteDance/Seed-2.0-pro": { "i": 0.5, "o": 3, "c": "USD" },
      "moonshotai/Kimi-K3": { "i": 2.85, "o": 14.25, "c": "USD" },
      "inclusionAI/Ling-3.1-flash": { "i": 0.045, "o": 0.135, "c": "USD", "d": "已含85%折扣" },
      "meta-llama/Llama-4-Scout-17B-16E-Instruct": { "i": 0.1, "o": 0.3, "c": "USD" },
      "zai-org/GLM-4.6V": { "i": 0.3, "o": 0.9, "c": "USD" },
      "microsoft/phi-4-reasoning-plus": { "i": 0.07, "o": 0.35, "c": "USD" },
      "Qwen/Qwen3-32B": { "i": 0.08, "o": 0.28, "c": "USD" },
      "deepseek-ai/DeepSeek-V4-Pro": { "i": 1.3, "o": 2.6, "c": "USD" },
      "inclusionAI/Ling-3.0-flash": { "i": 0.06, "o": 0.18, "c": "USD" },
      "zai-org/GLM-4.7-Flash": { "i": 0.06, "o": 0.4, "c": "USD" }
    }
  },
  "novita": {
    "name": "Novita AI",
    "source": "https://api.novita.ai/v3/openai/models",
    "sourceDate": "2026-12-18",
    "models": {
      "deepseek/deepseek-v4.1-flash-1214": { "i": 0.3, "o": 1.2, "c": "USD" },
      "deepseek/deepseek-v4.1-flash-1017": { "i": 0.3, "o": 1.2, "c": "USD" },
      "tencent/hy4": { "i": 0.417, "o": 1.2505, "c": "USD" },
      "tencent/hy4-flash": { "i": 0.07, "o": 0.281, "c": "USD" },
      "zai-org/glm-5.3-flash-z-ai": { "i": 0.15, "o": 0.5, "c": "USD" },
      "zai-org/glm-5.4": { "i": 1.4, "o": 4.4, "c": "USD" },
      "zai-org/glm-5.3-flashX": { "i": 0.37, "o": 1.25, "c": "USD" },
      "moonshotai/kimi-k3.1-pro-highspeed": { "i": 4, "o": 20, "c": "USD" },
      "moonshotai/kimi-k3.1-pro": { "i": 2, "o": 10, "c": "USD" },
      "zai-org/glm-5.3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "xiaomimimo/mimo-v2.6-flash": { "i": 0.14, "o": 0.28, "c": "USD" },
      "xiaomimimo/mimo-v2.6-pro": { "i": 0.435, "o": 0.87, "c": "USD" },
      "deepseek/deepseek-v4.1-flash": { "i": 0.3, "o": 1.2, "c": "USD" },
      "zai-org/glm-5.3": { "i": 1.4, "o": 4.4, "c": "USD" },
      "deepseek/deepseek-v4-pro-0813": { "i": 1.32, "o": 3.96, "c": "USD" },
      "moonshotai/kimi-k3": { "i": 3, "o": 15, "c": "USD" },
      "tencent/hy3": { "i": 0.14, "o": 0.58, "c": "USD" },
      "zai-org/glm-5.2": { "i": 1.4, "o": 4.4, "c": "USD" },
      "qwen/qwen3.8-flash": { "i": 0.15, "o": 0.47, "c": "USD" },
      "deepseek/deepseek-v4-flash-0731": { "i": 0.44, "o": 1.32, "c": "USD" },
      "mindai/macaron-v1-venti": { "i": 0.825, "o": 2.475, "c": "USD" },
      "deepseek/deepseek-v4-pro": { "i": 1.6, "o": 3.2, "c": "USD" },
      "qwen/qwen4-35b-a3b": { "i": 0.057, "o": 0.339, "c": "USD" },
      "stepfun/step-5": { "i": 1, "o": 2.7, "c": "USD" },
      "qwen/qwen3-vl-plus": { "i": 1, "o": 1, "c": "USD" },
      "qwen/qwen4-max": { "i": 1.413, "o": 4.24, "c": "USD" },
      "stepfun/step-5-preview": { "i": 1, "o": 2.7, "c": "USD" },
      "inclusionai/ling-3.1-flash": { "i": 0.3, "o": 0.9, "c": "USD" },
      "qwen/qwen3.8-27b": { "i": 0.42, "o": 3, "c": "USD" },
      "inclusionai/ling-3.0-flash-fin": { "i": 0.075, "o": 0.22, "c": "USD" },
      "qwen/qwen3.8-2.4t-a95b": { "i": 2, "o": 6, "c": "USD" },
      "qwen/qwen3.8-max": { "i": 2, "o": 6, "c": "USD" },
      "inclusionai/ling-3.0-flash": { "i": 0.06, "o": 0.18, "c": "USD" },
      "mindai/macaron-v1-tall": { "i": 0.2475, "o": 1.43, "c": "USD" },
      "stepfun/step-3.7-flash": { "i": 0.2, "o": 1.15, "c": "USD" },
      "moonshotai/kimi-k2.6": { "i": 0.8, "o": 3.4, "c": "USD" },
      "zai-org/glm-5.1": { "i": 1.38, "o": 4.4, "c": "USD" },
      "qwen/qwen3.5-27b": { "i": 0.3, "o": 2.4, "c": "USD" },
      "zai-org/glm-5": { "i": 1, "o": 3.2, "c": "USD" },
      "zai-org/glm-4.7": { "i": 0.6, "o": 2.2, "c": "USD" },
      "zai-org/glm-4.6": { "i": 0.55, "o": 2.2, "c": "USD" },
      "inclusionai/ling-3.0-flash-vl": { "i": 0.075, "o": 0.22, "c": "USD" },
      "inclusionai/ling-3.0-flash-sante": { "i": 0.075, "o": 0.22, "c": "USD" },
      "zai-org/glm-4.5-air": { "i": 0.13, "o": 0.85, "c": "USD" },
      "qwen/qwen-mt-plus": { "i": 0.259, "o": 0.775, "c": "USD" }
    }
  },
  "ohmygpt": {
    "name": "OhMyGPT",
    "source": "https://www.ohmygpt.com/pricing",
    "sourceDate": "2026-12-18",
    "models": {
      "deepseek/deepseek-v4.1-flash-1214": { "i": 0.0525, "o": 0.21, "c": "USD", "d": "折后价; 原价 0.15" },
      "openai/gpt-6.3-astra": { "i": 7.2, "o": 36, "c": "USD", "d": "折后价; 原价 8" },
      "zhipu/glm-5.4": { "i": 1.08, "o": 3.78, "c": "USD", "d": "折后价; 原价 1.2" },
      "google/gemini-4-neon": { "i": 2.7, "o": 13.5, "c": "USD", "d": "折后价; 原价 3" },
      "openai/gpt-6.2-astra": { "i": 7.2, "o": 36, "c": "USD", "d": "折后价; 原价 8" },
      "openai/gpt-6.2-sol": { "i": 1.8, "o": 9, "c": "USD", "d": "折后价; 原价 2" },
      "google/gemini-4-hydrogen": { "i": 1.35, "o": 6.75, "c": "USD", "d": "折后价; 原价 1.5" },
      "google/gemini-4-carbon": { "i": 3.6, "o": 18, "c": "USD", "d": "折后价; 原价 4" },
      "openai/gpt-6.1-terra": { "i": 0.9, "o": 4.5, "c": "USD", "d": "折后价; 原价 1" },
      "deepseek/deepseek-v4.1-flash-1017": { "i": 0.0525, "o": 0.21, "c": "USD", "d": "折后价; 原价 0.15" },
      "google/gemini-4-argon": { "i": 3.6, "o": 18, "c": "USD", "d": "折后价; 原价 4" },
      "openai/gpt-6.1-sol": { "i": 1.8, "o": 9, "c": "USD", "d": "折后价; 原价 2" },
      "openai/gpt-6-luna": { "i": 0.09, "o": 0.45, "c": "USD", "d": "折后价; 原价 0.1" },
      "openai/gpt-6-sol": { "i": 1.8, "o": 9, "c": "USD", "d": "折后价; 原价 2" },
      "zhipu/glm-5.3-flashx": { "i": 0.15, "o": 0.525, "c": "USD", "d": "折后价; 原价 0.3" },
      "google/gemini-3.8-live": { "i": 0.675, "o": 4.05, "c": "USD", "d": "折后价; 原价 0.75" },
      "deepseek/deepseek-v4.1-flash-0910": { "i": 0.075, "o": 0.3, "c": "USD", "d": "折后价; 原价 0.15" },
      "openai/gpt-6-astra": { "i": 9, "o": 45, "c": "USD", "d": "折后价; 原价 10" },
      "google/gemini-3.8-flash": { "i": 0.675, "o": 3.375, "c": "USD", "d": "折后价; 原价 0.75" },
      "zhipu/glm-5.3-flash": { "i": 0.06, "o": 0.21, "c": "USD", "d": "折后价; 原价 0.12" },
      "zhipu/glm-5.3": { "i": 0.72, "o": 2.52, "c": "USD", "d": "折后价; 原价 1.2" },
      "google/gemini-3.5-flash-lite": { "i": 0.27, "o": 2.25, "c": "USD", "d": "折后价; 原价 0.3" },
      "google/gemini-3.6-flash": { "i": 0.675, "o": 3.375, "c": "USD", "d": "折后价; 原价 0.75" },
      "openai/gpt-5.6-luna": { "i": 0.18, "o": 1.08, "c": "USD", "d": "折后价; 原价 0.2" },
      "openai/gpt-5.6-sol": { "i": 4.5, "o": 27, "c": "USD", "d": "折后价; 原价 5" },
      "openai/gpt-5.6-terra": { "i": 1.8, "o": 10.8, "c": "USD", "d": "折后价; 原价 2" },
      "zhipu/glm-5.2": { "i": 0.66, "o": 2.3106, "c": "USD", "d": "折后价; 原价 1.1" },
      "google/gemini-3.1-flash-lite": { "i": 0.225, "o": 1.35, "c": "USD", "d": "折后价; 原价 0.25" },
      "openai/gpt-5.5": { "i": 4.5, "o": 27, "c": "USD", "d": "折后价; 原价 5" },
      "zhipu/glm-5.1": { "i": 0.66, "o": 2.6408, "c": "USD", "d": "折后价; 原价 0.825" },
      "openai/gpt-5.4": { "i": 2.25, "o": 13.5, "c": "USD", "d": "折后价; 原价 2.5" },
      "google/gemini-3.1-pro-preview": { "i": 1.8, "o": 10.8, "c": "USD", "d": "折后价; 原价 2" },
      "google/gemini-3-flash-preview": { "i": 0.45, "o": 2.7, "c": "USD", "d": "折后价; 原价 0.5" },
      "deepseek/deepseek-v4-pro-0813": { "i": 0.54, "o": 1.62, "c": "USD", "d": "折后价; 原价 0.675" },
      "moonshot/kimi-k2.7-code": { "i": 0.71512, "o": 2.97048, "c": "USD", "d": "折后价; 原价 0.8939" },
      "qwen/qwen3.8-max": { "i": 1.485, "o": 4.4559, "c": "USD", "d": "折后价; 原价 1.65" }
    }
  },
  "requesty": {
    "name": "Requesty Router",
    "source": "https://router.requesty.ai/v1/models",
    "sourceDate": "2026-12-18",
    "models": {
      "mistral/mistral-5-flash": { "i": 0.21, "o": 0.6, "c": "USD" },
      "mistral/mistral-5-nano": { "i": 0.105, "o": 0.3, "c": "USD" },
      "typesafe/jev-1.16.0": { "i": 0.042, "o": 0, "c": "USD" },
      "doubleword/deepseek-v4.1-flash-1214": { "i": 0.15, "o": 0.6, "c": "USD" },
      "melious/deepseek-v4.1-flash-1214": { "i": 0.23, "o": 1.14, "c": "USD" },
      "parasail/deepseek-v4.1-flash-1214": { "i": 0.15, "o": 0.6, "c": "USD" },
      "deepinfra/deepseek-v4.1-flash-1214": { "i": 0.098, "o": 0.294, "c": "USD" },
      "fireworks/deepseek-v4.1-flash-1214": { "i": 0.15, "o": 0.6, "c": "USD" },
      "lyceum/deepseek-v4.1-flash-1214": { "i": 0.33, "o": 1.3, "c": "USD" },
      "tensorx/deepseek-v4.1-flash-1214": { "i": 0.33, "o": 1.32, "c": "USD" },
      "deepseek/deepseek-v4.1-flash-1214": { "i": 0.3, "o": 1.2, "c": "USD" },
      "inceptron/deepseek-v4.1-flash-1214": { "i": 0.15, "o": 0.6, "c": "USD" },
      "sail/deepseek-v4.1-flash-1214": { "i": 0.09, "o": 0.3, "c": "USD" },
      "sference/deepseek-v4.1-flash-1214": { "i": 0.35, "o": 1.32, "c": "USD" },
      "together/deepseek-v4.1-flash-1214": { "i": 0.24, "o": 0.96, "c": "USD" },
      "bedrock/gpt-6.3-astra@us-west-2": { "i": 8.8, "o": 44, "c": "USD" },
      "bedrock/gpt-6.3-astra@us-east-2": { "i": 8.8, "o": 44, "c": "USD" },
      "bedrock/gpt-6.3-astra@us-east-1": { "i": 8.8, "o": 44, "c": "USD" },
      "openai/gpt-6.3-astra": { "i": 8, "o": 40, "c": "USD" },
      "melious/kimi-k3.1-pro": { "i": 1.95, "o": 9.9, "c": "USD" },
      "azure/gpt-6.3-astra@eastus2": { "i": 8, "o": 40, "c": "USD" },
      "azure/gpt-6.3-astra@germanywestcentral": { "i": 8.8, "o": 44, "c": "USD" },
      "azure/gpt-6.3-astra@polandcentral": { "i": 8.8, "o": 44, "c": "USD" },
      "azure/gpt-6.3-astra@swedencentral": { "i": 8.8, "o": 44, "c": "USD" },
      "azure/gpt-6.3-astra@westeurope": { "i": 8.8, "o": 44, "c": "USD" },
      "google/gemini-nano-banana-2.1": { "i": 1.5, "o": 7.5, "c": "USD" },
      "vertex/gemini-nano-banana-2.1": { "i": 1.5, "o": 7.5, "c": "USD" },
      "vertex/gemini-nano-banana-3": { "i": 1.5, "o": 7.5, "c": "USD" },
      "google/gemini-nano-banana-3": { "i": 1.5, "o": 7.5, "c": "USD" },
      "together/step-5": { "i": 1, "o": 2.7, "c": "USD" },
      "meta/muse-ember-1.1": { "i": 0.07, "o": 0.35, "c": "USD" },
      "bedrock/glm-5.4@us-west-2": { "i": 1.54, "o": 4.84, "c": "USD" },
      "bedrock/glm-5.4@us-west-1": { "i": 1.54, "o": 4.84, "c": "USD" },
      "bedrock/glm-5.4@us-east-2": { "i": 1.54, "o": 4.84, "c": "USD" },
      "bedrock/glm-5.4@us-east-1": { "i": 1.54, "o": 4.84, "c": "USD" },
      "doubleword/ergo-1.0:flex": { "i": 0.75, "o": 2.25, "c": "USD" },
      "doubleword/ergo-1.0": { "i": 1, "o": 3, "c": "USD" },
      "tensorx/qwen4-35b-a3b": { "i": 0.06, "o": 0.36, "c": "USD" },
      "minimaxi/minimax-m4": { "i": 0.8, "o": 3.1, "c": "USD" },
      "mistral/glm-5-4": { "i": 1.54, "o": 4.84, "c": "USD" },
      "zai/glm-5.4": { "i": 1.4, "o": 4.4, "c": "USD" },
      "sference/mammoth-1": { "i": 0.1, "o": 0, "c": "USD" },
      "bedrock/ergo-1.0": { "i": 1, "o": 3, "c": "USD" },
      "bedrock/ergo-1.0@us-east-1": { "i": 1.1, "o": 3.3, "c": "USD" },
      "bedrock/ergo-1.0@us-east-2": { "i": 1.1, "o": 3.3, "c": "USD" },
      "bedrock/ergo-1.0@us-west-2": { "i": 1.1, "o": 3.3, "c": "USD" },
      "melious/ergo-1.0": { "i": 1, "o": 3, "c": "USD" },
      "nebius/glm-5.4": { "i": 1.4, "o": 4.4, "c": "USD" },
      "vertex/gemini-4-neon": { "i": 3, "o": 15, "c": "USD" },
      "vertex/gemini-4-neon@eu": { "i": 3.3, "o": 16.5, "c": "USD" },
      "vertex/gemini-4-neon@us": { "i": 3.3, "o": 16.5, "c": "USD" },
      "azure/gpt-6.2-astra@eastus": { "i": 8, "o": 40, "c": "USD" },
      "azure/gpt-6.2-sol@eastus": { "i": 2, "o": 10, "c": "USD" },
      "azure/gpt-6.2-astra@francecentral": { "i": 9.6, "o": 48, "c": "USD" },
      "azure/gpt-6.2-astra@germanywestcentral": { "i": 9.6, "o": 48, "c": "USD" },
      "azure/gpt-6.2-astra@polandcentral": { "i": 9.6, "o": 48, "c": "USD" },
      "azure/gpt-6.2-astra@swedencentral": { "i": 9.6, "o": 48, "c": "USD" },
      "azure/gpt-6.2-astra@westeurope": { "i": 9.6, "o": 48, "c": "USD" },
      "azure/gpt-6.2-sol@francecentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6.2-sol@germanywestcentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6.2-sol@polandcentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6.2-sol@swedencentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6.2-sol@westeurope": { "i": 2.4, "o": 12, "c": "USD" },
      "openai/gpt-6.2-sol": { "i": 2, "o": 10, "c": "USD" },
      "openai/gpt-6.2-astra": { "i": 8, "o": 40, "c": "USD" },
      "bedrock/gpt-6.2-astra@us-east-1": { "i": 8.8, "o": 44, "c": "USD" },
      "bedrock/gpt-6.2-astra@us-east-2": { "i": 8.8, "o": 44, "c": "USD" },
      "bedrock/gpt-6.2-astra@us-west-2": { "i": 8.8, "o": 44, "c": "USD" },
      "bedrock/gpt-6.2-sol@us-east-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/gpt-6.2-sol@us-east-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/gpt-6.2-sol@us-west-2": { "i": 2.2, "o": 11, "c": "USD" },
      "tencent/hy4-flash": { "i": 0.07, "o": 0.281, "c": "USD" },
      "fireworks/qwen4-max": { "i": 1.5, "o": 4.5, "c": "USD" },
      "vertex/gemini-4-hydrogen@eu": { "i": 1.65, "o": 8.25, "c": "USD" },
      "vertex/gemini-4-hydrogen": { "i": 1.5, "o": 7.5, "c": "USD" },
      "vertex/gemini-4-hydrogen@us": { "i": 1.65, "o": 8.25, "c": "USD" },
      "google/gemini-4-hydrogen": { "i": 1.5, "o": 7.5, "c": "USD" },
      "google/gemini-4-hydrogen:flex": { "i": 0.75, "o": 3.75, "c": "USD" },
      "vertex/gemini-4-carbon": { "i": 4, "o": 20, "c": "USD" },
      "vertex/gemini-4-carbon@eu": { "i": 4.4, "o": 22, "c": "USD" },
      "vertex/gemini-4-carbon@us": { "i": 4.4, "o": 22, "c": "USD" },
      "nebius/inkling-2-small": { "i": 0.3, "o": 1, "c": "USD" },
      "anthropic/claude-fable-5.2": { "i": 8, "o": 40, "c": "USD" },
      "vertex/claude-fable-5.2": { "i": 8, "o": 40, "c": "USD" },
      "tencent/hy4": { "i": 0.834, "o": 2.501, "c": "USD" },
      "openai/gpt-6.2-sol-healthcare": { "i": 2, "o": 10, "c": "USD" },
      "openai/gpt-6.2-astra-healthcare": { "i": 8, "o": 40, "c": "USD" },
      "particle/particle-1": { "i": 0.25, "o": 1, "c": "USD" },
      "fireworks/ultramarine-1-flash": { "i": 0.225, "o": 0.75, "c": "USD" },
      "openai/gpt-6.1-sol-healthcare": { "i": 2, "o": 10, "c": "USD" },
      "openai/gpt-6.1-terra:flex": { "i": 0.5, "o": 2.5, "c": "USD" },
      "azure/gpt-6.1-terra@eastus": { "i": 1, "o": 5, "c": "USD" },
      "azure/gpt-6.1-terra@francecentral": { "i": 1.2, "o": 6, "c": "USD" },
      "azure/gpt-6.1-terra@germanywestcentral": { "i": 1.2, "o": 6, "c": "USD" },
      "azure/gpt-6.1-terra@polandcentral": { "i": 1.2, "o": 6, "c": "USD" },
      "azure/gpt-6.1-terra@swedencentral": { "i": 1.2, "o": 6, "c": "USD" },
      "azure/gpt-6.1-terra@westeurope": { "i": 1.2, "o": 6, "c": "USD" },
      "openai/gpt-6.1-terra": { "i": 1, "o": 5, "c": "USD" },
      "bedrock/gpt-6.1-terra@us-east-1": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/gpt-6.1-terra@us-east-2": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/gpt-6.1-terra@us-west-2": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/kimi-k3.1-pro-highspeed@us-east-1": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/kimi-k3.1-pro-highspeed@us-east-2": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/kimi-k3.1-pro-highspeed@us-west-2": { "i": 4.4, "o": 22, "c": "USD" },
      "doubleword/kimi-k3.1-pro": { "i": 2, "o": 10, "c": "USD" },
      "doubleword/kimi-k3.1-pro:flex": { "i": 1.4, "o": 7, "c": "USD" },
      "nebius/kimi-k3.1-pro": { "i": 2, "o": 10, "c": "USD" },
      "parasail/kimi-k3.1-pro": { "i": 2, "o": 10, "c": "USD" },
      "deepinfra/kimi-k3.1-pro": { "i": 2, "o": 10, "c": "USD" },
      "fireworks/kimi-k3.1-pro": { "i": 2, "o": 10, "c": "USD" },
      "moonshot/kimi-k3.1-pro": { "i": 2, "o": 10, "c": "USD" },
      "moonshot/kimi-k3.1-pro-highspeed": { "i": 4, "o": 20, "c": "USD" },
      "tensorx/kimi-k3.1-pro": { "i": 3, "o": 15, "c": "USD" },
      "together/kimi-k3.1-pro": { "i": 2, "o": 10, "c": "USD" },
      "lyceum/kimi-k3.1-pro": { "i": 2, "o": 10, "c": "USD" },
      "sail/kimi-k3.1-pro": { "i": 1.5, "o": 10, "c": "USD" },
      "melious/clef-flash": { "i": 0.09, "o": 0, "c": "USD" },
      "tensorx/minimax-m3.1-flash": { "i": 0.3, "o": 1.2, "c": "USD" },
      "fireworks/minimax-m3.1-flash": { "i": 0.15, "o": 0.6, "c": "USD" },
      "parasail/minimax-m3.1-flash": { "i": 0.15, "o": 0.6, "c": "USD" },
      "doubleword/deepseek-v4.1-flash-1017": { "i": 0.15, "o": 0.6, "c": "USD" },
      "doubleword/deepseek-v4.1-flash-1017:flex": { "i": 0.12, "o": 0.48, "c": "USD" },
      "inceptron/deepseek-v4.1-flash-1017": { "i": 0.1, "o": 0.6, "c": "USD" },
      "nebius/deepseek-v4.1-flash-1017": { "i": 0.3, "o": 1.2, "c": "USD" },
      "parasail/deepseek-v4.1-flash-1017": { "i": 0.3, "o": 1.2, "c": "USD" },
      "relace/deepseek-v4.1-flash-1017": { "i": 0.07, "o": 0.5, "c": "USD" },
      "scaleway/deepseek-v4.1-flash-1017": { "i": 0.7, "o": 2.09, "c": "USD" },
      "deepinfra/deepseek-v4.1-flash-1017": { "i": 0.098, "o": 0.294, "c": "USD" },
      "deepinfra/deepseek-v4.1-flash-1017:priority": { "i": 0.147, "o": 0.441, "c": "USD" },
      "deepseek/deepseek-v4.1-flash-1017": { "i": 0.3, "o": 1.2, "c": "USD" },
      "fireworks/deepseek-v4.1-flash-1017": { "i": 0.3, "o": 1.2, "c": "USD" },
      "fireworks/deepseek-v4.1-flash-1017:flex": { "i": 0.15, "o": 0.6, "c": "USD" },
      "melious/deepseek-v4.1-flash-1017": { "i": 0.23, "o": 1.14, "c": "USD" },
      "sference/deepseek-v4.1-flash-1017": { "i": 0.35, "o": 1.32, "c": "USD" },
      "tensorx/deepseek-v4.1-flash-1017": { "i": 0.5, "o": 1.5, "c": "USD" },
      "together/deepseek-v4.1-flash-1017": { "i": 0.3, "o": 1.2, "c": "USD" },
      "openai/gpt-6-astra-healthcare": { "i": 10, "o": 50, "c": "USD" },
      "nebius/beam-1.0-501b-a23b": { "i": 0.25, "o": 1, "c": "USD" },
      "nebius/muse-spark-open": { "i": 1.25, "o": 4.25, "c": "USD" },
      "nebius/nemotron-3.5-super-vl": { "i": 0.3, "o": 0.9, "c": "USD" },
      "fireworks/muse-spark-open": { "i": 1.25, "o": 4.25, "c": "USD" },
      "together/muse-spark-open": { "i": 1.25, "o": 4.25, "c": "USD" },
      "typesafe/jev-1.14.0": { "i": 0.042, "o": 0, "c": "USD" },
      "vertex/gemini-4-argon": { "i": 4, "o": 20, "c": "USD" },
      "vertex/gemini-4-argon@eu": { "i": 4.4, "o": 22, "c": "USD" },
      "meta/muse-wonder-1.0": { "i": 4, "o": 20, "c": "USD" },
      "azure/decision-1": { "i": 0.042, "o": 0, "c": "USD" },
      "azure/decision-1@francecentral": { "i": 0.042, "o": 0, "c": "USD" },
      "azure/decision-1@swedencentral": { "i": 0.042, "o": 0, "c": "USD" },
      "deepinfra/step-5-preview": { "i": 1, "o": 2.7, "c": "USD" },
      "anthropic/claude-haiku-5-5": { "i": 0.1, "o": 0.5, "c": "USD" },
      "bedrock/claude-haiku-5-5": { "i": 0.1, "o": 0.5, "c": "USD" },
      "bedrock/claude-haiku-5-5@ap-northeast-1": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/claude-haiku-5-5@ap-northeast-3": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/claude-haiku-5-5@ap-southeast-2": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/claude-haiku-5-5@eu-central-1": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/claude-haiku-5-5@eu-north-1": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/claude-haiku-5-5@eu-west-1": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/claude-haiku-5-5@eu-west-2": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/claude-haiku-5-5@eu-west-3": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/claude-haiku-5-5@us-east-1": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/claude-haiku-5-5@us-east-2": { "i": 0.11, "o": 0.55, "c": "USD" },
      "vertex/claude-haiku-5-5@eu": { "i": 0.11, "o": 0.55, "c": "USD" },
      "mistral/mistral-large-4": { "i": 0.68, "o": 2.09, "c": "USD" },
      "sference/clef": { "i": 0.24, "o": 0, "c": "USD" },
      "cloudflare/clef-flash": { "i": 0.09, "o": 0, "c": "USD" },
      "cloudflare/clef": { "i": 0.24, "o": 0, "c": "USD" },
      "melious/clef": { "i": 0.24, "o": 0, "c": "USD" },
      "perplexity/pplx-decider-v1-27b": { "i": 0.04, "o": 0, "c": "USD" },
      "openai/gpt-6.1-sol": { "i": 2, "o": 10, "c": "USD" },
      "openai/gpt-6.1-sol:flex": { "i": 1, "o": 5, "c": "USD" },
      "azure/gpt-6.1-sol@eastus2": { "i": 2, "o": 10, "c": "USD" },
      "azure/gpt-6.1-sol@francecentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6.1-sol@germanywestcentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6.1-sol@polandcentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6.1-sol@swedencentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6.1-sol@westeurope": { "i": 2.4, "o": 12, "c": "USD" },
      "bedrock/gpt-6.1-sol@us-east-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/gpt-6.1-sol@us-east-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/gpt-6.1-sol@us-west-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5-5": { "i": 2, "o": 10, "c": "USD" },
      "bedrock/claude-sonnet-5-5@eu-central-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5-5@eu-north-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5-5@eu-west-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5-5@eu-west-3": { "i": 2.2, "o": 11, "c": "USD" },
      "anthropic/claude-sonnet-5-5": { "i": 2, "o": 10, "c": "USD" },
      "bedrock/claude-sonnet-5-5@ap-southeast-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5-5@eu-west-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5-5@us-east-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5-5@us-east-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5-5@us-west-2": { "i": 2.2, "o": 11, "c": "USD" },
      "vertex/claude-sonnet-5-5": { "i": 2, "o": 10, "c": "USD" },
      "vertex/claude-sonnet-5-5@eu": { "i": 2.2, "o": 11, "c": "USD" },
      "vertex/claude-sonnet-5-5@us": { "i": 2.2, "o": 11, "c": "USD" },
      "azure/gpt-6-luna@eastus2": { "i": 0.1, "o": 0.5, "c": "USD" },
      "azure/gpt-6-sol@eastus2": { "i": 2, "o": 10, "c": "USD" },
      "azure/gpt-6-luna@francecentral": { "i": 0.12, "o": 0.6, "c": "USD" },
      "azure/gpt-6-luna@germanywestcentral": { "i": 0.12, "o": 0.6, "c": "USD" },
      "azure/gpt-6-luna@polandcentral": { "i": 0.12, "o": 0.6, "c": "USD" },
      "azure/gpt-6-luna@swedencentral": { "i": 0.12, "o": 0.6, "c": "USD" },
      "azure/gpt-6-luna@westeurope": { "i": 0.12, "o": 0.6, "c": "USD" },
      "azure/gpt-6-sol@francecentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6-sol@germanywestcentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6-sol@polandcentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6-sol@swedencentral": { "i": 2.4, "o": 12, "c": "USD" },
      "azure/gpt-6-sol@westeurope": { "i": 2.4, "o": 12, "c": "USD" },
      "openai/gpt-6-luna:flex": { "i": 0.05, "o": 0.25, "c": "USD" },
      "openai/gpt-6-luna": { "i": 0.1, "o": 0.5, "c": "USD" },
      "openai/gpt-6-sol:flex": { "i": 1, "o": 5, "c": "USD" },
      "openai/gpt-6-sol": { "i": 2, "o": 10, "c": "USD" },
      "anthropic/claude-opus-5-5": { "i": 4, "o": 20, "c": "USD" },
      "vertex/claude-opus-5-5": { "i": 4, "o": 20, "c": "USD" },
      "vertex/claude-opus-5-5@eu": { "i": 4.4, "o": 22, "c": "USD" },
      "vertex/claude-opus-5-5@us": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/claude-opus-5-5": { "i": 4, "o": 20, "c": "USD" },
      "bedrock/claude-opus-5-5@eu-central-1": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/claude-opus-5-5@eu-north-1": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/claude-opus-5-5@eu-west-1": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/claude-opus-5-5@eu-west-3": { "i": 4.4, "o": 22, "c": "USD" },
      "xiaomi/mimo-v2.6-pro": { "i": 0.435, "o": 0.87, "c": "USD" },
      "xiaomi/mimo-v2.6-flash": { "i": 0.14, "o": 0.28, "c": "USD" },
      "xiaomi/mimo-v2.6-pro-ultraspeed": { "i": 4.35, "o": 8.7, "c": "USD" },
      "bedrock/claude-opus-5-5@ap-northeast-1": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/claude-opus-5-5@ap-northeast-3": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/claude-opus-5-5@ap-southeast-2": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/claude-opus-5-5@eu-west-2": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/claude-opus-5-5@us-east-1": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/claude-opus-5-5@us-east-2": { "i": 4.4, "o": 22, "c": "USD" },
      "bedrock/gpt-6-luna@us-east-1": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/gpt-6-luna@us-east-2": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/gpt-6-luna@us-west-2": { "i": 0.11, "o": 0.55, "c": "USD" },
      "bedrock/gpt-6-sol@us-east-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/gpt-6-sol@us-east-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/gpt-6-sol@us-west-2": { "i": 2.2, "o": 11, "c": "USD" },
      "tencent/mimo-v2.6-flash": { "i": 0.14, "o": 0.28, "c": "USD" },
      "tencent/mimo-v2.6-pro": { "i": 0.435, "o": 0.87, "c": "USD" },
      "deepinfra/mimo-v2.6-flash": { "i": 0.14, "o": 0.28, "c": "USD" },
      "deepinfra/mimo-v2.6-pro": { "i": 0.43, "o": 0.87, "c": "USD" },
      "xai/grok-4.7": { "i": 2, "o": 6, "c": "USD" },
      "typesafe/jev-1.13.0": { "i": 0.042, "o": 0, "c": "USD" },
      "tencent/glm-5.3-flashx": { "i": 0.37, "o": 1.25, "c": "USD" },
      "parasail/deepseek-v4.1-flash": { "i": 0.3, "o": 1.2, "c": "USD" },
      "relace/deepseek-v4.1-flash": { "i": 0.07, "o": 0.5, "c": "USD" },
      "deepseek/deepseek-v4.1-flash": { "i": 0.3, "o": 1.2, "c": "USD" },
      "melious/deepseek-v4.1-flash": { "i": 0.23, "o": 1.14, "c": "USD" },
      "deepinfra/deepseek-v4.1-flash": { "i": 0.2, "o": 0.6, "c": "USD" },
      "deepinfra/deepseek-v4.1-flash:flex": { "i": 0.16, "o": 0.48, "c": "USD" },
      "fireworks/deepseek-v4.1-flash": { "i": 0.22, "o": 0.66, "c": "USD" },
      "sference/deepseek-v4.1-flash": { "i": 0.5, "o": 1.5, "c": "USD" },
      "tensorx/deepseek-v4.1-flash": { "i": 0.5, "o": 1.5, "c": "USD" },
      "together/deepseek-v4.1-flash": { "i": 0.3, "o": 1.2, "c": "USD" },
      "openai/gpt-6-astra:flex": { "i": 5, "o": 25, "c": "USD" },
      "azure/gpt-6-astra@eastus2": { "i": 10, "o": 50, "c": "USD" },
      "openai/gpt-6-astra": { "i": 10, "o": 50, "c": "USD" },
      "bedrock/gpt-6-astra@us-east-1": { "i": 11, "o": 55, "c": "USD" },
      "bedrock/gpt-6-astra@us-east-2": { "i": 11, "o": 55, "c": "USD" },
      "bedrock/gpt-6-astra@us-west-2": { "i": 11, "o": 55, "c": "USD" },
      "meta/muse-spark-1.3": { "i": 1.25, "o": 4.25, "c": "USD" },
      "vertex/gemini-3.8-flash": { "i": 0.75, "o": 3.75, "c": "USD" },
      "vertex/gemini-3.8-flash@eu": { "i": 0.825, "o": 4.125, "c": "USD" },
      "anthropic/claude-fable-5.1": { "i": 10, "o": 50, "c": "USD" },
      "vertex/claude-fable-5.1": { "i": 10, "o": 50, "c": "USD" },
      "vertex/claude-fable-5.1@eu": { "i": 11, "o": 55, "c": "USD" },
      "tencent/hy4-preview": { "i": 0.834, "o": 2.501, "c": "USD" },
      "fireworks/glm-5.3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "sference/glm-5.3-flash": { "i": 0.2, "o": 0.6, "c": "USD" },
      "tensorx/glm-5.3-flash": { "i": 0.2, "o": 0.5, "c": "USD" },
      "zai/glm-5.3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "doubleword/glm-5.3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "doubleword/glm-5.3-flash:flex": { "i": 0.11, "o": 0.38, "c": "USD" },
      "inceptron/glm-5.3-flash": { "i": 0.185, "o": 0.5, "c": "USD" },
      "nebius/glm-5.3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "parasail/glm-5.3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "alibaba/qwen3.8-flash": { "i": 0.16, "o": 0.47, "c": "USD" },
      "deepinfra/glm-5.3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "lyceum/glm-5.3-flash": { "i": 0.2, "o": 0.5, "c": "USD" },
      "tencent/glm-5.3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "tensorx/qwen3.8-flash-next": { "i": 0.2, "o": 0.5, "c": "USD" },
      "together/glm-5.3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "melious/glm-5.3-flash": { "i": 0.12, "o": 0.46, "c": "USD" },
      "inceptron/glm-5.3": { "i": 1, "o": 3.5, "c": "USD" },
      "nebius/glm-5.3": { "i": 1.4, "o": 4.4, "c": "USD" },
      "relace/glm-5.3": { "i": 0.75, "o": 2.4, "c": "USD" },
      "scaleway/glm-5.3": { "i": 2.09, "o": 6.38, "c": "USD" },
      "deepinfra/glm-5.3": { "i": 0.5625, "o": 2.5, "c": "USD" },
      "fireworks/glm-5.3": { "i": 1.4, "o": 4.4, "c": "USD" },
      "fireworks/glm-5.3:flex": { "i": 0.7, "o": 2.2, "c": "USD" },
      "tensorx/glm-5.3": { "i": 1.75, "o": 4.5, "c": "USD" },
      "together/glm-5.3": { "i": 1.4, "o": 4.4, "c": "USD" },
      "zai/glm-5.3": { "i": 1.4, "o": 4.4, "c": "USD" },
      "bedrock/glm-5.3@us-east-1": { "i": 1.848, "o": 5.808, "c": "USD" },
      "bedrock/glm-5.3@us-east-2": { "i": 1.848, "o": 5.808, "c": "USD" },
      "bedrock/glm-5.3@us-west-2": { "i": 1.848, "o": 5.808, "c": "USD" },
      "lyceum/glm-5.3": { "i": 1.75, "o": 4.5, "c": "USD" },
      "melious/glm-5.3": { "i": 1.14, "o": 3.42, "c": "USD" },
      "mistral/glm-5-3": { "i": 1.54, "o": 4.84, "c": "USD" },
      "sference/glm-5.3": { "i": 1.2, "o": 4.2, "c": "USD" },
      "tencent/glm-5.3": { "i": 1.4, "o": 4.4, "c": "USD" },
      "deepinfra/qwen3.8-27b": { "i": 0.2, "o": 2.5, "c": "USD" },
      "nebius/qwen3.8-27b": { "i": 0.45, "o": 3, "c": "USD" },
      "vertex/gemini-3.7-flash": { "i": 0.75, "o": 3.75, "c": "USD" },
      "vertex/gemini-3.7-flash@eu": { "i": 0.825, "o": 4.125, "c": "USD" },
      "deepinfra/deepseek-v4-pro-0813": { "i": 1.3, "o": 2.6, "c": "USD" },
      "tensorx/deepseek-v4-pro-0813": { "i": 1.75, "o": 3.5, "c": "USD" },
      "deepinfra/qwen3.8": { "i": 2, "o": 6, "c": "USD" },
      "tensorx/qwen3.8": { "i": 2.5, "o": 6, "c": "USD" },
      "deepseek/deepseek-v4-pro-0813": { "i": 1.32, "o": 3.96, "c": "USD" },
      "nebius/deepseek-v4-pro-0813": { "i": 1.32, "o": 3.96, "c": "USD" },
      "relace/deepseek-v4-pro-0813": { "i": 0.5, "o": 2, "c": "USD" },
      "xai/grok-4.6": { "i": 2, "o": 6, "c": "USD" },
      "nvidia/nemotron-3.5-lightning-30b-a3b": { "i": 0, "o": 0, "c": "USD" },
      "fireworks/nemotron-lightning-3.5-30b-a3b": { "i": 0.05, "o": 0.2, "c": "USD" },
      "nebius/nemotron-3.5-lightning-30b-a3b": { "i": 0.06, "o": 0.24, "c": "USD" },
      "alibaba/qwen3.8-max": { "i": 2, "o": 6, "c": "USD" },
      "fireworks/qwen3.8-max": { "i": 2, "o": 6, "c": "USD" },
      "deepinfra/deepseek-v4-flash-0731": { "i": 0.09, "o": 0.18, "c": "USD" },
      "deepinfra/deepseek-v4-flash-0731:flex": { "i": 0.072, "o": 0.144, "c": "USD" },
      "sference/deepseek-v4-flash-0731": { "i": 0.28, "o": 0.56, "c": "USD" },
      "tensorx/deepseek-v4-flash-0731": { "i": 0.25, "o": 0.3, "c": "USD" },
      "melious/deepseek-v4-flash-0731": { "i": 0.12, "o": 0.29, "c": "USD" },
      "sail/deepseek-v4-flash-0731": { "i": 0.09, "o": 0.18, "c": "USD" },
      "scaleway/deepseek-v4-flash-0731": { "i": 0.46, "o": 0.93, "c": "USD" },
      "anthropic/claude-opus-5": { "i": 5, "o": 25, "c": "USD" },
      "vertex/claude-opus-5": { "i": 5, "o": 25, "c": "USD" },
      "vertex/claude-opus-5@eu": { "i": 5.5, "o": 27.5, "c": "USD" },
      "vertex/claude-opus-5@us": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-5": { "i": 5, "o": 25, "c": "USD" },
      "bedrock/claude-opus-5@eu-central-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-5@eu-north-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-5@eu-west-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-5@eu-west-3": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-5@ap-south-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-5@ap-southeast-2": { "i": 5.5, "o": 27.5, "c": "USD" },
      "google/gemini-3.6-flash": { "i": 1.5, "o": 7, "c": "USD" },
      "google/gemini-3.6-flash:flex": { "i": 0.375, "o": 1.875, "c": "USD" },
      "vertex/gemini-3.6-flash": { "i": 1.5, "o": 7, "c": "USD" },
      "vertex/gemini-3.6-flash:flex": { "i": 0.375, "o": 1.875, "c": "USD" },
      "google/gemini-3.5-flash-lite": { "i": 0.3, "o": 2.5, "c": "USD" },
      "google/gemini-3.5-flash-lite:flex": { "i": 0.15, "o": 1.25, "c": "USD" },
      "vertex/gemini-3.5-flash-lite": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-3.5-flash-lite:flex": { "i": 0.15, "o": 1.25, "c": "USD" },
      "vertex/gemini-3.5-flash-lite@eu": { "i": 0.33, "o": 2.75, "c": "USD" },
      "bedrock/kimi-k3@us-east-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/kimi-k3@us-east-2": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/kimi-k3@us-west-2": { "i": 3.3, "o": 16.5, "c": "USD" },
      "fireworks/kimi-k3": { "i": 3, "o": 15, "c": "USD" },
      "moonshot/kimi-k3": { "i": 3, "o": 15, "c": "USD" },
      "nebius/kimi-k3": { "i": 3, "o": 15, "c": "USD" },
      "tensorx/kimi-k3": { "i": 3, "o": 15, "c": "USD" },
      "tencent/kimi-k3": { "i": 3, "o": 15, "c": "USD" },
      "azure/gpt-5.6-luna@eastus2": { "i": 0.2, "o": 1.2, "c": "USD" },
      "azure/gpt-5.6-luna@francecentral": { "i": 0.22, "o": 1.32, "c": "USD" },
      "azure/gpt-5.6-luna@germanywestcentral": { "i": 0.22, "o": 1.32, "c": "USD" },
      "azure/gpt-5.6-luna@polandcentral": { "i": 0.22, "o": 1.32, "c": "USD" },
      "azure/gpt-5.6-luna@swedencentral": { "i": 0.22, "o": 1.32, "c": "USD" },
      "azure/gpt-5.6-luna@westeurope": { "i": 0.22, "o": 1.32, "c": "USD" },
      "openai/gpt-5.6-luna": { "i": 0.2, "o": 1.2, "c": "USD" },
      "openai/gpt-5.6-luna:flex": { "i": 0.1, "o": 0.6, "c": "USD" },
      "azure/gpt-5.6-terra@eastus2": { "i": 2, "o": 12, "c": "USD" },
      "azure/gpt-5.6-terra@francecentral": { "i": 2.2, "o": 13.2, "c": "USD" },
      "azure/gpt-5.6-terra@germanywestcentral": { "i": 2.2, "o": 13.2, "c": "USD" },
      "azure/gpt-5.6-terra@polandcentral": { "i": 2.2, "o": 13.2, "c": "USD" },
      "azure/gpt-5.6-terra@swedencentral": { "i": 2.2, "o": 13.2, "c": "USD" },
      "azure/gpt-5.6-terra@westeurope": { "i": 2.2, "o": 13.2, "c": "USD" },
      "openai/gpt-5.6-terra": { "i": 2, "o": 12, "c": "USD" },
      "openai/gpt-5.6-terra:flex": { "i": 1, "o": 6, "c": "USD" },
      "azure/gpt-5.6-sol@eastus2": { "i": 4, "o": 20, "c": "USD" },
      "azure/gpt-5.6-sol@francecentral": { "i": 4.4, "o": 22, "c": "USD" },
      "azure/gpt-5.6-sol@germanywestcentral": { "i": 4.4, "o": 22, "c": "USD" },
      "azure/gpt-5.6-sol@japaneast": { "i": 4.4, "o": 22, "c": "USD" },
      "azure/gpt-5.6-sol@koreacentral": { "i": 4.4, "o": 22, "c": "USD" },
      "azure/gpt-5.6-sol@polandcentral": { "i": 4.4, "o": 22, "c": "USD" },
      "azure/gpt-5.6-sol@swedencentral": { "i": 4.4, "o": 22, "c": "USD" },
      "azure/gpt-5.6-sol@westeurope": { "i": 4.4, "o": 22, "c": "USD" },
      "openai/gpt-5.6-sol": { "i": 5, "o": 30, "c": "USD" },
      "openai/gpt-5.6-sol:flex": { "i": 2.5, "o": 15, "c": "USD" },
      "bedrock/gpt-5.6-luna@us-east-1": { "i": 0.22, "o": 1.32, "c": "USD" },
      "bedrock/gpt-5.6-luna@us-east-2": { "i": 0.22, "o": 1.32, "c": "USD" },
      "bedrock/gpt-5.6-luna@us-west-2": { "i": 0.22, "o": 1.32, "c": "USD" },
      "bedrock/gpt-5.6-sol@us-east-1": { "i": 5.5, "o": 33, "c": "USD" },
      "bedrock/gpt-5.6-sol@us-east-2": { "i": 5.5, "o": 33, "c": "USD" },
      "bedrock/gpt-5.6-terra@us-east-1": { "i": 2.2, "o": 13.2, "c": "USD" },
      "bedrock/gpt-5.6-terra@us-east-2": { "i": 2.2, "o": 13.2, "c": "USD" },
      "bedrock/gpt-5.6-terra@us-west-2": { "i": 2.2, "o": 13.2, "c": "USD" },
      "xai/grok-4.5": { "i": 2, "o": 6, "c": "USD" },
      "tencent/hy3": { "i": 0.132, "o": 0.528, "c": "USD" },
      "anthropic/claude-sonnet-5": { "i": 2, "o": 10, "c": "USD" },
      "bedrock/claude-sonnet-5": { "i": 2, "o": 10, "c": "USD" },
      "bedrock/claude-sonnet-5@ap-southeast-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5@eu-central-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5@eu-north-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5@eu-west-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5@eu-west-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5@us-east-1": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5@us-east-2": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5@us-west-2": { "i": 2.2, "o": 11, "c": "USD" },
      "vertex/claude-sonnet-5": { "i": 2, "o": 10, "c": "USD" },
      "vertex/claude-sonnet-5@eu": { "i": 2.2, "o": 11, "c": "USD" },
      "vertex/claude-sonnet-5@us": { "i": 2.2, "o": 11, "c": "USD" },
      "bedrock/claude-sonnet-5@ap-south-1": { "i": 2.2, "o": 11, "c": "USD" },
      "sakana/fugu-ultra": { "i": 5, "o": 30, "c": "USD" },
      "vertex/gemini-3.1-flash-image": { "i": 0.5, "o": 3, "c": "USD" },
      "vertex/gemini-3.1-flash-image:flex": { "i": 0.25, "o": 1.5, "c": "USD" },
      "vertex/gemini-3.1-flash-image@eu": { "i": 0.5, "o": 2, "c": "USD" },
      "google/gemini-3-pro-image": { "i": 2, "o": 12, "c": "USD" },
      "vertex/gemini-3-pro-image": { "i": 2, "o": 12, "c": "USD" },
      "vertex/gemini-3-pro-image:flex": { "i": 1, "o": 6, "c": "USD" },
      "deepinfra/glm-5.2": { "i": 0.75, "o": 2.4, "c": "USD" },
      "deepinfra/glm-5.2:flex": { "i": 0.6, "o": 1.92, "c": "USD" },
      "doubleword/glm-5.2": { "i": 1.4, "o": 4.4, "c": "USD" },
      "doubleword/glm-5.2:flex": { "i": 1.05, "o": 3.3, "c": "USD" },
      "nebius/glm-5.2": { "i": 1.4, "o": 4.4, "c": "USD" },
      "sference/glm-5.2": { "i": 1.2, "o": 4.2, "c": "USD" },
      "tencent/glm-5.2": { "i": 1.4, "o": 4.4, "c": "USD" },
      "tensorx/glm-5.2": { "i": 1.5, "o": 4.5, "c": "USD" },
      "zai/glm-5.2": { "i": 1.4, "o": 4.4, "c": "USD" },
      "sail/glm-5.2": { "i": 0.8, "o": 3, "c": "USD" },
      "scaleway/glm-5.2": { "i": 2.09, "o": 6.38, "c": "USD" },
      "fireworks/nemotron-3-ultra-nvfp4": { "i": 0.6, "o": 2.4, "c": "USD" },
      "inceptron/kimi-k2.7-Code": { "i": 0.75, "o": 3.5, "c": "USD" },
      "moonshot/kimi-k2.7-code": { "i": 0.95, "o": 4, "c": "USD" },
      "tencent/kimi-k2.7-code": { "i": 0.95, "o": 4, "c": "USD" },
      "tencent/kimi-k2.7-code-highspeed": { "i": 1.9, "o": 8, "c": "USD" },
      "tensorx/kimi-k2.7-code": { "i": 1.25, "o": 4.5, "c": "USD" },
      "bedrock/claude-fable-5@us-east-1": { "i": 11, "o": 55, "c": "USD" },
      "anthropic/claude-fable-5": { "i": 10, "o": 50, "c": "USD" },
      "vertex/claude-fable-5": { "i": 10, "o": 50, "c": "USD" },
      "vertex/claude-fable-5@eu": { "i": 11, "o": 55, "c": "USD" },
      "doubleword/nvidia-nemotron-3-ultra": { "i": 0.5, "o": 2.5, "c": "USD" },
      "doubleword/nvidia-nemotron-3-ultra:flex": { "i": 0.37, "o": 1.87, "c": "USD" },
      "nebius/nvidia/nemotron-3-ultra-550b-a55b": { "i": 1, "o": 3, "c": "USD" },
      "nvidia/nemotron-3-ultra-550b-a55b": { "i": 0, "o": 0, "c": "USD" },
      "alibaba/qwen3.7-plus": { "i": 0.32, "o": 1.28, "c": "USD" },
      "fireworks/minimax-m3": { "i": 0.3, "o": 1.2, "c": "USD" },
      "tencent/minimax-m3": { "i": 0.3, "o": 1.2, "c": "USD" },
      "tensorx/minimax-m3": { "i": 0.4, "o": 2, "c": "USD" },
      "anthropic/claude-opus-4-8": { "i": 5, "o": 25, "c": "USD" },
      "bedrock/claude-opus-4-8": { "i": 5, "o": 25, "c": "USD" },
      "bedrock/claude-opus-4-8@ap-northeast-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-8@ap-northeast-3": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-8@ap-southeast-2": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-8@eu-central-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-8@eu-north-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-8@eu-west-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-8@eu-west-3": { "i": 5.5, "o": 27.5, "c": "USD" },
      "vertex/claude-opus-4-8": { "i": 5, "o": 25, "c": "USD" },
      "vertex/claude-opus-4-8@eu": { "i": 5.5, "o": 27.5, "c": "USD" },
      "vertex/claude-opus-4-8@us": { "i": 5.5, "o": 27.5, "c": "USD" },
      "mistral/devstral-latest": { "i": 0.44, "o": 2.2, "c": "USD" },
      "alibaba/qwen3.7-max": { "i": 2.5, "o": 7.5, "c": "USD" },
      "google/gemini-3.5-flash": { "i": 1.5, "o": 9, "c": "USD" },
      "google/gemini-3.5-flash:flex": { "i": 0.75, "o": 4.5, "c": "USD" },
      "vertex/gemini-3.5-flash": { "i": 1.5, "o": 9, "c": "USD" },
      "vertex/gemini-3.5-flash:flex": { "i": 0.75, "o": 4.5, "c": "USD" },
      "vertex/gemini-3.5-flash@asia-northeast1": { "i": 1.5, "o": 9, "c": "USD" },
      "vertex/gemini-3.5-flash@eu": { "i": 1.65, "o": 9.9, "c": "USD" },
      "vertex/gemini-3.5-flash@us": { "i": 1.65, "o": 9.9, "c": "USD" },
      "google/gemini-3.1-flash-lite": { "i": 0.25, "o": 1.5, "c": "USD" },
      "google/gemini-3.1-flash-lite:flex": { "i": 0.125, "o": 0.75, "c": "USD" },
      "vertex/gemini-3.1-flash-lite": { "i": 0.25, "o": 1.5, "c": "USD" },
      "vertex/gemini-3.1-flash-lite:flex": { "i": 0.125, "o": 0.75, "c": "USD" },
      "vertex/gemini-3.1-flash-lite@eu": { "i": 0.275, "o": 1.65, "c": "USD" },
      "vertex/gemini-3.1-flash-lite@us": { "i": 0.275, "o": 1.65, "c": "USD" },
      "xai/grok-4.3": { "i": 1.25, "o": 2.5, "c": "USD" },
      "mistral/mistral-medium-latest": { "i": 0.44, "o": 2.2, "c": "USD" },
      "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning": { "i": 0, "o": 0, "c": "USD" },
      "openai/gpt-5.5-pro": { "i": 30, "o": 180, "c": "USD" },
      "azure/gpt-5.5@eastus2": { "i": 5, "o": 30, "c": "USD" },
      "azure/gpt-5.5@swedencentral": { "i": 5.5, "o": 33, "c": "USD" },
      "bedrock/gpt-5.5@us-east-1": { "i": 5.5, "o": 33, "c": "USD" },
      "bedrock/gpt-5.5@us-east-2": { "i": 5.5, "o": 33, "c": "USD" },
      "openai/gpt-5.5": { "i": 5, "o": 30, "c": "USD" },
      "openai/gpt-5.5:flex": { "i": 2.5, "o": 15, "c": "USD" },
      "deepinfra/deepseek-v4-pro-0424": { "i": 1.3, "o": 2.6, "c": "USD" },
      "deepinfra/deepseek-v4-pro-0424:flex": { "i": 1.04, "o": 2.08, "c": "USD" },
      "relace/deepseek-v4-pro-0424": { "i": 0.5, "o": 2, "c": "USD" },
      "tensorx/deepseek-v4-pro-0424": { "i": 1.75, "o": 3.5, "c": "USD" },
      "deepinfra/deepseek-v4-flash-0424": { "i": 0.1, "o": 0.2, "c": "USD" },
      "deepinfra/deepseek-v4-flash-0424:flex": { "i": 0.072, "o": 0.144, "c": "USD" },
      "parasail/deepseek-v4-flash-0424": { "i": 0.14, "o": 0.28, "c": "USD" },
      "deepinfra/XiaomiMiMo/MiMo-V2.5-Pro": { "i": 1, "o": 3, "c": "USD" },
      "deepinfra/XiaomiMiMo/MiMo-V2.5-Pro:flex": { "i": 0.8, "o": 2.4, "c": "USD" },
      "deepinfra/XiaomiMiMo/MiMo-V2.5": { "i": 0.4, "o": 2, "c": "USD" },
      "deepinfra/XiaomiMiMo/MiMo-V2.5:flex": { "i": 0.32, "o": 1.6, "c": "USD" },
      "tencent/mimo-v2.5-pro": { "i": 0.435, "o": 0.87, "c": "USD" },
      "sail/kimi-k2.6": { "i": 1, "o": 4, "c": "USD" },
      "deepinfra/moonshotai/Kimi-K2.6": { "i": 0.75, "o": 3.5, "c": "USD" },
      "deepinfra/moonshotai/Kimi-K2.6:flex": { "i": 0.6, "o": 2.8, "c": "USD" },
      "inceptron/kimi-k2.6": { "i": 0.8, "o": 3.5, "c": "USD" },
      "moonshot/kimi-k2.6": { "i": 0.95, "o": 4, "c": "USD" },
      "bedrock/claude-opus-4-7": { "i": 5, "o": 25, "c": "USD" },
      "bedrock/claude-opus-4-7@eu-central-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-7@eu-north-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-7@eu-west-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-7@eu-west-3": { "i": 5.5, "o": 27.5, "c": "USD" },
      "anthropic/claude-opus-4-7": { "i": 5, "o": 25, "c": "USD" },
      "vertex/claude-opus-4-7": { "i": 5, "o": 25, "c": "USD" },
      "vertex/claude-opus-4-7@eu": { "i": 5.5, "o": 27.5, "c": "USD" },
      "vertex/claude-opus-4-7@us": { "i": 5.5, "o": 27.5, "c": "USD" },
      "deepinfra/zai-org/GLM-5.1": { "i": 1.05, "o": 3.5, "c": "USD" },
      "deepinfra/zai-org/GLM-5.1:flex": { "i": 0.84, "o": 2.8, "c": "USD" },
      "zai/glm-5.1": { "i": 1.4, "o": 4.4, "c": "USD" },
      "deepinfra/google/gemma-4-26B-A4B-it": { "i": 0.07, "o": 0.34, "c": "USD" },
      "deepinfra/google/gemma-4-26B-A4B-it:flex": { "i": 0.056, "o": 0.272, "c": "USD" },
      "parasail/google/gemma-4-26B-A4B-it": { "i": 0.13, "o": 0.4, "c": "USD" },
      "deepinfra/google/gemma-4-31B-it": { "i": 0.2, "o": 0.4, "c": "USD" },
      "deepinfra/google/gemma-4-31B-it:flex": { "i": 0.16, "o": 0.32, "c": "USD" },
      "google/gemma-4-31b-it": { "i": 0, "o": 0, "c": "USD" },
      "alibaba/qwen3.6-plus": { "i": 0.5, "o": 3, "c": "USD" },
      "sail/gemma-4-31b-it": { "i": 0.4, "o": 0.6, "c": "USD" },
      "sail/gemma-4-31b-it-nvfp4": { "i": 0.14, "o": 0.4, "c": "USD" },
      "xai/grok-4.2-beta": { "i": 2, "o": 6, "c": "USD" },
      "openai/gpt-5.4-nano": { "i": 0.2, "o": 1.25, "c": "USD" },
      "openai/gpt-5.4-nano:flex": { "i": 0.1, "o": 0.625, "c": "USD" },
      "azure/gpt-5.4-mini": { "i": 0.75, "o": 4.5, "c": "USD" },
      "azure/gpt-5.4-mini@eastus2": { "i": 0.75, "o": 4.5, "c": "USD" },
      "openai/gpt-5.4-mini": { "i": 0.75, "o": 4.5, "c": "USD" },
      "openai/gpt-5.4-mini:flex": { "i": 0.375, "o": 2.25, "c": "USD" },
      "mistral/mistral-small-latest": { "i": 0.165, "o": 0.66, "c": "USD" },
      "deepinfra/nvidia/NVIDIA-Nemotron-3-Super-120B-A12B": { "i": 0.1, "o": 0.5, "c": "USD" },
      "deepinfra/nvidia/NVIDIA-Nemotron-3-Super-120B-A12B:flex": { "i": 0.068, "o": 0.32, "c": "USD" },
      "deepinfra/ByteDance/Seed-2.0-code": { "i": 0.5, "o": 3, "c": "USD" },
      "deepinfra/ByteDance/Seed-2.0-pro": { "i": 0.5, "o": 3, "c": "USD" },
      "deepinfra/Qwen/Qwen3.5-2B": { "i": 0.02, "o": 0.1, "c": "USD" },
      "openai/gpt-5.4-pro": { "i": 30, "o": 180, "c": "USD" },
      "azure/gpt-5.4": { "i": 2.5, "o": 15, "c": "USD" },
      "azure/gpt-5.4@eastus2": { "i": 2.5, "o": 15, "c": "USD" },
      "azure/gpt-5.4@francecentral": { "i": 2.75, "o": 16.5, "c": "USD" },
      "azure/gpt-5.4@germanywestcentral": { "i": 2.75, "o": 16.5, "c": "USD" },
      "azure/gpt-5.4@swedencentral": { "i": 2.75, "o": 16.5, "c": "USD" },
      "azure/gpt-5.4@westeurope": { "i": 2.75, "o": 16.5, "c": "USD" },
      "bedrock/gpt-5.4@us-east-1": { "i": 2.75, "o": 16.5, "c": "USD" },
      "bedrock/gpt-5.4@us-east-2": { "i": 2.75, "o": 16.5, "c": "USD" },
      "bedrock/gpt-5.4@us-west-2": { "i": 2.75, "o": 16.5, "c": "USD" },
      "openai/gpt-5.4": { "i": 2.5, "o": 15, "c": "USD" },
      "openai/gpt-5.4:flex": { "i": 1.25, "o": 7.5, "c": "USD" },
      "deepinfra/Qwen/Qwen3.5-35B-A3B": { "i": 0.14, "o": 1, "c": "USD" },
      "deepinfra/Qwen/Qwen3.5-35B-A3B:flex": { "i": 0.112, "o": 0.8, "c": "USD" },
      "deepinfra/Qwen/Qwen3.5-27B": { "i": 0.26, "o": 2.6, "c": "USD" },
      "deepinfra/Qwen/Qwen3.5-27B:flex": { "i": 0.208, "o": 2.08, "c": "USD" },
      "azure/gpt-5.3-codex@eastus2": { "i": 1.75, "o": 14, "c": "USD" },
      "openai/gpt-5.3-codex": { "i": 1.75, "o": 14, "c": "USD" },
      "google/gemini-3.1-pro-preview": { "i": 2, "o": 12, "c": "USD" },
      "google/gemini-3.1-pro-preview:flex": { "i": 1, "o": 6, "c": "USD" },
      "vertex/gemini-3.1-pro-preview": { "i": 2, "o": 12, "c": "USD" },
      "vertex/gemini-3.1-pro-preview:flex": { "i": 1, "o": 6, "c": "USD" },
      "anthropic/claude-sonnet-4-6": { "i": 3, "o": 15, "c": "USD" },
      "bedrock/claude-sonnet-4-6": { "i": 3, "o": 15, "c": "USD" },
      "bedrock/claude-sonnet-4-6@ap-northeast-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-6@eu-central-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-6@eu-north-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-6@eu-west-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-6@eu-west-3": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-6@us-east-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-6@us-east-2": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-6@us-west-2": { "i": 3.3, "o": 16.5, "c": "USD" },
      "vertex/claude-sonnet-4-6": { "i": 3, "o": 15, "c": "USD" },
      "vertex/claude-sonnet-4-6@europe-west1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "vertex/claude-sonnet-4-6@us-east5": { "i": 3.3, "o": 16.5, "c": "USD" },
      "deepinfra/Qwen/Qwen3.5-397B-A17B": { "i": 0.49, "o": 3.6, "c": "USD" },
      "deepinfra/Qwen/Qwen3.5-397B-A17B:flex": { "i": 0.36, "o": 2.4, "c": "USD" },
      "bedrock/minimax-m2.5@eu-central-1": { "i": 0.36, "o": 1.44, "c": "USD" },
      "bedrock/minimax-m2.5@eu-north-1": { "i": 0.36, "o": 1.44, "c": "USD" },
      "bedrock/minimax-m2.5@eu-south-1": { "i": 0.36, "o": 1.44, "c": "USD" },
      "bedrock/minimax-m2.5@eu-west-1": { "i": 0.36, "o": 1.44, "c": "USD" },
      "bedrock/minimax-m2.5@us-east-1": { "i": 0.3, "o": 1.2, "c": "USD" },
      "bedrock/minimax-m2.5@us-east-2": { "i": 0.3, "o": 1.2, "c": "USD" },
      "bedrock/minimax-m2.5@us-west-2": { "i": 0.3, "o": 1.2, "c": "USD" },
      "zai/GLM-5": { "i": 1, "o": 3.2, "c": "USD" },
      "bedrock/claude-opus-4-6": { "i": 5, "o": 25, "c": "USD" },
      "anthropic/claude-opus-4-6": { "i": 5, "o": 25, "c": "USD" },
      "vertex/claude-opus-4-6": { "i": 5, "o": 25, "c": "USD" },
      "vertex/claude-opus-4-6@europe-west1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "vertex/claude-opus-4-6@us-east5": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/kimi-k2.5@eu-north-1": { "i": 0.72, "o": 3.6, "c": "USD" },
      "bedrock/kimi-k2.5@eu-west-2": { "i": 0.93, "o": 4.65, "c": "USD" },
      "bedrock/kimi-k2.5@us-east-1": { "i": 0.6, "o": 3, "c": "USD" },
      "bedrock/kimi-k2.5@us-east-2": { "i": 0.6, "o": 3, "c": "USD" },
      "bedrock/kimi-k2.5@us-west-2": { "i": 0.6, "o": 3, "c": "USD" },
      "deepinfra/moonshotai/Kimi-K2.5": { "i": 0.45, "o": 2.25, "c": "USD" },
      "azure/gpt-5.2-codex@eastus2": { "i": 1.75, "o": 14, "c": "USD" },
      "zai/GLM-4.7": { "i": 0.6, "o": 2.2, "c": "USD" },
      "google/gemini-3-flash-preview": { "i": 0.5, "o": 3, "c": "USD" },
      "google/gemini-3-flash-preview:flex": { "i": 0.25, "o": 1.5, "c": "USD" },
      "vertex/gemini-3-flash-preview": { "i": 0.5, "o": 3, "c": "USD" },
      "vertex/gemini-3-flash-preview:flex": { "i": 0.25, "o": 1.5, "c": "USD" },
      "deepinfra/nvidia/Nemotron-3-Nano-30B-A3B": { "i": 0.05, "o": 0.2, "c": "USD" },
      "deepinfra/nvidia/Nemotron-3-Nano-30B-A3B:flex": { "i": 0.04, "o": 0.16, "c": "USD" },
      "azure/gpt-5.2@eastus2": { "i": 1.75, "o": 14, "c": "USD" },
      "openai/gpt-5.2": { "i": 1.75, "o": 14, "c": "USD" },
      "openai/gpt-5.2:flex": { "i": 0.875, "o": 7, "c": "USD" },
      "mistral/mistral-large-latest": { "i": 0.55, "o": 1.65, "c": "USD" },
      "bedrock/claude-opus-4-5": { "i": 5, "o": 25, "c": "USD" },
      "bedrock/claude-opus-4-5@eu-central-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-5@eu-north-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-5@eu-west-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-5@eu-west-3": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-5@us-east-1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-5@us-east-2": { "i": 5.5, "o": 27.5, "c": "USD" },
      "bedrock/claude-opus-4-5@us-west-2": { "i": 5.5, "o": 27.5, "c": "USD" },
      "vertex/claude-opus-4-5": { "i": 5, "o": 25, "c": "USD" },
      "vertex/claude-opus-4-5@europe-west1": { "i": 5.5, "o": 27.5, "c": "USD" },
      "vertex/claude-opus-4-5@us-east5": { "i": 5.5, "o": 27.5, "c": "USD" },
      "xai/grok-4-1-fast-non-reasoning": { "i": 0.2, "o": 0.5, "c": "USD" },
      "xai/grok-4-1-fast-reasoning": { "i": 0.2, "o": 0.5, "c": "USD" },
      "azure/gpt-5.1": { "i": 1.25, "o": 10, "c": "USD" },
      "azure/gpt-5.1@eastus2": { "i": 1.25, "o": 10, "c": "USD" },
      "azure/gpt-5.1@francecentral": { "i": 1.375, "o": 11, "c": "USD" },
      "azure/gpt-5.1@swedencentral": { "i": 1.375, "o": 11, "c": "USD" },
      "openai/gpt-5.1": { "i": 1.25, "o": 10, "c": "USD" },
      "openai/gpt-5.1:flex": { "i": 0.625, "o": 5, "c": "USD" },
      "bedrock/gpt-oss-safeguard-120b@ap-northeast-1": { "i": 0.18, "o": 0.73, "c": "USD" },
      "bedrock/gpt-oss-safeguard-120b@ap-south-1": { "i": 0.18, "o": 0.71, "c": "USD" },
      "bedrock/gpt-oss-safeguard-120b@ap-southeast-2": { "i": 0.1545, "o": 0.618, "c": "USD" },
      "bedrock/gpt-oss-safeguard-120b@eu-west-1": { "i": 0.18, "o": 0.7, "c": "USD" },
      "bedrock/gpt-oss-safeguard-120b@eu-west-2": { "i": 0.23, "o": 0.93, "c": "USD" },
      "bedrock/gpt-oss-safeguard-120b@us-east-1": { "i": 0.15, "o": 0.6, "c": "USD" },
      "bedrock/gpt-oss-safeguard-120b@us-east-2": { "i": 0.15, "o": 0.6, "c": "USD" },
      "anthropic/claude-haiku-4-5": { "i": 1, "o": 5, "c": "USD" },
      "bedrock/claude-haiku-4-5": { "i": 1, "o": 5, "c": "USD" },
      "bedrock/claude-haiku-4-5@ap-northeast-1": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/claude-haiku-4-5@eu-central-1": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/claude-haiku-4-5@eu-north-1": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/claude-haiku-4-5@eu-west-1": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/claude-haiku-4-5@eu-west-3": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/claude-haiku-4-5@us-east-1": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/claude-haiku-4-5@us-east-2": { "i": 1.1, "o": 5.5, "c": "USD" },
      "bedrock/claude-haiku-4-5@us-west-2": { "i": 1.1, "o": 5.5, "c": "USD" },
      "vertex/claude-haiku-4-5": { "i": 1, "o": 5, "c": "USD" },
      "vertex/claude-haiku-4-5@europe-west1": { "i": 1.1, "o": 5.5, "c": "USD" },
      "vertex/claude-haiku-4-5@us-east5": { "i": 1.1, "o": 5.5, "c": "USD" },
      "google/gemini-2.5-flash-image": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@europe-central2": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@europe-north1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@europe-southwest1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@europe-west1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@europe-west4": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@europe-west8": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@us-central1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@us-east1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@us-east4": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@us-east5": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@us-south1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@us-west1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash-image@us-west4": { "i": 0.3, "o": 2.5, "c": "USD" },
      "zai/GLM-4.6": { "i": 0.6, "o": 2.2, "c": "USD" },
      "bedrock/claude-sonnet-4-5": { "i": 3, "o": 15, "c": "USD" },
      "bedrock/claude-sonnet-4-5@eu-central-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-5@eu-north-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-5@eu-west-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-5@eu-west-3": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-5@us-east-1": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-5@us-east-2": { "i": 3.3, "o": 16.5, "c": "USD" },
      "bedrock/claude-sonnet-4-5@us-west-2": { "i": 3.3, "o": 16.5, "c": "USD" },
      "deepinfra/Qwen/Qwen3-Max": { "i": 1.2, "o": 6, "c": "USD" },
      "xai/grok-4-fast": { "i": 0.2, "o": 0.5, "c": "USD" },
      "xai/grok-4-fast-non-reasoning": { "i": 0.2, "o": 0.5, "c": "USD" },
      "alibaba/qwen3-coder-flash": { "i": 0.3, "o": 1.5, "c": "USD" },
      "nebius/nousresearch/hermes-4-405b": { "i": 1, "o": 3, "c": "USD" },
      "deepinfra/deepseek-ai/DeepSeek-V3.1": { "i": 0.3, "o": 1, "c": "USD" },
      "deepinfra/deepseek-ai/DeepSeek-V3.1:flex": { "i": 0.2, "o": 0.76, "c": "USD" },
      "azure/gpt-5": { "i": 1.25, "o": 10, "c": "USD" },
      "azure/gpt-5@eastus2": { "i": 1.25, "o": 10, "c": "USD" },
      "azure/gpt-5@francecentral": { "i": 1.375, "o": 11, "c": "USD" },
      "azure/gpt-5@germanywestcentral": { "i": 1.375, "o": 11, "c": "USD" },
      "azure/gpt-5@swedencentral": { "i": 1.375, "o": 11, "c": "USD" },
      "azure/gpt-5@westeurope": { "i": 1.375, "o": 11, "c": "USD" },
      "azure/gpt-5-mini": { "i": 0.25, "o": 2, "c": "USD" },
      "azure/gpt-5-mini@eastus2": { "i": 0.25, "o": 2, "c": "USD" },
      "azure/gpt-5-mini@francecentral": { "i": 0.275, "o": 2.2, "c": "USD" },
      "azure/gpt-5-mini@germanywestcentral": { "i": 0.275, "o": 2.2, "c": "USD" },
      "azure/gpt-5-mini@swedencentral": { "i": 0.275, "o": 2.2, "c": "USD" },
      "azure/gpt-5-mini@westeurope": { "i": 0.275, "o": 2.2, "c": "USD" },
      "azure/gpt-5-nano": { "i": 0.05, "o": 0.4, "c": "USD" },
      "azure/gpt-5-nano@eastus2": { "i": 0.05, "o": 0.4, "c": "USD" },
      "azure/gpt-5-nano@francecentral": { "i": 0.055, "o": 0.44, "c": "USD" },
      "azure/gpt-5-nano@germanywestcentral": { "i": 0.055, "o": 0.44, "c": "USD" },
      "azure/gpt-5-nano@swedencentral": { "i": 0.055, "o": 0.44, "c": "USD" },
      "azure/gpt-5-nano@westeurope": { "i": 0.055, "o": 0.44, "c": "USD" },
      "groq/openai/gpt-oss-120b": { "i": 0.15, "o": 0.75, "c": "USD" },
      "nebius/openai/gpt-oss-120b": { "i": 0.15, "o": 0.6, "c": "USD" },
      "groq/openai/gpt-oss-20b": { "i": 0.1, "o": 0.5, "c": "USD" },
      "scaleway/gpt-oss-120b": { "i": 0.17, "o": 0.7, "c": "USD" },
      "nebius/qwen/qwen3-30b-a3b-instruct-2507": { "i": 0.1, "o": 0.3, "c": "USD" },
      "deepinfra/zai-org/GLM-4.5": { "i": 0.6, "o": 2.2, "c": "USD" },
      "zai/GLM-4.5": { "i": 0.6, "o": 2.2, "c": "USD" },
      "deepinfra/zai-org/GLM-4.5-Air": { "i": 0.2, "o": 1.1, "c": "USD" },
      "deepinfra/Qwen/Qwen3-235B-A22B-Thinking-2507": { "i": 0.23, "o": 2.3, "c": "USD" },
      "deepinfra/Qwen/Qwen3-235B-A22B-Thinking-2507:flex": { "i": 0.184, "o": 1.84, "c": "USD" },
      "deepinfra/Qwen/Qwen3-Coder-480B-A35B-Instruct": { "i": 0.4, "o": 1.6, "c": "USD" },
      "deepinfra/Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo": { "i": 0.3, "o": 1, "c": "USD" },
      "deepinfra/Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo:flex": { "i": 0.24, "o": 0.8, "c": "USD" },
      "google/gemini-2.5-flash-lite": { "i": 0.1, "o": 0.4, "c": "USD" },
      "google/gemini-2.5-flash-lite:flex": { "i": 0.05, "o": 0.2, "c": "USD" },
      "vertex/gemini-2.5-flash-lite": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@europe-central2": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@europe-north1": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@europe-west1": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@europe-west4": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@europe-west8": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@us-central1": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@us-east1": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@us-east5": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@us-south1": { "i": 0.1, "o": 0.4, "c": "USD" },
      "vertex/gemini-2.5-flash-lite@us-west1": { "i": 0.1, "o": 0.4, "c": "USD" },
      "deepinfra/Qwen/Qwen3-235B-A22B-Instruct-2507": { "i": 0.09, "o": 0.55, "c": "USD" },
      "parasail/parasail-qwen3-235b-a22b-instruct-2507": { "i": 0.15, "o": 0.85, "c": "USD" },
      "mistral/devstral-small-latest": { "i": 0.11, "o": 0.33, "c": "USD" },
      "xai/grok-4": { "i": 3, "o": 15, "c": "USD" },
      "coding/gemini-2.5-flash": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-flash@europe-central2": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-flash@europe-north1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-flash@europe-west1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-flash@europe-west4": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-flash@europe-west8": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-flash@us-central1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-flash@us-east5": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-flash@us-south1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-flash@us-west1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "google/gemini-2.5-flash": { "i": 0.3, "o": 2.5, "c": "USD" },
      "google/gemini-2.5-flash:flex": { "i": 0.15, "o": 1.25, "c": "USD" },
      "vertex/gemini-2.5-flash": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@europe-central2": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@europe-north1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@europe-west1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@europe-west4": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@europe-west8": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@us-central1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@us-east1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@us-east5": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@us-south1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "vertex/gemini-2.5-flash@us-west1": { "i": 0.3, "o": 2.5, "c": "USD" },
      "coding/gemini-2.5-pro": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@europe-central2": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@europe-north1": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@europe-west1": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@europe-west4": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@europe-west8": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@us-central1": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@us-east1": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@us-east5": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@us-south1": { "i": 1.25, "o": 10, "c": "USD" },
      "coding/gemini-2.5-pro@us-west1": { "i": 1.25, "o": 10, "c": "USD" },
      "google/gemini-2.5-pro": { "i": 1.25, "o": 10, "c": "USD" },
      "google/gemini-2.5-pro:flex": { "i": 0.625, "o": 5, "c": "USD" },
      "vertex/gemini-2.5-pro": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@europe-central2": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@europe-north1": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@europe-west1": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@europe-west4": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@europe-west8": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@us-central1": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@us-east1": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@us-east5": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@us-south1": { "i": 1.25, "o": 10, "c": "USD" },
      "vertex/gemini-2.5-pro@us-west1": { "i": 1.25, "o": 10, "c": "USD" },
      "deepinfra/Qwen/Qwen3-32B": { "i": 0.1, "o": 0.3, "c": "USD" },
      "deepinfra/Qwen/Qwen3-32B:flex": { "i": 0.064, "o": 0.224, "c": "USD" },
      "deepinfra/Qwen/Qwen3-235B-A22B": { "i": 0.2, "o": 0.6, "c": "USD" },
      "openai/gpt-4.1": { "i": 2, "o": 8, "c": "USD" },
      "openai/gpt-4.1-mini": { "i": 0.4, "o": 1.6, "c": "USD" },
      "azure/gpt-4.1": { "i": 2, "o": 8, "c": "USD" },
      "azure/gpt-4.1@eastus2": { "i": 2, "o": 8, "c": "USD" },
      "azure/gpt-4.1@francecentral": { "i": 2.2, "o": 8.8, "c": "USD" },
      "azure/gpt-4.1@germanywestcentral": { "i": 2.2, "o": 8.8, "c": "USD" },
      "azure/gpt-4.1@swedencentral": { "i": 2.2, "o": 8.8, "c": "USD" },
      "azure/gpt-4.1@westeurope": { "i": 2.2, "o": 8.8, "c": "USD" },
      "azure/gpt-4.1@westus3": { "i": 2, "o": 8, "c": "USD" },
      "azure/gpt-4.1-mini@eastus2": { "i": 0.4, "o": 1.6, "c": "USD" },
      "azure/gpt-4.1-mini@francecentral": { "i": 0.44, "o": 1.76, "c": "USD" },
      "azure/gpt-4.1-mini@westus3": { "i": 0.4, "o": 1.6, "c": "USD" },
      "azure/gpt-4.1-nano": { "i": 0.1, "o": 0.4, "c": "USD" },
      "azure/gpt-4.1-nano@eastus2": { "i": 0.1, "o": 0.4, "c": "USD" },
      "azure/gpt-4.1-nano@francecentral": { "i": 0.11, "o": 0.44, "c": "USD" },
      "azure/gpt-4.1-nano@germanywestcentral": { "i": 0.11, "o": 0.44, "c": "USD" },
      "azure/gpt-4.1-nano@swedencentral": { "i": 0.11, "o": 0.44, "c": "USD" },
      "azure/gpt-4.1-nano@westeurope": { "i": 0.11, "o": 0.44, "c": "USD" },
      "azure/gpt-4.1-nano@westus3": { "i": 0.1, "o": 0.4, "c": "USD" },
      "mistral/mistral-small-2503": { "i": 0.11, "o": 0.33, "c": "USD" },
      "nebius/google/gemma-3-27b-it": { "i": 0.1, "o": 0.3, "c": "USD" },
      "parasail/gemma3-27b-it": { "i": 0.3, "o": 0.5, "c": "USD" },
      "perplexity/sonar-reasoning-pro": { "i": 2, "o": 8, "c": "USD" },
      "perplexity/sonar-pro": { "i": 3, "o": 15, "c": "USD" },
      "xai/grok-3": { "i": 5, "o": 25, "c": "USD" },
      "xai/grok-3-mini": { "i": 0.3, "o": 0.5, "c": "USD" },
      "xai/grok-3-mini:high": { "i": 0.3, "o": 0.5, "c": "USD" },
      "xai/grok-3-mini:low": { "i": 0.3, "o": 0.5, "c": "USD" },
      "parasail/parasail-qwen25-vl-72b-instruct": { "i": 0.7, "o": 0.7, "c": "USD" },
      "alibaba/qwen-plus": { "i": 0.4, "o": 1.2, "c": "USD" },
      "perplexity/sonar": { "i": 1, "o": 1, "c": "USD" },
      "alibaba/qwen-max": { "i": 1.6, "o": 6.4, "c": "USD" },
      "deepinfra/deepseek-ai/DeepSeek-R1-Distill-Llama-70B": { "i": 0.23, "o": 0.69, "c": "USD" },
      "deepinfra/deepseek-ai/DeepSeek-R1": { "i": 0.85, "o": 2.5, "c": "USD" },
      "deepseek/deepseek-reasoner": { "i": 0.14, "o": 0.28, "c": "USD" },
      "deepinfra/microsoft/phi-4": { "i": 0.07, "o": 0.14, "c": "USD" },
      "deepinfra/microsoft/phi-4:flex": { "i": 0.056, "o": 0.112, "c": "USD" },
      "deepinfra/deepseek-ai/DeepSeek-V3": { "i": 0.85, "o": 0.9, "c": "USD" },
      "deepinfra/deepseek-ai/DeepSeek-V3:flex": { "i": 0.256, "o": 0.712, "c": "USD" },
      "deepseek/deepseek-chat": { "i": 0.14, "o": 0.28, "c": "USD" },
      "deepinfra/meta-llama/Llama-3.3-70B-Instruct": { "i": 0.23, "o": 0.4, "c": "USD" },
      "deepinfra/meta-llama/Llama-3.3-70B-Instruct-Turbo": { "i": 0.1, "o": 0.32, "c": "USD" },
      "deepinfra/meta-llama/Llama-3.3-70B-Instruct-Turbo:flex": { "i": 0.08, "o": 0.256, "c": "USD" },
      "openai/gpt-4o": { "i": 2.5, "o": 10, "c": "USD" },
      "deepinfra/Qwen/Qwen2.5-Coder-32B-Instruct": { "i": 0.07, "o": 0.16, "c": "USD" },
      "deepinfra/meta-llama/Llama-3.2-90B-Vision-Instruct": { "i": 0.35, "o": 0.4, "c": "USD" },
      "deepinfra/Qwen/Qwen2.5-72B-Instruct": { "i": 0.36, "o": 0.4, "c": "USD" },
      "openai/gpt-4o-2024-08-06": { "i": 2.5, "o": 10, "c": "USD" },
      "deepinfra/meta-llama/Meta-Llama-3.1-405B-Instruct": { "i": 0.8, "o": 0.8, "c": "USD" },
      "deepinfra/meta-llama/Meta-Llama-3.1-70B-Instruct": { "i": 0.23, "o": 0.4, "c": "USD" },
      "deepinfra/meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo": { "i": 0.02, "o": 0.05, "c": "USD" },
      "openai/gpt-4o-mini": { "i": 0.15, "o": 0.6, "c": "USD" },
      "azure/gpt-4o-mini@eastus2": { "i": 0.15, "o": 0.6, "c": "USD" },
      "azure/gpt-4o-mini@swedencentral": { "i": 0.165, "o": 0.66, "c": "USD" },
      "mistral/open-mistral-7b": { "i": 0.275, "o": 0.275, "c": "USD" }
    }
  },
  "llm7": {
    "name": "LLM7.io",
    "source": "https://api.llm7.io/v1/models",
    "sourceDate": "2026-12-18",
    "models": {
      "Qwen3.8-Flash": { "i": 0.12, "o": 0.42, "c": "USD" },
      "XiaomiMiMo/MiMo-V2.6-Flash": { "i": 0.15, "o": 0.34, "c": "USD" },
      "XiaomiMiMo/MiMo-V2.6-Pro": { "i": 0.41, "o": 0.94, "c": "USD" },
      "anthropic/claude-opus-4-6": { "i": 3, "o": 15, "c": "USD" },
      "anthropic/claude-opus-4-7": { "i": 3, "o": 15, "c": "USD" },
      "anthropic/claude-opus-4-8": { "i": 3, "o": 15, "c": "USD" },
      "anthropic/claude-sonnet-4-6": { "i": 2.1, "o": 10.5, "c": "USD" },
      "anthropic/claude-sonnet-5": { "i": 1.4, "o": 7, "c": "USD" },
      "anthropic/claude-sonnet-5-5": { "i": 0.8, "o": 2.4, "c": "USD" },
      "claude-fable-5": { "i": 4, "o": 11, "c": "USD" },
      "claude-fable-5-2": { "i": 3.52, "o": 9.6, "c": "USD" },
      "claude-haiku-4-5": { "i": 0.04, "o": 0.2, "c": "USD" },
      "claude-haiku-5-5": { "i": 0.04, "o": 0.12, "c": "USD" },
      "claude-opus-4-6": { "i": 0.07, "o": 0.5, "c": "USD" },
      "claude-opus-4-8": { "i": 2.1, "o": 9.9, "c": "USD" },
      "claude-opus-5": { "i": 2, "o": 6, "c": "USD" },
      "claude-opus-5-5": { "i": 1.6, "o": 4.8, "c": "USD" },
      "claude-opus-5.5": { "i": 0.07, "o": 0.4, "c": "USD" },
      "claude-sonnet-4-6": { "i": 0.09, "o": 0.45, "c": "USD" },
      "claude-sonnet-5": { "i": 0.45, "o": 2.25, "c": "USD" },
      "codex/gpt-5.6-sol": { "i": 0.12, "o": 0.4, "c": "USD" },
      "codex/gpt-5.6-terra": { "i": 0.06, "o": 0.24, "c": "USD" },
      "codex/gpt-6-astra": { "i": 0.3, "o": 0.85, "c": "USD" },
      "deepseek-v4-flash:0731": { "i": 0.07, "o": 0.2, "c": "USD" },
      "deepseek-v4.1-flash": { "i": 0.02, "o": 0.05, "c": "USD" },
      "deepseek-v4.1-flash-1017": { "i": 0.02, "o": 0.04, "c": "USD" },
      "deepseek-v4.1-flash-uncensored": { "i": 0.4, "o": 0.8, "c": "USD" },
      "ergo": { "i": 0.3, "o": 0.9, "c": "USD" },
      "gemini-3-flash": { "i": 0.08, "o": 0.27, "c": "USD" },
      "gemini-3.1-pro": { "i": 0.3, "o": 1.8, "c": "USD" },
      "gemini-3.6-flash": { "i": 0.07, "o": 0.33, "c": "USD" },
      "gemini-3.6-flash-high": { "i": 0.09, "o": 0.34, "c": "USD" },
      "gemini-3.8-flash": { "i": 0.08, "o": 0.37, "c": "USD" },
      "gemini-4-carbon": { "i": 0.59, "o": 2.97, "c": "USD" },
      "gemini-4-hydrogen": { "i": 0.24, "o": 1.17, "c": "USD" },
      "gemini-4-neon": { "i": 0.44, "o": 2.19, "c": "USD" },
      "gemma4:31b": { "i": 0.02, "o": 0.05, "c": "USD" },
      "glm-5.2": { "i": 0.21, "o": 0.66, "c": "USD" },
      "glm-5.3": { "i": 0.09, "o": 0.3, "c": "USD" },
      "glm-5.3-flash": { "i": 0.01, "o": 0.03, "c": "USD" },
      "glm-5.3-uncensored": { "i": 2, "o": 3, "c": "USD" },
      "glm-5.4": { "i": 0.35, "o": 1.2, "c": "USD" },
      "gpt-5.6-luna": { "i": 0.03, "o": 0.08, "c": "USD" },
      "gpt-5.6-sol": { "i": 0.8, "o": 3, "c": "USD" },
      "gpt-5.6-terra": { "i": 0.4, "o": 1.17, "c": "USD" },
      "gpt-6-astra": { "i": 2, "o": 5, "c": "USD" },
      "gpt-6-luna": { "i": 0.1, "o": 0.3, "c": "USD" },
      "gpt-6-sol": { "i": 0.4, "o": 0.9, "c": "USD" },
      "gpt-6.1-sol": { "i": 0.42, "o": 1.05, "c": "USD" },
      "gpt-6.2-astra": { "i": 2, "o": 3.6, "c": "USD" },
      "gpt-6.2-sol": { "i": 0.5, "o": 1.2, "c": "USD" },
      "gpt-6.3-astra": { "i": 1.6, "o": 5, "c": "USD" },
      "gpt-oss:120b": { "i": 0.09, "o": 0.35, "c": "USD" },
      "gpt-oss:20b": { "i": 0.03, "o": 0.04, "c": "USD" },
      "grok-4.7": { "i": 0.06, "o": 0.18, "c": "USD" },
      "hy4": { "i": 0.25, "o": 0.75, "c": "USD" },
      "jev-latest": { "i": 0.03, "o": 0, "c": "USD" },
      "kimi-k2.6": { "i": 0.12, "o": 0.54, "c": "USD" },
      "kimi-k2.7-code": { "i": 0.35, "o": 1.46, "c": "USD" },
      "kimi-k3.1-pro": { "i": 0.8, "o": 4, "c": "USD" },
      "llama-4-maverick": { "i": 0.19, "o": 0.75, "c": "USD" },
      "mimo-v2.6-flash": { "i": 0.07, "o": 0.14, "c": "USD" },
      "mimo-v2.6-pro": { "i": 0.4, "o": 0.7, "c": "USD" },
      "minimax-m3": { "i": 0.28, "o": 0.9, "c": "USD" },
      "minimax-m3.1-flash": { "i": 0.07, "o": 0.25, "c": "USD" },
      "mistral-Nemo-Instruct-2407": { "i": 0.03, "o": 0.03, "c": "USD" },
      "muse-spark-open": { "i": 0.25, "o": 1, "c": "USD" }
    }
  },
  "venice": {
    "name": "Venice AI",
    "source": "https://api.venice.ai/api/v1/models",
    "sourceDate": "2026-12-18",
    "models": {
      "gemini-4-carbon": { "i": 5, "o": 25, "c": "USD" },
      "gemini-4-argon": { "i": 5, "o": 25, "c": "USD" },
      "gemini-4-neon": { "i": 3.75, "o": 18.75, "c": "USD" },
      "gemini-4-hydrogen": { "i": 1.875, "o": 9.375, "c": "USD" },
      "gemini-3-6-flash": { "i": 0.9375, "o": 4.6875, "c": "USD" },
      "gemini-3-7-flash": { "i": 0.9375, "o": 4.6875, "c": "USD" },
      "gemini-3-8-flash": { "i": 0.9375, "o": 4.6875, "c": "USD" },
      "gemini-3-5-flash-lite": { "i": 0.375, "o": 3.125, "c": "USD" },
      "z-ai-glm-5-3": { "i": 1.75, "o": 5.5, "c": "USD" },
      "z-ai-glm-5-3-flash": { "i": 0.15, "o": 0.5, "c": "USD" },
      "zai-org-glm-5-2": { "i": 1.4, "o": 4.4, "c": "USD" },
      "z-ai-glm-5-turbo": { "i": 1.2, "o": 4, "c": "USD" },
      "z-ai-glm-5v-turbo": { "i": 1.5, "o": 5, "c": "USD" },
      "olafangensan-glm-4.7-flash-heretic": { "i": 0.07, "o": 0.4, "c": "USD" },
      "zai-org-glm-4.6": { "i": 0.43, "o": 1.75, "c": "USD" },
      "zai-org-glm-4.7": { "i": 0.4, "o": 1.75, "c": "USD" },
      "venice-uncensored-1-2": { "i": 0.2, "o": 0.9, "c": "USD" },
      "venice-uncensored-role-play": { "i": 0.5, "o": 2, "c": "USD" },
      "qwen-4-max": { "i": 1.875, "o": 5.625, "c": "USD" },
      "qwen-4-35b-a3b": { "i": 0.04, "o": 0.3, "c": "USD" },
      "qwen-3-8-2-4t-a95b": { "i": 2, "o": 6, "c": "USD" },
      "qwen-3-8-max": { "i": 2.5, "o": 7.5, "c": "USD" },
      "qwen-3-8-27b": { "i": 0.45, "o": 3.2, "c": "USD" },
      "qwen-3-8-flash": { "i": 0.14, "o": 0.49, "c": "USD" },
      "qwen-3-7-max": { "i": 2.7, "o": 8.05, "c": "USD" },
      "qwen-3-7-plus": { "i": 0.5, "o": 2, "c": "USD" },
      "qwen-3-6-plus": { "i": 0.625, "o": 3.75, "c": "USD" },
      "qwen3-6-27b": { "i": 0.32, "o": 3.2, "c": "USD" },
      "qwen3-6-35b-a3b": { "i": 0.1, "o": 1, "c": "USD" },
      "qwen3-5-397b-a17b": { "i": 0.75, "o": 4.5, "c": "USD" },
      "qwen3-5-35b-a3b": { "i": 0.15, "o": 1, "c": "USD" },
      "qwen3-235b-a22b-instruct-2507": { "i": 0.15, "o": 0.75, "c": "USD" },
      "qwen3-next-80b": { "i": 0.35, "o": 1.9, "c": "USD" },
      "qwen3-vl-235b-a22b": { "i": 0.21, "o": 1.9, "c": "USD" },
      "qwen3-coder-480b-a35b-instruct-turbo": { "i": 0.35, "o": 1.5, "c": "USD" },
      "google-gemma-4-26b-a4b-it": { "i": 0.13, "o": 0.4, "c": "USD" },
      "google-gemma-4-31b-it": { "i": 0.12, "o": 0.36, "c": "USD" },
      "google-gemma-3-27b-it": { "i": 0.12, "o": 0.2, "c": "USD" },
      "grok-4-3": { "i": 1.42, "o": 2.83, "c": "USD" },
      "grok-4-5": { "i": 2.27, "o": 6.8, "c": "USD" },
      "grok-4-6": { "i": 2.27, "o": 6.8, "c": "USD" },
      "grok-4-7": { "i": 2.27, "o": 6.8, "c": "USD" },
      "grok-4-20": { "i": 1.42, "o": 2.83, "c": "USD" },
      "grok-4-20-multi-agent": { "i": 1.42, "o": 2.83, "c": "USD" },
      "mistral-small-3-2-24b-instruct": { "i": 0.075, "o": 0.2, "c": "USD" },
      "gemini-3-1-pro-preview": { "i": 2.5, "o": 15, "c": "USD" },
      "gemini-3-5-flash": { "i": 1.55, "o": 9.45, "c": "USD" },
      "gemini-3-flash-preview": { "i": 0.7, "o": 3.75, "c": "USD" },
      "claude-fable-5": { "i": 10, "o": 50, "c": "USD" },
      "claude-fable-5-1": { "i": 10, "o": 50, "c": "USD" },
      "claude-fable-5-2": { "i": 8, "o": 40, "c": "USD" },
      "claude-opus-5": { "i": 5, "o": 25, "c": "USD" },
      "claude-opus-5-fast": { "i": 10, "o": 50, "c": "USD" },
      "claude-opus-5-5": { "i": 4, "o": 20, "c": "USD" },
      "claude-opus-5-5-fast": { "i": 8, "o": 40, "c": "USD" },
      "claude-opus-4-8": { "i": 5, "o": 25, "c": "USD" },
      "claude-opus-4-7": { "i": 5, "o": 25, "c": "USD" },
      "claude-opus-4-6": { "i": 5, "o": 25, "c": "USD" },
      "claude-opus-4-5": { "i": 5, "o": 25, "c": "USD" },
      "claude-sonnet-5": { "i": 2, "o": 10, "c": "USD" },
      "claude-sonnet-5-5": { "i": 2, "o": 10, "c": "USD" },
      "claude-haiku-5-5": { "i": 0.1, "o": 0.5, "c": "USD" },
      "claude-sonnet-4-6": { "i": 3, "o": 15, "c": "USD" },
      "openai-gpt-oss-120b": { "i": 0.07, "o": 0.3, "c": "USD" },
      "obliteratus-kimi-k3-1-pro": { "i": 2, "o": 10, "c": "USD" },
      "kimi-k3-1-pro": { "i": 2, "o": 10, "c": "USD" },
      "kimi-k3-1-pro-highspeed": { "i": 5, "o": 25, "c": "USD" },
      "kimi-k3": { "i": 3.75, "o": 18.75, "c": "USD" },
      "kimi-k3-fast-api": { "i": 4.5, "o": 22.5, "c": "USD" },
      "kimi-k2-6": { "i": 0.75, "o": 3.5, "c": "USD" },
      "inkling-2-mini": { "i": 0.12, "o": 0.5, "c": "USD" },
      "xiaomi-mimo-v2-6-flash": { "i": 0.14, "o": 0.28, "c": "USD" },
      "deepseek-v4-pro": { "i": 1.65, "o": 3.301, "c": "USD" },
      "deepseek-v4-flash": { "i": 0.138, "o": 0.275, "c": "USD" },
      "deepseek-v4-flash-0731": { "i": 0.13, "o": 0.26, "c": "USD" },
      "deepseek-v4-1-flash": { "i": 0.3, "o": 1.2, "c": "USD" },
      "deepseek-v4-1-flash-1017": { "i": 0.22, "o": 0.89, "c": "USD" },
      "deepseek-v4-1-flash-1214": { "i": 0.15, "o": 0.6, "c": "USD" },
      "deepseek-v4-1-flash-uncensored": { "i": 0.33, "o": 1.32, "c": "USD" },
      "deepseek-v4-1-flash-1017-uncensored": { "i": 0.33, "o": 1.32, "c": "USD" },
      "glm-5-3-flash-uncensored": { "i": 0.165, "o": 0.55, "c": "USD" },
      "deepseek-v4-1-flash-1017-ultrafast": { "i": 1.5, "o": 6, "c": "USD" },
      "deepseek-v3.2": { "i": 0.26, "o": 0.38, "c": "USD" },
      "seed-2-1-turbo": { "i": 0.625, "o": 3.125, "c": "USD" },
      "deepseek-v4-pro-0813": { "i": 1.65, "o": 4.95, "c": "USD" },
      "deepseek-v4-flash-0731-fast": { "i": 0.35, "o": 0.7, "c": "USD" },
      "aion-labs-aion-3-0": { "i": 3.75, "o": 7.5, "c": "USD" },
      "aion-labs-aion-3-0-mini": { "i": 0.875, "o": 1.75, "c": "USD" },
      "aion-labs-aion-3-5": { "i": 3.75, "o": 7.5, "c": "USD" },
      "aion-labs-aion-3-5-mini": { "i": 0.875, "o": 1.75, "c": "USD" },
      "abliteration-abliterated-model-large-v2": { "i": 3, "o": 5, "c": "USD" },
      "abliteration-abliterated-model-large-flash": { "i": 1.25, "o": 2.5, "c": "USD" },
      "abliteration-abliterated-model-large-flash-v2": { "i": 1.25, "o": 2.5, "c": "USD" },
      "llama-3.2-3b": { "i": 0.15, "o": 0.6, "c": "USD" },
      "llama-3.3-70b": { "i": 0.7, "o": 2.8, "c": "USD" },
      "muse-wonder": { "i": 5, "o": 25, "c": "USD" },
      "muse-spark-open": { "i": 1.5625, "o": 5.3125, "c": "USD" },
      "openai-gpt-52": { "i": 1.75, "o": 14, "c": "USD" },
      "openai-gpt-53-codex": { "i": 1.75, "o": 14, "c": "USD" },
      "openai-gpt-54": { "i": 2.5, "o": 15, "c": "USD" },
      "openai-gpt-54-pro": { "i": 30, "o": 180, "c": "USD" },
      "openai-gpt-54-mini": { "i": 0.75, "o": 4.5, "c": "USD" },
      "openai-gpt-55": { "i": 5, "o": 30, "c": "USD" },
      "openai-gpt-55-pro": { "i": 30, "o": 180, "c": "USD" },
      "openai-gpt-56-luna": { "i": 0.2, "o": 1.2, "c": "USD" },
      "openai-gpt-56-luna-pro": { "i": 0.2, "o": 1.2, "c": "USD" },
      "openai-gpt-56-terra": { "i": 2, "o": 12, "c": "USD" },
      "openai-gpt-56-terra-pro": { "i": 2, "o": 12, "c": "USD" },
      "openai-gpt-56-sol": { "i": 5, "o": 30, "c": "USD" },
      "openai-gpt-56-sol-pro": { "i": 5, "o": 30, "c": "USD" },
      "openai-gpt-6-astra": { "i": 10, "o": 50, "c": "USD" },
      "openai-gpt-6-astra-pro": { "i": 10, "o": 50, "c": "USD" },
      "openai-gpt-6-luna": { "i": 0.1, "o": 0.5, "c": "USD" },
      "openai-gpt-6-sol": { "i": 2, "o": 10, "c": "USD" },
      "openai-gpt-61-sol": { "i": 2, "o": 10, "c": "USD" },
      "openai-gpt-61-sol-ultrafast": { "i": 12, "o": 60, "c": "USD" },
      "openai-gpt-61-terra": { "i": 1, "o": 5, "c": "USD" },
      "openai-gpt-62-astra": { "i": 8, "o": 40, "c": "USD" },
      "openai-gpt-62-astra-pro": { "i": 8, "o": 40, "c": "USD" },
      "openai-gpt-63-astra": { "i": 8, "o": 40, "c": "USD" },
      "openai-gpt-62-sol": { "i": 2, "o": 10, "c": "USD" },
      "openai-gpt-62-sol-pro": { "i": 2, "o": 10, "c": "USD" },
      "openai-gpt-4o-2024-11-20": { "i": 2.5, "o": 10, "c": "USD" },
      "openai-gpt-4o-mini-2024-07-18": { "i": 0.15, "o": 0.6, "c": "USD" },
      "minimax-m3-preview": { "i": 0.3, "o": 1.2, "c": "USD" },
      "minimax-m3-1-flash": { "i": 0.15, "o": 0.6, "c": "USD" },
      "minimax-m4": { "i": 1, "o": 3.875, "c": "USD" },
      "amazon-ergo-1-0": { "i": 1, "o": 3, "c": "USD" },
      "nvidia-nemotron-3-5-lightning-30b-a3b": { "i": 0.075, "o": 0.3, "c": "USD" },
      "nvidia-nemotron-3-5-super-vl-120b-a12b": { "i": 0.2, "o": 0.5, "c": "USD" },
      "nvidia-nemotron-3-ultra-550b-a55b": { "i": 0.5, "o": 2.2, "c": "USD" },
      "e2ee-gemma-4-26b-a4b-uncensored-p": { "i": 0.19, "o": 0.88, "c": "USD" },
      "e2ee-glm-5-3-p": { "i": 1.75, "o": 5.5, "c": "USD" },
      "e2ee-kimi-k3-1-pro-p": { "i": 2.5, "o": 12.5, "c": "USD" },
      "e2ee-qwen-2-5-7b-p": { "i": 0.05, "o": 0.13, "c": "USD" },
      "e2ee-qwen3-vl-30b-a3b-p": { "i": 0.25, "o": 0.9, "c": "USD" },
      "e2ee-qwen3-6-35b-a3b": { "i": 0.182, "o": 1.18, "c": "USD" },
      "e2ee-deepseek-v4-1-flash-1017": { "i": 0.3, "o": 1.2, "c": "USD" },
      "e2ee-deepseek-v4-1-flash-1017-abliterated": { "i": 0.375, "o": 1.5, "c": "USD" },
      "e2ee-glm-5-3-flash": { "i": 0.16, "o": 0.54, "c": "USD" },
      "e2ee-qwen3-8-27b": { "i": 0.47, "o": 3.53, "c": "USD" },
      "hy4": { "i": 1.0425, "o": 3.12625, "c": "USD" }
    }
  },
  "chutes": {
    "name": "Chutes",
    "source": "https://llm.chutes.ai/v1/models",
    "sourceDate": "2026-12-18",
    "models": {
      "google/gemma-4-26B-A4B-it-TEE": { "i": 0.04, "o": 0.146, "c": "USD" },
      "google/gemma-4-31B-turbo-TEE": { "i": 0.12, "o": 0.37, "c": "USD" },
      "Qwen/Qwen3.8-27B-TEE": { "i": 0.075, "o": 1.56, "c": "USD" },
      "Qwen/Qwen4-35B-A3B-TEE": { "i": 0.036, "o": 0.22, "c": "USD" },
      "zai-org/GLM-5.1-TEE": { "i": 0.94, "o": 2.95, "c": "USD" },
      "dealignai/DeepSeek-V4.1-Flash-1017-UNCENSORED-TEE": { "i": 0.35, "o": 1.4, "c": "USD" },
      "thinkingmachines/Inkling-2-Mini-TEE": { "i": 0.06, "o": 0.24, "c": "USD" },
      "Qwen/Qwen4-Max": { "i": 1.5, "o": 4.5, "c": "USD" },
      "deepseek-ai/DeepSeek-V4.1-Flash-1214-TEE": { "i": 0.35, "o": 1.4, "c": "USD" },
      "Qwen/Qwen3.6-27B-TEE": { "i": 0.31, "o": 3.04, "c": "USD" },
      "dealignai/GLM-5.3-Flash-UNCENSORED-TEE": { "i": 0.165, "o": 0.55, "c": "USD" },
      "Qwen/Qwen3.5-27B-TEE": { "i": 0.225, "o": 1.88, "c": "USD" },
      "Amazon-FMR/Ergo-TEE": { "i": 0.85, "o": 2.65, "c": "USD" },
      "moonshotai/Kimi-K3-TEE": { "i": 1.85, "o": 9.5, "c": "USD" },
      "deepseek-ai/DeepSeek-V4.1-Flash-1017": { "i": 0.3, "o": 1.2, "c": "USD" },
      "zai-org/GLM-5.2-TEE": { "i": 1.25, "o": 3.95, "c": "USD" },
      "orcarouter/Qwen3.8-27B-Uncensored-TEE": { "i": 0.06, "o": 1.5, "c": "USD" },
      "moonshotai/Kimi-K2.7-Code": { "i": 0.832, "o": 3.5, "c": "USD" },
      "deepseek-ai/DeepSeek-V4-Pro-0813": { "i": 0.85, "o": 2.65, "c": "USD" },
      "dealignai/DeepSeek-V4.1-Flash-1214-UNCENSORED-TEE": { "i": 0.32, "o": 1.28, "c": "USD" },
      "zai-org/GLM-5.3": { "i": 1.225, "o": 3.85, "c": "USD" },
      "zai-org/GLM-5.2-Fast": { "i": 2.45, "o": 7.7, "c": "USD" },
      "Qwen/Qwen3.8-2.4T-A95B": { "i": 2, "o": 6, "c": "USD" },
      "coder3101/gemma-4-31B-it-heretic-TEE": { "i": 0.4, "o": 1.2, "c": "USD" },
      "Qwen/Qwen3.8-Max-0902": { "i": 2, "o": 6, "c": "USD" }
    }
  },
  "sambanova": {
    "name": "SambaNova Cloud",
    "source": "https://api.sambanova.ai/v1/models",
    "sourceDate": "2026-12-18",
    "models": {
      "GLM-5.3": { "i": 2.8, "o": 8.8, "c": "USD" },
      "MiniMax-M3.1-Flash": { "i": 0.3, "o": 1.2, "c": "USD" },
      "gemma-4-31B-it": { "i": 0.38, "o": 1.15, "c": "USD" },
      "gpt-oss-120b": { "i": 0.22, "o": 0.59, "c": "USD" }
    }
  },
  "together": {
    "name": "Together AI",
    "models": {
      "deepseek-ai/DeepSeek-V4.1-Flash-1214": {
        "i": 0.24,
        "o": 0.96,
        "c": "USD",
        "n": "DeepSeek V4.1 Flash 1214"
      },
      "tencent/Hy4": {
        "i": 0.83,
        "o": 2.5,
        "c": "USD",
        "n": "Hy4"
      },
      "stepfun/Step-5": {
        "i": 1,
        "o": 2.7,
        "c": "USD",
        "n": "Step 5"
      }
    }
  },
  "fireworks": {
    "name": "Fireworks AI",
    "models": {
      "accounts/fireworks/models/kimi-k3.1-pro": {
        "i": 2,
        "o": 10,
        "c": "USD",
        "n": "Kimi K3.1 Pro",
        "d": "缓存0.20;Spot/Flex 5折"
      },
      "accounts/fireworks/models/deepseek-v4.1-flash": {
        "i": 0.3,
        "o": 1.2,
        "c": "USD",
        "n": "DeepSeek V4.1 Flash",
        "d": "缓存0.006"
      }
    }
  },
  "aihubmix": {
    "name": "AIHubMix",
    "models": {
      "deepseek-v4.1-flash-1214": {
        "i": 0.1617,
        "o": 0.6468,
        "c": "USD",
        "n": "DeepSeek V4.1 Flash 1214"
      },
      "minimax-m4": {
        "i": 0.88,
        "o": 3.41,
        "c": "USD",
        "n": "MiniMax M4"
      },
      "glm-5.4": {
        "i": 1.1765,
        "o": 4.1176,
        "c": "USD",
        "n": "GLM 5.4"
      },
      "step-5": {
        "i": 1.08,
        "o": 3.0888,
        "c": "USD",
        "n": "Step 5"
      }
    }
  },
  "minimax": {
    "name": "MiniMax 开放平台",
    "source": "https://www.minimaxi.com/pricing",
    "sourceDate": "2026-12-18",
    "models": {
      "minimax-m4": { "i": 5, "o": 20, "c": "CNY", "d": "缓存读取0.30" },
      "minimax-m4-highspeed": { "i": 10, "o": 40, "c": "CNY", "d": "高速版;仅按量付费" },
      "minimax-internal-model": { "i": 5, "o": 20, "c": "CNY" },
      "minimax-m3.1-flash": { "i": 1, "o": 4, "c": "CNY", "d": "缓存读取0.10" },
      "deepseek-flash": { "i": 1, "o": 4, "c": "CNY", "d": "三方模型;空闲时段价,高峰2/8" },
    }
  },
  "mimo-official": {
    "name": "小米MiMo",
    "source": "https://mimo.mi.com/docs/en-US/price/pay-as-you-go.md",
    "sourceDate": "2026-12-18",
    "models": {
      "mimo-v2.6-pro": {
        "i": 3,
        "o": 6,
        "c": "CNY",
        "n": "MiMo-V2.6-Pro",
        "d": "官方人民币3/6;Batch API 半价1.5/3;缓存命中0.025"
      },
      "mimo-v2.6-flash": {
        "i": 1,
        "o": 2,
        "c": "CNY",
        "n": "MiMo-V2.6-Flash",
        "d": "官方人民币1/2;Batch 半价"
      },
      "mimo-v2.6-pro-ultraspeed": {
        "i": 4.35,
        "o": 8.7,
        "c": "USD",
        "n": "MiMo-V2.6-Pro-UltraSpeed",
        "d": "约标准档10倍价;官方称20x速度"
      }
    }
  },
  "ppio": {
    "name": "PPIO 派欧云",
    "models": {
      "deepseek/deepseek-v4.1-flash-1214": { "i": 2, "o": 8, "c": "CNY" },
      "tencent/hy4-flash": { "i": 0.5, "o": 2, "c": "CNY" },
      "tencent/hy4": { "i": 3, "o": 9, "c": "CNY" },
      "moonshotai/kimi-k3.1-pro-highspeed": { "i": 26, "o": 136, "c": "CNY" },
      "moonshotai/kimi-k3.1-pro": { "i": 13, "o": 68, "c": "CNY" },
      "qwen/qwen3.8-flash": { "i": 0.8, "o": 2.7, "c": "CNY" },
      "minimax/minimax-m4-highspeed": { "i": 10, "o": 40, "c": "CNY" },
      "minimax/minimax-m4": { "i": 5, "o": 20, "c": "CNY" },
      "zai-org/glm-5.4": { "i": 8, "o": 28, "c": "CNY" },
      "zai-org/glm-5.3-flashX": { "i": 2, "o": 7, "c": "CNY" },
      "minimax/minimax-m3.1-flash": { "i": 1, "o": 4, "c": "CNY" },
      "deepseek/deepseek-v4.1-flash": { "i": 2, "o": 8, "c": "CNY" },
      "zai-org/glm-5.3-flash": { "i": 0.8, "o": 2.8, "c": "CNY" },
      "deepseek/deepseek-v4-flash-vision-exp": { "i": 3, "o": 9, "c": "CNY" },
      "zai-org/glm-5.3": { "i": 8, "o": 28, "c": "CNY" },
      "deepseek/deepseek-v4-pro-0813": { "i": 9, "o": 27, "c": "CNY" },
      "deepseek/deepseek-v4-flash-0731": { "i": 3, "o": 9, "c": "CNY" },
      "moonshotai/kimi-k3": { "i": 20, "o": 100, "c": "CNY" },
      "zai-org/glm-5.2": { "i": 8, "o": 28, "c": "CNY" },
      "moonshotai/kimi-k2.7-code": { "i": 6.5, "o": 27, "c": "CNY" },
      "minimax/minimax-m3": { "i": 4.2, "o": 16.8, "c": "CNY" },
      "deepseek/deepseek-v4-pro": { "i": 9, "o": 27, "c": "CNY" },
      "xiaomimimo/mimo-v2.6-pro-ultraspeed": { "i": 30, "o": 60, "c": "CNY" },
      "qwen/qwen4-35b-a3b": { "i": 0.4, "o": 2.4, "c": "CNY" },
      "stepfun/step-5": { "i": 7, "o": 20, "c": "CNY" },
      "qwen/qwen3-vl-plus": { "i": 3.017, "o": 30.107, "c": "CNY" },
      "qwen/qwen4-max": { "i": 10, "o": 30, "c": "CNY" },
      "inclusionai/ling-3.1-flash": { "i": 2, "o": 6, "c": "CNY" },
      "stepfun/step-5-preview": { "i": 7, "o": 20, "c": "CNY" },
      "xiaomimimo/mimo-v2.6-flash": { "i": 1, "o": 2, "c": "CNY" },
      "xiaomimimo/mimo-v2.6-pro": { "i": 3, "o": 6, "c": "CNY" },
      "qwen/qwen3.8-27b": { "i": 3, "o": 12, "c": "CNY" },
      "qwen/qwen3.8-2.4t-a95b": { "i": 12, "o": 36, "c": "CNY" },
      "qwen/qwen3.8-max": { "i": 12, "o": 36, "c": "CNY" },
      "qwen/qwen3.7-max": { "i": 12, "o": 36, "c": "CNY" },
      "qwen/qwen3.6-27b": { "i": 3, "o": 18, "c": "CNY" },
      "moonshotai/kimi-k2.6": { "i": 6.5, "o": 27, "c": "CNY" },
      "zai-org/glm-5.1": { "i": 8, "o": 28, "c": "CNY" },
      "minimax/minimax-m2.7-highspeed": { "i": 4.2, "o": 16.8, "c": "CNY" },
      "minimax/minimax-m2.7": { "i": 2.1, "o": 8.4, "c": "CNY" },
      "qwen/qwen3.5-27b": { "i": 1.8, "o": 14.4, "c": "CNY" },
      "qwen/qwen3.5-122b-a10b": { "i": 2, "o": 16, "c": "CNY" },
      "qwen/qwen3.5-35b-a3b": { "i": 1.6, "o": 12.8, "c": "CNY" },
      "qwen/qwen3.5-397b-a17b": { "i": 3, "o": 18, "c": "CNY" },
      "minimax/minimax-m2.5": { "i": 2.1, "o": 8.4, "c": "CNY" },
      "zai-org/glm-5": { "i": 6, "o": 22, "c": "CNY" },
      "moonshotai/kimi-k2.5": { "i": 4, "o": 21, "c": "CNY" },
      "zai-org/glm-4.7-flash": { "i": 0.5, "o": 3, "c": "CNY" },
      "zai-org/glm-4.7": { "i": 4, "o": 16, "c": "CNY" },
      "zai-org/autoglm-phone-9b-multilingual": { "i": 0.25, "o": 1, "c": "CNY" },
      "moonshotai/kimi-k2-thinking": { "i": 4, "o": 16, "c": "CNY" },
      "qwen/qwen3.6-35b-a3b": { "i": 1.8, "o": 10.8, "c": "CNY" },
      "zai-org/glm-4.6v": { "i": 2, "o": 6, "c": "CNY" },
      "zai-org/glm-4.6": { "i": 4, "o": 16, "c": "CNY" },
      "moonshotai/kimi-k2-0905": { "i": 4, "o": 16, "c": "CNY" },
      "moonshotai/kimi-k2-instruct": { "i": 4, "o": 16, "c": "CNY" },
      "zai-org/glm-4.5v": { "i": 4, "o": 12, "c": "CNY" },
      "ppio-4b": { "i": 0.2145, "o": 0.2145, "c": "CNY" },
      "zai-org/glm-4.5-air": { "i": 1.2, "o": 2, "c": "CNY" },
    }
  },
  "huawei-maas": {
    "name": "华为云MaaS",
    "source": "https://support.huaweicloud.com/price-maas/price-maas-0002.md",
    "sourceDate": "2026-12-18",
    "models": {
      "openPangu-2.1-Pro": { "i": 0.8, "o": 3.2, "c": "CNY" },
      "glm-5.4": { "i": 8, "o": 28, "c": "CNY" },
      "glm-5.3": { "i": 8, "o": 28, "c": "CNY" },
      "glm-5.2-arkts-spark": { "i": 9.6, "o": 33.6, "c": "CNY" },
      "glm-5.2": { "i": 8, "o": 28, "c": "CNY", "d": "时段1(8:00-20:59);时段2为5.6/19.6" },
      "deepseek-v4.1-flash-1017": { "i": 2, "o": 8, "c": "CNY", "d": "时段1;时段2为1/4" },
    }
  },
  "qiniu-ai": {
    "name": "七牛云AI推理",
    "source": "https://www.qiniu.com/ai/models",
    "sourceDate": "2026-12-18",
    "models": {
      "glm-5.4": { "i": 8, "o": 28, "c": "CNY" },
      "glm-5.2": { "i": 8, "o": 28, "c": "CNY" },
      "step-5": { "i": 7, "o": 20, "c": "CNY" },
      "minimax-m4": { "i": 5, "o": 20, "c": "CNY" },
      "minimax-m3": { "i": 2.1, "o": 8.4, "c": "CNY" },
      "kimi-k3": { "i": 20, "o": 100, "c": "CNY" },
      "kimi-k2.7-code": { "i": 6.5, "o": 27, "c": "CNY" },
      "deepseek-v4.1-flash-1214": { "i": 2, "o": 8, "c": "CNY", "d": "非缓存输入1~2元区间取高值" },
      "qwen3.8-max": { "i": 12, "o": 36, "c": "CNY" },
      "qwen3.7-max": { "i": 12, "o": 36, "c": "CNY" },
      "qwen3.7-plus": { "i": 2, "o": 8, "c": "CNY" },
      "qwen3.6-plus": { "i": 2, "o": 12, "c": "CNY" },
      "qwen3.5-plus": { "i": 0.8, "o": 4.8, "c": "CNY" },
    }
  },
  "kimi-official": {
    "name": "Kimi开放平台",
    "models": {
      "kimi-k3.1-pro": {
        "i": 2,
        "o": 10,
        "c": "USD",
        "n": "Kimi K3.1 Pro",
        "d": "标准模式;高速4/20;批量6折"
      }
    }
  }
}

/** Strip a provider prefix and lowercase, so `ZHIPU/GLM-5.3-Flash` == `glm-5.3-flash`. */
function normId(id) {
  const s = String(id || '').toLowerCase().trim()
  const slash = s.lastIndexOf('/')
  return slash >= 0 ? s.slice(slash + 1) : s
}

/**
 * Family key: the id with a trailing dated/numbered SKU suffix removed, so
 * `deepseek-v4.1-flash-1214` and `deepseek-v4.1-flash-1017` collapse to the
 * same family.
 *
 * Crucially, ONLY a trailing number counts as a version. A semantic suffix is a
 * DIFFERENT model, not another revision of the same one: `deepseek-v4.1-flash`
 * vs `deepseek-v4.1-flash-economy`, `minimax-m3` vs `minimax-m3.1-flash`, and
 * `kimi-k3` vs `kimi-k3.1-pro` must never collapse — matching them once handed
 * a model its sibling's price (m3 billed at m3.1-flash rates, k3 at k3.1-pro's).
 */
function priceFamilyKey(id) {
  return normId(id).replace(/[-_](\d{4,8})(?=$|[-_])/g, '').replace(/[-_]+$/, '')
}

/** Find one model in one provider table: exact, then version-sibling. */
function findInTable(table, model) {
  if (!table || !table.models) return null
  const keys = Object.keys(table.models)
  // 1) exact, then case/prefix-insensitive exact.
  const wanted = normId(model)
  const exact = keys.find(k => k === model) || keys.find(k => normId(k) === wanted)
  if (exact) return table.models[exact]
  // 2) same family, differing only by a trailing numbered SKU. Prefer the entry
  //    whose normalized id matches exactly, then the newest SKU.
  const fam = priceFamilyKey(model)
  if (!fam) return null
  const siblings = keys.filter(k => priceFamilyKey(k) === fam)
  if (!siblings.length) return null
  const sameNorm = siblings.find(k => normId(k) === wanted)
  if (sameNorm) return table.models[sameNorm]
  const versionOf = (id) => Number((normId(id).match(/(\d{4,8})(?=$|[-_])/g) || ['0']).pop()) || 0
  const newest = [...siblings].sort((a, b) => versionOf(b) - versionOf(a))[0]
  return table.models[newest] || null
}

/** Look up unit prices for one provider/model. Returns null when unknown. */
export function lookupPrice(provider, model) {
  // Provider ids in a profile vary (zai vs zhipu-official, xiaomi vs
  // mimo-official). Map common aliases before lookup.
  // Provider ids come from the user's profile and vary in spelling; the table is
  // keyed by the canonical channel names. Every alias here is a real id seen in
  // the desktop profile — `silicon-flow` (hyphen) vs `siliconflow`, `alicloud`
  // (DashScope) vs `aliyun-bailian`, `xiaomi` vs `mimo-official`. Missing one
  // silently returns null, which turns every cost decision on that channel into
  // a blind guess.
  const ALIASES = {
    zai: 'zhipu-official', xiaomi: 'mimo-official', miMo: 'mimo-official',
    valc: 'volcengine-ark', ark: 'volcengine-ark', volcengine: 'volcengine-ark',
    'silicon-flow': 'siliconflow', silicon: 'siliconflow',
    alicloud: 'aliyun-bailian', bailian: 'aliyun-bailian', dashscope: 'aliyun-bailian',
    'tencent': 'tencent-cloud', tencentcloud: 'tencent-cloud',
    deepseek: 'deepseek-official',
  }
  const key = ALIASES[provider] || provider
  // Channels that resell another channel's catalog at the SAME list price. The
  // `hy4` provider is 腾讯云(Hy通道): a different baseURL over TokenHub's own
  // catalog, so an id missing from its small table is not "unknown price", it is
  // the same price TokHub publishes. Without this, every model on that channel
  // looked unpriced and cost-aware routing silently refused to compare it.
  const SAME_PRICE_AS = {
    hy4: 'tencent-cloud',
    // tokenca lists the same mainstream catalog (deepseek/kimi/glm) at list price.
    tokenca: 'tencent-cloud',
  }
  const samePriceKey = SAME_PRICE_AS[key] || SAME_PRICE_AS[provider]
  const p = PRICE_TABLE[key] || PRICE_TABLE[provider]
  // Try the channel's own table first; only when the id is absent there fall back
  // to the channel it resells at list price.
  const tables = [p, samePriceKey ? PRICE_TABLE[samePriceKey] : null].filter(Boolean)
  if (!tables.length) return null
  for (const table of tables) {
    const hit = findInTable(table, model)
    if (hit) return hit
  }
  return null
}
