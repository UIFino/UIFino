import type { CatalogScrapedData } from "@/core/design-md";

export const fivetranScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.fivetran.com/",
      desktopImg: "/catalog/fivetran/pages/home-desktop.webp",
      mobileImg: "/catalog/fivetran/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白吸顶企业导航栏",
          nameEn: "White Enterprise Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 114px（移动端 52px），左侧标志性斜线几何 Fivetran 蓝标，右侧 4px 圆角 #306BEA 行动按钮。",
          noteEn: "114px desktop / 52px mobile header anchoring the blue slanted-bar Fivetran mark and 4px #306BEA Start free button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.6 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "居中连接器首屏主舞台",
          nameEn: "AI Data Connector Hero",
          layoutZh: "居中图文屏",
          layoutEn: "Centered Hero",
          noteZh: "60px 紧字距粗体标题围绕 AI 连接场景展开，下方环绕彩色 SaaS 数据源图标矩阵。",
          noteEn: "60px tight-tracked Inter headline anchored over a clean white canvas framing AI and source connector icons.",
          bounds: {
            desktop: { topPct: 1.6, heightPct: 9.81 },
            mobile: { topPct: 0.47, heightPct: 6.92 }
          }
        },
        {
          index: "03",
          nameZh: "标志墙与连接生态网",
          nameEn: "Trust Logos & Connectors",
          layoutZh: "标识加网格",
          layoutEn: "Logos + Grid",
          noteZh: "单排展示 AI 领先企业标志，紧接多行数据源应用图标卡阵。",
          noteEn: "Horizontal AI leader logo bar leading directly into a multi-row SaaS data connector matrix.",
          bounds: {
            desktop: { topPct: 11.41, heightPct: 10.21 },
            mobile: { topPct: 7.39, heightPct: 8.03 }
          }
        },
        {
          index: "04",
          nameZh: "深海蓝数据信任控制台",
          nameEn: "Deep Navy Platform Stage",
          layoutZh: "深底分栏屏",
          layoutEn: "Dark Feature Band",
          noteZh: "切入高权威深海蓝 #001525 模块，左右展示治理特性与实时同步界面预览。",
          noteEn: "Authoritative #001525 deep-navy band pairing trust pillars with live sync dashboard previews.",
          bounds: {
            desktop: { topPct: 21.62, heightPct: 15.16 },
            mobile: { topPct: 15.42, heightPct: 16.35 }
          }
        },
        {
          index: "05",
          nameZh: "安全认证与森林绿数字带",
          nameEn: "Compliance & Scale Metrics",
          layoutZh: "徽章加指标",
          layoutEn: "Badges + Stats",
          noteZh: "六枚安全认证徽章衔接 #00170F 深森林暗带与巨幅蓝灰吞吐数据矩阵。",
          noteEn: "Security compliance badges transitioning into a #00170F forest banner and bold cobalt KPI counters.",
          bounds: {
            desktop: { topPct: 36.78, heightPct: 15.22 },
            mobile: { topPct: 31.77, heightPct: 19.23 }
          }
        },
        {
          index: "06",
          nameZh: "企业能力、资源与页脚",
          nameEn: "Capabilities, CTA & Footer",
          layoutZh: "选项卡加底",
          layoutEn: "Tabs + Footer",
          noteZh: "浅白企业控制台演示选项卡、三列资源卡片及淡蓝渐变转化尾栏收束至完整目录页脚。",
          noteEn: "Tabbed enterprise UI preview, 3-col resources, soft #E8F1FF closing banner, and structured sitemap footer.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 48.0 },
            mobile: { topPct: 51.0, heightPct: 49.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.fivetran.com/pricing",
      desktopImg: "/catalog/fivetran/pages/pricing-desktop.webp",
      mobileImg: "/catalog/fivetran/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白吸顶企业导航栏",
          nameEn: "White Enterprise Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页保持一致的 114px / 52px 顶栏导航。",
          noteEn: "Consistent enterprise top navigation shared across the pricing route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.68 },
            mobile: { topPct: 0, heightPct: 0.43 }
          }
        },
        {
          index: "02",
          nameZh: "按量计费首屏与套餐卡",
          nameEn: "Usage Hero & Tier Cards",
          layoutZh: "四列套餐卡",
          layoutEn: "4-Col Pricing",
          noteZh: "清晰呈现 Free、Standard、Enterprise、Business Critical 四列细框套餐及冰蓝主推区。",
          noteEn: "4 hairline-bordered pricing tier cards anchored by soft #E8F1FF highlights and #306BEA CTAs.",
          bounds: {
            desktop: { topPct: 1.68, heightPct: 14.38 },
            mobile: { topPct: 0.43, heightPct: 18.71 }
          }
        },
        {
          index: "03",
          nameZh: "端到端平台定价与省费卡",
          nameEn: "Platform & Savings Bands",
          layoutZh: "双列模块带",
          layoutEn: "Platform Grid",
          noteZh: "拆解数据管道、托管部署与年度承诺折扣模型。",
          noteEn: "Breaks down pipeline modules, self-hosted deployments, and annual volume savings.",
          bounds: {
            desktop: { topPct: 16.06, heightPct: 21.76 },
            mobile: { topPct: 19.14, heightPct: 19.53 }
          }
        },
        {
          index: "04",
          nameZh: "栈升级与入门指引区",
          nameEn: "Stack & Onboarding Guide",
          layoutZh: "三列图文卡",
          layoutEn: "3-Col Cards",
          noteZh: "以深海蓝横幅与白底说明卡引导团队完成成本估算和免费试用。",
          noteEn: "Deep-navy callout and clean onboarding cards walking teams through MAR estimation.",
          bounds: {
            desktop: { topPct: 37.82, heightPct: 14.24 },
            mobile: { topPct: 38.67, heightPct: 19.35 }
          }
        },
        {
          index: "05",
          nameZh: "常见计费问答与页脚",
          nameEn: "Billing FAQ & Footer",
          layoutZh: "折叠表加底",
          layoutEn: "FAQ + Footer",
          noteZh: "双列/单列细线 FAQ 手风琴全面解答月活跃行计费细节并收束至完整目录页脚。",
          noteEn: "Hairline-ruled MAR billing FAQ accordion closing cleanly into the enterprise footer.",
          bounds: {
            desktop: { topPct: 52.06, heightPct: 47.94 },
            mobile: { topPct: 58.02, heightPct: 41.98 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fivetran-sec-01",
      index: "01",
      nameZh: "纯白多级企业导航顶栏",
      nameEn: "Enterprise Global Header",
      selector: "<header>",
      bbox: "1440 × 114px (y: 0px)",
      img: "/catalog/fivetran/sections/01-header.webp",
      noteZh: "清晰呈现斜线几何 Fivetran 蓝标、导航下拉菜单与 4px 圆角主按钮。",
      noteEn: "Clean white enterprise header pairing the geometric Fivetran mark with crisp blue CTA."
    },
    {
      id: "fivetran-sec-02",
      index: "02",
      nameZh: "深海蓝顶部动态公告条",
      nameEn: "Navy Announcement Strip",
      selector: "<section>",
      bbox: "1440 × 56px (y: 114px)",
      img: "/catalog/fivetran/sections/02-section.webp",
      noteZh: "紧贴导航下方的深蓝高反差细条，承载核心发布会与报告入口。",
      noteEn: "Compact high-contrast #001525 ribbon directly beneath the header."
    },
    {
      id: "fivetran-sec-03",
      index: "03",
      nameZh: "AI 数据连接居中首屏",
      nameEn: "AI Data Connection Hero",
      selector: "<section>",
      bbox: "1440 × 645px (y: 166px)",
      img: "/catalog/fivetran/sections/03-section.webp",
      noteZh: "留白充沛的纯白居中构图突出 60px 主标题与连接器徽标。",
      noteEn: "Spacious centered hero pairing 60px tight Inter typography with connector badges."
    },
    {
      id: "fivetran-sec-04",
      index: "04",
      nameZh: "AI 行业领军客户徽标带",
      nameEn: "AI Leader Logo Bar",
      selector: "<section>",
      bbox: "1440 × 170px (y: 811px)",
      img: "/catalog/fivetran/sections/04-section.webp",
      noteZh: "横向单排规整排列 OpenAI、Pfizer 等标杆企业标识。",
      noteEn: "Clean single-row enterprise trust strip highlighting AI and global data leaders."
    },
    {
      id: "fivetran-sec-05",
      index: "05",
      nameZh: "多源应用图标矩阵墙",
      nameEn: "Connector Icon Matrix",
      selector: "<section>",
      bbox: "1440 × 556px (y: 981px)",
      img: "/catalog/fivetran/sections/05-section.webp",
      noteZh: "以极简淡灰方格有序展现数百个开箱即用数据源生态。",
      noteEn: "Grid of crisp integration tiles highlighting automated zero-maintenance connectors."
    },
    {
      id: "fivetran-sec-06",
      index: "06",
      nameZh: "深海蓝数据治理产品舞台",
      nameEn: "Deep Navy Governance Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1537px)",
      img: "/catalog/fivetran/sections/06-section.webp",
      noteZh: "纯白过渡到深海蓝 #001525，增强安全与可观测 UI 截图层次。",
      noteEn: "High-authority #001525 band framing dark-UI pipeline lineage and trust controls."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白企业级主画布底",
      roleEn: "Clean White Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "54.2%"
    },
    {
      roleZh: "深海蓝信任模块底色",
      roleEn: "Deep Navy Trust Band",
      cssVar: "--brand-navy",
      hex: "#001525",
      share: "25.5%"
    },
    {
      roleZh: "深森林指标横幅背景",
      roleEn: "Deep Forest Accent Band",
      cssVar: "--brand-forest",
      hex: "#00170F",
      share: "18.6%"
    },
    {
      roleZh: "冰蓝柔和转化背景洗",
      roleEn: "Ice Blue Soft Wash",
      cssVar: "--brand-elevated",
      hex: "#E8F1FF",
      share: "1.4%"
    },
    {
      roleZh: "天空蓝数据高亮辅色",
      roleEn: "Sky Blue Data Highlight",
      cssVar: "--brand-sky",
      hex: "#8CB1FF",
      share: "0.5%"
    },
    {
      roleZh: "钴蓝行动按钮品牌主",
      roleEn: "Cobalt Primary Accent",
      cssVar: "--brand-accent",
      hex: "#306BEA",
      share: "0.5%"
    },
    {
      roleZh: "沉稳炭黑主标题正文",
      roleEn: "Charcoal Primary Ink",
      cssVar: "--brand-ink",
      hex: "#222222",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "68px (1.13)",
      tracking: "-0.027em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1.13; letter-spacing: -0.027em; color: #222222;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "36px",
      weight: "600",
      lineHeight: "44px (1.22)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.22; color: #222222;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; line-height: 1.57; color: #494A4C;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; color: #2558C9;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "钴蓝 4px 圆角主按钮",
      targetEn: "Cobalt 4px Primary Button",
      radius: "4px",
      border: "1px solid #306BEA",
      shadow: "none",
      extra: "height: 37px · padding: 0 16px",
      cssSnippet: "height: 37px; padding: 0 16px; border-radius: 4px; background: #306BEA; color: #FFFFFF; border: 1px solid #306BEA; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "冰蓝套餐推荐高亮卡",
      targetEn: "Ice-Blue Pricing Tier Card",
      radius: "8px",
      border: "1px solid #D0D3D9",
      shadow: "none",
      extra: "background: #E8F1FF",
      cssSnippet: "background: #E8F1FF; border: 1px solid #D0D3D9; border-radius: 8px;"
    },
    {
      targetZh: "深海蓝平台展示容器",
      targetEn: "Deep Navy Showcase Panel",
      radius: "8px",
      border: "1px solid #284B68",
      shadow: "none",
      extra: "background: #001525",
      cssSnippet: "background: #001525; border: 1px solid #284B68; border-radius: 8px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主要行动按钮",
      targetEn: "Cobalt Primary Action Button",
      restBg: "#2558C9",
      restBorder: "#2558C9",
      restColor: "#FFFFFF",
      hoverBg: "#1E47A3",
      hoverBorder: "#1E47A3",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".ft-cta { background: #2558C9; color: #FFFFFF; border: 1px solid #2558C9; border-radius: 4px; transition: background-color 200ms ease; }\n.ft-cta:hover { background: #1E47A3; border-color: #1E47A3; }"
    },
    {
      targetZh: "浅底钴蓝描边次级键",
      targetEn: "Outlined Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#306BEA",
      restColor: "#2558C9",
      hoverBg: "#E8F1FF",
      hoverBorder: "#2558C9",
      hoverColor: "#1E47A3",
      transition: "200ms ease",
      cssSnippet: ".ft-ghost { background: #FFFFFF; color: #2558C9; border: 1px solid #306BEA; border-radius: 4px; transition: background-color 200ms ease; }\n.ft-ghost:hover { background: #E8F1FF; color: #1E47A3; }"
    }
  ]
};
