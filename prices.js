/**
 * dsh-auto-model-router — bundled price table (MAINTAINER ASSET).
 * Generated from provider-models-prices.csv on 2026-12-18.
 * DO NOT edit by hand; update the CSV and regenerate. Prices are public list
 * prices from each provider's official pricing page; snapshot date per row is
 * in the source CSV. Unit: per 1M tokens. i=input, o=output, c=currency, n=display name, d=note.
 */
export const PRICE_TABLE = {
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
    "models": {
      "deepseek/deepseek-v4.1-flash-1214": {
        "i": 0.034,
        "o": 0.4,
        "c": "USD",
        "n": "DeepSeek V4.1 Flash 1214",
        "d": "聚合平台多provider路由"
      },
      "deepseek/deepseek-v4.1-flash-1017": {
        "i": 0.036,
        "o": 0.5,
        "c": "USD",
        "n": "DeepSeek V4.1 Flash 1017"
      },
      "deepseek/deepseek-v4-pro-0813": {
        "i": 0.5491,
        "o": 1.647,
        "c": "USD",
        "n": "DeepSeek V4 Pro 0813"
      },
      "moonshotai/kimi-k3.1-pro": {
        "i": 0.21,
        "o": 8,
        "c": "USD",
        "n": "Kimi K3.1 Pro",
        "d": "输入便宜输出极贵"
      },
      "minimax/minimax-m4": {
        "i": 0.8,
        "o": 3.1,
        "c": "USD",
        "n": "MiniMax M4"
      },
      "zai-org/glm-5.3-flash": {
        "i": 0.042,
        "o": 0.184,
        "c": "USD",
        "n": "GLM-5.3-Flash"
      },
      "zai-org/glm-5.4": {
        "i": 1.2,
        "o": 4,
        "c": "USD",
        "n": "GLM-5.4"
      },
      "tencent/hy4-flash": {
        "i": 0.035,
        "o": 0.1405,
        "c": "USD",
        "n": "Hy4 Flash"
      },
      "xiaomi/mimo-v2.6-flash": {
        "i": 0.14,
        "o": 0.28,
        "c": "USD",
        "n": "MiMo-V2.6-Flash"
      },
      "stepfun/step-5": {
        "i": 1,
        "o": 2.7,
        "c": "USD",
        "n": "Step 5"
      }
    }
  },
  "deepinfra": {
    "name": "DeepInfra",
    "models": {
      "deepseek-ai/DeepSeek-V4.1-Flash-1214": {
        "i": 0.098,
        "o": 0.294,
        "c": "USD",
        "n": "DeepSeek V4.1 Flash 1214",
        "d": "51% off"
      },
      "deepseek-ai/DeepSeek-V4-Pro-0813": {
        "i": 1.3,
        "o": 2.6,
        "c": "USD",
        "n": "DeepSeek V4 Pro 0813"
      },
      "moonshotai/Kimi-K3.1-Pro": {
        "i": 1.9,
        "o": 9.5,
        "c": "USD",
        "n": "Kimi K3.1 Pro"
      }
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
  "mimo-official": {
    "name": "小米MiMo",
    "models": {
      "mimo-v2.6-pro": {
        "i": 0.435,
        "o": 0.87,
        "c": "USD",
        "n": "MiMo-V2.6-Pro",
        "d": "国内3/6元;异步批量5折"
      },
      "mimo-v2.6-flash": {
        "i": 0.14,
        "o": 0.28,
        "c": "USD",
        "n": "MiMo-V2.6-Flash",
        "d": "国内1/2元"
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

/** Look up unit prices for one provider/model. Returns null when unknown. */
export function lookupPrice(provider, model) {
  // Provider ids in a profile vary (zai vs zhipu-official, xiaomi vs
  // mimo-official). Map common aliases before lookup.
  const ALIASES = { zai: 'zhipu-official', xiaomi: 'mimo-official', miMo: 'mimo-official', valc: 'volcengine-ark', ark: 'volcengine-ark' }
  const key = ALIASES[provider] || provider
  const p = PRICE_TABLE[key] || PRICE_TABLE[provider]
  if (!p) return null
  if (p.models[model]) return p.models[model]
  // fuzzy: model id may carry a version suffix not in the table
  const keys = Object.keys(p.models)
  const exact = keys.find(k => k === model)
  if (exact) return p.models[exact]
  const base = keys.find(k => model.startsWith(k) || k.startsWith(model))
  return base ? p.models[base] : null
}
