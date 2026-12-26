import type { CatalogScrapedData } from "@/core/design-md";

export const everyToScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://every.to/",
      desktopImg: "/catalog/every-to/pages/home-desktop.jpg",
      mobileImg: "/catalog/every-to/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "促销通告条与黑底顶栏",
          nameEn: "Promo Banner & Top Header",
          layoutZh: "双层通告栏",
          layoutEn: "Banner + Nav",
          noteZh: "实测总高 136px，冰蓝节日促销通告条配深黑行动钮，下方纯黑实用顶栏左置汉堡/搜索、右置 Sign in 与冰蓝 Subscribe。",
          noteEn: "Measured 136px two-tier bar combining sky-blue holiday banner with black utility header and ice-blue Subscribe CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.64 },
            mobile: { topPct: 0, heightPct: 1.05 }
          }
        },
        {
          index: "02",
          nameZh: "报头大字与三栏头版导读",
          nameEn: "Masthead & 3-Col Front Page",
          layoutZh: "报头三栏版",
          layoutEn: "3-Col Broadsheet",
          noteZh: "居中巨幅 EVERY 雕版衬线报头下启经典报刊三栏：中栏大幅明黄铜版人物头图，左双图文、右四条最新专栏。",
          noteEn: "Centered ornate EVERY masthead introducing a classic 3-column broadsheet with centerpiece woodcut art and flanking essay rails.",
          bounds: {
            desktop: { topPct: 1.64, heightPct: 10.9 },
            mobile: { topPct: 1.05, heightPct: 17.4 }
          }
        },
        {
          index: "03",
          nameZh: "自研 AI 应用矩阵 Built by Every",
          nameEn: "Built by Every App Trio",
          layoutZh: "三列应用卡",
          layoutEn: "3-Col Product Grid",
          noteZh: "深灰暗卡三列陈列 Every Agent、Monologue 与 Compound Engineering 三款自研产品及反白胶囊 Try it 按钮。",
          noteEn: "Three dark showcase cards highlighting Every Agent, Monologue, and Compound Engineering with crisp white pill Try it buttons.",
          bounds: {
            desktop: { topPct: 12.54, heightPct: 7.03 },
            mobile: { topPct: 18.45, heightPct: 11.74 }
          }
        },
        {
          index: "04",
          nameZh: "前沿模型测评与邮票理念横幅",
          nameEn: "Dispatches & Stamp Banner",
          layoutZh: "四列接邮票",
          layoutEn: "4-Col + Stamp Band",
          noteZh: "四列高饱和复古插画模型深度测评衔接深灰锯齿邮票宣言带（Ideas / Apps / Training），移动端两段自动对调顺序。",
          noteEn: "Four-column editorial model reviews paired with the tactile postage-stamp manifesto band (Ideas, Apps, Training).",
          bounds: {
            desktop: { topPct: 19.57, heightPct: 18.09 },
            mobile: { topPct: 30.19, heightPct: 11.39 }
          }
        },
        {
          index: "05",
          nameZh: "多专题专栏、作者与播客长流",
          nameEn: "Topic Columns, Authors & Podcast",
          layoutZh: "多栏报刊流",
          layoutEn: "Editorial Channels",
          noteZh: "以 1px 炭灰横线依次分段：实践指南、编程未来、写作法则、专栏作家、播客节目及企业咨询白底反色横幅。",
          noteEn: "Hairline-separated 4-column editorial shelves for AI workflows, programming, writing, columnists, podcast, and consulting CTA.",
          bounds: {
            desktop: { topPct: 37.66, heightPct: 53.59 },
            mobile: { topPct: 41.58, heightPct: 47.74 }
          }
        },
        {
          index: "06",
          nameZh: "纯黑订阅表单与品牌页脚",
          nameEn: "Dark Newsletter & Footer",
          layoutZh: "订阅双栏脚",
          layoutEn: "Newsletter Footer",
          noteZh: "左侧“What Comes Next”斜体衬线与冰蓝订阅框，右侧两列精炼站点与社交导航，延续高辨识度报刊收尾。",
          noteEn: "Left italic serif newsletter signup with ice-blue Subscribe button beside 2 compact directory columns.",
          bounds: {
            desktop: { topPct: 91.25, heightPct: 8.75 },
            mobile: { topPct: 89.32, heightPct: 10.68 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "实践指南",
      titleEn: "Guides",
      path: "/guides",
      url: "https://every.to/guides",
      desktopImg: "/catalog/every-to/pages/docs-desktop.webp",
      mobileImg: "/catalog/every-to/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "报头与极简顶栏",
          nameEn: "Masthead & Top Header",
          layoutZh: "报头单行栏",
          layoutEn: "Masthead Bar",
          noteZh: "实测高度 110px，纯黑顶栏居中置 EVERY 报头，右配登录与冰蓝订阅钮。",
          noteEn: "Measured 110px pitch-black bar centering the EVERY masthead beside Sign in and Subscribe.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.76 },
            mobile: { topPct: 0, heightPct: 2.57 }
          }
        },
        {
          index: "02",
          nameZh: "指南邮票首图与排序标签",
          nameEn: "Guides Stamp Hero & Tabs",
          layoutZh: "邮票页头区",
          layoutEn: "Stamp Masthead",
          noteZh: "居中大号“G”邮票插画配“Guides”衬线标题及 Popular / Newest / Oldest 三态筛选条。",
          noteEn: "Centered letter-G postage stamp artwork framing the Guides heading and Popular/Newest/Oldest sort tabs.",
          bounds: {
            desktop: { topPct: 2.76, heightPct: 14.22 },
            mobile: { topPct: 2.57, heightPct: 9.41 }
          }
        },
        {
          index: "03",
          nameZh: "四列版画封面深度指南网",
          nameEn: "4-Col Illustrated Guide Grid",
          layoutZh: "四列版画网",
          layoutEn: "4-Col Guide Grid",
          noteZh: "四列整齐排布 15 篇原创雕版/拼贴插画深度指南，配 Signifier 衬线标题、导语与作者头像。",
          noteEn: "Four-column catalog of 15 illustrated AI practitioner guides with Signifier serif titles and author bylines.",
          bounds: {
            desktop: { topPct: 16.98, heightPct: 64.8 },
            mobile: { topPct: 11.98, heightPct: 54.32 }
          }
        },
        {
          index: "04",
          nameZh: "订阅表单与双列页脚",
          nameEn: "Newsletter & 2-Col Footer",
          layoutZh: "订阅双栏脚",
          layoutEn: "Newsletter Footer",
          noteZh: "全站统一的纯黑订阅表单与双列链接页脚。",
          noteEn: "Consistent dark editorial newsletter form and 2-column footer.",
          bounds: {
            desktop: { topPct: 81.78, heightPct: 18.22 },
            mobile: { topPct: 66.3, heightPct: 33.7 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://every.to/login",
      desktopImg: "/catalog/every-to/pages/login-desktop.webp",
      mobileImg: "/catalog/every-to/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "居中极简纯黑登录舞台",
          nameEn: "Centered Obsidian Login Card",
          layoutZh: "居中单列屏",
          layoutEn: "Centered Auth",
          noteZh: "纯黑无干扰全屏画布居中排布 Sign in to EVERY 衬线标、Google/Apple 单点登录、邮箱输入框、冰蓝主钮与 Passkey 入口。",
          noteEn: "Distraction-free pure-black auth screen centering social OAuth, email input, ice-blue Sign in CTA, and passkey login.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "every-to-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 136px (y: 0px)",
      img: "/catalog/every-to/sections/01-header.webp",
      nameZh: "冰蓝促销通告条与暗黑顶栏",
      nameEn: "Ice-Blue Promo & Utility Header",
      noteZh: "实测高度 136px，冰蓝节日优惠横幅与纯黑导航条配齐汉堡、检索、登录与冰蓝 Subscribe 按钮。",
      noteEn: "Measured 136px promo banner stacked above the pure-black utility header and ice-blue Subscribe button."
    },
    {
      id: "every-to-sec-02",
      index: "02",
      selector: "<div>",
      bbox: "1440 × 751px (y: 288px)",
      img: "/catalog/every-to/sections/02-div.webp",
      nameZh: "三栏报刊头版与明黄雕版主图",
      nameEn: "3-Col Broadsheet Front Page",
      noteZh: "细竖线划分三栏经典报刊结构，中栏巨幅明黄铜版人像配大号 Signifier 衬线标题，左右辅以精编栏目。",
      noteEn: "Classic hairline-ruled 3-column front page spotlighting yellow woodcut portraiture and crisp Signifier serif headlines."
    },
    {
      id: "every-to-sec-03",
      index: "03",
      selector: "<div>",
      bbox: "1440 × 582px (y: 1039px)",
      img: "/catalog/every-to/sections/03-div.webp",
      nameZh: "三列自研 AI 产品矩阵卡",
      nameEn: "Built by Every 3-Col App Cards",
      noteZh: "深炭黑、深松青与藏蓝三张氛围卡呈现旗下三款 AI 工具，统一配左对齐纯白圆角 Try it 胶囊。",
      noteEn: "Three distinct dark-tinted cards (charcoal, forest, indigo) framing Every's AI apps with white pill Try it buttons."
    },
    {
      id: "every-to-sec-04",
      index: "04",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1621px)",
      img: "/catalog/every-to/sections/04-div.webp",
      nameZh: "四列前沿模型评测画报带",
      nameEn: "4-Col AI Dispatches Shelf",
      noteZh: "四列高反差复古插画封面配优雅斜体花饰衬线标题与克制三行导语。",
      noteEn: "Four-column model review strip pairing rich retro-surreal cover art with swash-accented serif titles."
    },
    {
      id: "every-to-sec-05",
      index: "05",
      selector: "<div>",
      bbox: "1440 × 607px (y: 2513px)",
      img: "/catalog/every-to/sections/05-div.webp",
      nameZh: "三枚锯齿邮票核心价值横幅",
      nameEn: "3-Stamp Brand Manifesto Band",
      noteZh: "炭灰画布中央叠加草绿、湖蓝、朱红三枚手绘邮票图形，具象化 Ideas / Apps / Training 三位一体定位。",
      noteEn: "Charcoal centerpiece displaying green, teal, and vermilion postage-stamp emblems for Ideas, Apps, and Training."
    },
    {
      id: "every-to-sec-06",
      index: "06",
      selector: "<div>",
      bbox: "1440 × 840px (y: 3120px)",
      img: "/catalog/every-to/sections/06-div.webp",
      nameZh: "实践专题四列文章长廊",
      nameEn: "Putting AI to Work 4-Col Grid",
      noteZh: "1px 顶部细线分割专题，四列复古雕版方图配统一左对齐衬线标题与作者行。",
      noteEn: "Hairline-topped 4-column editorial row combining woodcut illustrations with disciplined serif typography."
    }
  ],
  measuredColors: [
    { roleZh: "纯黑报刊主画布", roleEn: "Pure Black Broadsheet", cssVar: "--brand-canvas", hex: "#000000", share: "45.1%" },
    { roleZh: "极深炭黑底面", roleEn: "Deep Obsidian Base", cssVar: "--brand-obsidian", hex: "#020202", share: "25.9%" },
    { roleZh: "暗炭灰卡片表面", roleEn: "Dark Charcoal Surface", cssVar: "--brand-surface", hex: "#1A1A1A", share: "13.7%" },
    { roleZh: "石墨灰浮层容器", roleEn: "Graphite Elevated Card", cssVar: "--brand-elevated", hex: "#262626", share: "5.5%" },
    { roleZh: "冰天蓝主行动钮", roleEn: "Ice Cyan Subscribe CTA", cssVar: "--brand-accent", hex: "#C0F0FB", share: "3.8%" },
    { roleZh: "纯白高对比主字", roleEn: "Pure White Editorial Ink", cssVar: "--brand-ink", hex: "#FFFFFF", share: "6.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Signifier",
      freeAlternative: "Newsreader",
      size: "44px",
      weight: "400",
      lineHeight: "48px (1.09)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 44px; font-weight: 400; line-height: 1.09; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Switzer",
      freeAlternative: "Inter",
      size: "18px",
      weight: "500",
      lineHeight: "27px (1.50)",
      tracking: "0.04em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 18px; font-weight: 500; line-height: 1.5; letter-spacing: 0.04em; text-transform: uppercase; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Signifier",
      freeAlternative: "Newsreader",
      size: "24px",
      weight: "400",
      lineHeight: "29px (1.21)",
      tracking: "normal",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 24px; font-weight: 400; line-height: 1.21; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Switzer",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "22px (1.47)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 15px; font-weight: 400; line-height: 1.47; color: #D6D3D1;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "冰天蓝黑字订阅主钮（Subscribe）",
      targetEn: "Ice-Cyan Black-Ink Subscribe CTA",
      radius: "6px",
      border: "0px solid transparent",
      shadow: "none",
      extra: "height: 44px · padding: 0 16px · bg: #C0F0FB · ink: #000000",
      cssSnippet: "height: 44px; padding: 0 16px; border-radius: 6px; background: #C0F0FB; color: #000000; font-weight: 500;"
    },
    {
      targetZh: "自研应用卡纯白胶囊钮（Try it）",
      targetEn: "Product Card White Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · padding: 0 14px · bg: #FFFFFF · ink: #000000",
      cssSnippet: "height: 32px; padding: 0 14px; border-radius: 9999px; background: #FFFFFF; color: #000000; font-weight: 600;"
    },
    {
      targetZh: "报刊多栏 1px 炭灰结构分割线",
      targetEn: "Broadsheet 1px Charcoal Divider",
      radius: "0px",
      border: "1px solid #3C3C3C",
      shadow: "none",
      extra: "zero drop shadow · crisp newspaper rules",
      cssSnippet: "border-top: 1px solid #3C3C3C; border-radius: 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "冰天蓝订阅主按钮",
      targetEn: "Ice-Cyan Subscribe CTA",
      restBg: "#C0F0FB",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#D8F6FD",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "180ms ease",
      cssSnippet: ".every-sub-btn { background: #C0F0FB; color: #000000; border-radius: 6px; transition: background-color 180ms ease; }\n.every-sub-btn:hover { background: #D8F6FD; }"
    },
    {
      targetZh: "暗底专栏标题链接",
      targetEn: "Dark Editorial Headline",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#C0F0FB",
      transition: "160ms ease",
      cssSnippet: ".every-headline { color: #FFFFFF; transition: color 160ms ease; }\n.every-headline:hover { color: #C0F0FB; }"
    }
  ]
};
