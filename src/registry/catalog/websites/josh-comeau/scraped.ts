import type { CatalogScrapedData } from "@/core/design-md";

export const joshComeauScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.joshwcomeau.com/",
      desktopImg: "/catalog/josh-comeau/pages/home-desktop.webp",
      mobileImg: "/catalog/josh-comeau/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "晴空蓝极简顶栏",
          nameEn: "Sky-Blue Top Header",
          layoutZh: "三段晴空栏",
          layoutEn: "Sky-Blue Header",
          noteZh: "实测高度 72px，柔晴空蓝（#A0D4EE）上左置钴蓝手绘 W 字标与四项主导航，右侧配置极简站内搜索图标。",
          noteEn: "Measured 72px sky-blue (#A0D4EE) bar pairing the cobalt handwritten W wordmark, 4 nav items, and minimal search icon.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.75 },
            mobile: { topPct: 0, heightPct: 1.18 }
          }
        },
        {
          index: "02",
          nameZh: "云浪弧线与彩虹点阵首屏",
          nameEn: "Cloud Wave & Dot-Arc Hero",
          layoutZh: "云浪弧线头",
          layoutEn: "Cloud Wave Hero",
          noteZh: "多层乳白柔云波浪将晴空蓝平滑过渡至纯白画布，右侧以蓝紫粉渐层点阵虹弧营造亲和鲜活的视觉焦点。",
          noteEn: "Layered white cloud waves transitioning sky blue to pure white, crowned by a vibrant blue-to-magenta dot-matrix arc.",
          bounds: {
            desktop: { topPct: 1.75, heightPct: 12.25 },
            mobile: { topPct: 1.18, heightPct: 6.32 }
          }
        },
        {
          index: "03",
          nameZh: "双栏教程流与专题侧栏",
          nameEn: "2-Col Tutorials & Sidebar",
          layoutZh: "左文右导览",
          layoutEn: "Feed + Sticky Rail",
          noteZh: "洋红全大写眉标（#E60067）统领左栏深度前端教程摘录流与右栏浅蓝分类芯片、热门文章箭头榜。",
          noteEn: "Magenta uppercase eyebrows (#E60067) heading a left tutorial essay feed alongside category pills and popular links.",
          bounds: {
            desktop: { topPct: 14, heightPct: 71 },
            mobile: { topPct: 7.5, heightPct: 81.5 }
          }
        },
        {
          index: "04",
          nameZh: "云浪订阅框与晴空页脚",
          nameEn: "Cloud Wave Newsletter Footer",
          layoutZh: "云浪三列脚",
          layoutEn: "Wave Footer",
          noteZh: "反向云浪重新铺展晴空蓝底，左置电子报输入框与黑色箭头钮，右列分类、交互课程与常规三栏导航。",
          noteEn: "Inverted cloud wave returning to sky blue with an inline newsletter box beside 3 clean category and course columns.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 89, heightPct: 11 }
          }
        }
      ]
    },
    {
      id: "about-josh",
      titleZh: "作者介绍",
      titleEn: "About Josh",
      path: "/about-josh/",
      url: "https://www.joshwcomeau.com/about-josh/",
      desktopImg: "/catalog/josh-comeau/pages/about-josh-desktop.webp",
      mobileImg: "/catalog/josh-comeau/pages/about-josh-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗夜蓝顶栏导航",
          nameEn: "Dark Slate Top Header",
          layoutZh: "暗夜单行栏",
          layoutEn: "Dark Header",
          noteZh: "实测高度 72px，关于页切为深海夜蓝顶栏，保持统一导航与图标秩序。",
          noteEn: "Measured 72px dark-mode header variant introducing the personal biography route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.72 },
            mobile: { topPct: 0, heightPct: 1.33 }
          }
        },
        {
          index: "02",
          nameZh: "夜空波浪个人简介首屏",
          nameEn: "Dark Hero Biography Stage",
          layoutZh: "左文右人像",
          layoutEn: "Bio Split Hero",
          noteZh: "深蓝夜空下左排“Hi there! I'm Josh.”经历导语，右置站姿人像，底部以浅云浪切入趣味履历墙。",
          noteEn: "Deep navy stage pairing personal introduction copy with a cutout portrait flowing over white clouds.",
          bounds: {
            desktop: { topPct: 2.72, heightPct: 24.28 },
            mobile: { topPct: 1.33, heightPct: 19.67 }
          }
        },
        {
          index: "03",
          nameZh: "趣味互动信息便当墙",
          nameEn: "Playful Fact & Media Wall",
          layoutZh: "错落三栏卡",
          layoutEn: "Masonry Fact Cards",
          noteZh: "虚线与柔蓝卡片错落展示实时距离测算、发音试听、猫咪插画、键盘声效、开源包下载量与演讲记录。",
          noteEn: "Staggered light-blue cards presenting live distance counter, pronunciation audio, cat doodles, OSS stats, and courses.",
          bounds: {
            desktop: { topPct: 27, heightPct: 55 },
            mobile: { topPct: 21, heightPct: 68 }
          }
        },
        {
          index: "04",
          nameZh: "云浪订阅框与晴空页脚",
          nameEn: "Cloud Wave Newsletter Footer",
          layoutZh: "云浪三列脚",
          layoutEn: "Wave Footer",
          noteZh: "统一晴空蓝云浪订阅表单与三列全站目录页脚。",
          noteEn: "Signature sky-blue wave footer with newsletter signup and 3 directory columns.",
          bounds: {
            desktop: { topPct: 82, heightPct: 18 },
            mobile: { topPct: 89, heightPct: 11 }
          }
        }
      ]
    },
    {
      id: "blog",
      titleZh: "文章归档",
      titleEn: "Blog Archive",
      path: "/blog/",
      url: "https://www.joshwcomeau.com/blog/",
      desktopImg: "/catalog/josh-comeau/pages/blog-desktop.webp",
      mobileImg: "/catalog/josh-comeau/pages/blog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶栏导航",
          nameEn: "Clean White Top Header",
          layoutZh: "纯白单行栏",
          layoutEn: "Light Header",
          noteZh: "实测高度 72px，归档页采用干净白底顶栏，直达分类与全文搜索。",
          noteEn: "Measured 72px pure-white header leading directly into the archive index.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.97 },
            mobile: { topPct: 0, heightPct: 1.5 }
          }
        },
        {
          index: "02",
          nameZh: "归档标题与双列文章卡片墙",
          nameEn: "Archive & 2-Col Post Grid",
          layoutZh: "双列白底卡",
          layoutEn: "2-Col Post Cards",
          noteZh: "顶部左标分类名、右标篇数，下方在极浅灰蓝底面上双列陈列无图纯排版教程摘要卡片。",
          noteEn: "Category title and count above a clean 2-column grid of typographic tutorial summary cards on soft tint.",
          bounds: {
            desktop: { topPct: 2.97, heightPct: 75.06 },
            mobile: { topPct: 1.5, heightPct: 86.5 }
          }
        },
        {
          index: "03",
          nameZh: "云浪订阅框与晴空页脚",
          nameEn: "Cloud Wave Newsletter Footer",
          layoutZh: "云浪三列脚",
          layoutEn: "Wave Footer",
          noteZh: "晴空蓝云浪电子报订阅区与三列教程课程目录页脚。",
          noteEn: "Sky-blue wave newsletter bar and 3-column course/category sitemap footer.",
          bounds: {
            desktop: { topPct: 78.03, heightPct: 21.97 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "josh-comeau-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/josh-comeau/sections/01-header.webp",
      nameZh: "晴空蓝手绘标志顶栏",
      nameEn: "Sky-Blue Signature Header",
      noteZh: "实测高度 72px，晴空蓝底配钴蓝 Josh W Comeau 标、四项主链接与轻巧功能图标。",
      noteEn: "Measured 72px sky-blue header with cobalt wordmark, handwritten W mark, and compact links."
    },
    {
      id: "josh-comeau-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 660px (y: 72px)",
      img: "/catalog/josh-comeau/sections/02-hero-wave.webp",
      nameZh: "云浪点阵虹弧与首篇教程",
      nameEn: "Cloud Wave Arc & Lead Article",
      noteZh: "柔白云浪托起蓝粉渐层点阵弧线，下接洋红眉标首篇文章与右侧浅蓝分类标签云。",
      noteEn: "White cloud waves supporting the neon-accent dot arc above the magenta-eyebrowed lead essay and category chips."
    },
    {
      id: "josh-comeau-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 732px)",
      img: "/catalog/josh-comeau/sections/03-article-feed.webp",
      nameZh: "纯排版教程流与热门箭头榜",
      nameEn: "Editorial Feed & Popular Rail",
      noteZh: "零冗余边框的纯白宽栏排布前端深度长文摘要，右栏以利落箭头串联 10 篇经典交互指南。",
      noteEn: "Borderless pure-white editorial stream pairing crisp summaries with a right-hand arrow list of popular interactive guides."
    },
    {
      id: "josh-comeau-sec-04",
      index: "04",
      selector: "<footer>",
      bbox: "1440 × 662px (y: 3450px)",
      img: "/catalog/josh-comeau/sections/04-footer-wave.webp",
      nameZh: "云浪电子报与三列目录页脚",
      nameEn: "Cloud Wave Newsletter Footer",
      noteZh: "云浪切回晴空蓝（#A0D4EE），左嵌白底订阅输入框配深色发送钮，右展分类与交互课程导航。",
      noteEn: "Cloud divider back to #A0D4EE sky blue hosting a crisp newsletter form beside 3 category and course columns."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白阅读画布", roleEn: "Pure White Reading Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "78.6%" },
    { roleZh: "晴空蓝云浪主色", roleEn: "Pastel Sky Wave Blue", cssVar: "--brand-sky", hex: "#A0D4EE", share: "15.2%" },
    { roleZh: "浅天蓝标签芯片", roleEn: "Soft Sky Tag Surface", cssVar: "--brand-tag", hex: "#B1DFF6", share: "2.4%" },
    { roleZh: "炭墨黑正文主字", roleEn: "Charcoal Reading Ink", cssVar: "--brand-ink", hex: "#0A0C10", share: "1.8%" },
    { roleZh: "洋红眉标焦点色", roleEn: "Vivid Magenta Eyebrow", cssVar: "--brand-accent", hex: "#E60067", share: "1.1%" },
    { roleZh: "电光钴蓝品牌字", roleEn: "Electric Cobalt Brand", cssVar: "--brand-cobalt", hex: "#4242FA", share: "0.9%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Wotfard",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "700",
      lineHeight: "48px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 32px; font-weight: 700; line-height: 1.5; color: #0A0C10;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Wotfard",
      freeAlternative: "Plus Jakarta Sans",
      size: "16px",
      weight: "600",
      lineHeight: "24px (1.50)",
      tracking: "2px",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 16px; font-weight: 600; line-height: 1.5; letter-spacing: 2px; text-transform: uppercase; color: #E60067;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Wotfard",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #0A0C10;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Cartograph CF",
      freeAlternative: "JetBrains Mono",
      size: "15.9px",
      weight: "600",
      lineHeight: "23.9px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 15.9px; font-weight: 600; line-height: 1.5; color: #5A6072;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浅天蓝分类标签芯片（CSS / React）",
      targetEn: "Sky-Blue Category Tag Chip",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "padding: 4px 10px · bg: #B1DFF6 · ink: #294E60",
      cssSnippet: "padding: 4px 10px; border-radius: 8px; background: #B1DFF6; color: #294E60; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "云浪页脚订阅输入框",
      targetEn: "Wave Footer Email Input",
      radius: "8px",
      border: "none",
      shadow: "0 2px 8px rgba(41, 78, 96, 0.08)",
      extra: "height: 44px · bg: #FFFFFF",
      cssSnippet: "height: 44px; padding: 0 14px; border-radius: 8px; background: #FFFFFF; color: #0A0C10;"
    },
    {
      targetZh: "归档页双列教程白卡",
      targetEn: "Archive 2-Col Essay Card",
      radius: "12px",
      border: "1px solid #E5ECF2",
      shadow: "none",
      extra: "bg: #FFFFFF · generous internal padding",
      cssSnippet: "border-radius: 12px; background: #FFFFFF; border: 1px solid #E5ECF2; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "文章标题链接",
      targetEn: "Tutorial Headline Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#0A0C10",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#4242FA",
      transition: "150ms ease",
      cssSnippet: ".jc-article-title { color: #0A0C10; transition: color 150ms ease; }\n.jc-article-title:hover { color: #4242FA; }"
    },
    {
      targetZh: "浅蓝分类标签芯片",
      targetEn: "Sky Category Chip",
      restBg: "#B1DFF6",
      restBorder: "none",
      restColor: "#294E60",
      hoverBg: "#92CEF0",
      hoverBorder: "none",
      hoverColor: "#0A0C10",
      transition: "160ms ease",
      cssSnippet: ".jc-chip { background: #B1DFF6; color: #294E60; border-radius: 8px; transition: background-color 160ms ease; }\n.jc-chip:hover { background: #92CEF0; color: #0A0C10; }"
    }
  ]
};
