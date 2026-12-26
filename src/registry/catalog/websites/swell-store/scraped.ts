import type { CatalogScrapedData } from "@/core/design-md";

export const swellStoreScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.swell.is/",
      desktopImg: "/catalog/swell-store/pages/home-desktop.jpg",
      mobileImg: "/catalog/swell-store/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯黑吸顶导航栏",
          nameEn: "Minimal Obsidian Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 90px，左侧手写弧线字标、居中精简五项频道链接，右侧排布文字登录与 #4262FF 钴蓝圆角操作按钮。",
          noteEn: "90px black global bar aligning the lowercase swell wordmark, 5 core nav links, and a crisp cobalt-blue primary CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.91 },
            mobile: { topPct: 0, heightPct: 0.88 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与后台实景窗",
          nameEn: "Centered Hero & Admin Workspace",
          layoutZh: "上下叠层",
          layoutEn: "Stacked Stage",
          noteZh: "50px Helvetica Neue LT Std 居中主标配双胶囊操作钮，下方嵌套带暗紫微光的真实电商订单与代理配置后台窗。",
          noteEn: "50px centered headline and dual dark/blue buttons over a high-density dark storefront and AI agent workspace preview.",
          bounds: {
            desktop: { topPct: 0.91, heightPct: 14.66 },
            mobile: { topPct: 0.88, heightPct: 8.35 }
          }
        },
        {
          index: "03",
          nameZh: "品牌案例画廊与四种电商模式",
          nameEn: "Brand Gallery & 4 Commerce Modes",
          layoutZh: "画廊加错卡",
          layoutEn: "Gallery + Stagger",
          noteZh: "横排高质感消费品牌实景卡带，下方以不对称双列交替呈现 01 订阅、02 数字商品、03 实体零售与 04 D2C 场景。",
          noteEn: "Horizontal merchant photography strip leading into staggered 2-column cards for Subscriptions, Digital, Physical, and DTC.",
          bounds: {
            desktop: { topPct: 15.57, heightPct: 31.93 },
            mobile: { topPct: 9.23, heightPct: 37.77 }
          }
        },
        {
          index: "04",
          nameZh: "可视化建站器与协同管理矩阵",
          nameEn: "Visual Builder & Unified Admin",
          layoutZh: "大框加双栏",
          layoutEn: "Frame + 2-Col",
          noteZh: "三步选项卡（Customize / Launch / Grow）驱动大尺寸实时店面编辑预览，随后以微细线卡片分解后台订单与库存模块。",
          noteEn: "Interactive Customize/Launch/Grow storefront editor frame followed by hairline-bordered multi-column admin feature cards.",
          bounds: {
            desktop: { topPct: 47.5, heightPct: 22.5 },
            mobile: { topPct: 47, heightPct: 20.5 }
          }
        },
        {
          index: "05",
          nameZh: "全球多币种球体与 AI 底座",
          nameEn: "Global Currencies & AI Commerce",
          layoutZh: "居中双模块",
          layoutEn: "Dual Dark Bands",
          noteZh: "单色线框星轨球体标注 100+ 币种与 170+ 语言能力，下方以深黑圆框陈列面向 AI 代理的 API 与命令行工作流。",
          noteEn: "Monochrome orbital globe showcasing 100+ currencies and 170+ languages above an AI-agent headless API capability card.",
          bounds: {
            desktop: { topPct: 70, heightPct: 16 },
            mobile: { topPct: 67.5, heightPct: 14 }
          }
        },
        {
          index: "06",
          nameZh: "巨型线框字标转化与页脚",
          nameEn: "Outline Wordmark CTA & Footer",
          layoutZh: "字标加页脚",
          layoutEn: "Wordmark + Footer",
          noteZh: "收尾以满宽暗灰描边 swell 巨型品牌字标制造强记忆点，紧接三栏纯黑目录页脚与语言切换器。",
          noteEn: "Closing conversion CTA crowned by a full-width stroked swell display wordmark above a 3-column black sitemap footer.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 81.5, heightPct: 18.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.swell.is/pricing",
      desktopImg: "/catalog/swell-store/pages/pricing-desktop.webp",
      mobileImg: "/catalog/swell-store/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯黑吸顶导航栏",
          nameEn: "Minimal Obsidian Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 90px，与首页保持完全一致的纯黑顶栏与右侧免费试用入口。",
          noteEn: "90px consistent black global header across marketing and pricing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.71 },
            mobile: { topPct: 0, heightPct: 1.33 }
          }
        },
        {
          index: "02",
          nameZh: "四档定价卡片与企业定制栏",
          nameEn: "4-Tier Plan Cards & Custom Strip",
          layoutZh: "四列卡片墙",
          layoutEn: "4-Col Tier Grid",
          noteZh: "Starter / Basic / Standard / Unlimited 四列暗灰细框卡并排，Standard 档以 #4262FF 钴蓝描边与实心按钮凸显，底部附 Custom 企业通栏。",
          noteEn: "4 equal dark hairline plan cards (Standard highlighted via #4262FF border and solid blue CTA) above a full-width Custom enterprise row.",
          bounds: {
            desktop: { topPct: 2.71, heightPct: 37.79 },
            mobile: { topPct: 1.33, heightPct: 47.17 }
          }
        },
        {
          index: "03",
          nameZh: "全套餐内含功能与常见问题",
          nameEn: "Included Capabilities & FAQ",
          layoutZh: "三列加问答",
          layoutEn: "3x3 Grid + FAQ",
          noteZh: "3×3 暗底图标方格汇总零交易费、无限 SKU、订阅与 B2B 能力，下方左右分栏展开计费常见问题。",
          noteEn: "3x3 dark grid summarizing shared platform features followed by a 2-column expandable billing FAQ section.",
          bounds: {
            desktop: { topPct: 40.5, heightPct: 37.67 },
            mobile: { topPct: 48.5, heightPct: 30.17 }
          }
        },
        {
          index: "04",
          nameZh: "暗黑三栏站点地图页脚",
          nameEn: "Dark 3-Column Sitemap Footer",
          layoutZh: "三列目录格",
          layoutEn: "3-Col Footer",
          noteZh: "深炭黑分隔线收束订阅表单、社媒图标与四组精简文档及公司链接。",
          noteEn: "Hairline-separated obsidian footer housing newsletter signup, social icons, and 4 compact link columns.",
          bounds: {
            desktop: { topPct: 78.17, heightPct: 21.83 },
            mobile: { topPct: 78.67, heightPct: 21.33 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "swell-store-sec-01",
      index: "01",
      nameZh: "极简纯黑吸顶导航栏",
      nameEn: "Minimal Obsidian Header",
      selector: "<header>",
      bbox: "1440 × 90px (y: 0px)",
      img: "/catalog/swell-store/sections/01-header.webp",
      noteZh: "实测高 90px，纯黑底板零底边框，居中五项导航链接配右侧高饱和 #4262FF 钴蓝主操作按钮。",
      noteEn: "Measured 90px borderless pure-black header pairing the swell wordmark with 5 links and a crisp #4262FF action button."
    },
    {
      id: "swell-store-sec-02",
      index: "02",
      nameZh: "居中大字首屏与后台实景窗",
      nameEn: "Hero Headline & Dark Admin Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 90px)",
      img: "/catalog/swell-store/sections/02-div.webp",
      noteZh: "50px 中粗体主标题与双按钮居中叠放，下方微弱蓝紫光晕衬托真实暗色电商后台与终端指令窗。",
      noteEn: "50px Helvetica Neue LT Std headline and dual CTAs anchored above a softly lit dark commerce dashboard preview."
    },
    {
      id: "swell-store-sec-03",
      index: "03",
      nameZh: "客户背书居中细标带",
      nameEn: "Merchant Trust Eyebrow Band",
      selector: "<section>",
      bbox: "1440 × 64px (y: 1532px)",
      img: "/catalog/swell-store/sections/03-header.webp",
      noteZh: "高度 64px 的紧凑大写等宽感过渡标语条，以极高留白克制引出下方品牌案例画廊。",
      noteEn: "Compact 64px uppercase eyebrow band introducing the merchant showcase gallery on pure #000000."
    },
    {
      id: "swell-store-sec-04",
      index: "04",
      nameZh: "高质感品牌案例摄影画廊",
      nameEn: "Merchant Showcase Card Strip",
      selector: "<article>",
      bbox: "1440 × 840px (y: 1596px)",
      img: "/catalog/swell-store/sections/04-article.webp",
      noteZh: "纯黑画布承托四列实体消费品牌实景大片与单色品牌徽标，下方衔接可视化搭建器三栏标题带。",
      noteEn: "Four-column curated consumer-brand photography cards with monochrome logos over pure black."
    },
    {
      id: "swell-store-sec-05",
      index: "05",
      nameZh: "暗黑多栏站点地图页脚",
      nameEn: "Obsidian Multi-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 726px (y: 9111px)",
      img: "/catalog/swell-store/sections/05-footer.webp",
      noteZh: "纯黑底板上以 20% 透明度细线分隔品牌导语、订阅框与四组导航链接，保持通体一致的暗黑秩序。",
      noteEn: "Pure-black footer divided by 20%-white hairlines across brand tagline, newsletter form, and 4 link groups."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯黑主画布",
      roleEn: "Pure Obsidian Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "80.2%"
    },
    {
      roleZh: "次级深炭灰容器",
      roleEn: "Dark Slate Surface",
      cssVar: "--brand-surface",
      hex: "#1B1B1B",
      share: "17.4%"
    },
    {
      roleZh: "按钮与卡片微亮底",
      roleEn: "Elevated Control Surface",
      cssVar: "--brand-elevated",
      hex: "#151515",
      share: "1.8%"
    },
    {
      roleZh: "悬停与输入框深灰",
      roleEn: "Hover & Input Charcoal",
      cssVar: "--brand-hover-bg",
      hex: "#262626",
      share: "0.5%"
    },
    {
      roleZh: "主标题纯白墨色",
      roleEn: "Primary White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "3.2%"
    },
    {
      roleZh: "正文说明银灰字",
      roleEn: "Secondary Silver Copy",
      cssVar: "--brand-muted",
      hex: "#B0B0B0",
      share: "4.6%"
    },
    {
      roleZh: "品牌电光钴蓝焦点",
      roleEn: "Signature Cobalt Accent",
      cssVar: "--brand-accent",
      hex: "#4262FF",
      share: "1.1%"
    },
    {
      roleZh: "高亮边框冰蓝描边",
      roleEn: "Periwinkle Focus Ring",
      cssVar: "--brand-accent-soft",
      hex: "#8C9FFF",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Helvetica Neue LT Std",
      freeAlternative: "Inter",
      size: "50px",
      weight: "500",
      lineHeight: "58px (1.16)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 50px; font-weight: 500; line-height: 1.16; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Helvetica Neue LT Std",
      freeAlternative: "Inter",
      size: "16px",
      weight: "600",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 600; line-height: 1.5; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Helvetica Neue LT Std",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.43; color: #B0B0B0;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Matter SQ Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "15.6px (1.30)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.3; font-variant-numeric: tabular-nums; color: #B0B0B0;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深灰微描边胶囊按钮（Set up your agent）",
      targetEn: "Dark Hairline Pill Button",
      radius: "9999px",
      border: "1px solid rgba(176, 176, 176, 0.2)",
      shadow: "none",
      extra: "height: 46px · padding: 0 20px",
      cssSnippet: "height: 46px; padding: 0 20px; border-radius: 9999px; background: #151515; color: #FFFFFF; border: 1px solid rgba(176, 176, 176, 0.2); font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "钴蓝高亮主推套餐卡",
      targetEn: "Highlighted Cobalt Pricing Card",
      radius: "12px",
      border: "1px solid #4262FF",
      shadow: "0 0 0 1px rgba(66, 98, 255, 0.25)",
      extra: "background: #151515 · padding: 24px",
      cssSnippet: "background: #151515; border: 1px solid #4262FF; border-radius: 12px; padding: 24px; box-shadow: 0 0 0 1px rgba(66, 98, 255, 0.25);"
    },
    {
      targetZh: "无边界纯黑吸顶顶栏",
      targetEn: "Borderless Obsidian Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 90px · background: #000000",
      cssSnippet: "height: 90px; background: #000000; border-bottom: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝品牌主按钮（Start free trial）",
      targetEn: "Cobalt Primary CTA Button",
      restBg: "#4262FF",
      restBorder: "#4262FF",
      restColor: "#FFFFFF",
      hoverBg: "#5B77FF",
      hoverBorder: "#8C9FFF",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".swell-primary-btn { background: #4262FF; color: #FFFFFF; border: 1px solid #4262FF; border-radius: 9999px; transition: background-color 200ms cubic-bezier(0.4, 0, 0.2, 1), border-color 200ms ease; }\n.swell-primary-btn:hover { background: #5B77FF; border-color: #8C9FFF; }"
    },
    {
      targetZh: "深炭黑次级胶囊按钮（Set up your agent）",
      targetEn: "Dark Secondary Pill CTA",
      restBg: "#151515",
      restBorder: "#333333",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#525252",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".swell-secondary-pill { background: #151515; color: #FFFFFF; border: 1px solid rgba(176, 176, 176, 0.2); border-radius: 9999px; transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1); }\n.swell-secondary-pill:hover { background: #262626; border-color: rgba(255, 255, 255, 0.35); }"
    },
    {
      targetZh: "暗灰细框套餐卡片与功能格",
      targetEn: "Dark Hairline Feature Card",
      restBg: "#151515",
      restBorder: "#2E2E32",
      restColor: "#B0B0B0",
      hoverBg: "#1B1B1B",
      hoverBorder: "#4262FF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".swell-card { background: #151515; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 12px; transition: border-color 200ms ease, background-color 200ms ease; }\n.swell-card:hover { background: #1B1B1B; border-color: #4262FF; }"
    }
  ]
};
