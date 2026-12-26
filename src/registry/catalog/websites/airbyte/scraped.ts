import type { CatalogScrapedData } from "@/core/design-md";

export const airbyteScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://airbyte.com/",
      desktopImg: "/catalog/airbyte/pages/home-desktop.webp",
      mobileImg: "/catalog/airbyte/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "跑马灯公告带与纯白等宽顶栏",
          nameEn: "Marquee Strip & Crisp White Monospace Header",
          layoutZh: "极浅灰公告跑马灯 + 纯白等宽大写导航 + #695EDF 靛紫行动键",
          layoutEn: "Light Marquee Strip + White Mono Nav + #695EDF Indigo CTA",
          noteZh: "顶部极浅灰通告条滚动预告 Airbyte MCP & Context Layer，下方纯白导航配全大写等宽链接与 8px #695EDF 靛紫 TRY IT FREE 按钮。",
          noteEn: "Soft gray marquee announcing Airbyte MCP above a crisp white header pairing uppercase monospace links with an 8px #695EDF TRY IT FREE button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.45 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "64px Booton Hero 紫粉渐变末行主标与 ASCII 字符边界矩阵",
          nameEn: "64px Booton Hero Gradient-Accent Headline & ASCII Boundary Art",
          layoutZh: "左三行宣言主标（Your data. / Your agents. / In your boundary.）+ 双等宽钮 + 右淡紫 ASCII 数据边界画",
          layoutEn: "Left 3-Line Manifesto + Dual Mono CTAs + Right Lavender ASCII Boundary Matrix",
          noteZh: "纯白画布左侧以纯黑与紫粉渐变排布三行短句并附 20K+ GitHub 星标，右侧独具巧思地以等宽淡紫 ASCII 字符绘制数据边界与安全框，下方接 1px 网格化监管客户墙（Wise、Kuda、Air Liquide）。",
          noteEn: "Pure white canvas pairing a three-line headline ending in a violet-magenta gradient with a signature lavender ASCII-art security boundary and a 1px gridded customer strip.",
          bounds: {
            desktop: { topPct: 1.45, heightPct: 18.55 },
            mobile: { topPct: 0.9, heightPct: 19.1 }
          }
        },
        {
          index: "03",
          nameZh: "700+ 开源连接器矩阵、VPC 私有化同步与 AI 上下文层",
          nameEn: "700+ Open-Source Connectors, VPC Sync & AI Context Layer",
          layoutZh: "细线网格分栏 + 连接器目录与架构图示",
          layoutEn: "Hairline-Grid Sections + Connector Directory & Architecture",
          noteZh: "展示开源 ELT 连接器生态、自有 VPC 数据主权部署以及面向 AI 智能体的上下文数据管道。",
          noteEn: "Details 700+ open-source ELT connectors, self-hosted VPC sovereignty, and AI context pipelines.",
          bounds: {
            desktop: { topPct: 20, heightPct: 44 },
            mobile: { topPct: 20, heightPct: 44 }
          }
        },
        {
          index: "04",
          nameZh: "客户证言、开源云双轨转化与极简白底页脚",
          nameEn: "Customer Proof, Open-Core CTA & Minimal White Footer",
          layoutZh: "案例卡片 + 转化横幅 + 多栏浅色页脚",
          layoutEn: "Case Studies + CTA Band + Multi-Column Light Footer",
          noteZh: "在细线网格秩序中收束文档、连接器目录、安全认证与开源社区链接。",
          noteEn: "Closes within the hairline-grid structure linking docs, connectors, compliance, and open-source community.",
          bounds: {
            desktop: { topPct: 64, heightPct: 36 },
            mobile: { topPct: 64, heightPct: 36 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "airbyte-sec-01",
      index: "01",
      nameZh: "64px 三行宣言主标与淡紫 ASCII 字符边界矩阵",
      nameEn: "64px Three-Line Manifesto & Lavender ASCII Boundary Graphic",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/airbyte/sections/hero.webp",
      noteZh: "#FFFFFF 纯白工程画布以紫粉渐变末行主标、#695EDF 等宽大写按钮和右侧标志性紫色 ASCII 字符画建立极强极客辨识度。",
      noteEn: "#FFFFFF crisp canvas combining a violet-gradient closing line, #695EDF uppercase mono CTAs, and an unmistakable purple ASCII-art data boundary."
    },
    {
      id: "airbyte-sec-02",
      index: "02",
      nameZh: "700+ 开源连接器生态与 VPC 数据管道段",
      nameEn: "700+ Open-Source Connectors & VPC Data Pipelines",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1658px)",
      img: "/catalog/airbyte/sections/features.webp",
      noteZh: "采用 1px #E6E6E6 细线网格有序展示企业级同步能力与海量连接器生态。",
      noteEn: "Organizes enterprise sync capabilities and connector breadth inside crisp 1px #E6E6E6 structural grids."
    },
    {
      id: "airbyte-sec-03",
      index: "03",
      nameZh: "AI 数据上下文层与企业安全合规展示",
      nameEn: "AI Context Layer & Enterprise Security Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 3571px)",
      img: "/catalog/airbyte/sections/showcase.webp",
      noteZh: "突出在自有云边界内为智能体提供受治理、可审计上下文数据的工程架构。",
      noteEn: "Highlights governed, auditable context pipelines running strictly inside customer cloud boundaries."
    },
    {
      id: "airbyte-sec-04",
      index: "04",
      nameZh: "浅色开源工程网格页脚",
      nameEn: "Light Open-Source Engineering Grid Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 5717px)",
      img: "/catalog/airbyte/sections/footer.webp",
      noteZh: "收束文档、连接器目录、GitHub 开源社区、定价与合规入口。",
      noteEn: "Indexes docs, connector catalog, GitHub community, pricing, and enterprise compliance."
    }
  ],
  measuredColors: [
    { roleZh: "纯净亮白主画布", roleEn: "Pure Bright White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "62.0%" },
    { roleZh: "极浅灰通告与辅底", roleEn: "Soft Light Gray Surface", cssVar: "--brand-surface", hex: "#F5F5F5", share: "14.5%" },
    { roleZh: "Airbyte 标志靛紫", roleEn: "Airbyte Signature Indigo", cssVar: "--brand-accent", hex: "#695EDF", share: "7.8%" },
    { roleZh: "深靛紫悬停强调色", roleEn: "Deep Indigo Hover Accent", cssVar: "--brand-indigo-deep", hex: "#5D51D5", share: "4.2%" },
    { roleZh: "淡薰衣草 ASCII 字符底", roleEn: "Soft Lavender ASCII Tint", cssVar: "--brand-lavender", hex: "#EEF0FF", share: "3.4%" },
    { roleZh: "纯黑锐利标题主字", roleEn: "Pure Black Headline Ink", cssVar: "--brand-ink", hex: "#000000", share: "3.6%" },
    { roleZh: "中灰辅助说明正文", roleEn: "Neutral Gray Body Copy", cssVar: "--brand-muted", hex: "#666666", share: "2.5%" },
    { roleZh: "1px 细灰格栅描边", roleEn: "1px Hairline Grid Border", cssVar: "--brand-border", hex: "#E6E6E6", share: "2.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Booton Hero",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "500",
      lineHeight: "68px (1.06)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.06; letter-spacing: -0.025em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Booton Hero",
      freeAlternative: "Plus Jakarta Sans",
      size: "38px",
      weight: "500",
      lineHeight: "44px (1.16)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 38px; font-weight: 500; line-height: 1.16; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Booton",
      freeAlternative: "Inter",
      size: "17px",
      weight: "400",
      lineHeight: "26px (1.53)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 17px; font-weight: 400; line-height: 1.53; color: #666666;"
    },
    {
      level: "Nav, CTAs & ASCII Art",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.05em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "靛紫 8px 等宽大写主按钮（TALK TO SALES / TRY IT FREE）",
      targetEn: "Indigo 8px Uppercase Mono Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "background: #695EDF · color: #FFFFFF · JetBrains Mono uppercase",
      cssSnippet: "padding: 12px 22px; border-radius: 8px; background: #695EDF; color: #FFFFFF; font-family: \"JetBrains Mono\", monospace; font-size: 12px; text-transform: uppercase;"
    },
    {
      targetZh: "靛紫细框 8px 等宽次级按钮（START FREE）",
      targetEn: "Indigo-Bordered 8px Secondary Mono CTA",
      radius: "8px",
      border: "1px solid #695EDF",
      shadow: "none",
      extra: "background: #FFFFFF · color: #5D51D5",
      cssSnippet: "padding: 12px 22px; border-radius: 8px; background: #FFFFFF; border: 1px solid #695EDF; color: #5D51D5; font-family: \"JetBrains Mono\", monospace;"
    },
    {
      targetZh: "1px 细灰表格化客户徽标矩阵",
      targetEn: "1px Hairline-Bordered Enterprise Logo Grid",
      radius: "0px",
      border: "1px solid #E6E6E6",
      shadow: "none",
      extra: "structured table cells pairing category labels with monochrome logos",
      cssSnippet: "border: 1px solid #E6E6E6; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "Airbyte 靛紫主行动键",
      targetEn: "Airbyte Indigo Primary CTA",
      restBg: "#695EDF",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#5D51D5",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ab-btn-primary { background: #695EDF; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.ab-btn-primary:hover { background: #5D51D5; }"
    },
    {
      targetZh: "白底靛紫描边按钮",
      targetEn: "Indigo Outlined Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#695EDF",
      restColor: "#5D51D5",
      hoverBg: "#EEF0FF",
      hoverBorder: "#5D51D5",
      hoverColor: "#4639C2",
      transition: "150ms ease",
      cssSnippet: ".ab-btn-outline { background: #FFFFFF; border: 1px solid #695EDF; color: #5D51D5; border-radius: 8px; transition: all 150ms ease; }\n.ab-btn-outline:hover { background: #EEF0FF; border-color: #5D51D5; }"
    }
  ]
};
