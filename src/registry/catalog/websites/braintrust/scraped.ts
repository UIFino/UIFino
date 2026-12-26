import type { CatalogScrapedData } from "@/core/design-md";

export const braintrustScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.braintrust.dev/",
      desktopImg: "/catalog/braintrust/pages/home-desktop.jpg",
      mobileImg: "/catalog/braintrust/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简吸顶导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 56px，左侧电光钴蓝（#2C1FEA）Braintrust 徽标，右侧 24px 胶囊注册入口。",
          noteEn: "56px crisp white header with cobalt #2C1FEA Braintrust mark and 24px-radius Sign up pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.55 },
            mobile: { topPct: 0, heightPct: 0.37 }
          }
        },
        {
          index: "02",
          nameZh: "观测智能体首屏与徽标条",
          nameEn: "Observability Hero & Logos",
          layoutZh: "单栏加界面",
          layoutEn: "Hero + Console",
          noteZh: "60px btSans 轻量标题搭配白底高对比控制台预览与顶尖 AI 团队单色徽标墙。",
          noteEn: "60px light-weight headline above an interactive trace panel and monochrome AI team logo bar.",
          bounds: {
            desktop: { topPct: 0.55, heightPct: 15.37 },
            mobile: { topPct: 0.37, heightPct: 10.11 }
          }
        },
        {
          index: "03",
          nameZh: "腮红粉对比宣言横幅",
          nameEn: "Blush Pink Manifesto Band",
          layoutZh: "色块分栏区",
          layoutEn: "Color Block",
          noteZh: "大胆切入 #F5AFD1 腮红粉全宽色块配酒红（#651D31）链路状态图，形成强记忆点。",
          noteEn: "Full-bleed #F5AFD1 blush-pink section contrasting deep burgundy #651D31 failure-analysis diagrams.",
          bounds: {
            desktop: { topPct: 15.92, heightPct: 11.08 },
            mobile: { topPct: 10.48, heightPct: 12.02 }
          }
        },
        {
          index: "04",
          nameZh: "团队评测与全栈追踪面板",
          nameEn: "Team Evals & Trace Workspace",
          layoutZh: "浅灰细线格",
          layoutEn: "Ruled Panels",
          noteZh: "#F3F4F6 浅灰卡片呈现协作标注、提示词实验与评测基准回放。",
          noteEn: "Structured #F3F4F6 panels showcasing collaborative annotation, prompt playgrounds, and eval runs.",
          bounds: {
            desktop: { topPct: 27.0, heightPct: 24.5 },
            mobile: { topPct: 22.5, heightPct: 26.0 }
          }
        },
        {
          index: "05",
          nameZh: "深林黑数据库与合规模块",
          nameEn: "Dark Database & Compliance",
          layoutZh: "深色高反差",
          layoutEn: "Dark Telemetry",
          noteZh: "切换至深暗数据面板展示百万级 Trace 吞吐数字与企业级安全认证。",
          noteEn: "High-contrast dark band highlighting high-volume trace metrics and enterprise security posture.",
          bounds: {
            desktop: { topPct: 51.5, heightPct: 25.0 },
            mobile: { topPct: 48.5, heightPct: 26.5 }
          }
        },
        {
          index: "06",
          nameZh: "生产案例与客户证言流",
          nameEn: "Production Stories & Quotes",
          layoutZh: "多列证言卡",
          layoutEn: "Quote Grid",
          noteZh: "深底多列呈现真实 AI 团队规模化上线与稳定性改进案例。",
          noteEn: "Multi-column customer showcase highlighting production agent teams and evaluation wins.",
          bounds: {
            desktop: { topPct: 76.5, heightPct: 17.09 },
            mobile: { topPct: 75.0, heightPct: 13.17 }
          }
        },
        {
          index: "07",
          nameZh: "电光钴蓝全宽行动页脚",
          nameEn: "Cobalt Action Sitemap Footer",
          layoutZh: "钴蓝多列底",
          layoutEn: "Cobalt Footer",
          noteZh: "全幅 #2C1FEA 钴蓝底板配纯白反差标题 Trace everything 与清晰站点目录。",
          noteEn: "Vibrant full-bleed #2C1FEA cobalt footer anchored by pure-white typography and clean directory links.",
          bounds: {
            desktop: { topPct: 93.59, heightPct: 6.41 },
            mobile: { topPct: 88.17, heightPct: 11.83 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.braintrust.dev/pricing",
      desktopImg: "/catalog/braintrust/pages/pricing-desktop.webp",
      mobileImg: "/catalog/braintrust/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简吸顶导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 56px，跨页面保持一致的白底导航栏与钴蓝胶囊 CTA。",
          noteEn: "Consistent 56px white navigation header leading into color-coded pricing tiers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.92 },
            mobile: { topPct: 0, heightPct: 0.53 }
          }
        },
        {
          index: "02",
          nameZh: "四色块对比定价套餐卡",
          nameEn: "4-Color Tier Pricing Cards",
          layoutZh: "四列撞色卡",
          layoutEn: "4-Col Color",
          noteZh: "Free、Pro、Enterprise 等套餐采用深森绿、酒红与钴蓝撞色卡片，辨识度极强。",
          noteEn: "Distinct deep-forest, burgundy, and charcoal pricing cards giving clear visual separation across plans.",
          bounds: {
            desktop: { topPct: 0.92, heightPct: 24.08 },
            mobile: { topPct: 0.53, heightPct: 25.47 }
          }
        },
        {
          index: "03",
          nameZh: "全量功能对账矩阵",
          nameEn: "Feature Comparison Matrix",
          layoutZh: "五列对账表",
          layoutEn: "5-Col Matrix",
          noteZh: "极细浅灰横线对齐 Trace 留存、评测额度、SSO 与合规模块。",
          noteEn: "Crisp hairline matrix comparing trace retention, eval limits, security, and enterprise controls.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 41.0 },
            mobile: { topPct: 26.0, heightPct: 44.0 }
          }
        },
        {
          index: "04",
          nameZh: "用量计算器与常见问题",
          nameEn: "Usage Calculator & FAQ",
          layoutZh: "计算加问答",
          layoutEn: "Calc + FAQ",
          noteZh: "简洁的估算工具衔接折叠式计费常见问答。",
          noteEn: "Interactive usage estimator flowing cleanly into expandable billing FAQs.",
          bounds: {
            desktop: { topPct: 66.0, heightPct: 23.0 },
            mobile: { topPct: 70.0, heightPct: 19.0 }
          }
        },
        {
          index: "05",
          nameZh: "电光钴蓝全宽行动页脚",
          nameEn: "Cobalt Action Sitemap Footer",
          layoutZh: "钴蓝多列底",
          layoutEn: "Cobalt Footer",
          noteZh: "与首页保持一致的 #2C1FEA 钴蓝转化页脚。",
          noteEn: "Consistent full-bleed #2C1FEA cobalt footer closing the pricing view.",
          bounds: {
            desktop: { topPct: 89.0, heightPct: 11.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "braintrust-sec-01",
      index: "01",
      nameZh: "56px 纯白吸顶顶栏",
      nameEn: "56px Clean White Header",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/braintrust/sections/01-header.webp",
      noteZh: "无厚重阴影的 56px 白底顶栏，左侧电光钴蓝像素徽标与右侧胶囊 Sign up。",
      noteEn: "Flat 56px white bar pairing the cobalt pixel-B wordmark with a 24px-radius Sign up button."
    },
    {
      id: "braintrust-sec-02",
      index: "02",
      nameZh: "60px 轻量标题首屏",
      nameEn: "60px Light Display Hero",
      selector: "<div>",
      bbox: "1440 × 676px (y: 56px)",
      img: "/catalog/braintrust/sections/02-div.webp",
      noteZh: "纯白画布配轻量 400 字重标题 The observability agent 与干练双按钮。",
      noteEn: "Pure white canvas spotlighting 60px 400-weight type and crisp action buttons."
    },
    {
      id: "braintrust-sec-03",
      index: "03",
      nameZh: "AI 团队客户徽标带",
      nameEn: "AI Teams Logo Strip",
      selector: "<div>",
      bbox: "1440 × 268px (y: 732px)",
      img: "/catalog/braintrust/sections/03-div.webp",
      noteZh: "整齐居中排布顶尖 AI 产品客户单色标志。",
      noteEn: "Balanced monochrome logo strip highlighting leading AI engineering teams."
    },
    {
      id: "braintrust-sec-04",
      index: "04",
      nameZh: "钴蓝边框观测控制台",
      nameEn: "Cobalt Trace Console Stage",
      selector: "<div>",
      bbox: "1440 × 636px (y: 1000px)",
      img: "/catalog/braintrust/sections/04-div.webp",
      noteZh: "电光钴蓝衬底框突出白底实时日志追踪与评测柱状图。",
      noteEn: "Electric cobalt backdrop framing a crisp white trace analytics dashboard."
    },
    {
      id: "braintrust-sec-05",
      index: "05",
      nameZh: "腮红粉与酒红撞色宣言",
      nameEn: "Blush Pink & Burgundy Band",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1636px)",
      img: "/catalog/braintrust/sections/05-div.webp",
      noteZh: "标志性 #F5AFD1 腮红粉配深酒红 #651D31 流程图卡片，极具视觉张力。",
      noteEn: "Signature #F5AFD1 blush-pink section accented by crisp #651D31 burgundy flowchart cards."
    },
    {
      id: "braintrust-sec-06",
      index: "06",
      nameZh: "全幅钴蓝品牌页脚",
      nameEn: "Full-Bleed Cobalt Footer",
      selector: "<footer>",
      bbox: "1440 × 659px (y: 9616px)",
      img: "/catalog/braintrust/sections/06-footer.webp",
      noteZh: "大胆采用 #2C1FEA 满屏电光钴蓝与纯白反差链接收束全站。",
      noteEn: "Bold full-bleed #2C1FEA cobalt footer anchored by crisp pure-white links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白底主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "46.9%"
    },
    {
      roleZh: "浅灰评测面板底",
      roleEn: "Cool Gray Surface",
      cssVar: "--brand-surface",
      hex: "#F3F4F6",
      share: "24.0%"
    },
    {
      roleZh: "标志性腮红粉块",
      roleEn: "Signature Blush Pink",
      cssVar: "--brand-pink",
      hex: "#F5AFD1",
      share: "9.4%"
    },
    {
      roleZh: "标志性电光钴蓝",
      roleEn: "Electric Cobalt Accent",
      cssVar: "--brand-accent",
      hex: "#2C1FEA",
      share: "6.3%"
    },
    {
      roleZh: "深酒红对比色块",
      roleEn: "Deep Burgundy Accent",
      cssVar: "--brand-burgundy",
      hex: "#651D31",
      share: "2.1%"
    },
    {
      roleZh: "纯黑主标题文字",
      roleEn: "Primary Crisp Black Ink",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "6.0%"
    },
    {
      roleZh: "锌灰正文辅助字",
      roleEn: "Zinc Muted Copy",
      cssVar: "--brand-muted",
      hex: "#52525C",
      share: "3.5%"
    },
    {
      roleZh: "1px 浅灰细分割线",
      roleEn: "Hairline Gray Border",
      cssVar: "--brand-border",
      hex: "#E4E4E7",
      share: "1.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "btSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "400",
      lineHeight: "60px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 60px; font-weight: 400; line-height: 1; letter-spacing: -0.02em; color: #000000;"
    },
    {
      level: "H2 Display",
      detectedFamily: "btSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "400",
      lineHeight: "48px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 400; line-height: 1; letter-spacing: -0.02em; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #27272A;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "600",
      lineHeight: "16px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 600; line-height: 16px; color: #18181B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光钴蓝胶囊主按钮",
      targetEn: "Cobalt Pill Primary Button",
      radius: "24px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · padding: 0 12px",
      cssSnippet: "height: 32px; padding: 0 12px; border-radius: 24px; background: #2C1FEA; color: #FFFFFF; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "浅灰极简评测面板卡",
      targetEn: "Neutral Eval Panel Card",
      radius: "8px",
      border: "1px solid #E4E4E7",
      shadow: "none",
      extra: "background: #F3F4F6",
      cssSnippet: "background: #F3F4F6; border: 1px solid #E4E4E7; border-radius: 8px;"
    },
    {
      targetZh: "撞色定价与流程卡片",
      targetEn: "Color-Blocked Tier Card",
      radius: "8px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "none",
      extra: "burgundy #651D31 / blush #F5AFD1 / cobalt #2C1FEA",
      cssSnippet: "background: #651D31; color: #FFFFFF; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光钴蓝主胶囊按钮",
      targetEn: "Cobalt Primary Pill CTA",
      restBg: "#2C1FEA",
      restBorder: "#2C1FEA",
      restColor: "#FFFFFF",
      hoverBg: "#2115C9",
      hoverBorder: "#2115C9",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".bt-cta { background: #2C1FEA; color: #FFFFFF; border-radius: 24px; transition: background-color 200ms ease; }\n.bt-cta:hover { background: #2115C9; }"
    },
    {
      targetZh: "浅灰细框次级按钮",
      targetEn: "Neutral Outline Button",
      restBg: "#FFFFFF",
      restBorder: "#E4E4E7",
      restColor: "#18181B",
      hoverBg: "#F3F4F6",
      hoverBorder: "#2C1FEA",
      hoverColor: "#2C1FEA",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".bt-ghost { background: #FFFFFF; border: 1px solid #E4E4E7; color: #18181B; border-radius: 24px; transition: all 200ms ease; }\n.bt-ghost:hover { background: #F3F4F6; border-color: #2C1FEA; color: #2C1FEA; }"
    }
  ]
};
