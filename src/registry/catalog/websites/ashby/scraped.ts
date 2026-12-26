import type { CatalogScrapedData } from "@/core/design-md";

export const ashbyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1296px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.ashbyhq.com/",
      desktopImg: "/catalog/ashby/pages/home-desktop.webp",
      mobileImg: "/catalog/ashby/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简靛蓝顶栏",
          nameEn: "Minimal Indigo Header",
          layoutZh: "三段白底栏",
          layoutEn: "White Top Bar",
          noteZh: "实测高度 64px，浅冷白画布（#FCFCFE）左置靛蓝衬线 Ashby 标志，中排六项产品菜单，右置靛蓝圆角主钮。",
          noteEn: "Measured 64px #FCFCFE header pairing the serif Ashby wordmark, 6 navigation links, and an indigo CTA button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.09 },
            mobile: { topPct: 0, heightPct: 0.93 }
          }
        },
        {
          index: "02",
          nameZh: "居中大标、表单与 18 徽标墙",
          nameEn: "Hero Form & 18-Logo Wall",
          layoutZh: "居中表单屏",
          layoutEn: "Centered Hero",
          noteZh: "粉紫细框新品胶囊下置 72px 紧距 TTNormsPro 主标、内联邮箱申请框，以及两行十八家高成长科技客户徽标。",
          noteEn: "Gradient-ring AI badge above 72px tight TTNormsPro hero copy, inline demo input, and 2 rows of 18 tech logos.",
          bounds: {
            desktop: { topPct: 1.09, heightPct: 12.58 },
            mobile: { topPct: 0.93, heightPct: 11.57 }
          }
        },
        {
          index: "03",
          nameZh: "五模块切换与 AI 助手大卡",
          nameEn: "5-Tab AI Platform Card",
          layoutZh: "标签切双栏",
          layoutEn: "Tabs + Split Card",
          noteZh: "五枚带微缩图标的模块标签切换大圆角白卡，右置柔紫底纹 A 字方块与悬浮面试日程滤镜卡片。",
          noteEn: "Five icon-tabbed module pills driving a large rounded card with an indigo A badge and floating interview schedule cards.",
          bounds: {
            desktop: { topPct: 13.67, heightPct: 12.3 },
            mobile: { topPct: 12.5, heightPct: 11 }
          }
        },
        {
          index: "04",
          nameZh: "四阶段等距图标产品导览",
          nameEn: "4-Stage Isometric Product Tour",
          layoutZh: "四列图标卡",
          layoutEn: "4-Col Stage Grid",
          noteZh: "黑白渐变主标下以四列等距 3D 玻璃拟态图标区分初创、成长、企业与外挂分析四大产品版本。",
          noteEn: "Two-tone heading over a 4-column grid of isometric 3D module icons mapping Startups, Growth, Enterprise, and Analytics.",
          bounds: {
            desktop: { topPct: 25.97, heightPct: 15.38 },
            mobile: { topPct: 23.5, heightPct: 26 }
          }
        },
        {
          index: "05",
          nameZh: "客户引述、访谈视频与招聘理念",
          nameEn: "Quotes, Video & Hiring Pillars",
          layoutZh: "口碑接理念",
          layoutEn: "Proof + Pillars",
          noteZh: "大号客户标语切换带与客户实拍访谈视频衔接柔和粉紫高亮词胶囊双列卡片，提炼易上手、端到端结构化与人性化自动化理念。",
          noteEn: "Customer logo switcher, pull quote, and embedded customer interview video flowing into a soft-highlight capability matrix.",
          bounds: {
            desktop: { topPct: 41.35, heightPct: 37.94 },
            mobile: { topPct: 49.5, heightPct: 24 }
          }
        },
        {
          index: "06",
          nameZh: "对话收口卡与四列目录页脚",
          nameEn: "Split CTA & 4-Col Footer",
          layoutZh: "图文接页脚",
          layoutEn: "CTA + 4-Col Foot",
          noteZh: "左文右实景人像卡引导预约演示，下方以极简四列目录配 SOC 2 合规圆标与版权栏收尾。",
          noteEn: "Split editorial demo card above a clean 4-column sitemap footer with SOC 2 badge and legal links.",
          bounds: {
            desktop: { topPct: 79.29, heightPct: 20.71 },
            mobile: { topPct: 73.5, heightPct: 26.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.ashbyhq.com/pricing",
      desktopImg: "/catalog/ashby/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/ashby/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简靛蓝顶栏",
          nameEn: "Minimal Indigo Header",
          layoutZh: "三段白底栏",
          layoutEn: "White Top Bar",
          noteZh: "实测高度 64px，全站统一的冷白底靛蓝导航顶栏。",
          noteEn: "Measured 64px white-indigo navigation header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.63 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "四档团队规模版本卡",
          nameEn: "4-Tier Plan Cards",
          layoutZh: "四列版本卡",
          layoutEn: "4-Col Tier Cards",
          noteZh: "以等距 3D 图标区分 Foundations、Plus、Enterprise 与既有 ATS 分析四档卡片，含员工规模与起价说明。",
          noteEn: "Four isometric-badged tier cards presenting Foundations, Plus, Enterprise, and Analytics plans.",
          bounds: {
            desktop: { topPct: 0.63, heightPct: 10.37 },
            mobile: { topPct: 0.48, heightPct: 17.02 }
          }
        },
        {
          index: "03",
          nameZh: "全量招聘能力三列对比大表",
          nameEn: "Full 3-Col Feature Matrix",
          layoutZh: "三列细线表",
          layoutEn: "3-Col Matrix",
          noteZh: "按寻源 CRM、候选人管理、排期面试、报表分析与合规安全分组，以极细灰线与黑点清晰对齐百余项能力。",
          noteEn: "Exhaustive hairline-ruled comparison table spanning Sourcing, ATS, Scheduling, Reporting, and Security.",
          bounds: {
            desktop: { topPct: 11, heightPct: 67 },
            mobile: { topPct: 17.5, heightPct: 61 }
          }
        },
        {
          index: "04",
          nameZh: "AI 扩展包、客户背书与问答",
          nameEn: "Add-ons, Proof & FAQs",
          layoutZh: "扩展加问答",
          layoutEn: "Add-ons + FAQ",
          noteZh: "三列展示高级排期、AI 会议记录与 AI 面试官插件，下接客户引用与九条常见定价问答手风琴。",
          noteEn: "Three AI add-on modules followed by customer endorsement and a 9-row billing FAQ accordion.",
          bounds: {
            desktop: { topPct: 78, heightPct: 15.5 },
            mobile: { topPct: 78.5, heightPct: 13 }
          }
        },
        {
          index: "05",
          nameZh: "四列目录页脚",
          nameEn: "4-Col Directory Footer",
          layoutZh: "四列简页脚",
          layoutEn: "4-Col Footer",
          noteZh: "纯白底板上四列清晰排布产品、资源、公司与开发者链接。",
          noteEn: "Clean 4-column directory footer on crisp white canvas.",
          bounds: {
            desktop: { topPct: 93.5, heightPct: 6.5 },
            mobile: { topPct: 91.5, heightPct: 8.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ashby-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/ashby/sections/01-header.webp",
      nameZh: "极简靛蓝顶栏导航",
      nameEn: "Minimal Indigo Top Nav",
      noteZh: "实测高度 64px，浅冷白画布配靛蓝衬线标、六项清晰下拉菜单与靛蓝圆角 Get in Touch 按钮。",
      noteEn: "Measured 64px header pairing the indigo serif Ashby wordmark with 6 nav links and an indigo CTA."
    },
    {
      id: "ashby-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 690px (y: 110px)",
      img: "/catalog/ashby/sections/02-hero.webp",
      nameZh: "居中大标与十八家客户徽标墙",
      nameEn: "Centered Hero & Logo Wall",
      noteZh: "粉紫描边新品胶囊、72px 粗黑主标题、内联邮箱表单与 Linear/Notion/Shopify 等 18 家独角兽徽标。",
      noteEn: "Gradient-outlined AI badge, 72px bold headline, inline email input, and 18 monochrome customer marks."
    },
    {
      id: "ashby-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 630px (y: 810px)",
      img: "/catalog/ashby/sections/03-ai-platform.webp",
      nameZh: "AI 全层嵌入交互大卡",
      nameEn: "AI Recruiting Showcase Card",
      noteZh: "大圆角白卡叠加右下极淡薰衣草晕染，以靛蓝 A 字方块与悬浮滤镜时间轴卡片具象化 AI 招聘流。",
      noteEn: "Rounded white card kissed with a soft lavender corner glow showcasing the indigo A badge and floating schedule UI."
    },
    {
      id: "ashby-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 860px (y: 1540px)",
      img: "/catalog/ashby/sections/04-product-tour.webp",
      nameZh: "四阶段等距 3D 图标产品矩阵",
      nameEn: "4-Stage Isometric Product Grid",
      noteZh: "黑灰双色渐进标题下四列排布柔和等距 3D 玻璃模块图，清晰切分从初创到超大型企业招聘场景。",
      noteEn: "Two-tone display title above 4 clean isometric 3D stage modules tailored from startups to enterprises."
    },
    {
      id: "ashby-sec-05",
      index: "05",
      selector: "<footer>",
      bbox: "1440 × 1212px (y: 4640px)",
      img: "/catalog/ashby/sections/05-footer.webp",
      nameZh: "预约对话收口卡与四列页脚",
      nameEn: "Demo CTA Card & 4-Col Footer",
      noteZh: "暖调人像实拍与极简留白卡片收口，下方四列清晰导航配 AICPA SOC 蓝标与社媒链接。",
      noteEn: "Editorial portrait CTA card transitioning into a crisp 4-column sitemap footer and SOC 2 compliance badge."
    }
  ],
  measuredColors: [
    { roleZh: "冷白主画布", roleEn: "Cool White Canvas", cssVar: "--brand-canvas", hex: "#FCFCFE", share: "67.6%" },
    { roleZh: "纯净白浮卡", roleEn: "Pure White Surface", cssVar: "--brand-surface", hex: "#FFFFFF", share: "28.2%" },
    { roleZh: "微灰分隔层", roleEn: "Soft Mist Border", cssVar: "--brand-border", hex: "#E5E5EC", share: "1.9%" },
    { roleZh: "曜石黑主字", roleEn: "Obsidian Ink", cssVar: "--brand-ink", hex: "#141415", share: "1.1%" },
    { roleZh: "中性灰次字", roleEn: "Neutral Slate Text", cssVar: "--brand-muted", hex: "#5C5B63", share: "0.7%" },
    { roleZh: "品牌靛蓝焦点", roleEn: "Brand Indigo Accent", cssVar: "--brand-accent", hex: "#4F46E5", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "TTNormsPro",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "600",
      lineHeight: "79px (1.10)",
      tracking: "-0.04em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 72px; font-weight: 600; line-height: 1.1; letter-spacing: -0.04em; color: #141415;'
    },
    {
      level: "H2 Section",
      detectedFamily: "TTNormsPro",
      freeAlternative: "Plus Jakarta Sans",
      size: "42px",
      weight: "600",
      lineHeight: "48px (1.14)",
      tracking: "-0.03em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 42px; font-weight: 600; line-height: 1.14; letter-spacing: -0.03em; color: #141415;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "TTNormsPro",
      freeAlternative: "Plus Jakarta Sans",
      size: "20px",
      weight: "500",
      lineHeight: "25px (1.25)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 20px; font-weight: 500; line-height: 1.25; letter-spacing: -0.02em; color: #141415;'
    },
    {
      level: "Body Copy",
      detectedFamily: "TTNormsPro",
      freeAlternative: "Plus Jakarta Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5C5B63;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 13px; font-weight: 500; line-height: 1.38; letter-spacing: 0.02em; color: #4F46E5;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全局冷白顶栏导航（64px）",
      targetEn: "Cool White Global Header",
      radius: "0px",
      border: "1px solid rgba(20, 20, 21, 0.05)",
      shadow: "none",
      extra: "height: 64px · bg: rgba(252, 252, 254, 0.96)",
      cssSnippet: "height: 64px; background: rgba(252, 252, 254, 0.96); border-bottom: 1px solid rgba(20, 20, 21, 0.05);"
    },
    {
      targetZh: "品牌靛蓝主行动钮（Get in Touch）",
      targetEn: "Indigo Primary CTA Button",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "0 1px 2px rgba(79, 70, 229, 0.2)",
      extra: "height: 42px · padding: 0 18px · bg: #4F46E5",
      cssSnippet: "height: 42px; padding: 0 18px; border-radius: 8px; background: #4F46E5; color: #FFFFFF; box-shadow: 0 1px 2px rgba(79, 70, 229, 0.2);"
    },
    {
      targetZh: "纯白细框招聘能力模块卡",
      targetEn: "Crisp White ATS Module Card",
      radius: "16px",
      border: "1px solid #E5E5EC",
      shadow: "0 2px 12px rgba(20, 20, 21, 0.03)",
      extra: "padding: 32px · bg: #FFFFFF",
      cssSnippet: "padding: 32px; border-radius: 16px; border: 1px solid #E5E5EC; background: #FFFFFF; box-shadow: 0 2px 12px rgba(20, 20, 21, 0.03);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "品牌靛蓝主行动按钮",
      targetEn: "Primary Indigo CTA",
      restBg: "#4F46E5",
      restBorder: "#4F46E5",
      restColor: "#FFFFFF",
      hoverBg: "#4338CA",
      hoverBorder: "#4338CA",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".ashby-primary-btn { background: #4F46E5; color: #FFFFFF; border-radius: 8px; transition: background-color 160ms ease; }\n.ashby-primary-btn:hover { background: #4338CA; }"
    },
    {
      targetZh: "白底细框次级按钮",
      targetEn: "White Hairline Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#E5E5EC",
      restColor: "#141415",
      hoverBg: "#F4F4F8",
      hoverBorder: "#D2D2DF",
      hoverColor: "#141415",
      transition: "160ms ease",
      cssSnippet: ".ashby-ghost-btn { background: #FFFFFF; color: #141415; border: 1px solid #E5E5EC; border-radius: 8px; transition: background-color 160ms ease, border-color 160ms ease; }\n.ashby-ghost-btn:hover { background: #F4F4F8; border-color: #D2D2DF; }"
    }
  ]
};
