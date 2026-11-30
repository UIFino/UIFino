import type { CatalogScrapedData } from "@/core/design-md";

export const heliconeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.helicone.ai/",
      desktopImg: "/catalog/helicone/pages/home-desktop.jpg",
      mobileImg: "/catalog/helicone/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "晴空蓝通告条与清爽白顶栏",
          nameEn: "Sky-Blue Announcement Bar & Crisp White Header",
          layoutZh: "天蓝通告条 + 纯白顶栏 + 6.3K 星标 + 晴空蓝按钮",
          layoutEn: "Sky Banner + White Header + 6.3K Stars + Sky CTA",
          noteZh: "顶部 #0EA5E9 晴空蓝横幅发布并购动态，下方极净纯白顶栏展示立体螺旋图标、6.3K GitHub 星标与 6px 圆角晴空蓝 Log In 按钮。",
          noteEn: "#0EA5E9 sky-blue announcement strip above a clean white header carrying the helical cube mark, 6.3K GitHub stars, and a 6px sky-blue Log In button.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.97
            },
            mobile: {
              topPct: 0,
              heightPct: 0.87
            }
          }
        },
        {
          index: "02",
          nameZh: "84px 双色大标、悬浮模型卡与实时看板首屏",
          nameEn: "84px Dual-Tone Hero, Floating Model Cards & Live Dashboard",
          layoutZh: "左 84px 黑蓝双色主标 + 右倾角模型卡片阵 + 下方明亮分析看板",
          layoutEn: "Left 84px Black/Sky Hero + Right Tilted Model Tiles + Bright Dashboard",
          noteZh: "纯白 #FFFFFF 画布左侧配 YC 徽标与 84px Inter 600 黑蓝双色主标（Build Reliable / AI Apps），右侧错落悬浮 OpenAI / Anthropic / DeepSeek / Groq / Gemini 白卡片，下方紧贴真实明亮多色请求与成本看板。",
          noteEn: "Crisp #FFFFFF hero pairing YC/Product Hunt badges and an 84px Inter 600 black-and-sky headline with floating white AI provider tiles above a bright live telemetry dashboard.",
          bounds: {
            desktop: {
              topPct: 0.97,
              heightPct: 19.03
            },
            mobile: {
              topPct: 0.87,
              heightPct: 20.13
            }
          }
        },
        {
          index: "03",
          nameZh: "一行代理网关接入与多模型智能路由段",
          nameEn: "One-Line AI Gateway Proxy & Smart Model Routing",
          layoutZh: "代码块对比 + 网关延迟与容灾特性卡",
          layoutEn: "One-Line Code Diff + Gateway Routing Cards",
          noteZh: "演示仅修改一行 Base URL 即接入 100+ 大模型统一路由、自动降级回退与语义缓存。",
          noteEn: "Demonstrates one-line Base URL integration for 100+ model routing, automatic fallbacks, and semantic caching.",
          bounds: {
            desktop: {
              topPct: 20,
              heightPct: 26
            },
            mobile: {
              topPct: 21,
              heightPct: 26
            }
          }
        },
        {
          index: "04",
          nameZh: "成本分布分析、会话回放与提示词实验区",
          nameEn: "Cost Analytics, Session Replay & Prompt Experiments",
          layoutZh: "浅灰描边白卡 + 饼图折线看板实景",
          layoutEn: "Light-Bordered Cards + Cost Chart Previews",
          noteZh: "聚焦大模型 API 费用按用户与模型维度拆解、请求日志检索与线上回归评测。",
          noteEn: "Details per-user and per-model cost attribution, structured request logs, and prompt regression testing.",
          bounds: {
            desktop: {
              topPct: 46,
              heightPct: 32
            },
            mobile: {
              topPct: 47,
              heightPct: 31
            }
          }
        },
        {
          index: "05",
          nameZh: "企业合规背书、转化横幅与浅色页脚",
          nameEn: "Enterprise Compliance, Closing CTA & Light Footer",
          layoutZh: "SOC 2 认证条 + 晴空蓝行动区 + 多栏浅色页脚",
          layoutEn: "Compliance Badges + Sky CTA + Multi-Col Light Footer",
          noteZh: "收束 7 天免费试用入口、开源仓库、模型价格计算工具与完整文档索引。",
          noteEn: "Concludes with a 7-day trial CTA, open-source links, model pricing tools, and sitemap footer.",
          bounds: {
            desktop: {
              topPct: 78,
              heightPct: 22
            },
            mobile: {
              topPct: 78,
              heightPct: 22
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.helicone.ai/pricing",
      desktopImg: "/catalog/helicone/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/helicone/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "品牌标识 + 主导航链接 + 核心行动按钮",
          layoutEn: "Brand Mark + Primary Links + Action CTA",
          noteZh: "固定于页面顶部的导航条（约 76px），承接核心文档、定价与登录注册入口。",
          noteEn: "Top navigation bar (~76px) anchoring brand mark, navigation links, and primary sign-up CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.16
            },
            mobile: {
              topPct: 0,
              heightPct: 0.87
            }
          }
        },
        {
          index: "02",
          nameZh: "按请求量分级报价卡",
          nameEn: "Request-Volume Pricing Tier Cards",
          layoutZh: "纯白顶栏 + 免费/专业/企业三档报价卡",
          layoutEn: "White Header + Hobby/Pro/Enterprise Cards",
          noteZh: "以明快天蓝徽标区分免费版每月 10 万请求额度、Pro 按席位计费与企业自托管方案。",
          noteEn: "Breaks down Hobby free tiers, Pro per-seat collaboration, and Enterprise self-hosted plans in crisp light cards.",
          bounds: {
            desktop: {
              topPct: 1.16,
              heightPct: 40.84
            },
            mobile: {
              topPct: 0.87,
              heightPct: 43.13
            }
          }
        },
        {
          index: "03",
          nameZh: "全量网关与可观测规格对照表及页脚",
          nameEn: "Gateway & Observability Feature Matrix & Footer",
          layoutZh: "规格对照表 + 常见问答 + 页脚",
          layoutEn: "Comparison Matrix + FAQ + Footer",
          noteZh: "逐项对比网关吞吐、缓存命中、数据保留周期、HIPAA/SOC 2 安全项及底部导航。",
          noteEn: "Details gateway rate limits, caching, retention windows, and HIPAA/SOC 2 compliance above the footer.",
          bounds: {
            desktop: {
              topPct: 42,
              heightPct: 58
            },
            mobile: {
              topPct: 44,
              heightPct: 56
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "helicone-sec-01",
      index: "01",
      nameZh: "84px 晴空蓝双色主标、悬浮模型卡与明亮看板",
      nameEn: "84px Sky-Blue Hero, Floating Model Tiles & Bright Dashboard",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/helicone/sections/hero.jpg",
      noteZh: "#FFFFFF 明亮画布搭配 84px 黑蓝双色主标题、倾角悬浮的大模型白卡片以及紧随其后的浅色实时数据看板，亲和直观。",
      noteEn: "#FFFFFF bright canvas pairing an 84px black/sky headline, tilted white AI provider tiles, and an immediate light-mode analytics dashboard."
    },
    {
      id: "helicone-sec-02",
      index: "02",
      nameZh: "一行代理接入与多模型智能路由模块",
      nameEn: "One-Line Gateway Proxy & Routing Section",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/helicone/sections/features.jpg",
      noteZh: "以 #F8FAFC 浅雾灰卡片与 #E2F1FD 冰蓝徽章直观演示多模型故障切换与缓存加速。",
      noteEn: "Uses #F8FAFC soft surfaces and #E2F1FD ice-blue accents to illustrate multi-provider fallbacks and caching."
    },
    {
      id: "helicone-sec-03",
      index: "03",
      nameZh: "请求日志、会话回放与费用归因模块",
      nameEn: "Request Logs, Sessions & Cost Attribution",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/helicone/sections/showcase.jpg",
      noteZh: "在干净浅色界面中呈现按模型分组的成本环形图、延迟分布与用户会话追踪表。",
      noteEn: "Presents per-model cost donut charts, latency trends, and session traces inside crisp white dashboard frames."
    },
    {
      id: "helicone-sec-04",
      index: "04",
      nameZh: "浅色开源开发者导航页脚",
      nameEn: "Light Open-Source Developer Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/helicone/sections/footer.jpg",
      noteZh: "收束文档、LLM 成本工具、开源仓库与企业安全入口。",
      noteEn: "Indexes documentation, LLM cost calculators, GitHub repos, and enterprise security resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净亮白主画布",
      roleEn: "Pure Bright White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "58.0%"
    },
    {
      roleZh: "极浅雾灰次级底",
      roleEn: "Cool Fog Surface",
      cssVar: "--brand-surface",
      hex: "#F8FAFC",
      share: "16.5%"
    },
    {
      roleZh: "浅灰看板容器面",
      roleEn: "Light Gray Panel Surface",
      cssVar: "--brand-elevated",
      hex: "#F3F4F6",
      share: "8.2%"
    },
    {
      roleZh: "晴空蓝核心品牌主色",
      roleEn: "Sky Blue Primary Accent",
      cssVar: "--brand-accent",
      hex: "#0EA5E9",
      share: "6.8%"
    },
    {
      roleZh: "冰蓝柔和选中底色",
      roleEn: "Ice Blue Active Tint",
      cssVar: "--brand-sky-tint",
      hex: "#E2F1FD",
      share: "3.5%"
    },
    {
      roleZh: "深墨黑高对比主标",
      roleEn: "Obsidian Headline Ink",
      cssVar: "--brand-ink",
      hex: "#09090B",
      share: "3.0%"
    },
    {
      roleZh: "石板灰辅助阅读正文",
      roleEn: "Slate Muted Body Ink",
      cssVar: "--brand-muted",
      hex: "#5D6673",
      share: "2.4%"
    },
    {
      roleZh: "浅灰结构细描边",
      roleEn: "Light Slate Border",
      cssVar: "--brand-border",
      hex: "#D1D5DC",
      share: "1.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "84px",
      weight: "600",
      lineHeight: "88px (1.05)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 84px; font-weight: 600; line-height: 1.05; letter-spacing: -0.03em; color: #09090B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "600",
      lineHeight: "48px (1.20)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 40px; font-weight: 600; line-height: 1.2; color: #09090B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5D6673;"
    },
    {
      level: "Dashboard Metrics & Mono",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; color: #334155;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "晴空蓝 8px 主行动按钮（Try for free）",
      targetEn: "Sky Blue 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "0 4px 14px rgba(14, 165, 233, 0.25)",
      extra: "background: #0EA5E9 · color: #FFFFFF · crisp arrow affordance",
      cssSnippet: "padding: 12px 24px; border-radius: 8px; background: #0EA5E9; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "悬浮倾角 AI 模型图标白卡",
      targetEn: "Floating Tilted Model Provider Tile",
      radius: "16px",
      border: "1px solid #F0F0F0",
      shadow: "0 14px 36px rgba(15, 23, 42, 0.08)",
      extra: "background: #FFFFFF · playful tilted cluster on pure white",
      cssSnippet: "background: #FFFFFF; border: 1px solid #F0F0F0; border-radius: 16px; box-shadow: 0 14px 36px rgba(15,23,42,0.08);"
    },
    {
      targetZh: "14px 圆角明亮实时看板窗口",
      targetEn: "14px Bright Live Telemetry Frame",
      radius: "14px",
      border: "1px solid #E2E8F0",
      shadow: "0 12px 40px rgba(15, 23, 42, 0.06)",
      extra: "background: #FFFFFF · #E2F1FD active timeframe pills",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; box-shadow: 0 12px 40px rgba(15,23,42,0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "晴空蓝 8px 主行动键",
      targetEn: "Sky Blue 8px Primary CTA",
      restBg: "#0EA5E9",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#0284C7",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".hc-btn-primary { background: #0EA5E9; color: #FFFFFF; border-radius: 8px; transition: background-color 160ms ease; }\n.hc-btn-primary:hover { background: #0284C7; }"
    },
    {
      targetZh: "浅灰顶栏联系按钮（Contact us）",
      targetEn: "Soft Gray Header Button",
      restBg: "#F3F4F6",
      restBorder: "transparent",
      restColor: "#09090B",
      hoverBg: "#E2F1FD",
      hoverBorder: "#0EA5E9",
      hoverColor: "#0284C7",
      transition: "160ms ease",
      cssSnippet: ".hc-btn-soft { background: #F3F4F6; border: 1px solid transparent; color: #09090B; border-radius: 6px; transition: all 160ms ease; }\n.hc-btn-soft:hover { background: #E2F1FD; border-color: #0EA5E9; color: #0284C7; }"
    }
  ]
};
