import type { CatalogScrapedData } from "@/core/design-md";

export const veedScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.veed.io/",
      desktopImg: "/catalog/veed/pages/home-desktop.webp",
      mobileImg: "/catalog/veed/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "Clean Minimal Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，纯白背景承载 VEED 几何字标、精简分类与黑色全胶囊注册按钮。",
          noteEn: "64px pure-white bar pairing the geometric VEED wordmark with concise nav links and a black pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.99 }
          }
        },
        {
          index: "02",
          nameZh: "青柠绿光晕视频首屏",
          nameEn: "Acid-Lime Video Agent Hero",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stage",
          noteZh: "紧凑 SwissNow 标题下方紧接竖版 AI 视频成片画廊与全球客户徽标横条。",
          noteEn: "Tight-tracked display headline above vertical AI video creator cards and enterprise logo strip.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 20.9 },
            mobile: { topPct: 0.99, heightPct: 18.01 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑电影感品牌视频章",
          nameEn: "Obsidian Brand Video Stage",
          layoutZh: "暗色拼贴",
          layoutEn: "Dark Stage",
          noteZh: "深炭黑（#121212）高对比底板衬托多风格实拍人像与字幕动画演示。",
          noteEn: "High-contrast #121212 band highlighting branded talking-head edits and animated caption styles.",
          bounds: {
            desktop: { topPct: 22, heightPct: 21 },
            mobile: { topPct: 19, heightPct: 19 }
          }
        },
        {
          index: "04",
          nameZh: "青柠评价墙与 G2 徽章",
          nameEn: "Lime Reviews & G2 Badges",
          layoutZh: "卡片网格",
          layoutEn: "Review Grid",
          noteZh: "浅青柠（#D6FFA6）卡片展示创作者反馈，下方衔接黑底金框行业榜单徽章。",
          noteEn: "Soft acid-lime (#D6FFA6) testimonial tiles paired with dark G2 award badge banners.",
          bounds: {
            desktop: { topPct: 43, heightPct: 31 },
            mobile: { topPct: 38, heightPct: 25 }
          }
        },
        {
          index: "05",
          nameZh: "白底工具索引与页脚",
          nameEn: "Discover More & Footer",
          layoutZh: "多列目录",
          layoutEn: "Sitemap Grid",
          noteZh: "清爽白底多列索引聚合数十款音视频 AI 工具、资源链接与多语言切换。",
          noteEn: "Structured white multi-column directory indexing AI video tools, resources, and legal links.",
          bounds: {
            desktop: { topPct: 74, heightPct: 26 },
            mobile: { topPct: 63, heightPct: 37 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "veed-sec-01",
      index: "01",
      nameZh: "纯白极简顶部导航",
      nameEn: "Clean Minimal Topbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/veed/sections/01-header.webp",
      noteZh: "64px 纯白顶栏，左侧几何 VEED 字标搭配精简菜单与黑色全胶囊注册按钮。",
      noteEn: "64px pure-white navbar pairing the geometric VEED wordmark with concise links and a black pill CTA."
    },
    {
      id: "veed-sec-02",
      index: "02",
      nameZh: "视频代理首屏与画廊",
      nameEn: "Video Agent Hero Grid",
      selector: "<section>",
      bbox: "1440 × 856px (y: 64px)",
      img: "/catalog/veed/sections/02-hero.webp",
      noteZh: "紧凑展示标题居中排版，下方衔接竖版 AI 视频成片画廊与客户徽标横条。",
      noteEn: "Tight-tracked headline centered above vertical AI video creator cards and enterprise logo strip."
    },
    {
      id: "veed-sec-03",
      index: "03",
      nameZh: "暗夜品牌视频演示章",
      nameEn: "Dark Brand Video Stage",
      selector: "<section>",
      bbox: "1440 × 860px (y: 1280px)",
      img: "/catalog/veed/sections/03-dark-stage.webp",
      noteZh: "深炭黑（#121212）高对比底板衬托多风格实拍人像与动态字幕效果。",
      noteEn: "High-contrast #121212 dark showcase presenting talking-head edits and animated captions."
    },
    {
      id: "veed-sec-04",
      index: "04",
      nameZh: "营销视频编辑器界面",
      nameEn: "Feed-Ready Video UI",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2420px)",
      img: "/catalog/veed/sections/04-agent.webp",
      noteZh: "直观演示 AI 代理剪辑界面与多比例社媒成片快速生成流程。",
      noteEn: "Product showcase detailing the AI agent workflow and feed-ready social format output."
    },
    {
      id: "veed-sec-05",
      index: "05",
      nameZh: "青柠评价与榜单徽章",
      nameEn: "Lime Reviews & Awards",
      selector: "<section>",
      bbox: "1440 × 860px (y: 3260px)",
      img: "/catalog/veed/sections/05-reviews.webp",
      noteZh: "浅青柠（#D6FFA6）创作者证言卡片阵列，配黑底金框 G2 行业榜单徽章。",
      noteEn: "Soft acid-lime (#D6FFA6) creator testimonial grid paired with dark G2 award badges."
    },
    {
      id: "veed-sec-06",
      index: "06",
      nameZh: "多列工具索引与页脚",
      nameEn: "Tools Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 872px (y: 4935px)",
      img: "/catalog/veed/sections/06-footer.webp",
      noteZh: "白底多列索引系统聚合音视频 AI 工具、资源链接与多语言切换栏。",
      noteEn: "Clean white multi-column directory organizing AI video tools, resources, and legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "54.7%"
    },
    {
      roleZh: "浅青柠评价卡片底色",
      roleEn: "Soft Acid-Lime Surface",
      cssVar: "--brand-lime-soft",
      hex: "#D6FFA6",
      share: "28.4%"
    },
    {
      roleZh: "深炭黑视频演示舞台",
      roleEn: "Obsidian Video Stage",
      cssVar: "--brand-dark",
      hex: "#121212",
      share: "10.4%"
    },
    {
      roleZh: "次级深灰暗夜容器底",
      roleEn: "Charcoal Secondary Bg",
      cssVar: "--brand-dark-elevated",
      hex: "#1A1A1A",
      share: "5.8%"
    },
    {
      roleZh: "高能荧光青柠高亮色",
      roleEn: "Electric Lime Accent",
      cssVar: "--brand-lime",
      hex: "#96FF1A",
      share: "0.4%"
    },
    {
      roleZh: "极浅灰细线边框色",
      roleEn: "Hairline Neutral Border",
      cssVar: "--brand-border",
      hex: "#E6E6E7",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SwissNow",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "500",
      lineHeight: "38.72px (0.88)",
      tracking: "-1.76px (-0.04em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 48px; font-weight: 600; line-height: 0.95; letter-spacing: -0.04em; color: #121212;"
    },
    {
      level: "H2 Section",
      detectedFamily: "SwissNow",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "500",
      lineHeight: "40px (1.11)",
      tracking: "-0.9px (-0.025em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 36px; font-weight: 500; line-height: 1.11; letter-spacing: -0.025em; color: #121212;"
    },
    {
      level: "Body Copy",
      detectedFamily: "SwissNow",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.5; color: #595959;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑注册全胶囊按钮",
      targetEn: "Black Signup Pill CTA",
      radius: "9999px",
      border: "0px none",
      shadow: "none",
      extra: "height: 44px · padding: 0 16px",
      cssSnippet: "height: 44px; padding: 0 18px; border-radius: 9999px; background: #121212; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "青柠绿创作者评价卡片",
      targetEn: "Acid-Lime Review Card",
      radius: "16px",
      border: "0px none",
      shadow: "none",
      extra: "background: #D6FFA6 · color: #121212",
      cssSnippet: "background: #D6FFA6; color: #121212; border-radius: 16px; padding: 24px;"
    },
    {
      targetZh: "竖版视频案例展示卡片",
      targetEn: "Vertical Video Tile",
      radius: "16px",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      shadow: "none",
      extra: "overflow: hidden",
      cssSnippet: "border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.14);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑注册主胶囊按钮",
      targetEn: "Primary Black Pill CTA",
      restBg: "#121212",
      restBorder: "#121212",
      restColor: "#FFFFFF",
      hoverBg: "#2B2B2B",
      hoverBorder: "#2B2B2B",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".veed-cta { background: #121212; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.veed-cta:hover { background: #2B2B2B; }"
    },
    {
      targetZh: "荧光青柠强调行动按钮",
      targetEn: "Electric Lime Accent CTA",
      restBg: "#96FF1A",
      restBorder: "#96FF1A",
      restColor: "#121212",
      hoverBg: "#A8FF42",
      hoverBorder: "#A8FF42",
      hoverColor: "#121212",
      transition: "150ms ease",
      cssSnippet: ".veed-lime { background: #96FF1A; color: #121212; border-radius: 9999px; transition: background-color 150ms ease; }\n.veed-lime:hover { background: #A8FF42; }"
    }
  ]
};
