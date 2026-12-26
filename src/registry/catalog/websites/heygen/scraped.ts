import type { CatalogScrapedData } from "@/core/design-md";

export const heygenScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1316px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.heygen.com/",
      desktopImg: "/catalog/heygen/pages/home-desktop.jpg",
      mobileImg: "/catalog/heygen/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "Minimal White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测 84px 桌面 / 64px 移动高，左侧 HeyGen 徽标，右侧登录与 Book a demo 按钮。",
          noteEn: "84px desktop / 64px mobile clean white navbar with HeyGen mark and demo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.68 },
            mobile: { topPct: 0, heightPct: 0.5 }
          }
        },
        {
          index: "02",
          nameZh: "光晕提示首屏与影片轮播",
          nameEn: "Prompt Hero & Video Carousel",
          layoutZh: "居中叠影片",
          layoutEn: "Hero + Reel",
          noteZh: "80px 紧字距标题下方置入淡青渐层视频生成输入框，紧接宽屏 AI 成片轮播。",
          noteEn: "Tight 80px headline above a pastel-cyan prompt bar and widescreen AI video reel.",
          bounds: {
            desktop: { topPct: 0.68, heightPct: 18.77 },
            mobile: { topPct: 0.5, heightPct: 14.08 }
          }
        },
        {
          index: "03",
          nameZh: "视频智能体工作台三卡",
          nameEn: "Agent Computer Feature Row",
          layoutZh: "三列深色卡",
          layoutEn: "3-Col Dark",
          noteZh: "深炭背景下突出 01 Leading models 等编号能力卡片。",
          noteEn: "Dark charcoal showcase indexing numbered video-agent capabilities in #00C3FF.",
          bounds: {
            desktop: { topPct: 19.45, heightPct: 4.84 },
            mobile: { topPct: 14.58, heightPct: 9.44 }
          }
        },
        {
          index: "04",
          nameZh: "Avatar 6 数字人焦点展区",
          nameEn: "Avatar 6 Flagship Showcase",
          layoutZh: "居中剧照带",
          layoutEn: "Avatar Stage",
          noteZh: "柔和淡蓝虹彩底板聚焦新一代逼真数字人口播演示。",
          noteEn: "Pastel iridescent backdrop presenting lifelike Avatar 6 talking-head demos.",
          bounds: {
            desktop: { topPct: 24.29, heightPct: 10.09 },
            mobile: { topPct: 24.02, heightPct: 5.66 }
          }
        },
        {
          index: "05",
          nameZh: "多视频模型统一聚合画廊",
          nameEn: "Multi-Model Unified Gallery",
          layoutZh: "双列视频格",
          layoutEn: "2-Col Models",
          noteZh: "汇集主流前沿视频生成模型样片，支持多风格直观对比。",
          noteEn: "Curated gallery showcasing outputs from top integrated video generation models.",
          bounds: {
            desktop: { topPct: 34.38, heightPct: 14.23 },
            mobile: { topPct: 29.68, heightPct: 13.89 }
          }
        },
        {
          index: "06",
          nameZh: "多元创作方式与工具矩阵",
          nameEn: "Creation Modes & Creator Tools",
          layoutZh: "图文加网格",
          layoutEn: "Modes + Grid",
          noteZh: "依次展示文本转视频、翻译配音、安全防护与创作者高频工具。",
          noteEn: "Stacked chapters highlighting text-to-video, translation, trust safeguards, and toolkits.",
          bounds: {
            desktop: { topPct: 48.61, heightPct: 41.39 },
            mobile: { topPct: 43.57, heightPct: 44.43 }
          }
        },
        {
          index: "07",
          nameZh: "深墨黑多栏站点页脚",
          nameEn: "Dark Multi-Column Footer",
          layoutZh: "深色多列格",
          layoutEn: "Dark Footer",
          noteZh: "#0A0A0D 深黑收束全部产品、模型 API、公司与法务目录。",
          noteEn: "#0A0A0D footer organizing platform tools, API docs, and corporate links.",
          bounds: {
            desktop: { topPct: 90, heightPct: 10 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.heygen.com/pricing",
      desktopImg: "/catalog/heygen/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/heygen/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页全局导航栏",
          nameEn: "Pricing Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "纯白轻量顶栏，保持跨路由统一品牌入口。",
          noteEn: "Consistent light navigation header across plan comparison views.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.68 },
            mobile: { topPct: 0, heightPct: 0.43 }
          }
        },
        {
          index: "02",
          nameZh: "套餐档位与功能对账矩阵",
          nameEn: "Plans & Feature Matrix",
          layoutZh: "多列对账表",
          layoutEn: "Compare Table",
          noteZh: "清晰呈现多档创作者与团队方案，下方细线表详列模型积分与权益。",
          noteEn: "Detailed tier cards and capability matrix breaking down credits, avatars, and API quotas.",
          bounds: {
            desktop: { topPct: 0.68, heightPct: 59.43 },
            mobile: { topPct: 0.43, heightPct: 56.42 }
          }
        },
        {
          index: "03",
          nameZh: "定价常见问题折叠区",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单列问答表",
          layoutEn: "FAQ Accordion",
          noteZh: "清爽细线分隔计费周期、企业席位与版权说明。",
          noteEn: "Clean hairline accordion resolving billing, seats, and usage terms.",
          bounds: {
            desktop: { topPct: 60.11, heightPct: 18.11 },
            mobile: { topPct: 56.85, heightPct: 19.51 }
          }
        },
        {
          index: "04",
          nameZh: "客户口碑与免费开始召唤",
          nameEn: "Reviews & Closing Video CTA",
          layoutZh: "卡片加召唤",
          layoutEn: "Proof + CTA",
          noteZh: "精选评价卡片衔接淡青渐变开始创作横幅。",
          noteEn: "Customer quote tiles bridging into the pastel-cyan start creating banner.",
          bounds: {
            desktop: { topPct: 78.22, heightPct: 14.78 },
            mobile: { topPct: 76.36, heightPct: 10.04 }
          }
        },
        {
          index: "05",
          nameZh: "深墨黑多栏站点页脚",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "深色多列格",
          layoutEn: "Dark Footer",
          noteZh: "与首页保持一致的深色多栏目录收尾。",
          noteEn: "Unified dark footer anchoring the pricing route.",
          bounds: {
            desktop: { topPct: 93, heightPct: 7 },
            mobile: { topPct: 86.4, heightPct: 13.6 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hg-sec-01",
      index: "01",
      nameZh: "光晕提示首屏主舞台",
      nameEn: "Cyan Prompt Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 84px)",
      img: "/catalog/heygen/sections/02-header.webp",
      noteZh: "80px 粗体标题与淡青渐变视频生成框居中排布。",
      noteEn: "Centered 80px display headline atop the soft cyan prompt composer."
    },
    {
      id: "hg-sec-02",
      index: "02",
      nameZh: "深黑智能体能力卡片",
      nameEn: "Dark Agent Feature Cards",
      selector: "<article>",
      bbox: "1440 × 602px (y: 2419px)",
      img: "/catalog/heygen/sections/03-article.webp",
      noteZh: "#0A0A0D 深黑底配 #00C3FF 电青序号标示三大视频智能体核心。",
      noteEn: "#0A0A0D dark cards indexed with crisp #00C3FF monospace numerals."
    },
    {
      id: "hg-sec-03",
      index: "03",
      nameZh: "Avatar 6 旗舰数字人展区",
      nameEn: "Avatar 6 Flagship Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3021px)",
      img: "/catalog/heygen/sections/04-header.webp",
      noteZh: "柔和虹彩底板聚焦逼真 AI 数字人表现力。",
      noteEn: "Pastel iridescent backdrop highlighting flagship AI avatar fidelity."
    },
    {
      id: "hg-sec-04",
      index: "04",
      nameZh: "多视频模型聚合对比墙",
      nameEn: "Multi-Model Video Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4275px)",
      img: "/catalog/heygen/sections/05-header.webp",
      noteZh: "宽幅双列电影卡片呈现多款前沿视频生成模型实拍效果。",
      noteEn: "Widescreen dual cards comparing integrated cinematic video models."
    },
    {
      id: "hg-sec-05",
      index: "05",
      nameZh: "多元视频创作方式展板",
      nameEn: "Video Creation Modes Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6045px)",
      img: "/catalog/heygen/sections/06-header.webp",
      noteZh: "清透留白搭配高质感成片缩略图。",
      noteEn: "Clean white band framing vivid video workflow preview cards."
    },
    {
      id: "hg-sec-06",
      index: "06",
      nameZh: "深墨黑多栏站点页脚",
      nameEn: "Dark Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 1000px (y: 11436px)",
      img: "/catalog/heygen/sections/07-footer.webp",
      noteZh: "深黑底板收束产品目录、开发文档与企业法律声明。",
      noteEn: "Dark multi-column footer organizing product routes, docs, and legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白底主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--hg-canvas",
      hex: "#FFFFFF",
      share: "63.6%"
    },
    {
      roleZh: "深墨黑剧场背景",
      roleEn: "Obsidian Studio Band",
      cssVar: "--hg-dark",
      hex: "#0A0A0D",
      share: "9.6%"
    },
    {
      roleZh: "淡冰青提示光晕",
      roleEn: "Soft Cyan Prompt Wash",
      cssVar: "--hg-cyan-wash",
      hex: "#DFF8FF",
      share: "6.1%"
    },
    {
      roleZh: "深青灰控制台底",
      roleEn: "Midnight Panel Surface",
      cssVar: "--hg-slate",
      hex: "#1B2230",
      share: "3.9%"
    },
    {
      roleZh: "电青色序号与按钮",
      roleEn: "Electric Cyan Accent",
      cssVar: "--hg-cyan",
      hex: "#00C3FF",
      share: "0.7%"
    },
    {
      roleZh: "深石板正文字主色",
      roleEn: "Charcoal Primary Ink",
      cssVar: "--hg-ink",
      hex: "#232833",
      share: "1.5%"
    },
    {
      roleZh: "中性灰辅文字色",
      roleEn: "Muted Cool Gray",
      cssVar: "--hg-muted",
      hex: "#4E5666",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Solar",
      freeAlternative: "Space Grotesk",
      size: "80px",
      weight: "700",
      lineHeight: "84px (1.05)",
      tracking: "-3.2px",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 80px; font-weight: 700; line-height: 1.05; letter-spacing: -0.04em; color: #232833;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Solar",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "700",
      lineHeight: "60px (1.00)",
      tracking: "-2.4px",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1.0; letter-spacing: -0.04em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "TT Norms Pro",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "25.02px (1.39)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.39; color: #4E5666;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "15.6px (1.30)",
      tracking: "-0.12px",
      cssSnippet:
        "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 500; color: #00C3FF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电青色生成主按钮（Generate）",
      targetEn: "Electric Cyan Generate CTA",
      radius: "9999px",
      border: "0px none",
      shadow: "none",
      extra: "background: #00C3FF · color: #081620",
      cssSnippet:
        "padding: 10px 20px; border-radius: 9999px; background: #00C3FF; color: #081620; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "浅灰预约演示按钮（Book a demo）",
      targetEn: "Compact Book Demo Button",
      radius: "12px",
      border: "0px none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px · bg: #D9D9D9",
      cssSnippet:
        "height: 40px; padding: 0 16px; border-radius: 12px; background: #D9D9D9; color: #000000; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "淡青渐层视频提示词输入框",
      targetEn: "Pastel Cyan Prompt Composer",
      radius: "24px",
      border: "1px solid #D6DCE5",
      shadow: "none",
      extra: "background: #DFF8FF",
      cssSnippet:
        "background: #DFF8FF; border: 1px solid #D6DCE5; border-radius: 24px; padding: 20px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电青色生成主按钮",
      targetEn: "Cyan Generate CTA",
      restBg: "#00C3FF",
      restBorder: "transparent",
      restColor: "#081620",
      hoverBg: "#33D0FF",
      hoverBorder: "transparent",
      hoverColor: "#081620",
      transition: "150ms ease",
      cssSnippet:
        ".hg-cta { background: #00C3FF; color: #081620; border-radius: 9999px; transition: background-color 150ms ease; }\n.hg-cta:hover { background: #33D0FF; }"
    },
    {
      targetZh: "深墨次级操作按钮",
      targetEn: "Dark Neutral Demo Button",
      restBg: "#D9D9D9",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#C5C8CE",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".hg-demo { background: #D9D9D9; color: #000000; border-radius: 12px; transition: background-color 150ms ease; }\n.hg-demo:hover { background: #C5C8CE; }"
    }
  ]
};
