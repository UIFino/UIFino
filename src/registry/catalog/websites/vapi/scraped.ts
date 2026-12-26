import type { CatalogScrapedData } from "@/core/design-md";

export const vapiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1296px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://vapi.ai/",
      desktopImg: "/catalog/vapi/pages/home-desktop.webp",
      mobileImg: "/catalog/vapi/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告绿条与白底导航栏",
          nameEn: "Green Strip & White Bar",
          layoutZh: "双层单行",
          layoutEn: "2-Row Topbar",
          noteZh: "高度 112px，顶部深绿公告带衔接纯白导航栏、Vapi 几何字标与黑白双 CTA。",
          noteEn: "112px header pairing a dark-emerald announcement strip with a white navbar and crisp dual CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.1 },
            mobile: { topPct: 0, heightPct: 1.64 }
          }
        },
        {
          index: "02",
          nameZh: "翡翠极光语音代理首屏",
          nameEn: "Emerald Aurora Voice Hero",
          layoutZh: "左对齐叠层",
          layoutEn: "Left Hero",
          noteZh: "深邃黑绿极光摄影底板配 80px 紧排白字标题与实时语音通话体验组件。",
          noteEn: "Dark emerald aurora backdrop framing an 80px tight-tracked display headline and live voice call widget.",
          bounds: {
            desktop: { topPct: 2.1, heightPct: 15.9 },
            mobile: { topPct: 1.64, heightPct: 11.86 }
          }
        },
        {
          index: "03",
          nameZh: "客户背书与深色仪表盘",
          nameEn: "Proof & Dark Dashboard",
          layoutZh: "双栏图文",
          layoutEn: "2-Col Split",
          noteZh: "纯白底板上呈亚马逊 Ring 客户证言、核心平台宣言与暖橙暗黑监控台实图。",
          noteEn: "Pure-white canvas presenting enterprise proof, unified platform statement, and a dark-amber telemetry UI.",
          bounds: {
            desktop: { topPct: 18, heightPct: 23 },
            mobile: { topPct: 13.5, heightPct: 21 }
          }
        },
        {
          index: "04",
          nameZh: "薄荷绿横条与企业案例",
          nameEn: "Mint Strip & Case Cards",
          layoutZh: "通栏加卡片",
          layoutEn: "Strip + Cards",
          noteZh: "高亮薄荷绿（#62F6B5）行动条承接企业级能力列表与 Kavak、Unity、Intuit 案例卡片。",
          noteEn: "Vibrant mint (#62F6B5) CTA ribbon leading into enterprise capabilities and Kavak/Unity/Intuit proof cards.",
          bounds: {
            desktop: { topPct: 41, heightPct: 42.5 },
            mobile: { topPct: 34.5, heightPct: 44 }
          }
        },
        {
          index: "05",
          nameZh: "核心指标与纯黑页脚",
          nameEn: "Scale Stats & Dark Footer",
          layoutZh: "五列加目录",
          layoutEn: "Stats + Footer",
          noteZh: "白底通话指标矩阵（1 Billion、99.99%、<500ms）后收束于纯黑五列目录与巨型字标。",
          noteEn: "Crisp KPI strip followed by a pure-black multi-column directory and oversized Vapi wordmark.",
          bounds: {
            desktop: { topPct: 83.5, heightPct: 16.5 },
            mobile: { topPct: 78.5, heightPct: 21.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://vapi.ai/pricing",
      desktopImg: "/catalog/vapi/pages/pricing-desktop.webp",
      mobileImg: "/catalog/vapi/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页双层顶部导航栏",
          nameEn: "Pricing Dual Topbar",
          layoutZh: "双层单行",
          layoutEn: "2-Row Topbar",
          noteZh: "高度 112px，与首页保持完全一致的深绿公告带与纯白主导航。",
          noteEn: "112px dual-row bar matching the homepage emerald banner and white navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.13 },
            mobile: { topPct: 0, heightPct: 1.08 }
          }
        },
        {
          index: "02",
          nameZh: "定价页极简白底首屏",
          nameEn: "Minimal Pricing Hero",
          layoutZh: "居中标题",
          layoutEn: "Centered Title",
          noteZh: "清爽白底居中展示定价主标题与按量计费导语。",
          noteEn: "Clean white heading introducing usage-based voice agent pricing.",
          bounds: {
            desktop: { topPct: 2.13, heightPct: 6.18 },
            mobile: { topPct: 1.08, heightPct: 3.85 }
          }
        },
        {
          index: "03",
          nameZh: "分钟用量实时测算器",
          nameEn: "Usage Cost Calculator",
          layoutZh: "左控右算",
          layoutEn: "Split Calc",
          noteZh: "可配置语音模型、TTS 与并发通话滑块，右侧深绿结果卡实时汇总单价。",
          noteEn: "Interactive sliders for STT/LLM/TTS providers paired with a live cost summary card.",
          bounds: {
            desktop: { topPct: 8.31, heightPct: 43.03 },
            mobile: { topPct: 4.93, heightPct: 46.71 }
          }
        },
        {
          index: "04",
          nameZh: "暗底企业成功服务档位",
          nameEn: "Dark Success Packages",
          layoutZh: "四列网格",
          layoutEn: "4-Col Grid",
          noteZh: "深黑高对比板块横向陈列四档支持服务方案与 SLA 权益明细。",
          noteEn: "High-contrast dark band presenting four tiered support packages and SLA benefits.",
          bounds: {
            desktop: { topPct: 51.34, heightPct: 21.63 },
            mobile: { topPct: 51.64, heightPct: 28.31 }
          }
        },
        {
          index: "05",
          nameZh: "常见问题与极光尾横幅",
          nameEn: "FAQ & Aurora Banner",
          layoutZh: "叠层收口",
          layoutEn: "FAQ + Banner",
          noteZh: "浅底折叠问答列表下接暗绿极光全幅行动召唤区。",
          noteEn: "Minimal FAQ accordion anchored by a full-bleed emerald aurora CTA banner.",
          bounds: {
            desktop: { topPct: 72.97, heightPct: 19.94 },
            mobile: { topPct: 79.95, heightPct: 14.1 }
          }
        },
        {
          index: "06",
          nameZh: "深黑目录与版权页脚",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "多列目录",
          layoutEn: "Sitemap Grid",
          noteZh: "全黑底部导航矩阵收束开发文档、合规链接与品牌字标。",
          noteEn: "Pure-black footer uniting documentation links, compliance info, and wordmark.",
          bounds: {
            desktop: { topPct: 92.91, heightPct: 7.09 },
            mobile: { topPct: 94.05, heightPct: 5.95 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "vapi-sec-01",
      index: "01",
      nameZh: "绿条公告与白底导航",
      nameEn: "Green Strip & Navbar",
      selector: "<header>",
      bbox: "1440 × 112px (y: 0px)",
      img: "/catalog/vapi/sections/01-header.webp",
      noteZh: "112px 双层顶栏，深绿公告条下方承载纯白导航、Vapi 字标与黑白双 CTA。",
      noteEn: "112px dual header combining a dark-emerald announcement bar with a clean white navbar."
    },
    {
      id: "vapi-sec-02",
      index: "02",
      nameZh: "翡翠极光语音首屏",
      nameEn: "Emerald Aurora Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 112px)",
      img: "/catalog/vapi/sections/02-hero.webp",
      noteZh: "暗绿流体光晕背景衬托 80px 紧排白字标题与可交互语音通话演示框。",
      noteEn: "Flowing dark-emerald aurora backdrop framing the tight-tracked headline and live voice widget."
    },
    {
      id: "vapi-sec-03",
      index: "03",
      nameZh: "统一平台与监控台UI",
      nameEn: "Unified Platform UI",
      selector: "<section>",
      bbox: "1440 × 860px (y: 952px)",
      img: "/catalog/vapi/sections/03-platform.webp",
      noteZh: "纯白底板上左侧简洁陈述开发体验，右侧嵌置深炭暖橙语音代理监控面板。",
      noteEn: "Clean white band pairing concise developer copy with an embedded dark-amber agent dashboard."
    },
    {
      id: "vapi-sec-04",
      index: "04",
      nameZh: "薄荷行动条与企业能力",
      nameEn: "Mint CTA & Enterprise",
      selector: "<section>",
      bbox: "1440 × 860px (y: 1812px)",
      img: "/catalog/vapi/sections/04-enterprise.webp",
      noteZh: "高饱和薄荷绿（#62F6B5）横条与下方深色企业徽标栏形成鲜明视觉节奏切换。",
      noteEn: "Electric mint (#62F6B5) action strip creating crisp contrast above the dark logo bar and enterprise features."
    },
    {
      id: "vapi-sec-05",
      index: "05",
      nameZh: "品牌案例与通话故事",
      nameEn: "Customer Proof Cards",
      selector: "<section>",
      bbox: "1440 × 860px (y: 2672px)",
      img: "/catalog/vapi/sections/05-customers.webp",
      noteZh: "大比例实拍影像与暗色半透明遮罩衬托 Kavak、Unity、Intuit 规模化部署案例。",
      noteEn: "Full-bleed photography and dark overlay cards detailing Kavak, Unity, and Intuit deployments."
    },
    {
      id: "vapi-sec-06",
      index: "06",
      nameZh: "指标收口与纯黑页脚",
      nameEn: "KPI Strip & Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 841px (y: 4480px)",
      img: "/catalog/vapi/sections/06-footer.webp",
      noteZh: "白底核心延迟与并发数据栏衔接纯黑目录页脚与醒目 Vapi 品牌字标。",
      noteEn: "White latency/scale metric row anchored by a pure-black sitemap footer and brand wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas-light",
      hex: "#FEFEFE",
      share: "40.2%"
    },
    {
      roleZh: "纯黑对比展示舞台",
      roleEn: "Pure Black Stage",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "23.3%"
    },
    {
      roleZh: "冷白次级区块衬底",
      roleEn: "Soft White Surface",
      cssVar: "--brand-surface-light",
      hex: "#FBFBFB",
      share: "13.8%"
    },
    {
      roleZh: "深墨蓝黑暗夜基底",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas-dark",
      hex: "#0E0E13",
      share: "12.8%"
    },
    {
      roleZh: "深炭灰卡片容器底",
      roleEn: "Charcoal Card Surface",
      cssVar: "--brand-dark-card",
      hex: "#2A2A2A",
      share: "4.5%"
    },
    {
      roleZh: "荧光薄荷绿主强调",
      roleEn: "Electric Mint Accent",
      cssVar: "--brand-mint",
      hex: "#62F6B5",
      share: "1.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Avantt",
      freeAlternative: "Plus Jakarta Sans",
      size: "80px",
      weight: "600",
      lineHeight: "81.6px (1.02)",
      tracking: "-4px (-0.05em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 76px; font-weight: 600; line-height: 1.02; letter-spacing: -0.045em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Avantt",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "500",
      lineHeight: "40px (1.00)",
      tracking: "-2.32px (-0.058em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 40px; font-weight: 500; line-height: 1.05; letter-spacing: -0.04em; color: #0E0E13;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Avantt",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "500",
      lineHeight: "28px (1.17)",
      tracking: "-0.72px (-0.03em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 24px; font-weight: 500; line-height: 1.17; letter-spacing: -0.03em; color: #0E0E13;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #55555F;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑主联系销售按钮",
      targetEn: "Primary Contact CTA",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.15)",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 12px; background: #000000; color: #FAFAFA; border: 1px solid rgba(255,255,255,0.15);"
    },
    {
      targetZh: "荧光薄荷绿通栏横带",
      targetEn: "Electric Mint Ribbon",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #62F6B5 · color: #0E0E13",
      cssSnippet: "background: #62F6B5; color: #0E0E13; padding: 20px 24px;"
    },
    {
      targetZh: "暗夜语音通话交互卡",
      targetEn: "Voice Call Widget",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      shadow: "none",
      extra: "background: rgba(14, 14, 19, 0.72)",
      cssSnippet: "border-radius: 12px; background: rgba(14,14,19,0.72); border: 1px solid rgba(255,255,255,0.14); backdrop-filter: blur(12px);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主要行动按钮",
      targetEn: "Primary Black Button",
      restBg: "#000000",
      restBorder: "rgba(255,255,255,0.15)",
      restColor: "#FAFAFA",
      hoverBg: "#1F1F26",
      hoverBorder: "rgba(255,255,255,0.28)",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".vapi-cta { background: #000000; color: #FAFAFA; border-radius: 12px; transition: background-color 300ms cubic-bezier(0.4, 0, 0.2, 1); }\n.vapi-cta:hover { background: #1F1F26; }"
    },
    {
      targetZh: "薄荷绿强调主按钮",
      targetEn: "Mint Accent Action",
      restBg: "#62F6B5",
      restBorder: "#62F6B5",
      restColor: "#0E0E13",
      hoverBg: "#7FF8C4",
      hoverBorder: "#7FF8C4",
      hoverColor: "#0E0E13",
      transition: "200ms ease",
      cssSnippet: ".vapi-mint { background: #62F6B5; color: #0E0E13; border-radius: 12px; transition: background-color 200ms ease; }\n.vapi-mint:hover { background: #7FF8C4; }"
    }
  ]
};
