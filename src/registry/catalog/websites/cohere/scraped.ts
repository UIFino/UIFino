import type { CatalogScrapedData } from "@/core/design-md";

export const cohereScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://cohere.com/",
      desktopImg: "/catalog/cohere/pages/home-desktop.jpg",
      mobileImg: "/catalog/cohere/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "60px 极净白底编辑顶栏与胶囊入口",
          nameEn: "60px Editorial White Header & Pill Navigation",
          layoutZh: "左双环 cohere 标识 + 居中轻巧链接 + 右纯白/炭黑联系入口",
          layoutEn: "Left Organic Cohere Mark + Center Links + Right Contact CTA",
          noteZh: "60px 极简白底顶栏克制呈现企业 AI 平台导航，让全部视觉注意力聚焦于下方巨幅人文衬线标题。",
          noteEn: "Restrained 60px pure white header yielding complete visual dominance to the 96px editorial serif hero below.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "96px CohereText 衬线首屏与暖橄榄金景深 North 智能体窗口",
          nameEn: "96px CohereText Serif Hero & Warm Olive-Gold North Agent Frame",
          layoutZh: "居中 96px 人文衬线（Your AI. / Your rules.）+ 暖橄榄光影摄影画框 + 悬浮白卡 North Agents 台",
          layoutEn: "Centered 96px Editorial Serif + Warm Olive Photographic Frame + North Agents UI",
          noteZh: "纯白 #FFFFFF 画布中央排布 96px 纤雅常规字重 CohereText 衬线大字，下方以充满自然温暖气息的橄榄金散景摄影衬托清爽白底 North 企业智能体工作台。",
          noteEn: "Pure #FFFFFF canvas pairing a serene 96px CohereText serif headline with a warm olive-amber photographic backdrop framing the crisp white North Agents workspace.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 16.23 },
            mobile: { topPct: 0.85, heightPct: 17.15 }
          }
        },
        {
          index: "03",
          nameZh: "Command 模型家族、Embed 检索增强与企业私有部署段",
          nameEn: "Command Models, Embed RAG & Private Enterprise Deployment",
          layoutZh: "杂志式大留白分栏 + 模型性能与安全治理卡片",
          layoutEn: "Editorial Generous Splits + Model & Governance Cards",
          noteZh: "拆解 Command、Embed、Rerank 企业级大模型体系与跨云私有化数据主权部署。",
          noteEn: "Details the Command, Embed, and Rerank model suite alongside private VPC and air-gapped enterprise deployments.",
          bounds: {
            desktop: { topPct: 17, heightPct: 45 },
            mobile: { topPct: 18, heightPct: 45 }
          }
        },
        {
          index: "04",
          nameZh: "全球行业案例、研究博客与深炭企业页脚",
          nameEn: "Enterprise Case Studies, Research & Charcoal Footer",
          layoutZh: "客户故事卡 + 演示转化带 + 深炭 #17171C 多栏页脚",
          layoutEn: "Customer Cards + Demo Band + #17171C Charcoal Footer",
          noteZh: "以深炭黑 #17171C 多栏杂志页脚收束模型文档、研究论文、安全中心与商业合作。",
          noteEn: "Concludes in a poised #17171C charcoal footer indexing model docs, research papers, trust center, and sales.",
          bounds: {
            desktop: { topPct: 62, heightPct: 38 },
            mobile: { topPct: 63, heightPct: 37 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://cohere.com/pricing",
      desktopImg: "/catalog/cohere/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/cohere/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "60px 极简白底顶栏 + 导航与入口",
          layoutEn: "60px Minimal White Header + Nav",
          noteZh: "60px 顶栏承接产品导航与企业联系入口。",
          noteEn: "60px header linking products, docs, and enterprise sales.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.95 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "按百万 Token 计费表与企业私有化报价卡",
          nameEn: "Per-Million-Token API Pricing & Private Cloud Tiers",
          layoutZh: "清晰模型计费矩阵 + 免费试用到定制集群档位",
          layoutEn: "Model Token Matrix + Trial to Dedicated Cluster Tiers",
          noteZh: "以杂志级明晰表格列示 Command、Embed、Rerank 输入输出单价与企业私有云部署选项。",
          noteEn: "Lists transparent input/output token pricing for Command, Embed, and Rerank alongside dedicated enterprise clusters.",
          bounds: {
            desktop: { topPct: 0.95, heightPct: 49.05 },
            mobile: { topPct: 0.85, heightPct: 49.15 }
          }
        },
        {
          index: "03",
          nameZh: "常见问答、安全合规与深炭页脚",
          nameEn: "Billing FAQ, Enterprise Compliance & Charcoal Footer",
          layoutZh: "问答列表 + 转化带 + 深炭多栏页脚",
          layoutEn: "FAQ + Closing CTA + Charcoal Footer",
          noteZh: "解答吞吐保障、数据零留存承诺与私有云集成，并收束至全站导航页脚。",
          noteEn: "Covers throughput SLAs, zero-data-retention guarantees, and private cloud setup above the footer.",
          bounds: {
            desktop: { topPct: 50, heightPct: 50 },
            mobile: { topPct: 50, heightPct: 50 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cohere-sec-01",
      index: "01",
      nameZh: "96px CohereText 人文衬线首屏与暖橄榄光影画幅",
      nameEn: "96px CohereText Editorial Serif Hero & Warm Olive Frame",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/cohere/sections/hero.jpg",
      noteZh: "#FFFFFF 纯白编辑画布配 96px 细雅衬线大字（Your AI. / Your rules.），以温润自然橄榄金散景框起干净白底 North 智能体界面。",
      noteEn: "#FFFFFF editorial canvas pairing a 96px light-serif statement with a warm olive-gold photographic frame around the crisp white North workspace."
    },
    {
      id: "cohere-sec-02",
      index: "02",
      nameZh: "企业级大模型家族与私有化可控架构",
      nameEn: "Enterprise Model Suite & Sovereign Deployment",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/cohere/sections/features.jpg",
      noteZh: "在 #F2F2F2 极浅灰与 #FFFFFF 卡片中以杂志般舒展留白呈现多语种企业模型矩阵。",
      noteEn: "Presents multilingual enterprise models inside calm #F2F2F2 and #FFFFFF editorial grid cards."
    },
    {
      id: "cohere-sec-03",
      index: "03",
      nameZh: "行业实景应用与安全治理背书",
      nameEn: "Industry Deployments & Enterprise Security Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/cohere/sections/showcase.jpg",
      noteZh: "突出金融、制造、医疗与政府机构的高安全零数据留存落地案例。",
      noteEn: "Highlights regulated enterprise deployments across finance, manufacturing, and healthcare."
    },
    {
      id: "cohere-sec-04",
      index: "04",
      nameZh: "深炭黑杂志级多栏企业页脚",
      nameEn: "Charcoal Editorial Multi-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/cohere/sections/footer.jpg",
      noteZh: "在 #17171C 沉稳深炭底上收束模型、研究、文档与安全合规入口。",
      noteEn: "Closes on poised #17171C charcoal indexing models, research, documentation, and trust center."
    }
  ],
  measuredColors: [
    { roleZh: "纯净杂志白主画布", roleEn: "Pure Editorial White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "58.0%" },
    { roleZh: "柔雾浅灰次级面", roleEn: "Soft Mist Gray Surface", cssVar: "--brand-surface", hex: "#F2F2F2", share: "15.4%" },
    { roleZh: "深炭黑夜色页脚底", roleEn: "Poised Charcoal Dark Surface", cssVar: "--brand-charcoal", hex: "#17171C", share: "10.2%" },
    { roleZh: "自然森林深绿品牌色", roleEn: "Organic Forest Green Accent", cssVar: "--brand-accent", hex: "#39594D", share: "5.2%" },
    { roleZh: "暖橄榄琥珀画框色", roleEn: "Warm Olive-Amber Backdrop", cssVar: "--brand-olive", hex: "#A58A52", share: "3.8%" },
    { roleZh: "纯黑衬线大标墨色", roleEn: "Pure Black Serif Ink", cssVar: "--brand-ink", hex: "#000000", share: "3.4%" },
    { roleZh: "冷紫灰辅助说明文字", roleEn: "Muted Slate-Violet Copy", cssVar: "--brand-muted", hex: "#73738A", share: "2.4%" },
    { roleZh: "极细结构描边线", roleEn: "Fine Editorial Hairline", cssVar: "--brand-border", hex: "#DFDFE5", share: "1.6%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "CohereText",
      freeAlternative: "Newsreader",
      size: "96px",
      weight: "400",
      lineHeight: "98px (1.02)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 96px; font-weight: 400; line-height: 1.02; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "CohereText",
      freeAlternative: "Newsreader",
      size: "44px",
      weight: "400",
      lineHeight: "50px (1.14)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 44px; font-weight: 400; line-height: 1.14; color: #17171C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Unica77 Cohere Web",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #73738A;"
    },
    {
      level: "API & Token Mono",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"IBM Plex Mono\", monospace; font-size: 13px; color: #17171C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "有机摄影画幅圆角窗框（North Workspace）",
      targetEn: "Organic Photographic Backdrop Showcase Frame",
      radius: "16px",
      border: "1px solid #DFDFE5",
      shadow: "0 18px 44px rgba(23, 23, 28, 0.08)",
      extra: "warm olive-amber bokeh nature photography framing crisp white UI",
      cssSnippet: "border-radius: 16px; overflow: hidden; padding: 32px; background: linear-gradient(135deg, #39594D, #A58A52);"
    },
    {
      targetZh: "极简胶囊导航与行动按钮",
      targetEn: "Minimal Full-Pill Action CTA",
      radius: "9999px",
      border: "1px solid #17171C",
      shadow: "none",
      extra: "background: #17171C · color: #FFFFFF · quiet editorial luxury",
      cssSnippet: "padding: 10px 22px; border-radius: 9999px; background: #17171C; color: #FFFFFF; font-size: 14px;"
    },
    {
      targetZh: "极浅灰杂志排版信息卡",
      targetEn: "Soft Mist Editorial Feature Card",
      radius: "12px",
      border: "1px solid #E5E5EA",
      shadow: "none",
      extra: "background: #F2F2F2 · flat zero-shadow typography-first blocks",
      cssSnippet: "background: #F2F2F2; border: 1px solid #E5E5EA; border-radius: 12px; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭全圆角主行动按钮",
      targetEn: "Charcoal Full-Pill Primary CTA",
      restBg: "#17171C",
      restBorder: "#17171C",
      restColor: "#FFFFFF",
      hoverBg: "#39594D",
      hoverBorder: "#39594D",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".ch-btn-primary { background: #17171C; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease; }\n.ch-btn-primary:hover { background: #39594D; }"
    },
    {
      targetZh: "纯白细框次级按钮",
      targetEn: "White Hairline Outlined CTA",
      restBg: "#FFFFFF",
      restBorder: "#17171C",
      restColor: "#17171C",
      hoverBg: "#F2F2F2",
      hoverBorder: "#17171C",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".ch-btn-outline { background: #FFFFFF; border: 1px solid #17171C; color: #17171C; border-radius: 9999px; transition: all 150ms ease; }\n.ch-btn-outline:hover { background: #F2F2F2; }"
    }
  ]
};
