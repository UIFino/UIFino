import type { CatalogScrapedData } from "@/core/design-md";

export const stackblitzScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://stackblitz.com/",
      desktopImg: "/catalog/stackblitz/pages/home-desktop.webp",
      mobileImg: "/catalog/stackblitz/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深灰蓝极简顶部导航栏",
          nameEn: "Minimal Dark Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度约 70px，#1C1F25 深石板灰底承载左侧闪电标 StackBlitz，右侧排列频道入口与登录按钮。",
          noteEn: "~70px #1C1F25 obsidian-slate navbar aligning the StackBlitz bolt mark with concise navigation links and login trigger.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.6 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "巨字首屏与企业标志墙",
          nameEn: "Giant Hero & Logo Cloud",
          layoutZh: "左字加徽标",
          layoutEn: "Hero + Logos",
          noteZh: "94px Manrope 紧凑大字左对齐呈现产品定位，配电光蓝（#1574EF）主按钮及 Google、Meta、Intel、Nvidia、Stripe 单色徽标墙。",
          noteEn: "94px tight Manrope display headline paired with an electric blue (#1574EF) CTA and monochrome Google, Meta, Intel, Nvidia, and Stripe logos.",
          bounds: {
            desktop: { topPct: 1.6, heightPct: 26.9 },
            mobile: { topPct: 1.0, heightPct: 23.0 }
          }
        },
        {
          index: "03",
          nameZh: "Bolt 协作亮白高反差卡",
          nameEn: "Bolt High-Contrast Light Card",
          layoutZh: "双栏白卡",
          layoutEn: "2-Col White",
          noteZh: "在深色画布中插入纯白大圆角卡片展示 Bolt 自然语言构建流程与产品截图。",
          noteEn: "High-contrast #FFFFFF rounded feature card punctuating the dark canvas to spotlight Bolt prompt-to-app workflows.",
          bounds: {
            desktop: { topPct: 28.5, heightPct: 15.5 },
            mobile: { topPct: 24.0, heightPct: 13.0 }
          }
        },
        {
          index: "04",
          nameZh: "青光安全容器与对比表",
          nameEn: "WebContainer & Security Table",
          layoutZh: "叠卡加对账",
          layoutEn: "Cards + Matrix",
          noteZh: "深青微光背景托举浏览器内 Node.js 运行时代码卡、安全特性阐述与本地开发对比表格。",
          noteEn: "Subtle teal-lit dark surface hosting browser-native WebContainer previews, security details, and a side-by-side comparison table.",
          bounds: {
            desktop: { topPct: 44.0, heightPct: 28.0 },
            mobile: { topPct: 37.0, heightPct: 35.0 }
          }
        },
        {
          index: "05",
          nameZh: "渐变转化横幅与多栏页脚",
          nameEn: "Closing Banner & Sitemap Footer",
          layoutZh: "横幅加多列",
          layoutEn: "CTA + Footer",
          noteZh: "暗紫青微光横幅承载 Try Bolt 行动号召，底部以多栏深灰链接网格收束全站。",
          noteEn: "Tinted gradient conversion banner flowing into the muted multi-column StackBlitz sitemap footer.",
          bounds: {
            desktop: { topPct: 72.0, heightPct: 28.0 },
            mobile: { topPct: 72.0, heightPct: 28.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://stackblitz.com/pricing",
      desktopImg: "/catalog/stackblitz/pages/pricing-desktop.webp",
      mobileImg: "/catalog/stackblitz/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深灰蓝极简顶部导航栏",
          nameEn: "Minimal Dark Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度约 70px，与首页保持完全一致的顶部导航布局。",
          noteEn: "~70px consistent dark slate top navbar across marketing and pricing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.9 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "四档透明定价卡片网格",
          nameEn: "4-Tier Transparent Pricing Grid",
          layoutZh: "四列定价卡",
          layoutEn: "4-Col Tiers",
          noteZh: "桌面端四列并排展示 Personal（$0）、Pro（$18）、Teams（$55）与 Enterprise 方案，高亮电光蓝主推按钮；移动端单列纵排。",
          noteEn: "4-column desktop pricing tiers (Personal $0, Pro $18, Teams $55, Enterprise) with #1574EF primary actions; stacked single-column on mobile.",
          bounds: {
            desktop: { topPct: 1.9, heightPct: 36.1 },
            mobile: { topPct: 1.0, heightPct: 45.5 }
          }
        },
        {
          index: "03",
          nameZh: "企业定制横条与常见问题",
          nameEn: "Enterprise Strip & FAQ List",
          layoutZh: "横条加问答",
          layoutEn: "Strip + FAQ",
          noteZh: "深灰横向卡片承接企业级部署咨询，下方以 1px 细线分隔常见问题列表。",
          noteEn: "Horizontal enterprise callout followed by a hairline-divided FAQ list.",
          bounds: {
            desktop: { topPct: 38.0, heightPct: 43.0 },
            mobile: { topPct: 46.5, heightPct: 34.0 }
          }
        },
        {
          index: "04",
          nameZh: "多栏深灰站点地图页脚",
          nameEn: "Multi-Column Dark Footer",
          layoutZh: "多列目录格",
          layoutEn: "Multi-Col Footer",
          noteZh: "与首页统一的深灰多栏导航页脚与版权声明。",
          noteEn: "Consistent dark slate sitemap footer and copyright row.",
          bounds: {
            desktop: { topPct: 81.0, heightPct: 19.0 },
            mobile: { topPct: 80.5, heightPct: 19.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "stackblitz-sec-01",
      index: "01",
      nameZh: "巨字暗色首屏主视觉",
      nameEn: "Giant Dark Display Hero",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/stackblitz/sections/01-footer.webp",
      noteZh: "94px Manrope 半粗主标题（-2px 紧字距）左对齐浮于 #1C1F25 深灰蓝底板，辅以电光蓝（#1574EF）简洁主按钮。",
      noteEn: "94px tight-tracked Manrope hero headline anchored on #1C1F25 dark slate with an electric blue (#1574EF) CTA."
    },
    {
      id: "stackblitz-sec-02",
      index: "02",
      nameZh: "WebContainer 安全容器展示",
      nameEn: "WebContainer Teal Showcase",
      selector: "<section>",
      bbox: "1440 × 706px (y: 1942px)",
      img: "/catalog/stackblitz/sections/02-section.webp",
      noteZh: "深青微光渐变氛围承载 Faster and more secure than local 标题与浏览器内 Node.js 运行时界面卡片。",
      noteEn: "Subtle teal ambient lighting framing the browser-native Node.js runtime showcase and security architecture."
    },
    {
      id: "stackblitz-sec-03",
      index: "03",
      nameZh: "在线 IDE 安全特性对比表",
      nameEn: "Online IDE Comparison Matrix",
      selector: "<section>",
      bbox: "1440 × 530px (y: 2648px)",
      img: "/catalog/stackblitz/sections/03-section.webp",
      noteZh: "精炼双列暗底对比表直观呈现浏览器沙箱执行相对传统云容器的速度与零配置优势。",
      noteEn: "Focused dark comparison matrix highlighting client-side WebContainer sandboxing against legacy cloud dev containers."
    },
    {
      id: "stackblitz-sec-04",
      index: "04",
      nameZh: "转化横幅与多栏站点页脚",
      nameEn: "Closing Banner & Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 883px (y: 3531px)",
      img: "/catalog/stackblitz/sections/04-footer.webp",
      noteZh: "紫青渐变收尾横幅承接 #1A1D22 深色五栏链接目录与闪电品牌标志。",
      noteEn: "Subtle violet-teal closing CTA card above the #1A1D22 multi-column sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局深石板画布底",
      roleEn: "Dark Slate Canvas",
      cssVar: "--brand-canvas",
      hex: "#1C1F25",
      share: "74%"
    },
    {
      roleZh: "页脚与内嵌深槽底",
      roleEn: "Deep Slate Surface",
      cssVar: "--brand-surface",
      hex: "#1A1D22",
      share: "10%"
    },
    {
      roleZh: "高反差亮白演示卡",
      roleEn: "Light Contrast Card",
      cssVar: "--brand-card-light",
      hex: "#FBFEFF",
      share: "9%"
    },
    {
      roleZh: "主标题纯亮白字",
      roleEn: "Primary White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "3.5%"
    },
    {
      roleZh: "次级正文冷灰字",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#A1A5B0",
      share: "2%"
    },
    {
      roleZh: "电光蓝品牌主强调",
      roleEn: "Electric Blue Accent",
      cssVar: "--brand-accent",
      hex: "#1574EF",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "94px",
      weight: "600",
      lineHeight: "94px (1.00)",
      tracking: "-2px (-0.021em)",
      cssSnippet:
        "font-family: \"Manrope\", system-ui, sans-serif; font-size: 94px; font-weight: 600; line-height: 1; letter-spacing: -0.021em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "32px",
      weight: "400",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.5px (-0.016em)",
      cssSnippet:
        "font-family: \"Manrope\", system-ui, sans-serif; font-size: 32px; font-weight: 400; line-height: 1.2; letter-spacing: -0.016em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "32px (1.78)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.78; color: #A1A5B0;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 20px; font-variant-numeric: tabular-nums;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光蓝实心主按钮",
      targetEn: "Electric Blue Primary CTA",
      radius: "6px",
      border: "1px solid #1574EF",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 6px; background: #1574EF; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "定价与功能暗灰卡片",
      targetEn: "Slate Pricing & Feature Card",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      shadow: "none",
      extra: "background: #232730",
      cssSnippet:
        "background: #232730; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px;"
    },
    {
      targetZh: "Bolt 亮白对比展示卡",
      targetEn: "Inverted Light Showcase Card",
      radius: "16px",
      border: "1px solid #E5E9F0",
      shadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
      extra: "background: #FBFEFF",
      cssSnippet:
        "background: #FBFEFF; border: 1px solid #E5E9F0; border-radius: 16px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光蓝主操作按钮（Start / Upgrade）",
      targetEn: "Electric Blue CTA",
      restBg: "#1574EF",
      restBorder: "#1574EF",
      restColor: "#FFFFFF",
      hoverBg: "#2B85F5",
      hoverBorder: "#2B85F5",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".sb-btn-primary { background: #1574EF; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.sb-btn-primary:hover { background: #2B85F5; }"
    },
    {
      targetZh: "深灰定价卡片交互边框",
      targetEn: "Pricing Card Border Hover",
      restBg: "#232730",
      restBorder: "#343946",
      restColor: "#FFFFFF",
      hoverBg: "#282D38",
      hoverBorder: "#1574EF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease-out",
      cssSnippet:
        ".sb-card { background: #232730; border: 1px solid #343946; border-radius: 12px; transition: border-color 180ms ease-out, background-color 180ms ease-out; }\n.sb-card:hover { background: #282D38; border-color: #1574EF; }"
    }
  ]
};
