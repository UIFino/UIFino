import type { CatalogScrapedData } from "@/core/design-md";

export const zeplinScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1264px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://zeplin.io/",
      desktopImg: "/catalog/zeplin/pages/home-desktop.webp",
      mobileImg: "/catalog/zeplin/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌主导航栏",
          nameEn: "Global Top Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面与移动均高 72px，左侧飞艇徽标，居中功能与资源下拉菜单，右侧登录与免费试用。",
          noteEn: "72px header housing the Zeplin blimp icon, navigation menus, Login, and Get started CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.29 },
            mobile: { topPct: 0, heightPct: 1.41 }
          }
        },
        {
          index: "02",
          nameZh: "首屏宣言与画布",
          nameEn: "Hero & Canvas Collage",
          layoutZh: "居中拼贴区",
          layoutEn: "Hero Collage",
          noteZh: "主标题点明设计工具与交付平台分工，下方呈现带标注尺的协作画布拼贴预览。",
          noteEn: "Centered value proposition resting above an annotated multi-frame design delivery canvas.",
          bounds: {
            desktop: { topPct: 1.29, heightPct: 23.36 },
            mobile: { topPct: 1.41, heightPct: 16.92 }
          }
        },
        {
          index: "03",
          nameZh: "CEO 手写公开信",
          nameEn: "Handwritten CEO Letter",
          layoutZh: "信纸叙事带",
          layoutEn: "Notebook Band",
          noteZh: "蓝色手写字体与横线信纸质感构成独特品牌记忆点，真诚阐述清晰交付初心。",
          noteEn: "Distinctive blue script headings layered over ruled paper presenting the CEO manifesto.",
          bounds: {
            desktop: { topPct: 24.65, heightPct: 21.47 },
            mobile: { topPct: 18.33, heightPct: 20.17 }
          }
        },
        {
          index: "04",
          nameZh: "交付工具核心套件",
          nameEn: "Delivery Toolkit",
          layoutZh: "图文功能块",
          layoutEn: "Toolkit Cards",
          noteZh: "串联设计规范、交互流程连线、版本对比与暗色评审窗口等核心交付能力。",
          noteEn: "Feature showcase uniting design specs, user flow mapping, versioning, and review cards.",
          bounds: {
            desktop: { topPct: 46.12, heightPct: 16.01 },
            mobile: { topPct: 38.5, heightPct: 11.56 }
          }
        },
        {
          index: "05",
          nameZh: "客户口碑与背书",
          nameEn: "Customer Social Proof",
          layoutZh: "徽标加评价",
          layoutEn: "Proof & Quotes",
          noteZh: "展示 Air Canada、Ticketmaster、teamLab 等团队徽标与实名设计负责人反馈。",
          noteEn: "Enterprise logo strip paired with practitioner testimonials from global product teams.",
          bounds: {
            desktop: { topPct: 62.13, heightPct: 15.74 },
            mobile: { topPct: 50.06, heightPct: 13.2 }
          }
        },
        {
          index: "06",
          nameZh: "行动召唤横幅",
          nameEn: "Delivery CTA Banner",
          layoutZh: "居中双按钮",
          layoutEn: "Centered CTA",
          noteZh: "简洁留白承托蓝灰主次按钮，引导设计师快速启动交付工作流。",
          noteEn: "Airy white band framing a crisp pair of primary and secondary conversion actions.",
          bounds: {
            desktop: { topPct: 77.87, heightPct: 8.0 },
            mobile: { topPct: 63.26, heightPct: 7.94 }
          }
        },
        {
          index: "07",
          nameZh: "AI 亮点与页脚",
          nameEn: "AI Strip & Footer",
          layoutZh: "亮点加页脚",
          layoutEn: "AI + Footer",
          noteZh: "浅灰 AI 辅助评审说明区收束于结构清晰的多列链接与社媒页脚。",
          noteEn: "Compact AI review feature callout closing cleanly into a balanced multi-column footer.",
          bounds: {
            desktop: { topPct: 85.87, heightPct: 14.13 },
            mobile: { topPct: 71.2, heightPct: 28.8 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://zeplin.io/pricing/",
      desktopImg: "/catalog/zeplin/pages/pricing-desktop.webp",
      mobileImg: "/catalog/zeplin/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "双端均高 72px，延续全站简洁明快的品牌顶栏结构。",
          noteEn: "Shared 72px top navigation bar maintaining seamless context across pricing views.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.26 },
            mobile: { topPct: 0, heightPct: 0.93 }
          }
        },
        {
          index: "02",
          nameZh: "定价标题与方案卡",
          nameEn: "Pricing Hero & Tiers",
          layoutZh: "多列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "清晰排列 Free、Team、Organization 与 Enterprise 四档套餐卡片与计费切换。",
          noteEn: "Billing toggle and clear tier cards comparing Free, Team, Organization, and Enterprise.",
          bounds: {
            desktop: { topPct: 1.26, heightPct: 18.89 },
            mobile: { topPct: 0.93, heightPct: 25.91 }
          }
        },
        {
          index: "03",
          nameZh: "客户信任徽标带",
          nameEn: "Trusted Teams Logos",
          layoutZh: "居中徽标带",
          layoutEn: "Logo Strip",
          noteZh: "集中呈现全球知名研发与设计团队徽标背书。",
          noteEn: "Centered enterprise logo bar reinforcing adoption across large product organizations.",
          bounds: {
            desktop: { topPct: 20.15, heightPct: 8.29 },
            mobile: { topPct: 26.84, heightPct: 7.99 }
          }
        },
        {
          index: "04",
          nameZh: "套餐权益对比矩阵",
          nameEn: "Plan Essentials Matrix",
          layoutZh: "分组对比表",
          layoutEn: "Feature Matrix",
          noteZh: "按项目协作、版本历史、安全合规与支持等级分组陈列全部权益勾选。",
          noteEn: "Grouped feature table detailing collaboration limits, security controls, and support SLAs.",
          bounds: {
            desktop: { topPct: 28.44, heightPct: 45.3 },
            mobile: { topPct: 34.83, heightPct: 29.61 }
          }
        },
        {
          index: "05",
          nameZh: "企业定制与常见问答",
          nameEn: "Enterprise & FAQs",
          layoutZh: "横幅加问答",
          layoutEn: "Banner + FAQs",
          noteZh: "企业联系横幅衔接舒展双列 FAQ 手风琴解答席位与账单疑问。",
          noteEn: "Enterprise contact band flowing into structured billing and licensing FAQ disclosures.",
          bounds: {
            desktop: { topPct: 73.74, heightPct: 18.68 },
            mobile: { topPct: 64.44, heightPct: 20.95 }
          }
        },
        {
          index: "06",
          nameZh: "多列导航页脚",
          nameEn: "Global Footer",
          layoutZh: "多列导航尾",
          layoutEn: "Multi-Col Foot",
          noteZh: "整齐收录产品、集成插件、资源与法律条款链接。",
          noteEn: "Well-ordered footer organizing product links, integrations, docs, and legal policies.",
          bounds: {
            desktop: { topPct: 92.42, heightPct: 7.58 },
            mobile: { topPct: 85.39, heightPct: 14.61 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "zeplin-sec-01",
      index: "01",
      nameZh: "首屏标题与引导区",
      nameEn: "Hero Headline Band",
      selector: "<section>",
      bbox: "1440 × 657px (y: 0px)",
      img: "/catalog/zeplin/sections/01-section.webp",
      noteZh: "居中排印搭配轻快绿蓝文字点缀与清晰导航。",
      noteEn: "Crisp centered headline accented with subtle colored phrasing above clean action links."
    },
    {
      id: "zeplin-sec-02",
      index: "02",
      nameZh: "交互协作画布拼贴",
      nameEn: "Canvas Collage Frame",
      selector: "<section>",
      bbox: "1440 × 717px (y: 657px)",
      img: "/catalog/zeplin/sections/02-section.webp",
      noteZh: "多张设计稿与标注线构成生动的交付协作画布。",
      noteEn: "Multi-screen collage framed by clean blue measurement guides and team comments."
    },
    {
      id: "zeplin-sec-03",
      index: "03",
      nameZh: "手写体 CEO 公开信",
      nameEn: "CEO Notebook Letter",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1374px)",
      img: "/catalog/zeplin/sections/03-section.webp",
      noteZh: "蓝笔手写标题与横线稿纸传递亲切真诚的产品态度。",
      noteEn: "Blue script lettering over subtle ruled paper injects warmth into technical SaaS copy."
    },
    {
      id: "zeplin-sec-04",
      index: "04",
      nameZh: "核心交付工具模块",
      nameEn: "Delivery Toolkit Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2571px)",
      img: "/catalog/zeplin/sections/04-section.webp",
      noteZh: "明亮黄与深灰界面卡交替展示规范交付与标注工具。",
      noteEn: "Vibrant yellow and dark slate UI mockups showcase specs, flows, and review tools."
    },
    {
      id: "zeplin-sec-05",
      index: "05",
      nameZh: "客户背书与评价墙",
      nameEn: "Social Proof Wall",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3464px)",
      img: "/catalog/zeplin/sections/05-section.webp",
      noteZh: "全球产品研发团队徽标与实名评价自然提升可信度。",
      noteEn: "Global brand logos paired with concise practitioner quotes reinforcing reliability."
    },
    {
      id: "zeplin-sec-06",
      index: "06",
      nameZh: "居中行动召唤横幅",
      nameEn: "Centered Action Band",
      selector: "<section>",
      bbox: "1440 × 446px (y: 4341px)",
      img: "/catalog/zeplin/sections/06-section.webp",
      noteZh: "充裕留白聚焦核心蓝色行动按钮，清爽克制。",
      noteEn: "Generous negative space spotlighting primary blue CTA buttons without visual noise."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "99.8%"
    },
    {
      roleZh: "浅灰辅助底",
      roleEn: "Subtle Tint",
      cssVar: "--bg-muted",
      hex: "#F4F4F4",
      share: "surface"
    },
    {
      roleZh: "亮天蓝强调",
      roleEn: "Sky Blue Accent",
      cssVar: "--accent-sky",
      hex: "#419BF9",
      share: "0.5%"
    },
    {
      roleZh: "工程深蓝主色",
      roleEn: "Primary Blue CTA",
      cssVar: "--accent-blue",
      hex: "#1863DC",
      share: "accent"
    },
    {
      roleZh: "深炭主文字",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--text-primary",
      hex: "#212121",
      share: "text"
    },
    {
      roleZh: "手写批注蓝",
      roleEn: "Script Annotation Blue",
      cssVar: "--text-script",
      hex: "#2865EB",
      share: "text"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SF Pro Display",
      freeAlternative: "Inter",
      size: "48px",
      weight: "600",
      lineHeight: "56px",
      tracking: "-0.02em",
      cssSnippet: "font: 600 48px/56px 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Biro Script Plus",
      freeAlternative: "Fraunces",
      size: "44px",
      weight: "400",
      lineHeight: "50px",
      tracking: "0em",
      cssSnippet: "font: 400 44px/50px 'Fraunces', serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "SF Pro Display",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "26px",
      tracking: "0em",
      cssSnippet: "font: 400 18px/26px 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "SF Pro Display",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px",
      tracking: "0.01em",
      cssSnippet: "font: 500 13px/18px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "蓝色主行动按钮",
      targetEn: "Primary Blue CTA",
      radius: "6px",
      border: "1px solid #1863DC",
      shadow: "none",
      extra: "height: 40px; padding: 0 20px",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 6px; background: #1863DC;"
    },
    {
      targetZh: "特性功能展示卡",
      targetEn: "Feature Mockup Frame",
      radius: "12px",
      border: "1px solid #E2E6EF",
      shadow: "0 4px 16px rgba(24, 99, 220, 0.06)",
      extra: "lightweight UI frame",
      cssSnippet: "border: 1px solid #E2E6EF; border-radius: 12px; background: #FFFFFF;"
    },
    {
      targetZh: "定价方案矩阵格",
      targetEn: "Pricing Matrix Row",
      radius: "0px",
      border: "1px solid #F4F4F4",
      shadow: "none",
      extra: "generous vertical pad",
      cssSnippet: "border-bottom: 1px solid #F4F4F4; padding: 14px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主操作蓝色按钮",
      targetEn: "Primary Action Button",
      restBg: "#1863DC",
      restBorder: "1px solid #1863DC",
      restColor: "#FFFFFF",
      hoverBg: "#124DB0",
      hoverBorder: "1px solid #124DB0",
      hoverColor: "#FFFFFF",
      transition: "all 0.2s ease",
      cssSnippet: ".btn-primary:hover { background: #124DB0; border-color: #124DB0; }"
    },
    {
      targetZh: "顶栏导航菜单项",
      targetEn: "Navbar Menu Item",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#212121",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#1863DC",
      transition: "color 0.15s ease",
      cssSnippet: ".nav-item:hover { color: #1863DC; }"
    }
  ]
};
