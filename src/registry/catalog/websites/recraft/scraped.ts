import type { CatalogScrapedData } from "@/core/design-md";

export const recraftScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.recraft.ai/",
      desktopImg: "/catalog/recraft/pages/home-desktop.jpg",
      mobileImg: "/catalog/recraft/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "电紫公告与胶囊顶栏",
          nameEn: "Announcement & Pill Navbar",
          layoutZh: "单行悬浮条",
          layoutEn: "Floating Pill",
          noteZh: "顶部电紫公告条配悬浮黑底圆角胶囊导航，左侧品牌标、居中菜单、右侧白底登录与电黄 Try Recraft 按钮。",
          noteEn: "Electric-violet announcement strip above a floating black rounded nav pill with logo, links, Sign in, and #FFFF00 CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.02 },
            mobile: { topPct: 0, heightPct: 1.14 }
          }
        },
        {
          index: "02",
          nameZh: "全幅艺术摄影首屏",
          nameEn: "Editorial Portrait Hero",
          layoutZh: "满幅叠字图",
          layoutEn: "Full-Bleed Hero",
          noteZh: "大片级时尚人像摄影铺满首屏，左下叠置 74px 斜体粗标与电黄 #FFFF00 Start creating 按钮。",
          noteEn: "Full-bleed editorial portrait layered with 74px bold italic display type and a sharp #FFFF00 primary CTA.",
          bounds: {
            desktop: { topPct: 1.02, heightPct: 7.17 },
            mobile: { topPct: 1.14, heightPct: 8.47 }
          }
        },
        {
          index: "03",
          nameZh: "设计团队信任徽标栏",
          nameEn: "Designer Trust Logo Strip",
          layoutZh: "单行徽标带",
          layoutEn: "Logo Strip",
          noteZh: "纯黑底横排 Netflix、Asana、Uber、Miro、Microsoft 等灰白单色品牌标。",
          noteEn: "Single monochrome row of enterprise design team logos set cleanly on #000000.",
          bounds: {
            desktop: { topPct: 8.19, heightPct: 1.77 },
            mobile: { topPct: 9.61, heightPct: 2 }
          }
        },
        {
          index: "04",
          nameZh: "多端集成场景展示",
          nameEn: "Multi-Surface Workflow Band",
          layoutZh: "三列样机卡",
          layoutEn: "3-Col Mockups",
          noteZh: "并列展示品牌帆布袋样机、Python API 代码与 Claude MCP 插件矢量出图界面。",
          noteEn: "Three crisp cards contrasting brand mockups, Python API snippet, and Claude MCP SVG generation.",
          bounds: {
            desktop: { topPct: 9.96, heightPct: 9.87 },
            mobile: { topPct: 11.61, heightPct: 9.63 }
          }
        },
        {
          index: "05",
          nameZh: "矢量图形生成能力展示",
          nameEn: "Vector Generation Showcase",
          layoutZh: "撞色居中图",
          layoutEn: "Bold Vector",
          noteZh: "高饱和红底黄线矢量插画居中爆发，直观演绎无锯齿 SVG 路径生成。",
          noteEn: "High-chroma crimson and yellow vector illustration highlighting editable SVG output.",
          bounds: {
            desktop: { topPct: 19.83, heightPct: 7.9 },
            mobile: { topPct: 21.24, heightPct: 7.09 }
          }
        },
        {
          index: "06",
          nameZh: "内置审美风格控制区",
          nameEn: "Aesthetic Mastery Gallery",
          layoutZh: "黑白影棚图",
          layoutEn: "Studio Media",
          noteZh: "低饱和黑白雕塑感摄影与暗框切换，凸显艺术指导级光影表现。",
          noteEn: "High-contrast monochrome studio art direction emphasizing lighting and composition control.",
          bounds: {
            desktop: { topPct: 27.73, heightPct: 8.99 },
            mobile: { topPct: 28.33, heightPct: 7.45 }
          }
        },
        {
          index: "07",
          nameZh: "复杂提示词精准理解区",
          nameEn: "Prompt Understanding Demos",
          layoutZh: "图文对比组",
          layoutEn: "Prompt Grid",
          noteZh: "多组人物肖像与复杂场景长提示词同屏对照，验证构图与文本渲染准确性。",
          noteEn: "Group portrait and complex scene renders paired with detailed prompt chips.",
          bounds: {
            desktop: { topPct: 36.72, heightPct: 14.01 },
            mobile: { topPct: 35.78, heightPct: 10.87 }
          }
        },
        {
          index: "08",
          nameZh: "多场景资产一致性应用",
          nameEn: "Asset Scene Consistency",
          layoutZh: "满宽剧照带",
          layoutEn: "Scene Strip",
          noteZh: "把同一品牌资产置入多元写实环境，保持材质与色相统一。",
          noteEn: "Single product and character assets placed consistently across photorealistic environments.",
          bounds: {
            desktop: { topPct: 50.73, heightPct: 9.19 },
            mobile: { topPct: 46.65, heightPct: 9.01 }
          }
        },
        {
          index: "09",
          nameZh: "免训练风格锁与社区画廊",
          nameEn: "Zero-Shot Styles & Community",
          layoutZh: "瀑布流画册",
          layoutEn: "Style Masonry",
          noteZh: "以深黑网格展示定制风格画风与创作者真实评价。",
          noteEn: "Dark curated gallery of custom brand styles paired with concise designer testimonials.",
          bounds: {
            desktop: { topPct: 59.92, heightPct: 17.08 },
            mobile: { topPct: 55.66, heightPct: 20.84 }
          }
        },
        {
          index: "10",
          nameZh: "电紫工作台召唤与巨型页脚",
          nameEn: "Violet Studio CTA & Footer",
          layoutZh: "撞色加巨标",
          layoutEn: "CTA + Wordmark",
          noteZh: "整块 #6A3EFF 电紫画布托起白色 Studio 界面，底部以全宽巨型 RECRAFT 白标收束。",
          noteEn: "Full-bleed #6A3EFF violet band frames the Studio workspace above a monumental white RECRAFT wordmark footer.",
          bounds: {
            desktop: { topPct: 77, heightPct: 23 },
            mobile: { topPct: 76.5, heightPct: 23.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.recraft.ai/pricing",
      desktopImg: "/catalog/recraft/pages/pricing-desktop.webp",
      mobileImg: "/catalog/recraft/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅色定价标题区",
          nameEn: "Light Pricing Intro",
          layoutZh: "居中大标题",
          layoutEn: "Centered Title",
          noteZh: "定价页切换为清爽浅灰白画布（#F8F8F6），上方配年付月付切换胶囊。",
          noteEn: "Pricing switches to a crisp light canvas with a compact billing cycle toggle.",
          bounds: {
            desktop: { topPct: 0, heightPct: 10 },
            mobile: { topPct: 0, heightPct: 7 }
          }
        },
        {
          index: "02",
          nameZh: "个人与创作者多档套餐",
          nameEn: "Creator Plan Tier Cards",
          layoutZh: "四列套餐卡",
          layoutEn: "4-Col Plans",
          noteZh: "桌面端四列并排比较免费与付费档位，主推套餐配电紫高亮描边；移动端纵排堆叠。",
          noteEn: "Four side-by-side cards with a violet-highlighted recommended tier; stacked vertically on mobile.",
          bounds: {
            desktop: { topPct: 10, heightPct: 23 },
            mobile: { topPct: 7, heightPct: 39 }
          }
        },
        {
          index: "03",
          nameZh: "团队方案与常见问题折页",
          nameEn: "Teams & FAQ Accordion",
          layoutZh: "细线问答表",
          layoutEn: "FAQ Accordion",
          noteZh: "大留白双栏折叠 FAQ 与企业 API 说明，以 1px 浅灰分隔线维持秩序。",
          noteEn: "Generously spaced FAQ accordion and enterprise API notes divided by subtle 1px hairlines.",
          bounds: {
            desktop: { topPct: 33, heightPct: 54 },
            mobile: { topPct: 46, heightPct: 47 }
          }
        },
        {
          index: "04",
          nameZh: "浅色简洁站点页脚",
          nameEn: "Light Sitemap Footer",
          layoutZh: "多列目录格",
          layoutEn: "Compact Footer",
          noteZh: "清晰呈现产品、法律条款与社交链接，保持浅色模式闭环。",
          noteEn: "Clean multi-column links completing the light-surface pricing route.",
          bounds: {
            desktop: { topPct: 87, heightPct: 13 },
            mobile: { topPct: 93, heightPct: 7 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "recraft-sec-01",
      index: "01",
      nameZh: "全幅艺术首屏与悬浮导航",
      nameEn: "Editorial Hero & Floating Nav",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/recraft/sections/01-section.webp",
      noteZh: "电紫公告条配悬浮黑底胶囊顶栏，下方大片级红白夹克人像叠置斜体粗标与 #FFFF00 Start creating 按钮。",
      noteEn: "Violet top bar, floating black pill navigation, editorial portrait, bold italic hero title, and #FFFF00 primary CTA."
    },
    {
      id: "recraft-sec-02",
      index: "02",
      nameZh: "设计团队信任徽标栏",
      nameEn: "Trusted Designer Logo Strip",
      selector: "<section>",
      bbox: "1440 × 194px (y: 900px)",
      img: "/catalog/recraft/sections/02-section.webp",
      noteZh: "纯黑底色极简灰白客户标志带，留白充分、节奏利落。",
      noteEn: "Minimal monochrome client logo strip anchored on pure #000000."
    },
    {
      id: "recraft-sec-03",
      index: "03",
      nameZh: "多端样机与代码集成卡",
      nameEn: "Mockups & API Integration Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1094px)",
      img: "/catalog/recraft/sections/03-section.webp",
      noteZh: "三列等宽亮白大圆角卡片，对比展示帆布包样机、Python API 与 MCP 矢量出图。",
      noteEn: "Three bright white rounded cards highlighting brand mockups, Python SDK, and MCP vector generation."
    },
    {
      id: "recraft-sec-04",
      index: "04",
      nameZh: "高饱和矢量生成展示区",
      nameEn: "Vector Generation Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2179px)",
      img: "/catalog/recraft/sections/04-section.webp",
      noteZh: "鲜红撞色矢量艺术画作横跨屏幕中央，视觉冲击力极强。",
      noteEn: "Vivid crimson vector illustration showcasing crisp editable SVG generation."
    },
    {
      id: "recraft-sec-05",
      index: "05",
      nameZh: "内置审美风格影棚展区",
      nameEn: "Aesthetic Mastery Gallery",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3046px)",
      img: "/catalog/recraft/sections/05-section.webp",
      noteZh: "戏剧化黑白雕塑光影构图，突出高端杂志级默认美学。",
      noteEn: "Dramatic monochrome studio photography highlighting built-in art direction."
    },
    {
      id: "recraft-sec-06",
      index: "06",
      nameZh: "复杂提示词理解实拍组",
      nameEn: "Prompt Understanding Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4034px)",
      img: "/catalog/recraft/sections/06-section.webp",
      noteZh: "青灰调群像摄影检验多人构图与复杂提示词还原能力。",
      noteEn: "Teal-toned group photography demonstrating complex multi-subject prompt fidelity."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑画廊主画布",
      roleEn: "Pure Black Gallery Canvas",
      cssVar: "--recraft-canvas",
      hex: "#000000",
      share: "70.9%"
    },
    {
      roleZh: "电紫活动撞色块",
      roleEn: "Electric Violet Campaign",
      cssVar: "--recraft-violet",
      hex: "#6A3EFF",
      share: "6.5%"
    },
    {
      roleZh: "深炭卡片表层色",
      roleEn: "Obsidian Surface",
      cssVar: "--recraft-surface",
      hex: "#0C0C0C",
      share: "4.9%"
    },
    {
      roleZh: "午夜靛蓝底色块",
      roleEn: "Midnight Indigo Panel",
      cssVar: "--recraft-indigo",
      hex: "#0D1A3A",
      share: "4.8%"
    },
    {
      roleZh: "深石墨次级底板",
      roleEn: "Graphite Elevated Surface",
      cssVar: "--recraft-elevated",
      hex: "#0F0F0F",
      share: "2.4%"
    },
    {
      roleZh: "电黄主行动按钮",
      roleEn: "Acid Yellow Accent",
      cssVar: "--recraft-yellow",
      hex: "#FFFF00",
      share: "2%"
    },
    {
      roleZh: "纯白高对比主字",
      roleEn: "Pure White Primary Ink",
      cssVar: "--recraft-ink",
      hex: "#FFFFFF",
      share: "1.6%"
    },
    {
      roleZh: "冷雾灰辅助说明",
      roleEn: "Muted Ash Label",
      cssVar: "--recraft-muted",
      hex: "#8C8C8C",
      share: "0.9%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Gravity Variable",
      freeAlternative: "Archivo",
      size: "74.16px",
      weight: "900",
      lineHeight: "63.04px (0.85)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Archivo\", system-ui, sans-serif; font-size: 74px; font-weight: 900; line-height: 0.85; letter-spacing: -0.02em; text-transform: uppercase; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist Static",
      freeAlternative: "Geist",
      size: "15px",
      weight: "500",
      lineHeight: "21px (1.40)",
      tracking: "-0.075px",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 15px; font-weight: 500; line-height: 1.4; letter-spacing: -0.075px; color: #8C8C8C;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Geist Static",
      freeAlternative: "Geist",
      size: "15px",
      weight: "500",
      lineHeight: "20px (1.33)",
      tracking: "-0.045px",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 15px; font-weight: 500; line-height: 1.33; letter-spacing: -0.045px; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist Static",
      freeAlternative: "Geist",
      size: "19px",
      weight: "400",
      lineHeight: "27.55px (1.45)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 19px; font-weight: 400; line-height: 1.45; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电黄主行动按钮（Start creating）",
      targetEn: "Acid Yellow Primary CTA",
      radius: "10px",
      border: "0px none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px · bg: #FFFF00",
      cssSnippet:
        "height: 40px; padding: 0 16px; border-radius: 10px; background: #FFFF00; color: #000000; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "纯白登录按钮（Sign in）",
      targetEn: "High-Contrast Sign-In Button",
      radius: "10px",
      border: "0px none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px · bg: #FEFFFF",
      cssSnippet:
        "height: 40px; padding: 0 16px; border-radius: 10px; background: #FEFFFF; color: #000000; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "悬浮黑底胶囊导航壳",
      targetEn: "Floating Pill Navigation Shell",
      radius: "16px",
      border: "1px solid rgba(255,255,255,0.12)",
      shadow: "none",
      extra: "background: #000000 · max-width: 1376px",
      cssSnippet:
        "background: #000000; border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 8px 10px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白导航按钮（Sign in）",
      targetEn: "Navbar Sign-In Button",
      restBg: "#FEFFFF",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#E6E6E6",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".recraft-signin { background: #FEFFFF; color: #000000; border-radius: 10px; transition: opacity 150ms ease; }\n.recraft-signin:hover { opacity: 0.88; }"
    },
    {
      targetZh: "电黄主转化按钮（Try Recraft）",
      targetEn: "Primary Acid-Yellow CTA",
      restBg: "#FFFF00",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#E5E500",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".recraft-cta { background: #FFFF00; color: #000000; border-radius: 10px; transition: background-color 150ms ease; }\n.recraft-cta:hover { background: #E5E500; }"
    }
  ]
};
