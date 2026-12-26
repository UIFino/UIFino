import type { CatalogScrapedData } from "@/core/design-md";

export const increaseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://increase.com/",
      desktopImg: "/catalog/increase/pages/home-desktop.webp",
      mobileImg: "/catalog/increase/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简银行蓝顶栏导航",
          nameEn: "Minimalist API Bank Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 76px，纯净白底板上左置三柱递增斜切 increase 徽标，中列 Products / Customers / Pricing / Docs 链接，右侧放置极简登录与申请访问入口。",
          noteEn: "76px crisp white header pairing the rising-bar Increase mark, developer navigation links, and clean Log in / Get started actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.93 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "彩带波浪首屏与客户墙",
          nameEn: "Geometric Ribbon Hero & Logos",
          layoutZh: "双栏加徽标",
          layoutEn: "Hero + Logos",
          noteZh: "40px TT Interphases Pro 深蓝灰标题配荧光蓝绿折线波浪丝带视觉，底部陈列 Ramp、Rippling、Vanta 等科技企业单色客户条。",
          noteEn: "Crisp slate-navy display headline framed by electric blue-and-lime folded ribbons above a monochrome fintech customer rail.",
          bounds: {
            desktop: { topPct: 0.93, heightPct: 12.07 },
            mobile: { topPct: 0.72, heightPct: 9.78 }
          }
        },
        {
          index: "03",
          nameZh: "全美清算通道卡片与数据",
          nameEn: "US Payment Rails Showcase",
          layoutZh: "双栏错落卡",
          layoutEn: "Rail Bento Grid",
          noteZh: "以浅灰冷白细框卡片拆解 ACH、Wire、FedNow、Checks 与虚拟卡能力，辅以实体卡片微距模型与清算仪表界面。",
          noteEn: "Crisp hairline bento cards showcasing ACH, Wire, FedNow, Checks, and card issuing with realistic dashboard previews.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 27.0 },
            mobile: { topPct: 10.5, heightPct: 29.0 }
          }
        },
        {
          index: "04",
          nameZh: "深石板暗黑 API 代码舞台",
          nameEn: "Dark Slate Developer API Stage",
          layoutZh: "暗段代码台",
          layoutEn: "Dark API Stage",
          noteZh: "通栏切入 #151E29 深石板夜幕，以 Input Mono 等宽字体高亮展示真实 REST API 请求、Webhook 推送与沙箱日志。",
          noteEn: "Full-bleed #151E29 slate-navy band showcasing syntax-highlighted REST endpoints, webhook payloads, and Input Mono logs.",
          bounds: {
            desktop: { topPct: 40.0, heightPct: 27.0 },
            mobile: { topPct: 39.5, heightPct: 26.5 }
          }
        },
        {
          index: "05",
          nameZh: "客户信任证言与最新动态",
          nameEn: "Client Trust & Latest Updates",
          layoutZh: "证言加动态",
          layoutEn: "Quote + Updates",
          noteZh: "回归纯白画布，展示科技金融创始人证言、淡黄绿（#FCFFEB）安全合规卡及 Latest updates 工程更新列表。",
          noteEn: "Returns to pure white with founder testimonials, pale lime-tinted compliance callouts, and an engineering changelog strip.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 21.0 },
            mobile: { topPct: 66.0, heightPct: 19.5 }
          }
        },
        {
          index: "06",
          nameZh: "深石板四列站点地图页脚",
          nameEn: "Dark Slate 4-Column Footer",
          layoutZh: "暗底四列脚",
          layoutEn: "Dark 4-Col Foot",
          noteZh: "#151E29 深石板页脚左置白色递增柱标，按四列清晰归档产品接口、文档、安全合规与银行合作伙伴声明。",
          noteEn: "#151E29 dark slate footer anchoring the white Increase mark beside four structured columns covering APIs, docs, and compliance.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 85.5, heightPct: 14.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "increase-sec-01",
      index: "01",
      nameZh: "极简银行蓝顶栏导航",
      nameEn: "Minimalist API Bank Navbar",
      selector: "<header>",
      bbox: "1440 × 76px (y: 0px)",
      img: "/catalog/increase/sections/01-header.webp",
      noteZh: "76px 纯白顶栏以三柱递增斜切 Increase 徽标搭配极简工程师菜单，干净利落。",
      noteEn: "76px crisp white header pairing the geometric Increase rising-bar logo with focused developer links."
    },
    {
      id: "increase-sec-02",
      index: "02",
      nameZh: "蓝绿折线彩带首屏",
      nameEn: "Blue-Lime Ribbon Hero Stage",
      selector: '<section class="hero-stage">',
      bbox: "1440 × 780px (y: 76px)",
      img: "/catalog/increase/sections/02-hero.webp",
      noteZh: "素净白底中用几何电蓝与亮黄绿折带表达资金增速，标题沉稳内敛。",
      noteEn: "Geometric electric-blue and lime folded ribbons injecting disciplined energy into the crisp white hero."
    },
    {
      id: "increase-sec-03",
      index: "03",
      nameZh: "全美清算通道实景模块",
      nameEn: "US Payment Rails Feature Grid",
      selector: '<section class="rails-grid">',
      bbox: "1440 × 840px (y: 1220px)",
      img: "/catalog/increase/sections/03-rails.webp",
      noteZh: "冷浅灰细框卡片井然呈现多通道底层清算与实时账户余额监控。",
      noteEn: "Hairline cool-gray bento cards presenting bare-metal ACH, Wire, and real-time balance UIs."
    },
    {
      id: "increase-sec-04",
      index: "04",
      nameZh: "深石板开发者 API 代码台",
      nameEn: "Dark Slate API Code Stage",
      selector: '<section class="api-dark">',
      bbox: "1440 × 960px (y: 3340px)",
      img: "/catalog/increase/sections/04-dark-code.webp",
      noteZh: "#151E29 深石板蓝底板突出等宽代码响应与状态指示灯，工程感纯粹。",
      noteEn: "#151E29 deep slate stage highlighting crisp monospace JSON payloads and webhook status tags."
    },
    {
      id: "increase-sec-05",
      index: "05",
      nameZh: "客户背书与最新工程动态",
      nameEn: "Client Proof & Updates Band",
      selector: '<section class="trust-updates">',
      bbox: "1440 × 840px (y: 5540px)",
      img: "/catalog/increase/sections/05-trust.webp",
      noteZh: "真实金融科技客户证言配合轻量卡片，强化可信赖的企业级银行口碑。",
      noteEn: "Clean testimonial cards and light compliance notes underscoring production reliability."
    },
    {
      id: "increase-sec-06",
      index: "06",
      nameZh: "深石板四列站点地图页脚",
      nameEn: "Dark Slate 4-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 967px (y: 7180px)",
      img: "/catalog/increase/sections/06-footer.webp",
      noteZh: "#151E29 深色页脚结构整齐，银行合规与开发者文档入口清晰分明。",
      noteEn: "Structured #151E29 dark footer balancing developer sitemap links with bank regulatory disclosures."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯净白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--inc-canvas",
      hex: "#FFFFFF",
      share: "52.8%"
    },
    {
      roleZh: "深石板暗段与页脚底",
      roleEn: "Slate Navy Dark Stage",
      cssVar: "--inc-slate-dark",
      hex: "#151E29",
      share: "26.8%"
    },
    {
      roleZh: "冷雾浅灰卡片表面色",
      roleEn: "Cool Mist Card Surface",
      cssVar: "--inc-surface",
      hex: "#F5F6F7",
      share: "12.8%"
    },
    {
      roleZh: "淡黄绿合规提示洗色",
      roleEn: "Pale Lime Tint Surface",
      cssVar: "--inc-lime-tint",
      hex: "#FCFFEB",
      share: "2.9%"
    },
    {
      roleZh: "深蓝灰主标题墨色",
      roleEn: "Deep Slate Primary Ink",
      cssVar: "--inc-ink",
      hex: "#1D2A36",
      share: "2.7%"
    },
    {
      roleZh: "冷钢灰次级说明文字",
      roleEn: "Steel Gray Muted Ink",
      cssVar: "--inc-muted",
      hex: "#526270",
      share: "2.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "TT Interphases Pro",
      freeAlternative: "Inter",
      size: "40px",
      weight: "600",
      lineHeight: "48px (1.20)",
      tracking: "-0.8px (-0.020em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 40px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; color: #1D2A36;'
    },
    {
      level: "H2 Section",
      detectedFamily: "TT Interphases Pro",
      freeAlternative: "Inter",
      size: "24px",
      weight: "500",
      lineHeight: "28.8px (1.20)",
      tracking: "-0.1px (-0.004em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 24px; font-weight: 500; line-height: 1.2; color: #1D2A36;'
    },
    {
      level: "Body Copy",
      detectedFamily: "TT Interphases Pro",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #334352;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Input Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 14px; font-weight: 400; font-variant-numeric: tabular-nums; color: #526270;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深石板主操作按钮",
      targetEn: "Slate Navy Primary Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 6px; background: #151E29; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "冷雾浅灰清算模块卡",
      targetEn: "Cool Mist Rail Bento Card",
      radius: "8px",
      border: "1px solid #E1E5E9",
      shadow: "none",
      extra: "background: #F5F6F7 · tabular numbers",
      cssSnippet: "border-radius: 8px; background: #F5F6F7; border: 1px solid #E1E5E9; padding: 24px;"
    },
    {
      targetZh: "暗底等宽 API 请求容器",
      targetEn: "Dark Slate Code Snippet Frame",
      radius: "8px",
      border: "1px solid #2A394A",
      shadow: "none",
      extra: "background: #1D2A36 · Input Mono",
      cssSnippet: "border-radius: 8px; background: #1D2A36; border: 1px solid #2A394A; padding: 20px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深石板主操作按钮",
      targetEn: "Primary Slate Button",
      restBg: "#151E29",
      restBorder: "#151E29",
      restColor: "#FFFFFF",
      hoverBg: "#263647",
      hoverBorder: "#263647",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".inc-btn { background: #151E29; color: #FFFFFF; border-radius: 6px; transition: background-color 160ms ease; }\n.inc-btn:hover { background: #263647; }"
    },
    {
      targetZh: "浅灰细框次级按钮",
      targetEn: "Outline Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#E1E5E9",
      restColor: "#1D2A36",
      hoverBg: "#F5F6F7",
      hoverBorder: "#151E29",
      hoverColor: "#151E29",
      transition: "160ms ease",
      cssSnippet: ".inc-ghost { background: #FFFFFF; border: 1px solid #E1E5E9; color: #1D2A36; border-radius: 6px; transition: all 160ms ease; }\n.inc-ghost:hover { background: #F5F6F7; border-color: #151E29; }"
    }
  ]
};
