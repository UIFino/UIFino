import type { CatalogScrapedData } from "@/core/design-md";

export const cartesiaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://cartesia.ai/",
      desktopImg: "/catalog/cartesia/pages/home-desktop.webp",
      mobileImg: "/catalog/cartesia/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纸白细边全局导航栏",
          nameEn: "Hairline White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，#FEFEFE 底配 1px #E4E3DB 暖灰细底边，左侧翠绿几何星标，右侧 8px 圆角 #309D4B Try Cartesia 按钮。",
          noteEn: "64px #FEFEFE navbar with 1px #E4E3DB bottom rule, emerald Cartesia emblem, and #309D4B Try Cartesia button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.17 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "实时语音首屏与声波圆阵",
          nameEn: "Realtime Voice Hero & Orbs",
          layoutZh: "居中声波阵",
          layoutEn: "Centered Orbs",
          noteZh: "40px PP Kyoto 温暖编辑衬线标题居中呈现，下方排开翠绿与暖灰渐变音频球试听节点。",
          noteEn: "40px PP Kyoto editorial headline centered above interactive verdant emerald voice orb controls.",
          bounds: {
            desktop: { topPct: 1.17, heightPct: 19.83 },
            mobile: { topPct: 0.65, heightPct: 14.35 }
          }
        },
        {
          index: "03",
          nameZh: "语音代理实战案例与模型",
          nameEn: "Voice Agent Cases & Models",
          layoutZh: "双列图文卡",
          layoutEn: "2-Col Showcase",
          noteZh: "暖石色 #F3F2EF 与淡绿 #F1FAF2 卡片交替展示真实客户通话数据与低延迟语音模型能力。",
          noteEn: "Warm stone #F3F2EF and soft-mint #F1FAF2 cards pairing customer stories with low-latency model demos.",
          bounds: {
            desktop: { topPct: 21, heightPct: 41 },
            mobile: { topPct: 15, heightPct: 33 }
          }
        },
        {
          index: "04",
          nameZh: "安全合规与多语言能力区",
          nameEn: "Enterprise Trust & Languages",
          layoutZh: "双栏卡片格",
          layoutEn: "2-Col Trust",
          noteZh: "以极淡 #E4E3DB 暖细边框列出 49 种语言支持、SOC 2 安全与超快首字延迟基准。",
          noteEn: "Warm hairline grid detailing 49-language support, enterprise security, and latency benchmarks.",
          bounds: {
            desktop: { topPct: 62, heightPct: 21.03 },
            mobile: { topPct: 48, heightPct: 16.07 }
          }
        },
        {
          index: "05",
          nameZh: "暖纸多栏站点页脚",
          nameEn: "Warm Paper Sitemap Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "清爽暖白五列目录配底部版权与状态链接，延续宁静科研美学。",
          noteEn: "Calm multi-column warm-white footer organizing product, research, and developer documentation links.",
          bounds: {
            desktop: { topPct: 83.03, heightPct: 16.97 },
            mobile: { topPct: 64.07, heightPct: 35.93 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://cartesia.ai/pricing",
      desktopImg: "/catalog/cartesia/pages/pricing-desktop.webp",
      mobileImg: "/catalog/cartesia/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纸白细边全局导航栏",
          nameEn: "Hairline White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，跨路由保持完全统一的顶部细线导航。",
          noteEn: "64px consistent hairline global navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.29 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "多档套餐卡片与用量滑块",
          nameEn: "Tier Cards & Usage Estimator",
          layoutZh: "多列卡片格",
          layoutEn: "Plans + Slider",
          noteZh: "简洁暖白套餐卡配合交互式额度估算条，主推档以 #309D4B 翠绿按钮标示。",
          noteEn: "Clean tier cards with an interactive character/minute estimator highlighted by #309D4B CTAs.",
          bounds: {
            desktop: { topPct: 1.29, heightPct: 36.71 },
            mobile: { topPct: 0.64, heightPct: 31.36 }
          }
        },
        {
          index: "03",
          nameZh: "全量 API 功能对比矩阵",
          nameEn: "Full Feature Comparison Table",
          layoutZh: "多列对账表",
          layoutEn: "Compare Table",
          noteZh: "暖灰 #E4E3DB 细线整齐对齐并发限制、克隆音色与企业部署细项。",
          noteEn: "Hairline-ruled capability table covering concurrency, voice cloning, and SLA tiers.",
          bounds: {
            desktop: { topPct: 38, heightPct: 43.3 },
            mobile: { topPct: 32, heightPct: 32.75 }
          }
        },
        {
          index: "04",
          nameZh: "暖纸多栏站点页脚",
          nameEn: "Warm Paper Sitemap Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "与首页统一的五栏暖纸页脚。",
          noteEn: "Consistent 5-column warm-white sitemap footer.",
          bounds: {
            desktop: { topPct: 81.3, heightPct: 18.7 },
            mobile: { topPct: 64.75, heightPct: 35.25 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cartesia-sec-01",
      index: "01",
      nameZh: "纸白细边全局导航栏",
      nameEn: "Hairline White Top Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/cartesia/sections/01-header.webp",
      noteZh: "实测 64px 高，#FEFEFE 底板配 1px #E4E3DB 细底边与 #309D4B 翠绿 Try Cartesia 按钮。",
      noteEn: "Measured 64px #FEFEFE navbar with 1px #E4E3DB divider and crisp #309D4B primary CTA."
    },
    {
      id: "cartesia-sec-02",
      index: "02",
      nameZh: "实时语音首屏与翠绿圆阵",
      nameEn: "Realtime Voice Orb Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/cartesia/sections/02-div.webp",
      noteZh: "温润编辑衬线标题居中呈现，配合一排翠绿/浅灰交互声波圆点试听组件。",
      noteEn: "Centered editorial serif headline above interactive emerald and stone voice sample orbs."
    },
    {
      id: "cartesia-sec-03",
      index: "03",
      nameZh: "语音模型低延迟互动卡",
      nameEn: "Voice Model Interactive Card",
      selector: "<section>",
      bbox: "1440 × 822px (y: 1972px)",
      img: "/catalog/cartesia/sections/04-models.webp",
      noteZh: "浅灰暖石底搭配简洁音频播放器与单色品牌微标，克制而富研究感。",
      noteEn: "Warm neutral card framing minimal audio demos and subtle monochrome partner accents."
    },
    {
      id: "cartesia-sec-04",
      index: "04",
      nameZh: "多语言与等距绿网展示区",
      nameEn: "Multilingual & Green Grid Band",
      selector: "<section>",
      bbox: "1440 × 822px (y: 3397px)",
      img: "/catalog/cartesia/sections/05-showcase.webp",
      noteZh: "淡薄荷绿 #F1FAF2 与暖纸底穿插等距矢量网格，呈现全球语音基础设施覆盖。",
      noteEn: "Soft #F1FAF2 mint accent paired with isometric vector schematics over warm paper."
    },
    {
      id: "cartesia-sec-05",
      index: "05",
      nameZh: "暖纸多栏站点页脚",
      nameEn: "Warm Paper Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 4550px)",
      img: "/catalog/cartesia/sections/03-footer.webp",
      noteZh: "简洁舒朗的暖白五栏站点地图与版权说明。",
      noteEn: "Airy 5-column warm-white sitemap footer anchoring the research brand."
    }
  ],
  measuredColors: [
    {
      roleZh: "微暖纯白主画布",
      roleEn: "Warm White Canvas",
      cssVar: "--cartesia-canvas",
      hex: "#FEFEFE",
      share: "69.6%"
    },
    {
      roleZh: "极淡暖纸表面色",
      roleEn: "Soft Linen Surface",
      cssVar: "--cartesia-surface",
      hex: "#F9F9F8",
      share: "10.9%"
    },
    {
      roleZh: "暖石卡片辅助底",
      roleEn: "Warm Stone Block",
      cssVar: "--cartesia-stone",
      hex: "#F3F2EF",
      share: "9.4%"
    },
    {
      roleZh: "暖灰 1px 细边框",
      roleEn: "Linen Hairline Border",
      cssVar: "--cartesia-border",
      hex: "#E4E3DB",
      share: "4.9%"
    },
    {
      roleZh: "薄荷淡绿提示底",
      roleEn: "Soft Mint Highlight",
      cssVar: "--cartesia-mint",
      hex: "#F1FAF2",
      share: "0.7%"
    },
    {
      roleZh: "主文字炭棕墨黑",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--cartesia-ink",
      hex: "#1E1C1A",
      share: "1.5%"
    },
    {
      roleZh: "次级暖灰说明字",
      roleEn: "Secondary Warm Muted",
      cssVar: "--cartesia-muted",
      hex: "#525150",
      share: "0.8%"
    },
    {
      roleZh: "品牌翠绿主强调",
      roleEn: "Brand Verdant Green",
      cssVar: "--cartesia-accent",
      hex: "#309D4B",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "PP Kyoto",
      freeAlternative: "Newsreader",
      size: "40px",
      weight: "500",
      lineHeight: "46px (1.15)",
      tracking: "-0.4px (-0.01em)",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 40px; font-weight: 500; line-height: 1.15; letter-spacing: -0.01em; color: #1E1C1A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "PP Kyoto",
      freeAlternative: "Newsreader",
      size: "26px",
      weight: "500",
      lineHeight: "33.8px (1.30)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 26px; font-weight: 500; line-height: 1.3; color: #1E1C1A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ABC Diatype",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525150;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "品牌翠绿主按钮（Try Cartesia）",
      targetEn: "Verdant Green Primary CTA",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 36px · padding: 0 16px · bg: #309D4B",
      cssSnippet:
        "height: 36px; padding: 0 16px; border-radius: 8px; background: #309D4B; color: #F9F9F8; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暖石细框展示卡片",
      targetEn: "Warm Stone Hairline Card",
      radius: "12px",
      border: "1px solid #E4E3DB",
      shadow: "none",
      extra: "background: #F3F2EF",
      cssSnippet:
        "background: #F3F2EF; border: 1px solid #E4E3DB; border-radius: 12px;"
    },
    {
      targetZh: "细边纯白吸顶顶栏",
      targetEn: "Hairline Global Header",
      radius: "0px",
      border: "1px solid #E4E3DB",
      shadow: "none",
      extra: "height: 64px · background: #FEFEFE",
      cssSnippet:
        "height: 64px; background: #FEFEFE; border-bottom: 1px solid #E4E3DB;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翠绿主行动按钮（Try Cartesia）",
      targetEn: "Primary Verdant Action CTA",
      restBg: "#309D4B",
      restBorder: "#309D4B",
      restColor: "#F9F9F8",
      hoverBg: "#26823D",
      hoverBorder: "#26823D",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".cartesia-cta { background: #309D4B; color: #F9F9F8; border-radius: 8px; transition: background-color 150ms ease; }\n.cartesia-cta:hover { background: #26823D; }"
    },
    {
      targetZh: "暖灰描边次级按钮",
      targetEn: "Warm Linen Secondary Button",
      restBg: "#F9F9F8",
      restBorder: "#E4E3DB",
      restColor: "#1E1C1A",
      hoverBg: "#F1FAF2",
      hoverBorder: "#309D4B",
      hoverColor: "#1E1C1A",
      transition: "150ms ease",
      cssSnippet:
        ".cartesia-ghost { background: #F9F9F8; border: 1px solid #E4E3DB; color: #1E1C1A; border-radius: 8px; transition: all 150ms ease; }\n.cartesia-ghost:hover { background: #F1FAF2; border-color: #309D4B; }"
    }
  ]
};
