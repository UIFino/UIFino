import type { CatalogScrapedData } from "@/core/design-md";

export const pineconeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1184px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.pinecone.io/",
      desktopImg: "/catalog/pinecone/pages/home-desktop.webp",
      mobileImg: "/catalog/pinecone/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通透细线吸顶顶栏",
          nameEn: "Hairline Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 107px（移动端 140px，含顶部细长通告带），左侧松果徽标与右侧 0px 直角电蓝主按钮。",
          noteEn: "107px desktop / 140px mobile strip-plus-header pairing the Pinecone mark with a 0px-radius #002BFF CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.89 },
            mobile: { topPct: 0, heightPct: 1.71 }
          }
        },
        {
          index: "02",
          nameZh: "直角电蓝首屏与信任条",
          nameEn: "Cobalt Hero & Logo Strip",
          layoutZh: "左文右动效",
          layoutEn: "Hero + Logos",
          noteZh: "44px gtPlanar 700 紧凑标题搭配 #002BFF 直角主操作键与底部单色客户徽标横条。",
          noteEn: "44px bold gtPlanar headline paired with a crisp #002BFF action button and monochrome logo bar.",
          bounds: {
            desktop: { topPct: 1.89, heightPct: 10.21 },
            mobile: { topPct: 1.71, heightPct: 7.43 }
          }
        },
        {
          index: "03",
          nameZh: "统一密钥与多形态接入",
          nameEn: "One API Key Showcase",
          layoutZh: "左文右代码",
          layoutEn: "Copy + Console",
          noteZh: "展示单一 API Key 接入向量检索、重排与知识库的极简开发路径。",
          noteEn: "Clean architectural framing illustrating single-key access across database, reranking, and inference.",
          bounds: {
            desktop: { topPct: 12.1, heightPct: 9.58 },
            mobile: { topPct: 9.14, heightPct: 7.7 }
          }
        },
        {
          index: "04",
          nameZh: "规模化性价比与知识引擎",
          nameEn: "Scale & Knowledge Engine",
          layoutZh: "双列细线格",
          layoutEn: "2-Col Grid",
          noteZh: "暖灰 #E7E5E4 细线切分性价比对比图与智能体知识引擎分层模块。",
          noteEn: "Crisp #E7E5E4 hairline grid comparing serverless scale economics and agent knowledge pipelines.",
          bounds: {
            desktop: { topPct: 21.68, heightPct: 21.88 },
            mobile: { topPct: 16.84, heightPct: 28.14 }
          }
        },
        {
          index: "05",
          nameZh: "索引观测台与架构拆解",
          nameEn: "Index Visibility & Architecture",
          layoutZh: "多面板展示",
          layoutEn: "Multi-Panel",
          noteZh: "高密度展示实时索引状态、查询延迟指标与治理权限流。",
          noteEn: "Structured views surfacing live index telemetry, governance policies, and retrieval latency.",
          bounds: {
            desktop: { topPct: 43.56, heightPct: 18.33 },
            mobile: { topPct: 44.98, heightPct: 4.19 }
          }
        },
        {
          index: "06",
          nameZh: "工作原理与多栏页脚",
          nameEn: "Workflow & Sitemap Footer",
          layoutZh: "步骤加页脚",
          layoutEn: "Flow + Footer",
          noteZh: "以极简等宽标题串联工作原理步骤并收束于规整多栏白底页脚。",
          noteEn: "Concludes with a step-by-step architecture overview and balanced white multi-column footer.",
          bounds: {
            desktop: { topPct: 61.89, heightPct: 38.11 },
            mobile: { topPct: 49.17, heightPct: 50.83 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/product/",
      url: "https://www.pinecone.io/product/",
      desktopImg: "/catalog/pinecone/pages/features-desktop.webp",
      mobileImg: "/catalog/pinecone/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通透细线吸顶顶栏",
          nameEn: "Hairline Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 107px（移动端 140px，含通告条），跨产品频道保持一致。",
          noteEn: "Consistent 107px desktop / 140px mobile strip-plus-header across product pages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.18 },
            mobile: { topPct: 0, heightPct: 3.17 }
          }
        },
        {
          index: "02",
          nameZh: "产品总览首屏引导",
          nameEn: "Product Suite Hero",
          layoutZh: "左文右线图",
          layoutEn: "Hero + Graphic",
          noteZh: "介绍面向智能体的知识引擎矩阵与快速上手入口。",
          noteEn: "Introduces the agent knowledge engine suite alongside crisp isometric blueprint lines.",
          bounds: {
            desktop: { topPct: 4.18, heightPct: 16.18 },
            mobile: { topPct: 3.17, heightPct: 17.97 }
          }
        },
        {
          index: "03",
          nameZh: "全系产品能力一览表",
          nameEn: "Every Product at a Glance",
          layoutZh: "双列细线格",
          layoutEn: "2-Col Matrix",
          noteZh: "以极简直角边框拆解 Serverless、Dedicated、Assistant、BYOC 等核心产品线。",
          noteEn: "Sharp-cornered grid detailing Serverless, Dedicated, Assistant, BYOC, and Marketplace offerings.",
          bounds: {
            desktop: { topPct: 20.36, heightPct: 48.42 },
            mobile: { topPct: 21.14, heightPct: 44.28 }
          }
        },
        {
          index: "04",
          nameZh: "转化横幅与多栏页脚",
          nameEn: "Closing CTA & Sitemap Footer",
          layoutZh: "横幅加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "黑色主按钮 Start building 配标准多栏浅灰页脚。",
          noteEn: "High-contrast dark CTA action anchored by the structured multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 68.78, heightPct: 31.22 },
            mobile: { topPct: 65.42, heightPct: 34.58 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pinecone-sec-01",
      index: "01",
      nameZh: "通告条与 0px 直角顶栏",
      nameEn: "Strip & Sharp Global Header",
      selector: "<header>",
      bbox: "1440 × 107px (y: 0px)",
      img: "/catalog/pinecone/sections/01-header.webp",
      noteZh: "顶部电蓝/暖灰通告衔接 1px #E7E5E4 底边主导航与 0px 直角电蓝注册键。",
      noteEn: "Slim announcement strip paired with a crisp 1px #E7E5E4 ruled bar and 0px #002BFF button."
    },
    {
      id: "pinecone-sec-02",
      index: "02",
      nameZh: "知识记忆首屏主视觉",
      nameEn: "Agent Memory Display Hero",
      selector: "<section>",
      bbox: "1440 × 496px (y: 107px)",
      img: "/catalog/pinecone/sections/02-section.webp",
      noteZh: "44px 紧凑粗体主标题配淡蓝几何光晕背景与高辨识 #002BFF 主按钮。",
      noteEn: "44px tight bold title framed over a subtle blueprint wash and solid #002BFF action."
    },
    {
      id: "pinecone-sec-03",
      index: "03",
      nameZh: "单色企业客户徽标带",
      nameEn: "Enterprise Logo Bar",
      selector: "<section>",
      bbox: "1440 × 83px (y: 603px)",
      img: "/catalog/pinecone/sections/03-section.webp",
      noteZh: "紧凑单行排布核心企业客户黑白标志强化信任背书。",
      noteEn: "Minimal monochrome customer logo row anchoring the light engineering canvas."
    },
    {
      id: "pinecone-sec-04",
      index: "04",
      nameZh: "单密钥多形态接入面板",
      nameEn: "One API Key Panel",
      selector: "<div>",
      bbox: "1440 × 543px (y: 686px)",
      img: "/catalog/pinecone/sections/04-div.webp",
      noteZh: "极简直角边框组织代码示例与多场景检索调用演示。",
      noteEn: "Crisp sharp-cornered container framing API examples and retrieval workflows."
    },
    {
      id: "pinecone-sec-05",
      index: "05",
      nameZh: "规模性价比对比带",
      nameEn: "Scale Cost-Performance Band",
      selector: "<section>",
      bbox: "1440 × 479px (y: 1229px)",
      img: "/catalog/pinecone/sections/05-section.webp",
      noteZh: "清爽暖灰细框配清晰电蓝强调柱对比延迟与成本指标。",
      noteEn: "Warm #E7E5E4 hairline frames showcasing cost and latency benchmarks with cobalt accents."
    },
    {
      id: "pinecone-sec-06",
      index: "06",
      nameZh: "智能体知识引擎矩阵",
      nameEn: "Knowledge Engine Capabilities",
      selector: "<section>",
      bbox: "1440 × 761px (y: 1708px)",
      img: "/catalog/pinecone/sections/06-section.webp",
      noteZh: "整齐双/三栏结构呈现治理、多租户隔离与高并发检索。",
      noteEn: "Structured capability layout detailing enterprise governance, multi-tenancy, and retrieval speed."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白底模块面",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "60.0%"
    },
    {
      roleZh: "极浅灰蓝主画布",
      roleEn: "Off-White Page Canvas",
      cssVar: "--brand-canvas",
      hex: "#FBFBFC",
      share: "38.9%"
    },
    {
      roleZh: "标志性电光钴蓝",
      roleEn: "Electric Cobalt CTA",
      cssVar: "--brand-accent",
      hex: "#002BFF",
      share: "0.6%"
    },
    {
      roleZh: "暖炭黑主标题色",
      roleEn: "Warm Stone Ink",
      cssVar: "--brand-ink",
      hex: "#1C1917",
      share: "0.2%"
    },
    {
      roleZh: "暖灰正文辅助字",
      roleEn: "Muted Stone Copy",
      cssVar: "--brand-muted",
      hex: "#57534E",
      share: "0.1%"
    },
    {
      roleZh: "1px 暖石细边框",
      roleEn: "Warm Stone Border",
      cssVar: "--brand-border",
      hex: "#E7E5E4",
      share: "0.1%"
    },
    {
      roleZh: "冰晶青微光点缀",
      roleEn: "Cyan Highlight Wash",
      cssVar: "--brand-cyan",
      hex: "#8BF6FF",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "gtPlanar",
      freeAlternative: "Space Grotesk",
      size: "44px",
      weight: "700",
      lineHeight: "48.4px (1.10)",
      tracking: "-0.88px (-0.02em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 44px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; color: #1C1917;"
    },
    {
      level: "H2 Section",
      detectedFamily: "gtPlanar",
      freeAlternative: "Space Grotesk",
      size: "32px",
      weight: "700",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.6px (-0.019em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.2; letter-spacing: -0.019em; color: #1C1917;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Helvetica",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #57534E;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "500",
      lineHeight: "21px (1.50)",
      tracking: "1.8px (0.12em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 500; line-height: 1.5; letter-spacing: 0.12em; color: #57534E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 直角电蓝主按钮",
      targetEn: "0px Sharp Cobalt Primary CTA",
      radius: "0px",
      border: "1px solid #002BFF",
      shadow: "none",
      extra: "height: 39px · padding: 0 16px",
      cssSnippet: "height: 39px; padding: 0 16px; border-radius: 0px; background: #002BFF; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暖石细框架构卡片",
      targetEn: "Stone Hairline Grid Card",
      radius: "0px",
      border: "1px solid #E7E5E4",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E7E5E4; border-radius: 0px;"
    },
    {
      targetZh: "吸顶通透底边导航栏",
      targetEn: "Crisp Bordered Global Header",
      radius: "0px",
      border: "1px solid #E7E5E4",
      shadow: "none",
      extra: "height: 74px · border-bottom only",
      cssSnippet: "height: 74px; background: #FBFBFC; border-bottom: 1px solid #E7E5E4;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光蓝直角主行动按钮",
      targetEn: "Electric Cobalt Sharp CTA",
      restBg: "#002BFF",
      restBorder: "#002BFF",
      restColor: "#FFFFFF",
      hoverBg: "#001FD6",
      hoverBorder: "#001FD6",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".pinecone-cta { background: #002BFF; color: #FFFFFF; border-radius: 0px; transition: background-color 150ms ease; }\n.pinecone-cta:hover { background: #001FD6; }"
    },
    {
      targetZh: "暖石描边次级按钮",
      targetEn: "Stone Outline Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#E7E5E4",
      restColor: "#1C1917",
      hoverBg: "#F1F5F9",
      hoverBorder: "#002BFF",
      hoverColor: "#002BFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".pinecone-ghost { background: #FFFFFF; border: 1px solid #E7E5E4; color: #1C1917; border-radius: 0px; transition: all 150ms ease; }\n.pinecone-ghost:hover { background: #F1F5F9; border-color: #002BFF; color: #002BFF; }"
    }
  ]
};
