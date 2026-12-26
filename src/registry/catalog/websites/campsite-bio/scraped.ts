import type { CatalogScrapedData } from "@/core/design-md";

export const campsiteBioScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1230px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://campsite.bio/",
      desktopImg: "/catalog/campsite-bio/pages/home-desktop.webp",
      mobileImg: "/catalog/campsite-bio/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "鼠尾草绿顶部导航栏",
          nameEn: "Sage Green Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，鼠尾草绿（#C2D4A1）通栏承托品牌标与森林绿胶囊注册按钮。",
          noteEn: "64px sage-green (#C2D4A1) bar anchoring the brand wordmark and deep forest-green pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.13 },
            mobile: { topPct: 0, heightPct: 0.82 }
          }
        },
        {
          index: "02",
          nameZh: "双手机样机首屏舞台",
          nameEn: "Dual-Phone Bio Link Hero",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stage",
          noteZh: "纯白与浅灰过渡底板呈现几何粗体标题、简洁行动区及并排移动端主页预览。",
          noteEn: "Clean white backdrop pairing bold geometric copy with side-by-side creator bio link phone previews.",
          bounds: {
            desktop: { topPct: 1.13, heightPct: 19.72 },
            mobile: { topPct: 0.82, heightPct: 18.88 }
          }
        },
        {
          index: "03",
          nameZh: "暖陶橙与湖水蓝特色带",
          nameEn: "Terracotta & Teal Bands",
          layoutZh: "彩色通栏",
          layoutEn: "Color-Block Rows",
          noteZh: "高辨识户外露营色系（陶土橙 #E48D5C、湖水蓝 #8CCCD6）划分编排与创作者案例墙。",
          noteEn: "Campground-inspired terracotta (#E48D5C) and aqua-teal (#8CCCD6) full-bleed bands framing creator galleries.",
          bounds: {
            desktop: { topPct: 20.85, heightPct: 33.15 },
            mobile: { topPct: 19.7, heightPct: 32.3 }
          }
        },
        {
          index: "04",
          nameZh: "功能亮点与 Pro 权益卡",
          nameEn: "Features & Pro Highlights",
          layoutZh: "双列彩卡",
          layoutEn: "2-Col Cards",
          noteZh: "以鼠尾草绿与暖琥珀黄（#F2BA43）卡片清晰罗列邮箱收集、集成与深度统计能力。",
          noteEn: "Sage-green and amber (#F2BA43) feature cards highlighting email capture, integrations, and analytics.",
          bounds: {
            desktop: { topPct: 54, heightPct: 37.21 },
            mobile: { topPct: 52, heightPct: 35.65 }
          }
        },
        {
          index: "05",
          nameZh: "森林绿多列目录页脚",
          nameEn: "Forest-Green Sitemap Footer",
          layoutZh: "四列网格",
          layoutEn: "4-Col Footer",
          noteZh: "深森林灰绿（#465049）收束品牌版权、资源链接与社交入口。",
          noteEn: "Deep forest-slate (#465049) footer organizing product links, guides, and social icons.",
          bounds: {
            desktop: { topPct: 91.21, heightPct: 8.79 },
            mobile: { topPct: 87.65, heightPct: 12.35 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://campsite.bio/pricing",
      desktopImg: "/catalog/campsite-bio/pages/pricing-desktop.webp",
      mobileImg: "/catalog/campsite-bio/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页鼠尾草绿导航栏",
          nameEn: "Pricing Sage Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，延续跨页面一致的户外露营配色顶栏。",
          noteEn: "64px sage header consistent across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.99 },
            mobile: { topPct: 0, heightPct: 0.51 }
          }
        },
        {
          index: "02",
          nameZh: "三档套餐卡与完整对比表",
          nameEn: "Plans & Full Comparison",
          layoutZh: "三列加细表",
          layoutEn: "3-Col + Matrix",
          noteZh: "清爽白底表格逐行比较免费版、Pro 版与企业版权益与常见问题。",
          noteEn: "Clean white table comparing Free, Pro, and Pro+ limits followed by green FAQ accordions.",
          bounds: {
            desktop: { topPct: 0.99, heightPct: 91.33 },
            mobile: { topPct: 0.51, heightPct: 91.83 }
          }
        },
        {
          index: "03",
          nameZh: "森林绿多列目录页脚",
          nameEn: "Forest-Green Footer",
          layoutZh: "四列网格",
          layoutEn: "4-Col Footer",
          noteZh: "底部森林绿区块整齐收拢站点索引与社交按钮。",
          noteEn: "Unified dark-forest directory footer anchored at the bottom.",
          bounds: {
            desktop: { topPct: 92.32, heightPct: 7.68 },
            mobile: { topPct: 92.34, heightPct: 7.66 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "campsite-bio-sec-01",
      index: "01",
      nameZh: "鼠尾草绿顶部导航",
      nameEn: "Sage Green Topbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/campsite-bio/sections/01-header.webp",
      noteZh: "64px 柔和鼠尾草绿顶部栏，左置标志，右置精简导航与创建主页胶囊按钮。",
      noteEn: "64px soft sage header anchoring the wordmark alongside minimal links and a rounded signup pill."
    },
    {
      id: "campsite-bio-sec-02",
      index: "02",
      nameZh: "双手机样机首屏舞台",
      nameEn: "Dual-Phone Bio Hero",
      selector: "<section>",
      bbox: "1440 × 716px (y: 64px)",
      img: "/catalog/campsite-bio/sections/02-hero.webp",
      noteZh: "居中大标题搭配两部实景移动样机，直观展示个性化链接聚合页效果。",
      noteEn: "Centered display copy paired with dual smartphone mockups previewing personalized link-in-bio pages."
    },
    {
      id: "campsite-bio-sec-03",
      index: "03",
      nameZh: "陶土橙功能编排色块",
      nameEn: "Terracotta Feature Band",
      selector: "<section>",
      bbox: "1440 × 800px (y: 1180px)",
      img: "/catalog/campsite-bio/sections/03-orange.webp",
      noteZh: "温暖陶土橙大色块切换视觉情绪，演示拖拽式模块排序与外观定制能力。",
      noteEn: "Warm terracotta tonal block demonstrating drag-and-drop link arrangement and styling controls."
    },
    {
      id: "campsite-bio-sec-04",
      index: "04",
      nameZh: "湖水蓝创作者案例墙",
      nameEn: "Aqua Creator Showcase",
      selector: "<section>",
      bbox: "1440 × 800px (y: 2260px)",
      img: "/catalog/campsite-bio/sections/04-gallery.webp",
      noteZh: "湖水蓝背景横向陈列多风格真实创作者主页案例，激发模板搭配灵感。",
      noteEn: "Aqua gallery band displaying diverse live creator profile designs for instant styling inspiration."
    },
    {
      id: "campsite-bio-sec-05",
      index: "05",
      nameZh: "鼠尾草绿专业权益卡",
      nameEn: "Sage Pro Feature Cards",
      selector: "<section>",
      bbox: "1440 × 820px (y: 3620px)",
      img: "/catalog/campsite-bio/sections/05-features.webp",
      noteZh: "卡片网格详述自定义域名、数据分析、定时上下架与表单订阅等专业功能。",
      noteEn: "Feature card grid detailing custom domains, analytics, scheduled links, and email capture."
    },
    {
      id: "campsite-bio-sec-06",
      index: "06",
      nameZh: "森林绿多列目录页脚",
      nameEn: "Forest-Green Footer",
      selector: "<footer>",
      bbox: "1440 × 497px (y: 5160px)",
      img: "/catalog/campsite-bio/sections/06-footer.webp",
      noteZh: "沉稳森林绿页脚稳固收束整页暖色系节奏，完整列出产品索引与帮助链接。",
      noteEn: "Deep forest-green footer grounding the earthy palette with structured sitemap and support links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "42.9%"
    },
    {
      roleZh: "浅灰次级留白衬底",
      roleEn: "Soft Light Neutral",
      cssVar: "--brand-surface",
      hex: "#F4F4F4",
      share: "20.8%"
    },
    {
      roleZh: "深炭黑主体标题墨色",
      roleEn: "Charcoal Heading Ink",
      cssVar: "--brand-ink",
      hex: "#222222",
      share: "12.1%"
    },
    {
      roleZh: "湖水蓝案例展示色块",
      roleEn: "Aqua-Teal Gallery Band",
      cssVar: "--brand-teal",
      hex: "#8CCCD6",
      share: "7.9%"
    },
    {
      roleZh: "深森林绿按钮与页脚",
      roleEn: "Forest Slate Primary",
      cssVar: "--brand-accent",
      hex: "#465049",
      share: "7.5%"
    },
    {
      roleZh: "陶土橙功能高亮色块",
      roleEn: "Terracotta Feature Band",
      cssVar: "--brand-terracotta",
      hex: "#E48D5C",
      share: "8.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Visby CF",
      freeAlternative: "Plus Jakarta Sans",
      size: "39.2px",
      weight: "700",
      lineHeight: "47.04px (1.20)",
      tracking: "0.59px (0.015em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 40px; font-weight: 700; line-height: 1.2; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Visby CF",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "700",
      lineHeight: "40px (1.25)",
      tracking: "0.48px (0.015em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 32px; font-weight: 700; line-height: 1.25; color: #222222;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Open Sans",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #505050;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "森林绿注册胶囊按钮",
      targetEn: "Forest Pill Signup CTA",
      radius: "80px",
      border: "2px solid #465049",
      shadow: "none",
      extra: "height: 37px · padding: 0 18px",
      cssSnippet: "height: 38px; padding: 0 18px; border-radius: 9999px; background: #465049; color: #FFFFFF; border: 2px solid #465049; font-weight: 600;"
    },
    {
      targetZh: "户外色系功能分栏块",
      targetEn: "Color-Block Feature Card",
      radius: "16px",
      border: "0px none",
      shadow: "none",
      extra: "background: #E48D5C / #8CCCD6 / #C2D4A1",
      cssSnippet: "border-radius: 16px; padding: 36px; background: #C2D4A1; color: #222222;"
    },
    {
      targetZh: "鼠尾草绿顶部导航条",
      targetEn: "Sage Top Header Bar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 64px · background: #C2D4A1",
      cssSnippet: "height: 64px; background: #C2D4A1; color: #222222;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "森林绿胶囊注册按钮",
      targetEn: "Forest Green Pill CTA",
      restBg: "#465049",
      restBorder: "#465049",
      restColor: "#FFFFFF",
      hoverBg: "#343D37",
      hoverBorder: "#343D37",
      hoverColor: "#FFFFFF",
      transition: "250ms ease",
      cssSnippet: ".cb-cta { background: #465049; color: #FFFFFF; border-radius: 9999px; transition: background-color 250ms ease; }\n.cb-cta:hover { background: #343D37; }"
    },
    {
      targetZh: "浅底轮廓次级按钮",
      targetEn: "Outlined Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#465049",
      restColor: "#465049",
      hoverBg: "#C2D4A1",
      hoverBorder: "#465049",
      hoverColor: "#222222",
      transition: "250ms ease",
      cssSnippet: ".cb-btn-sec { background: #FFFFFF; border: 2px solid #465049; color: #465049; border-radius: 9999px; transition: all 250ms ease; }\n.cb-btn-sec:hover { background: #C2D4A1; color: #222222; }"
    }
  ]
};
