import type { CatalogScrapedData } from "@/core/design-md";

export const hexScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1368px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://hex.tech/",
      desktopImg: "/catalog/hex/pages/home-desktop.jpg",
      mobileImg: "/catalog/hex/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅灰等宽融资通告条",
          nameEn: "Monospace Funding Announcement Strip",
          layoutZh: "全宽单行通告",
          layoutEn: "Full-Bleed Notice",
          noteZh: "浅米灰底搭配 Cinetype Mono 等宽字宣布 Hex 4.0 与代理原生分析时代。",
          noteEn: "Light tinted strip in Cinetype Mono announcing Hex 4.0 and agent-native analytics.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.39 },
            mobile: { topPct: 0, heightPct: 0.23 }
          }
        },
        {
          index: "02",
          nameZh: "居中字标极简导航栏",
          nameEn: "Centered-Wordmark Sticky Navbar",
          layoutZh: "左链中标右行动",
          layoutEn: "Left Nav + Center Mark + CTA",
          noteZh: "实测高 89px，居中几何粗体 HEX 字标极具出版刊物辨识度，右侧浅粉底黑细框配四角定位标线（Get started）。",
          noteEn: "Measured 89px navbar centering the bold HEX wordmark with a blush-pink crosshair-bracketed Get started CTA on the right.",
          bounds: {
            desktop: { topPct: 0.39, heightPct: 0.83 },
            mobile: { topPct: 0.23, heightPct: 0.48 }
          }
        },
        {
          index: "03",
          nameZh: "方格纸双字体主屏与客户徽标墙",
          nameEn: "Graph-Paper Editorial Hero & Customer Strip",
          layoutZh: "方格网格居中大字 + 徽标墙",
          layoutEn: "Graph-Paper Hero + Logo Matrix",
          noteZh: "74px PP Formula 几何粗体混排斜体出版衬线，胶囊标签内嵌自然句式，下方 10px Cinetype Mono 眉标引出 Reddit、Anthropic、Figma、Brex、Cursor 等徽标。",
          noteEn: "74px PP Formula SemiExtended paired with italic editorial serif on a fine graph-paper grid, followed by a 10px monospace kicker and monochrome customer logos.",
          bounds: {
            desktop: { topPct: 1.22, heightPct: 19.47 },
            mobile: { topPct: 0.71, heightPct: 31.24 }
          }
        },
        {
          index: "04",
          nameZh: "人机协同分析与 BI 革新叙事",
          nameEn: "A Different Approach to Analytics & BI",
          layoutZh: "几何射线画布 + 交互代理演示",
          layoutEn: "Geometric Canvas + Agent Stage",
          noteZh: "以极细建筑草图射线与节点图标连接对话式分析、Notebook 与语义上下文治理演示窗。",
          noteEn: "Fine architectural drafting lines connect conversational analytics, notebook cells, and governed semantic context demos.",
          bounds: {
            desktop: { topPct: 20.69, heightPct: 20.54 },
            mobile: { topPct: 31.95, heightPct: 3.64 }
          }
        },
        {
          index: "05",
          nameZh: "开放数据栈与多模型互操作区",
          nameEn: "Open Data, AI Models & Context Grid",
          layoutZh: "细框卡片网格",
          layoutEn: "Hairline Feature Grid",
          noteZh: "展示任意数仓、大模型与上下文层的零锁定接入能力，配合企业权限与安全治理说明。",
          noteEn: "Illustrates warehouse-agnostic and model-agnostic interoperability alongside enterprise governance.",
          bounds: {
            desktop: { topPct: 41.23, heightPct: 10.79 },
            mobile: { topPct: 35.59, heightPct: 11.55 }
          }
        },
        {
          index: "06",
          nameZh: "行业场景实践与深炭收束页脚",
          nameEn: "Use Cases & Deep Eggplant Footer",
          layoutZh: "场景卡片 + 深色多栏页脚",
          layoutEn: "Use-Case Deck + Dark Footer",
          noteZh: "展开自助分析、数据科学建模与嵌入式应用案例，最终落入 #14141C 深茄黑品牌页脚形成明暗反差收尾。",
          noteEn: "Self-serve BI and data-science use cases transitioning into a bold #14141C deep eggplant-charcoal footer.",
          bounds: {
            desktop: { topPct: 52.02, heightPct: 47.98 },
            mobile: { topPct: 47.14, heightPct: 52.86 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://hex.tech/pricing/",
      desktopImg: "/catalog/hex/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/hex/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "居中字标极简导航栏",
          nameEn: "Centered-Wordmark Sticky Navbar",
          layoutZh: "左链中标右行动",
          layoutEn: "Left Nav + Center Mark + CTA",
          noteZh: "实测高 89px，与首页保持统一的居中字标与浅粉描边主按钮。",
          noteEn: "Consistent 89px navbar with centered wordmark and blush-bordered CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.6 },
            mobile: { topPct: 0, heightPct: 2.28 }
          }
        },
        {
          index: "02",
          nameZh: "套餐卡组与功能权限对账表",
          nameEn: "Plan Cards & Governance Matrix",
          layoutZh: "四列卡片 + 详尽对账表",
          layoutEn: "4-Col Plans + Feature Matrix",
          noteZh: "Community / Professional / Team / Enterprise 套餐卡以方格草图美学排布，细框清晰区隔编辑者与浏览者席位。",
          noteEn: "Community, Professional, Team, and Enterprise tiers framed with crisp hairlines clarifying editor and viewer seats.",
          bounds: {
            desktop: { topPct: 1.6, heightPct: 87.84 },
            mobile: { topPct: 2.28, heightPct: 82.72 }
          }
        },
        {
          index: "03",
          nameZh: "深茄黑品牌页脚",
          nameEn: "Deep Eggplant Brand Footer",
          layoutZh: "多栏站点地图",
          layoutEn: "Multi-Column Sitemap",
          noteZh: "#14141C 深底反白多栏导航页脚，收束全页浅色方格纸画布。",
          noteEn: "High-contrast #14141C footer grounding the airy light graph-paper layout.",
          bounds: {
            desktop: { topPct: 89.44, heightPct: 10.56 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "企业方案",
      titleEn: "Enterprise",
      path: "/enterprise/",
      url: "https://hex.tech/enterprise/",
      desktopImg: "/catalog/hex/pages/docs-desktop.jpg",
      mobileImg: "/catalog/hex/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "居中字标极简导航栏",
          nameEn: "Centered-Wordmark Sticky Navbar",
          layoutZh: "左链中标右行动",
          layoutEn: "Left Nav + Center Mark + CTA",
          noteZh: "实测高 89px，全站统一的导航层级。",
          noteEn: "Consistent 89px sticky navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.14 },
            mobile: { topPct: 0, heightPct: 0.92 }
          }
        },
        {
          index: "02",
          nameZh: "企业级安全、合规与治理体系",
          nameEn: "Enterprise Security, Compliance & Governance",
          layoutZh: "主屏 + 权限架构 + 客户证言",
          layoutEn: "Hero + Governance + Proof",
          noteZh: "重点阐述 VPC 私有部署、细粒度权限管控与可审计 AI 分析工作流。",
          noteEn: "Highlights single-tenant VPC deployment, granular RBAC, and auditable agentic analytics.",
          bounds: {
            desktop: { topPct: 1.14, heightPct: 91.32 },
            mobile: { topPct: 0.92, heightPct: 91.58 }
          }
        },
        {
          index: "03",
          nameZh: "深茄黑品牌页脚",
          nameEn: "Deep Eggplant Brand Footer",
          layoutZh: "多栏站点地图",
          layoutEn: "Multi-Column Sitemap",
          noteZh: "深茄黑底板统一收束企业方案页。",
          noteEn: "Dark #14141C footer anchoring the enterprise page.",
          bounds: {
            desktop: { topPct: 92.46, heightPct: 7.54 },
            mobile: { topPct: 92.5, heightPct: 7.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hex-sec-01",
      index: "01",
      nameZh: "顶部融资通告与居中字标导航带",
      nameEn: "Announcement Strip & Centered-Logo Header",
      selector: "<div>",
      bbox: "1440 × 211px (y: 0px)",
      img: "/catalog/hex/sections/01-div.jpg",
      noteZh: "浅粉白方格纸顶栏包含等宽融资通告条与 89px 居中 HEX 粗体字标导航栏，主按钮配精密十字定位角标。",
      noteEn: "Blush-white graph-paper top band uniting the monospace announcement strip, 89px centered HEX navbar, and crosshair-bracketed CTA."
    },
    {
      id: "hex-sec-02",
      index: "02",
      nameZh: "几何无衬线与斜体衬线混排首屏",
      nameEn: "Mixed Geometric & Italic Serif Hero",
      selector: "<section>",
      bbox: "1440 × 689px (y: 211px)",
      img: "/catalog/hex/sections/02-header.jpg",
      noteZh: "74px PP Formula 几何粗体配斜体衬线副行与句内胶囊词条（BI / Conversational analytics / Context management），辨识度极高。",
      noteEn: "74px PP Formula SemiExtended paired with italic editorial serif and inline pill badges inside a crisp drafting grid."
    },
    {
      id: "hex-sec-03",
      index: "03",
      nameZh: "企业发布就绪分析卡片头",
      nameEn: "Enterprise Launch Readiness Card Header",
      selector: "<section>",
      bbox: "1440 × 283px (y: 3843px)",
      img: "/catalog/hex/sections/04-header.jpg",
      noteZh: "真实分析报告与代理上下文窗口头，保留纸面细框与等宽标签语言。",
      noteEn: "Live analytics workspace header preserving the crisp drafting-paper border and monospace tags."
    }
  ],
  measuredColors: [
    { roleZh: "淡粉白方格纸画布", roleEn: "Blush-White Graph Canvas", cssVar: "--brand-canvas", hex: "#FFFCFC", share: "46.2%" },
    { roleZh: "深茄黑曜石反差底", roleEn: "Deep Eggplant Charcoal", cssVar: "--brand-ink", hex: "#14141C", share: "42.0%" },
    { roleZh: "纯白卡片与胶囊面", roleEn: "Pure White Surface", cssVar: "--brand-surface", hex: "#FFFFFF", share: "5.2%" },
    { roleZh: "深梅紫正文墨色", roleEn: "Plum Charcoal Body", cssVar: "--brand-body", hex: "#31263B", share: "2.8%" },
    { roleZh: "次级灰紫说明文字", roleEn: "Muted Plum Gray", cssVar: "--brand-muted", hex: "#43394C", share: "1.6%" },
    { roleZh: "方格纸细线描边", roleEn: "Drafting Hairline Border", cssVar: "--brand-border", hex: "#DBD7DA", share: "1.2%" },
    { roleZh: "樱花粉按钮高亮底", roleEn: "Blush Rose CTA Accent", cssVar: "--brand-accent", hex: "#F7DCE4", share: "1.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "PP Formula SemiExtended",
      freeAlternative: "Space Grotesk",
      size: "74px",
      weight: "700",
      lineHeight: "88.8px (1.20)",
      tracking: "-1.85px (-0.025em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 74px; font-weight: 700; line-height: 1.2; letter-spacing: -0.025em; color: #14141C;"
    },
    {
      level: "H1 Editorial Italic",
      detectedFamily: "Editorial Serif Italic",
      freeAlternative: "Instrument Serif",
      size: "74px",
      weight: "400",
      lineHeight: "82px (1.11)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Instrument Serif\", Georgia, serif; font-style: italic; font-size: 74px; font-weight: 400; line-height: 1.11; color: #14141C;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "PP Formula",
      freeAlternative: "Space Grotesk",
      size: "28px",
      weight: "800",
      lineHeight: "36.4px (1.30)",
      tracking: "-0.7px (-0.025em)",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 28px; font-weight: 700; line-height: 1.3; letter-spacing: -0.025em; color: #14141C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Cinetype",
      freeAlternative: "Inter",
      size: "20px",
      weight: "300",
      lineHeight: "30px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 300; line-height: 1.5; color: #31263B;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Cinetype Mono",
      freeAlternative: "JetBrains Mono",
      size: "10px",
      weight: "400",
      lineHeight: "12px (1.20)",
      tracking: "0.833px (0.08em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 10px; font-weight: 400; letter-spacing: 0.08em; text-transform: uppercase; color: #43394C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浅粉十字角标主按钮（Get started for free）",
      targetEn: "Blush Crosshair-Bracketed Primary CTA",
      radius: "2px",
      border: "1px solid #31263B",
      shadow: "none",
      extra: "background: #FCEFF2 · corner drafting ticks",
      cssSnippet: "padding: 12px 22px; border-radius: 2px; background: #FCEFF2; border: 1px solid #31263B; color: #14141C; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "句内能力胶囊徽章（BI / Conversational analytics）",
      targetEn: "Inline Capability Pill Chip",
      radius: "9999px",
      border: "1px solid #DBD7DA",
      shadow: "none",
      extra: "background: #FFFFFF · inline icon badge",
      cssSnippet: "display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #DBD7DA; color: #31263B;"
    },
    {
      targetZh: "居中字标吸顶导航栏",
      targetEn: "Centered-Wordmark Navbar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 89px · transparent over graph grid",
      cssSnippet: "height: 89px; background: transparent; border-bottom: 1px solid transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "浅粉十字角标主按钮（Get started for free）",
      targetEn: "Blush Primary CTA",
      restBg: "#FCEFF2",
      restBorder: "#31263B",
      restColor: "#14141C",
      hoverBg: "#F7DCE4",
      hoverBorder: "#14141C",
      hoverColor: "#14141C",
      transition: "160ms ease",
      cssSnippet: ".hex-cta { background: #FCEFF2; border: 1px solid #31263B; color: #14141C; border-radius: 2px; transition: all 160ms ease; }\n.hex-cta:hover { background: #F7DCE4; border-color: #14141C; }"
    },
    {
      targetZh: "浅灰描边次按钮（Talk to sales）",
      targetEn: "Drafting Secondary CTA",
      restBg: "#FFFCFC",
      restBorder: "#DBD7DA",
      restColor: "#31263B",
      hoverBg: "#F0EDEE",
      hoverBorder: "#31263B",
      hoverColor: "#14141C",
      transition: "160ms ease",
      cssSnippet: ".hex-ghost { background: #FFFCFC; border: 1px solid #DBD7DA; color: #31263B; border-radius: 2px; }\n.hex-ghost:hover { background: #F0EDEE; border-color: #31263B; }"
    },
    {
      targetZh: "句内能力胶囊标签",
      targetEn: "Inline Capability Pill",
      restBg: "#FFFFFF",
      restBorder: "#DBD7DA",
      restColor: "#31263B",
      hoverBg: "#FCEFF2",
      hoverBorder: "#C58EA1",
      hoverColor: "#14141C",
      transition: "150ms ease",
      cssSnippet: ".hex-chip { background: #FFFFFF; border: 1px solid #DBD7DA; border-radius: 9999px; }\n.hex-chip:hover { background: #FCEFF2; border-color: #C58EA1; }"
    }
  ]
};
