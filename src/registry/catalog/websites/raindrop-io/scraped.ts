import type { CatalogScrapedData } from "@/core/design-md";

export const raindropIoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://raindrop.io/",
      desktopImg: "/catalog/raindrop-io/pages/home-desktop.webp",
      mobileImg: "/catalog/raindrop-io/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "毛玻璃轻量顶部导航栏",
          nameEn: "Frosted Minimal Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，半透明纯白毛玻璃背景（blur 20px），左侧品牌徽标与右侧简洁登录入口。",
          noteEn: "64px translucent white navbar (blur 20px) pairing the raindrop emblem with clean nav and login links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.19 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "清爽左文右界面首屏",
          nameEn: "Split Hero & App Frame",
          layoutZh: "上下叠层",
          layoutEn: "Stacked Stage",
          noteZh: "50px 系统无衬线紧凑标题配晴蓝下载链接，下方呈现全幅原生桌面端书签管理工作台。",
          noteEn: "50px crisp sans-serif headline with sky-blue download actions above a full-width native bookmark workspace.",
          bounds: {
            desktop: { topPct: 1.19, heightPct: 15.81 },
            mobile: { topPct: 0.87, heightPct: 12.13 }
          }
        },
        {
          index: "03",
          nameZh: "粉彩便当格功能叙事区",
          nameEn: "Pastel Bento Feature Cards",
          layoutZh: "双列彩卡",
          layoutEn: "2-Col Pastel",
          noteZh: "依次使用浅樱粉（#FEF1F0）、暖奶油（#FFF5E1）、薄荷绿（#EFFAF7）与淡薰衣草（#F6F1FC）柔和色块划分收藏夹、标签、预览与备份模块。",
          noteEn: "Alternating blush (#FEF1F0), butter (#FFF5E1), mint (#EFFAF7), and lilac (#F6F1FC) cards organizing folders, tags, previews, and backups.",
          bounds: {
            desktop: { topPct: 17, heightPct: 68 },
            mobile: { topPct: 13, heightPct: 71 }
          }
        },
        {
          index: "04",
          nameZh: "扩展功能清单与页脚",
          nameEn: "Feature List & Clean Footer",
          layoutZh: "多列清单",
          layoutEn: "List + Footer",
          noteZh: "纯白底板上按三列收拢辅助功能、多端入口与简洁版权说明。",
          noteEn: "Clean white closing band grouping secondary utilities, platform downloads, and copyright links.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "raindrop-io-sec-01",
      index: "01",
      nameZh: "毛玻璃轻量顶部导航",
      nameEn: "Frosted Minimal Navbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/raindrop-io/sections/01-header.webp",
      noteZh: "64px 清透毛玻璃导航栏配蓝色云朵标志，右侧简洁提供下载与登录入口。",
      noteEn: "64px frosted navbar pairing the blue cloud icon with minimal download and sign-in actions."
    },
    {
      id: "raindrop-io-sec-02",
      index: "02",
      nameZh: "产品定位首屏与工作台",
      nameEn: "Hero & App Preview",
      selector: "<section>",
      bbox: "1440 × 656px (y: 64px)",
      img: "/catalog/raindrop-io/sections/02-hero.webp",
      noteZh: "纯白底板搭配居中主标题与多端应用实景界面，直击一站式书签收藏核心体验。",
      noteEn: "Pure white hero staging crisp headline copy above native multi-device bookmark app screenshots."
    },
    {
      id: "raindrop-io-sec-03",
      index: "03",
      nameZh: "创意与开发者场景区",
      nameEn: "Creatives & Coders Band",
      selector: "<section>",
      bbox: "1440 × 740px (y: 720px)",
      img: "/catalog/raindrop-io/sections/03-creatives.webp",
      noteZh: "柔和浅色卡片展示视觉灵感搜集与技术文档归档两类高频使用场景。",
      noteEn: "Soft pastel cards highlighting visual moodboarding and developer documentation archiving workflows."
    },
    {
      id: "raindrop-io-sec-04",
      index: "04",
      nameZh: "粉彩卡片整理与标签功能",
      nameEn: "Pastel Organize Cards",
      selector: "<section>",
      bbox: "1440 × 860px (y: 1460px)",
      img: "/catalog/raindrop-io/sections/04-features.webp",
      noteZh: "粉彩便当格依次呈现收藏夹层级、标签筛选、全文搜索与高亮批注能力。",
      noteEn: "Pastel bento tiles detailing nested collections, tagging filters, full-text search, and highlights."
    },
    {
      id: "raindrop-io-sec-05",
      index: "05",
      nameZh: "协作安全与零门槛定价",
      nameEn: "Security & Free Tier",
      selector: "<section>",
      bbox: "1440 × 830px (y: 3150px)",
      img: "/catalog/raindrop-io/sections/05-security.webp",
      noteZh: "清晰概括隐私保护承诺、团队共享空间与免费版核心权益范围。",
      noteEn: "Clean summary covering data privacy guarantees, shared team collections, and free tier scope."
    },
    {
      id: "raindrop-io-sec-06",
      index: "06",
      nameZh: "功能清单与站点页脚",
      nameEn: "Extras & Site Footer",
      selector: "<footer>",
      bbox: "1440 × 764px (y: 4620px)",
      img: "/catalog/raindrop-io/sections/06-footer.webp",
      noteZh: "以紧凑功能清单过渡至多列浅色页脚，完整汇总浏览器扩展、帮助与更新日志。",
      noteEn: "Compact extra-features strip flowing into a clean sitemap footer linking extensions and docs."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体画布底板",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "33.5%"
    },
    {
      roleZh: "浅樱粉卡片衬底色",
      roleEn: "Soft Blush Pastel Card",
      cssVar: "--brand-blush",
      hex: "#FEF1F0",
      share: "17.5%"
    },
    {
      roleZh: "暖奶油卡片衬底色",
      roleEn: "Warm Butter Pastel Card",
      cssVar: "--brand-butter",
      hex: "#FFF5E1",
      share: "15.8%"
    },
    {
      roleZh: "浅薄荷卡片衬底色",
      roleEn: "Soft Mint Pastel Card",
      cssVar: "--brand-mint",
      hex: "#EFFAF7",
      share: "15.8%"
    },
    {
      roleZh: "淡薰衣草卡片底色",
      roleEn: "Soft Lilac Pastel Card",
      cssVar: "--brand-lilac",
      hex: "#F6F1FC",
      share: "15.8%"
    },
    {
      roleZh: "晴空蓝主链接高亮色",
      roleEn: "Sky Blue Link Accent",
      cssVar: "--brand-accent",
      hex: "#0B7ED0",
      share: "1.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "50px",
      weight: "600",
      lineHeight: "56px (1.12)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 50px; font-weight: 600; line-height: 1.12; letter-spacing: -0.02em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "36px",
      weight: "600",
      lineHeight: "50.4px (1.40)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.4; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #1A1A1A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "粉彩便当格圆角容器",
      targetEn: "Pastel Bento Container",
      radius: "24px",
      border: "0px none",
      shadow: "none",
      extra: "background: #FEF1F0 / #FFF5E1 / #EFFAF7 / #F6F1FC",
      cssSnippet: "border-radius: 24px; padding: 48px; background: #EFFAF7;"
    },
    {
      targetZh: "原生应用截图展示框",
      targetEn: "Native App Showcase Frame",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.12)",
      shadow: "0 18px 40px rgba(0, 0, 0, 0.08)",
      extra: "background: #FFFFFF",
      cssSnippet: "border-radius: 12px; border: 1px solid rgba(0, 0, 0, 0.12); box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);"
    },
    {
      targetZh: "毛玻璃吸顶导航栏",
      targetEn: "Frosted Sticky Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "backdrop-filter: blur(20px) · height: 64px",
      cssSnippet: "height: 64px; background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(20px);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "晴空蓝主行动文字链接",
      targetEn: "Sky Blue Primary Action",
      restBg: "#086BB2",
      restBorder: "#086BB2",
      restColor: "#FFFFFF",
      hoverBg: "#065A96",
      hoverBorder: "#065A96",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".rd-cta { background: #086BB2; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.rd-cta:hover { background: #065A96; }"
    },
    {
      targetZh: "导航与页脚次级链接",
      targetEn: "Muted Nav & Footer Link",
      restBg: "#FFFFFF",
      restBorder: "#E5E7EB",
      restColor: "#595959",
      hoverBg: "#F5F7FA",
      hoverBorder: "#D0D7DE",
      hoverColor: "#086BB2",
      transition: "150ms ease",
      cssSnippet: ".rd-link { color: #595959; transition: color 150ms ease; }\n.rd-link:hover { color: #086BB2; }"
    }
  ]
};
