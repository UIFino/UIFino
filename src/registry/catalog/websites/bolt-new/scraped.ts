import type { CatalogScrapedData } from "@/core/design-md";

export const boltNewScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://bolt.new/",
      desktopImg: "/catalog/bolt-new/pages/home-desktop.webp",
      mobileImg: "/catalog/bolt-new/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全宽透明暗色顶栏",
          nameEn: "Transparent Dark Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 68px，左侧斜体几何 bolt.new 标志，居中简洁产品导航，右侧 #1488FC 电光蓝 Get Started 按钮。",
          noteEn: "68px transparent header pairing the bolt.new wordmark, core links, and a #1488FC Get Started CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1 },
            mobile: { topPct: 0, heightPct: 0.82 }
          }
        },
        {
          index: "02",
          nameZh: "蓝弧地平线首屏与提示词框",
          nameEn: "Horizon Arc Hero & Prompt Box",
          layoutZh: "居中大提示",
          layoutEn: "Centered Prompt",
          noteZh: "纯黑曜石画布中央亮起 #1488FC 行星地平线弧光，承载 48px Schibsted Grotesk 主标题与圆角自然语言构建输入框。",
          noteEn: "Obsidian stage lit by a #1488FC planetary horizon arc framing the 48px headline and AI prompt composer.",
          bounds: {
            desktop: { topPct: 1, heightPct: 13.5 },
            mobile: { topPct: 0.82, heightPct: 10.68 }
          }
        },
        {
          index: "03",
          nameZh: "客户标志墙与代理能力总览",
          nameEn: "Logo Strip & Coding Agents",
          layoutZh: "徽标加标题",
          layoutEn: "Logos + Intro",
          noteZh: "单色灰白企业标志横排后接 Empowering product builders 中心章节标题与模型协作说明。",
          noteEn: "Monochrome customer logo strip leading into the centered multi-agent builder overview.",
          bounds: {
            desktop: { topPct: 14.5, heightPct: 10.5 },
            mobile: { topPct: 11.5, heightPct: 10 }
          }
        },
        {
          index: "04",
          nameZh: "量化指标与设计系统便当格",
          nameEn: "Metrics & Design System Bento",
          layoutZh: "不对称便当",
          layoutEn: "Bento Metrics",
          noteZh: "深炭卡片以 98% / 1000x 等大号数字呈现 AI 编码效率，下接设计系统与多端集成展示卡。",
          noteEn: "Dark hairline bento cards spotlighting 98% and 1000x efficiency stats alongside design-system tooling.",
          bounds: {
            desktop: { topPct: 25, heightPct: 16.5 },
            mobile: { topPct: 21.5, heightPct: 17 }
          }
        },
        {
          index: "05",
          nameZh: "全栈托管与扩展设施展示",
          nameEn: "Built-In Scale & Infra Bento",
          layoutZh: "双列深炭卡",
          layoutEn: "2-Col Infra",
          noteZh: "暗色渐变圆角卡配蓝光节点示意图，展示数据库、部署托管、安全审计与域名一体化能力。",
          noteEn: "Dark gradient bento modules with electric-blue highlights covering built-in hosting, DB, and scaling.",
          bounds: {
            desktop: { topPct: 41.5, heightPct: 17 },
            mobile: { topPct: 38.5, heightPct: 19.5 }
          }
        },
        {
          index: "06",
          nameZh: "分角色工作流与集成入口",
          nameEn: "Role Tabs & Workflow Preview",
          layoutZh: "切卡加预览",
          layoutEn: "Tabs + Preview",
          noteZh: "围绕不同构建者角色提供标签切换，配高密度真实工作台暗色界面截图。",
          noteEn: "Role-based tab switcher paired with a high-density dark workspace preview frame.",
          bounds: {
            desktop: { topPct: 58.5, heightPct: 18 },
            mobile: { topPct: 58, heightPct: 22 }
          }
        },
        {
          index: "07",
          nameZh: "蓝光转化横幅与巨幅字标页脚",
          nameEn: "Glow CTA & Oversized Footer",
          layoutZh: "横幅加巨标",
          layoutEn: "CTA + Big Mark",
          noteZh: "底部再次呼应蓝弧地平线提示框，下方以超巨幅暗灰 bolt 字标与紧凑页脚目录收尾。",
          noteEn: "Closing blue-arc prompt banner above a massive muted bolt watermark and compact link footer.",
          bounds: {
            desktop: { topPct: 76.5, heightPct: 23.5 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://bolt.new/pricing",
      desktopImg: "/catalog/bolt-new/pages/pricing-desktop.webp",
      mobileImg: "/catalog/bolt-new/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全宽透明暗色顶栏",
          nameEn: "Transparent Dark Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 69px，保持与首页一致的暗色顶栏与 #1488FC 蓝色注册按钮。",
          noteEn: "69px global bar consistent across marketing and pricing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.06 },
            mobile: { topPct: 0, heightPct: 0.94 }
          }
        },
        {
          index: "02",
          nameZh: "蓝弧标题与四档套餐卡片",
          nameEn: "Blue-Arc Hero & 4-Tier Plans",
          layoutZh: "四列白卡片",
          layoutEn: "4-Col Tiers",
          noteZh: "顶部蓝弧氛围下展开纯白高反差四档套餐卡（Free / Pro / Teams / Enterprise），以 #1488FC 突出 Pro 主推档。",
          noteEn: "Stark white 4-column pricing cards (Free through Enterprise) emerging from a dark blue-arc header.",
          bounds: {
            desktop: { topPct: 1.06, heightPct: 22.94 },
            mobile: { topPct: 0.94, heightPct: 33.56 }
          }
        },
        {
          index: "03",
          nameZh: "安全合规与全量对比矩阵",
          nameEn: "Compliance & Feature Matrix",
          layoutZh: "五列对账表",
          layoutEn: "5-Col Matrix",
          noteZh: "纯白底以极淡细线对齐 SOC 2 认证徽章及跨四档功能限额明细矩阵。",
          noteEn: "Clean white compliance badges above a 5-column hairline-divided capability matrix.",
          bounds: {
            desktop: { topPct: 24, heightPct: 45 },
            mobile: { topPct: 34.5, heightPct: 36.5 }
          }
        },
        {
          index: "04",
          nameZh: "常见问答与底部蓝钮转化",
          nameEn: "FAQ Accordion & Start CTA",
          layoutZh: "折叠加横幅",
          layoutEn: "FAQ + CTA",
          noteZh: "单栏手风琴答疑区紧接 Start building today 蓝色主按钮引导区。",
          noteEn: "Clean billing FAQ accordion leading directly into the closing Start building today callout.",
          bounds: {
            desktop: { topPct: 69, heightPct: 17 },
            mobile: { topPct: 71, heightPct: 17.5 }
          }
        },
        {
          index: "05",
          nameZh: "巨幅字标浅色页脚",
          nameEn: "Oversized Watermark Footer",
          layoutZh: "巨标加目录",
          layoutEn: "Big Mark Foot",
          noteZh: "浅白底铺设巨大淡灰 bolt 水印字标与标准多栏站点链接。",
          noteEn: "Light footer featuring an oversized subtle bolt wordmark watermark and compact sitemap.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 88.5, heightPct: 11.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bolt-new-sec-01",
      index: "01",
      nameZh: "暗色透明顶栏导航",
      nameEn: "Dark Transparent Header",
      selector: "<header>",
      bbox: "1440 × 68px (y: 0px)",
      img: "/catalog/bolt-new/sections/01-header.webp",
      noteZh: "实测 68px 透明顶栏，配斜体 bolt.new 标志与 6px 微圆角 #1488FC 电光蓝 Get Started 按钮。",
      noteEn: "Measured 68px transparent header pairing the bolt.new mark with a 6px-radius #1488FC Get Started CTA."
    },
    {
      id: "bolt-new-sec-02",
      index: "02",
      nameZh: "蓝弧地平线首屏提示框",
      nameEn: "Horizon Arc Prompt Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 68px)",
      img: "/catalog/bolt-new/sections/02-footer.webp",
      noteZh: "极具辨识度的深空蓝弧行星地平线光效托起中央 AI 构建输入框与 48px 紧字距白字主标题。",
      noteEn: "Signature electric-blue planetary horizon arc illuminating the centered AI prompt composer and 48px headline."
    },
    {
      id: "bolt-new-sec-03",
      index: "03",
      nameZh: "量化效率指标便当格",
      nameEn: "Efficiency Metrics Bento Grid",
      selector: "<section>",
      bbox: "1440 × 839px (y: 1556px)",
      img: "/catalog/bolt-new/sections/03-metrics.webp",
      noteZh: "深炭 #171719 便当卡片以 1px #3C3C41 细框分隔，用 98% 与 1000x 超大号指标直击工程提效价值。",
      noteEn: "Dark #171719 bento cards framed by 1px #3C3C41 hairlines spotlighting 98% and 1000x builder speed stats."
    },
    {
      id: "bolt-new-sec-04",
      index: "04",
      nameZh: "巨幅暗灰字标页脚",
      nameEn: "Oversized bolt Watermark Footer",
      selector: "<footer>",
      bbox: "1440 × 812px (y: 5955px)",
      img: "/catalog/bolt-new/sections/04-footer-mark.webp",
      noteZh: "极简暗黑底板横跨通栏淡灰 bolt 超大字标，收束整站力量感。",
      noteEn: "Minimal dark footer anchored by a monumental low-contrast bolt watermark spanning the canvas."
    }
  ],
  measuredColors: [
    {
      roleZh: "主暗夜画布底色",
      roleEn: "Primary Obsidian Canvas",
      cssVar: "--bolt-canvas",
      hex: "#111114",
      share: "52.3%"
    },
    {
      roleZh: "便当卡片深炭底",
      roleEn: "Elevated Charcoal Surface",
      cssVar: "--bolt-surface",
      hex: "#171719",
      share: "32.4%"
    },
    {
      roleZh: "首屏纯黑光弧底",
      roleEn: "Hero Deep Black Field",
      cssVar: "--bolt-hero-black",
      hex: "#000000",
      share: "11.2%"
    },
    {
      roleZh: "次级控件深灰底",
      roleEn: "Control Elevated Gray",
      cssVar: "--bolt-elevated",
      hex: "#1E1E21",
      share: "4%"
    },
    {
      roleZh: "1px 细框冷灰边",
      roleEn: "Hairline Slate Border",
      cssVar: "--bolt-border",
      hex: "#3C3C41",
      share: "1.5%"
    },
    {
      roleZh: "主标题纯亮白字",
      roleEn: "Primary Ink White",
      cssVar: "--bolt-ink",
      hex: "#F7F7F8",
      share: "1.2%"
    },
    {
      roleZh: "辅助说明冷灰字",
      roleEn: "Muted Secondary Copy",
      cssVar: "--bolt-muted",
      hex: "#A4A3AC",
      share: "0.8%"
    },
    {
      roleZh: "品牌电光蓝焦点",
      roleEn: "Electric Bolt Blue",
      cssVar: "--bolt-accent",
      hex: "#1488FC",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Schibsted Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "600",
      lineHeight: "57.6px (1.20)",
      tracking: "-1.2px (-0.025em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.2; letter-spacing: -0.025em; color: #F7F7F8;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Schibsted Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "600",
      lineHeight: "57.6px (1.20)",
      tracking: "-1.2px (-0.025em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.2; letter-spacing: -0.025em; color: #F7F7F8;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Schibsted Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "18px",
      weight: "600",
      lineHeight: "28px (1.56)",
      tracking: "0.18px (0.01em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 600; line-height: 1.56; color: #F7F7F8;"
    },
    {
      level: "Code & Prompt",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; line-height: 1.57; color: #D1D1D4;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光蓝主按钮（Get Started）",
      targetEn: "Electric Blue Primary CTA",
      radius: "6px",
      border: "1px solid #1488FC",
      shadow: "none",
      extra: "height: 36px · padding: 0 12px · bg: #1488FC",
      cssSnippet:
        "height: 36px; padding: 0 12px; border-radius: 6px; background: #1488FC; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "首屏 AI 自然语言提示框",
      targetEn: "Hero AI Prompt Composer",
      radius: "16px",
      border: "1px solid rgba(150, 190, 255, 0.24)",
      shadow: "0 0 64px rgba(20, 136, 252, 0.28)",
      extra: "background: #171719 · inner glow rim",
      cssSnippet:
        "background: #171719; border: 1px solid rgba(150, 190, 255, 0.24); border-radius: 16px; box-shadow: 0 0 64px rgba(20, 136, 252, 0.28);"
    },
    {
      targetZh: "深炭效率指标便当卡",
      targetEn: "Dark Metric Bento Card",
      radius: "12px",
      border: "1px solid #3C3C41",
      shadow: "none",
      extra: "background: #171719",
      cssSnippet:
        "background: #171719; border: 1px solid #3C3C41; border-radius: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光蓝主行动按钮（Get Started）",
      targetEn: "Electric Blue Primary CTA",
      restBg: "#1488FC",
      restBorder: "#1488FC",
      restColor: "#FFFFFF",
      hoverBg: "#0D70D6",
      hoverBorder: "#0D70D6",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".bolt-cta { background: #1488FC; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.bolt-cta:hover { background: #0D70D6; }"
    },
    {
      targetZh: "暗炭描边次级选项与标签页",
      targetEn: "Dark Hairline Secondary Control",
      restBg: "#171719",
      restBorder: "#3C3C41",
      restColor: "#D1D1D4",
      hoverBg: "#1E1E21",
      hoverBorder: "#56565E",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".bolt-ghost { background: #171719; border: 1px solid #3C3C41; color: #D1D1D4; transition: all 150ms ease; }\n.bolt-ghost:hover { background: #1E1E21; border-color: #56565E; color: #FFFFFF; }"
    }
  ]
};
