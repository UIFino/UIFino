import type { CatalogScrapedData } from "@/core/design-md";

export const sketchScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.sketch.com/",
      desktopImg: "/catalog/sketch/pages/home-desktop.jpg",
      mobileImg: "/catalog/sketch/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明通栏顶栏导航",
          nameEn: "Top Navigation Bar",
          layoutZh: "三段浮顶栏",
          layoutEn: "Floating Nav",
          noteZh: "实测高度 80px，悬浮于粉紫渐变画布之上，左侧置黑色钻石标与四项菜单，右侧置 Sign In 与拟物高光黑胶囊。",
          noteEn: "Measured 80px transparent header over pastel aura with black diamond mark, 4 menu links, and glossy pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.96 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "衬线主标与 macOS 画布首屏",
          nameEn: "Serif Hero & Native Canvas",
          layoutZh: "双栏接画布",
          layoutEn: "Hero + App Canvas",
          noteZh: "76px Reckless 人文衬线左标配右段导语与下载按钮，下方嵌版本公告卡与完整 macOS Sketch 窗口及客户引述。",
          noteEn: "76px Reckless serif headline paired with release banner, full native macOS Sketch canvas window, and designer quotes.",
          bounds: {
            desktop: { topPct: 0.96, heightPct: 24.98 },
            mobile: { topPct: 0.49, heightPct: 15.29 }
          }
        },
        {
          index: "03",
          nameZh: "核心设计能力便当盒",
          nameEn: "Design Capabilities Bento",
          layoutZh: "衬线配便当",
          layoutEn: "Editorial Bento",
          noteZh: "以“Design without distractions”衬线章节引入圆角白底与纯黑高反差矢量点编辑、模板与离线卡片矩阵。",
          noteEn: "Serif chapter header introducing crisp light and dark feature cards covering stack layouts, vector editing, and offline work.",
          bounds: {
            desktop: { topPct: 25.94, heightPct: 18.51 },
            mobile: { topPct: 15.78, heightPct: 28.23 }
          }
        },
        {
          index: "04",
          nameZh: "快速原型与智能动效区",
          nameEn: "Prototyping & Smart Animate",
          layoutZh: "横排原型卡",
          layoutEn: "Prototype Strip",
          noteZh: "浅绿眉标引出横向滚动原型演示卡片，以深蓝移动界面实景展示交互连线与 Smart Animate 过渡。",
          noteEn: "Mint-badged prototyping chapter with wide interactive mockup cards demonstrating click links and Smart Animate.",
          bounds: {
            desktop: { topPct: 44.45, heightPct: 12.97 },
            mobile: { topPct: 44.01, heightPct: 8.36 }
          }
        },
        {
          index: "05",
          nameZh: "团队协作、独立理念与转化带",
          nameEn: "Collaboration, Values & CTA",
          layoutZh: "协作加收口",
          layoutEn: "Collab + Closing",
          noteZh: "共享评审、工作区同步与开发交付卡片下接“独立公司宣言”、钻石下载收口与六家硬件客户徽标。",
          noteEn: "Collaboration and handoff grid followed by the independent company manifesto, diamond download CTA, and client strip.",
          bounds: {
            desktop: { topPct: 57.42, heightPct: 34.94 },
            mobile: { topPct: 52.37, heightPct: 38.53 }
          }
        },
        {
          index: "06",
          nameZh: "订阅条与四列极简页脚",
          nameEn: "Newsletter & 4-Col Footer",
          layoutZh: "四列浅页脚",
          layoutEn: "4-Col Light Footer",
          noteZh: "浅灰画布上置邮件订阅横栏与四列结构化产品/资源/支持/公司地图目录及底部钻石小标。",
          noteEn: "Soft gray footer pairing an email update bar with 4 clean sitemap columns and bottom brand mark.",
          bounds: {
            desktop: { topPct: 92.36, heightPct: 7.64 },
            mobile: { topPct: 90.9, heightPct: 9.1 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.sketch.com/pricing/",
      desktopImg: "/catalog/sketch/pages/pricing-desktop.webp",
      mobileImg: "/catalog/sketch/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与顶部导航",
          nameEn: "Banner & Top Header",
          layoutZh: "双层通告栏",
          layoutEn: "Banner + Nav",
          noteZh: "实测总高约 120px，深黑新版本公告条衔接纯白/浅灰钻石品牌导航栏与黑底下载主钮。",
          noteEn: "Measured ~120px two-tier bar combining dark release banner with the Sketch primary navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.89 },
            mobile: { topPct: 0, heightPct: 1.15 }
          }
        },
        {
          index: "02",
          nameZh: "四档订阅卡与买断授权条",
          nameEn: "4 Plans & Mac-Only License",
          layoutZh: "四列加买断",
          layoutEn: "4 Tiers + License",
          noteZh: "暖黄微光顶底托起 Standard / Professional / Enterprise / Private Cloud 四卡，下方单列保留 Mac 一次性买断授权。",
          noteEn: "Warm golden glow framing 4 subscription cards above a dedicated Mac-only one-time license callout.",
          bounds: {
            desktop: { topPct: 1.89, heightPct: 26.61 },
            mobile: { topPct: 1.15, heightPct: 37.35 }
          }
        },
        {
          index: "03",
          nameZh: "全项方案权益对比表",
          nameEn: "Plan Comparison Matrix",
          layoutZh: "四列对比表",
          layoutEn: "4-Col Table",
          noteZh: "按设计协作、工作区、安全与支持分组的细横线全表，底部附教育免费与代理采购提示卡。",
          noteEn: "Hairline-separated feature comparison matrix across 4 plans followed by education and reseller callouts.",
          bounds: {
            desktop: { topPct: 28.5, heightPct: 30.5 },
            mobile: { topPct: 38.5, heightPct: 28.5 }
          }
        },
        {
          index: "04",
          nameZh: "常见问答与暖金下载横幅",
          nameEn: "FAQ & Golden CTA Banner",
          layoutZh: "问答加暖金",
          layoutEn: "FAQ + Gold Banner",
          noteZh: "左右分栏呈现计费与授权手风琴，下方以钻石品牌暖金渐变大卡引导免费试用。",
          noteEn: "Two-column billing FAQ accordion leading into a warm amber-gold diamond download card.",
          bounds: {
            desktop: { topPct: 59, heightPct: 28.05 },
            mobile: { topPct: 67, heightPct: 21 }
          }
        },
        {
          index: "05",
          nameZh: "订阅条与四列页脚",
          nameEn: "Newsletter & 4-Col Footer",
          layoutZh: "四列浅页脚",
          layoutEn: "4-Col Light Footer",
          noteZh: "统一浅灰四列站点地图与版权社交栏。",
          noteEn: "Consistent 4-column sitemap footer with newsletter signup and social links.",
          bounds: {
            desktop: { topPct: 87.05, heightPct: 12.95 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog/",
      url: "https://www.sketch.com/changelog/",
      desktopImg: "/catalog/sketch/pages/changelog-desktop.webp",
      mobileImg: "/catalog/sketch/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与顶部导航",
          nameEn: "Banner & Top Header",
          layoutZh: "双层通告栏",
          layoutEn: "Banner + Nav",
          noteZh: "实测总高约 120px，深色版本公告条与浅色主导航栏组成统一双层顶栏。",
          noteEn: "Measured ~120px release announcement strip paired with the primary Sketch navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.99 },
            mobile: { topPct: 0, heightPct: 1.75 }
          }
        },
        {
          index: "02",
          nameZh: "暖黄页头与版本号筛选",
          nameEn: "Golden Hero & Filter Bar",
          layoutZh: "居中暖黄头",
          layoutEn: "Warm Masthead",
          noteZh: "柔和暖金顶部晕染承托“What's New”衬线大标与 Mac/Web 端版本筛选切换。",
          noteEn: "Soft warm-amber masthead framing the serif 'What's New' heading and platform release filter.",
          bounds: {
            desktop: { topPct: 1.99, heightPct: 6.48 },
            mobile: { topPct: 1.75, heightPct: 4.43 }
          }
        },
        {
          index: "03",
          nameZh: "Ghent 主版本图文日志",
          nameEn: "Ghent Major Release Notes",
          layoutZh: "左时右图文",
          layoutEn: "Timeline Essay",
          noteZh: "左侧轻量日期列配右侧大宽幅组件变体、分区与画布交互图解及折叠改进列表。",
          noteEn: "Left date rail beside wide illustrated essays covering component variants, sections, and collapsible bugfix lists.",
          bounds: {
            desktop: { topPct: 8.47, heightPct: 48.35 },
            mobile: { topPct: 6.18, heightPct: 46.79 }
          }
        },
        {
          index: "04",
          nameZh: "历史版本更新与收口下载",
          nameEn: "Past Releases & Download",
          layoutZh: "历史时间流",
          layoutEn: "Archive Stream",
          noteZh: "延续左日期右图文的 Web 网格与 2026.3.1 日志，底端以钻石图标引导下载最新版。",
          noteEn: "Subsequent Web app and dot-release entries ending with a centered diamond download prompt.",
          bounds: {
            desktop: { topPct: 56.82, heightPct: 32.6 },
            mobile: { topPct: 52.97, heightPct: 28.63 }
          }
        },
        {
          index: "05",
          nameZh: "订阅条与四列页脚",
          nameEn: "Newsletter & 4-Col Footer",
          layoutZh: "四列浅页脚",
          layoutEn: "4-Col Light Footer",
          noteZh: "浅灰底订阅栏与四列站点目录页脚。",
          noteEn: "Standard light-gray 4-column sitemap and email update footer.",
          bounds: {
            desktop: { topPct: 89.42, heightPct: 10.58 },
            mobile: { topPct: 81.6, heightPct: 18.4 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://www.sketch.com/docs/",
      desktopImg: "/catalog/sketch/pages/docs-desktop.webp",
      mobileImg: "/catalog/sketch/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与顶部导航",
          nameEn: "Banner & Top Header",
          layoutZh: "双层通告栏",
          layoutEn: "Banner + Nav",
          noteZh: "实测总高约 120px，深黑公告条配浅色主导航栏进入文档中心。",
          noteEn: "Measured ~120px dark announcement strip above the main Sketch docs header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.96 },
            mobile: { topPct: 0, heightPct: 3.04 }
          }
        },
        {
          index: "02",
          nameZh: "文档搜索与高频亮点条",
          nameEn: "Docs Search & Highlights",
          layoutZh: "居中检索头",
          layoutEn: "Search Header",
          noteZh: "暖杏底纹承托 Documentation 衬线主标、圆角检索输入框及 Stacks / MCP Server 等快捷标签。",
          noteEn: "Warm blush header housing the serif title, rounded docs search bar, and quick highlight links.",
          bounds: {
            desktop: { topPct: 4.96, heightPct: 20.68 },
            mobile: { topPct: 3.04, heightPct: 12.32 }
          }
        },
        {
          index: "03",
          nameZh: "全主题双列目录与社区入口",
          nameEn: "Topic Grid & Support Links",
          layoutZh: "双列目录卡",
          layoutEn: "2-Col Topic List",
          noteZh: "十项文档专题以图标+箭头的极简白卡双列排布，下接支持中心、Discord 与钻石试用卡。",
          noteEn: "Two-column minimalist topic directory followed by support/Discord help callouts and a free trial block.",
          bounds: {
            desktop: { topPct: 25.64, heightPct: 49.22 },
            mobile: { topPct: 15.36, heightPct: 53.51 }
          }
        },
        {
          index: "04",
          nameZh: "订阅条与四列页脚",
          nameEn: "Newsletter & 4-Col Footer",
          layoutZh: "四列浅页脚",
          layoutEn: "4-Col Light Footer",
          noteZh: "浅灰四列站点地图与版权社交栏。",
          noteEn: "Light-gray 4-column documentation and product sitemap footer.",
          bounds: {
            desktop: { topPct: 74.86, heightPct: 25.14 },
            mobile: { topPct: 68.87, heightPct: 31.13 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "sketch-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/sketch/sections/01-header.webp",
      nameZh: "通透粉紫渐变顶栏",
      nameEn: "Transparent Pastel Header",
      noteZh: "实测高度 80px，黑钻石标配四项精炼菜单与带内高光的黑色立体下载按钮。",
      noteEn: "Measured 80px transparent top bar featuring the black diamond mark and tactile dark download pill."
    },
    {
      id: "sketch-sec-02",
      index: "02",
      selector: "<div>",
      bbox: "1440 × 840px (y: 80px)",
      img: "/catalog/sketch/sections/02-div.webp",
      nameZh: "人文衬线主标与发布公告卡",
      nameEn: "Editorial Serif Hero & Callout",
      noteZh: "76px Reckless 衬线大标左置，右配简介与下载钮，下方悬浮圆角新特性通知卡直引原生 macOS 画布。",
      noteEn: "76px Reckless serif headline with right-column copy, floating release callout, and native macOS window top."
    },
    {
      id: "sketch-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2170px)",
      img: "/catalog/sketch/sections/03-header.webp",
      nameZh: "设计能力三卡便当盒",
      nameEn: "Design Without Distractions Bento",
      noteZh: "柔粉圆角、纯黑钢笔矢量与多屏白卡三枚差异化材质卡片并置，凸显原生精工气质。",
      noteEn: "Trio of contrasting light, blush, and pitch-black bento cards highlighting stacks, vector precision, and templates."
    },
    {
      id: "sketch-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3719px)",
      img: "/catalog/sketch/sections/04-header.webp",
      nameZh: "交互原型与智能过渡展廊",
      nameEn: "Prototyping & Smart Animate Strip",
      noteZh: "薄荷绿眉标下横向排列大圆角原型实景卡，直观展现点击连线与流光动效。",
      noteEn: "Mint-badged prototyping header introducing wide horizontal cards of interactive app transitions."
    },
    {
      id: "sketch-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4804px)",
      img: "/catalog/sketch/sections/05-header.webp",
      nameZh: "团队共享与批注协作矩阵",
      nameEn: "Collaboration & Feedback Grid",
      noteZh: "浅蓝眉标配合黑、白、冰蓝三卡展示加密分享、定点批注与共享工作区。",
      noteEn: "Ice-blue badged collaboration showcase across dark browser sharing, threaded pins, and shared library workspaces."
    },
    {
      id: "sketch-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 639px (y: 7728px)",
      img: "/catalog/sketch/sections/06-footer.webp",
      nameZh: "订阅条与四列极简页脚",
      nameEn: "Newsletter & 4-Col Sitemap Footer",
      noteZh: "暖灰画布顶置双栏邮件订阅行，下方四列清晰排布全站入口与版权图标。",
      noteEn: "Clean light-gray footer stacking an email subscription row above four balanced directory columns."
    }
  ],
  measuredColors: [
    { roleZh: "冷柔灰主画布", roleEn: "Soft Neutral Canvas", cssVar: "--brand-canvas", hex: "#F5F5F5", share: "48.2%" },
    { roleZh: "纯白卡片表面", roleEn: "Pure White Card", cssVar: "--brand-surface", hex: "#FFFFFF", share: "38.2%" },
    { roleZh: "极浅灰次级面", roleEn: "Off-White Elevated", cssVar: "--brand-elevated", hex: "#FAFAFA", share: "7.9%" },
    { roleZh: "纯黑演示块底", roleEn: "Pitch Black Feature", cssVar: "--brand-obsidian", hex: "#000000", share: "4.1%" },
    { roleZh: "深炭主文字墨", roleEn: "Charcoal Primary Ink", cssVar: "--brand-ink", hex: "#212123", share: "1.0%" },
    { roleZh: "立体黑钮表面", roleEn: "Tactile Button Dark", cssVar: "--brand-cta", hex: "#151515", share: "0.6%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Reckless",
      freeAlternative: "Newsreader",
      size: "76px",
      weight: "500",
      lineHeight: "76px (1.00)",
      tracking: "-1.5px",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 76px; font-weight: 500; line-height: 1; letter-spacing: -0.02em; color: #212123;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Reckless",
      freeAlternative: "Newsreader",
      size: "76px",
      weight: "500",
      lineHeight: "76px (1.00)",
      tracking: "-1.5px",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 76px; font-weight: 500; line-height: 1; letter-spacing: -0.02em; color: #212123;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "17px",
      weight: "600",
      lineHeight: "24px (1.41)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 17px; font-weight: 600; line-height: 1.41; color: #212123;'
    },
    {
      level: "Body Copy",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "32px (1.33)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 24px; font-weight: 400; line-height: 1.33; color: #212123;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "立体内高光暗黑胶囊钮（Get started）",
      targetEn: "Specular Inset Glossy Pill CTA",
      radius: "24px",
      border: "0px solid transparent",
      shadow: "inset 0 1px 4px rgba(255,255,255,0.55), inset 0 -2px 4px rgba(0,0,0,0.94), 0 1px 4px rgba(0,0,0,0.2)",
      extra: "height: 47px · padding: 0 16px · bg: #151515",
      cssSnippet: "height: 47px; padding: 0 16px; border-radius: 24px; background: #151515; color: #FFFFFF; box-shadow: inset 0 1px 4px rgba(255,255,255,0.55), inset 0 -2px 4px rgba(0,0,0,0.94), 0 1px 4px rgba(0,0,0,0.2);"
    },
    {
      targetZh: "浅灰画布纯白便当卡片",
      targetEn: "Soft Canvas White Bento Card",
      radius: "20px",
      border: "1px solid rgba(0, 0, 0, 0.06)",
      shadow: "0 12px 32px rgba(0, 0, 0, 0.05)",
      extra: "bg: #FFFFFF",
      cssSnippet: "border-radius: 20px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); box-shadow: 0 12px 32px rgba(0, 0, 0, 0.05);"
    },
    {
      targetZh: "原生 macOS 画布窗口舞台",
      targetEn: "Native macOS App Showcase Window",
      radius: "16px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "0 24px 60px rgba(0, 0, 0, 0.12)",
      extra: "max-width: 1376px",
      cssSnippet: "border-radius: 16px; border: 1px solid rgba(0, 0, 0, 0.08); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.12);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "高光立体黑胶囊主钮",
      targetEn: "Glossy Dark Primary Pill",
      restBg: "#151515",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#2A2A2E",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "160ms cubic-bezier(0.23, 1, 0.32, 1)",
      cssSnippet: ".sketch-cta { background: #151515; color: #FFFFFF; border-radius: 24px; transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1), background-color 200ms; }\n.sketch-cta:hover { background: #2A2A2E; transform: translateY(-1px); }"
    },
    {
      targetZh: "文档主题目录卡片",
      targetEn: "Docs Directory Link Card",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E8",
      restColor: "#212123",
      hoverBg: "#FAFAFA",
      hoverBorder: "#C8C8CE",
      hoverColor: "#000000",
      transition: "180ms ease",
      cssSnippet: ".sketch-doc-card { background: #FFFFFF; border: 1px solid #E5E5E8; border-radius: 12px; transition: border-color 180ms ease, background-color 180ms ease; }\n.sketch-doc-card:hover { background: #FAFAFA; border-color: #C8C8CE; }"
    }
  ]
};
