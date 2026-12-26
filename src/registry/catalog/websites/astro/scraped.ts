import type { CatalogScrapedData } from "@/core/design-md";

export const astroScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://astro.build/",
      desktopImg: "/catalog/astro/pages/home-desktop.jpg",
      mobileImg: "/catalog/astro/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮顶部导航栏",
          nameEn: "Transparent Floating Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px，无背景底色直融深蓝紫极光首屏，左侧白色 Astro 火箭字标，中间五项文档与社区入口，右侧 GitHub / Discord 图标。",
          noteEn: "80px transparent navbar over the aurora canvas with the white Astro wordmark, 5 navigation links, and community icon triggers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.89 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "星云极光首屏与客户标志墙",
          nameEn: "Cosmic Aurora Hero & Logo Cloud",
          layoutZh: "居中叠层",
          layoutEn: "Centered Hero",
          noteZh: "48px Obviously 粗体主标题居中浮于蓝紫径向星云网格之上，配纯白胶囊主按钮、CLI 复制命令块与双排单色企业标志墙。",
          noteEn: "Centered 48px bold Obviously headline over a deep violet-blue aurora grid with a white pill CTA, CLI snippet, and monochrome logo strip.",
          bounds: {
            desktop: { topPct: 0.89, heightPct: 10.14 },
            mobile: { topPct: 0.64, heightPct: 6.45 }
          }
        },
        {
          index: "03",
          nameZh: "框架宣言与群岛性能对比条",
          nameEn: "Framework Intro & Islands Chart",
          layoutZh: "图文加条图",
          layoutEn: "Copy + Bar Chart",
          noteZh: "左侧轻量 Obviously 副标题阐述内容优先理念，下方以荧光青绿（#4AF2C8）91% 领先进度条直观对比核心 Web 指标表现。",
          noteEn: "Editorial positioning statement paired with the Astro Islands section highlighting a 91% #4AF2C8 mint-teal Core Web Vitals bar chart.",
          bounds: {
            desktop: { topPct: 11.03, heightPct: 14.46 },
            mobile: { topPct: 7.09, heightPct: 12.66 }
          }
        },
        {
          index: "04",
          nameZh: "多框架无锁定演示与功能格",
          nameEn: "Zero Lock-in & Feature Bento",
          layoutZh: "切签加双列",
          layoutEn: "Tabs + 2-Col",
          noteZh: "上方展示 React / Preact / Svelte / Vue / Solid 图标切换与深灰代码框，下方以 1px 细线暗卡双列排布内容集合与图片优化等核心能力。",
          noteEn: "Interactive UI framework switcher and code preview flowing into a 2-column dark hairline bento grid for collections, images, and zero-JS defaults.",
          bounds: {
            desktop: { topPct: 25.49, heightPct: 29.01 },
            mobile: { topPct: 19.75, heightPct: 34.25 }
          }
        },
        {
          index: "05",
          nameZh: "官方主题画廊与合作机构条",
          nameEn: "Themes Showcase & Partners Strip",
          layoutZh: "三列加徽标",
          layoutEn: "3-Col + Strip",
          noteZh: "6 张高清深浅主题预览卡组成三列画廊，底部承接白底企业级支持伙伴徽标条形成明暗节奏反差。",
          noteEn: "3-column theme showcase grid followed by a crisp horizontal partner support logo strip.",
          bounds: {
            desktop: { topPct: 54.5, heightPct: 17.0 },
            mobile: { topPct: 54.0, heightPct: 19.5 }
          }
        },
        {
          index: "06",
          nameZh: "青蓝渐变转化卡与赞助商墙",
          nameEn: "Teal Gradient CTA & Sponsors",
          layoutZh: "通栏卡加墙",
          layoutEn: "Banner + Logos",
          noteZh: "以蓝青对角渐变卡片承载 Start building 终极行动号召，下方网格化排布 Netlify、Cloudflare、Mux 等开源赞助商标志。",
          noteEn: "Teal-to-cobalt gradient CTA card anchored above a multi-tier open-source sponsor logo grid.",
          bounds: {
            desktop: { topPct: 71.5, heightPct: 21.5 },
            mobile: { topPct: 73.5, heightPct: 18.0 }
          }
        },
        {
          index: "07",
          nameZh: "四栏深空站点地图页脚",
          nameEn: "4-Column Dark Sitemap Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "20% 透明灰细顶线分隔 Resources / Community / Links / Legal 四列纯文字导航，底部附 MIT 开源版权与社交图标。",
          noteEn: "Hairline-bordered 4-column sitemap footer with muted link columns and monochrome social icons.",
          bounds: {
            desktop: { topPct: 93.0, heightPct: 7.0 },
            mobile: { topPct: 91.5, heightPct: 8.5 }
          }
        }
      ]
    },
    {
      id: "integrations",
      titleZh: "生态集成",
      titleEn: "Integrations",
      path: "/integrations",
      url: "https://astro.build/integrations",
      desktopImg: "/catalog/astro/pages/integrations-desktop.webp",
      mobileImg: "/catalog/astro/pages/integrations-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局透明顶部导航栏",
          nameEn: "Global Transparent Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px，沿用全站统一深空透明顶栏与主频道入口。",
          noteEn: "80px global header consistent across marketing and ecosystem routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.44 },
            mobile: { topPct: 0, heightPct: 1.06 }
          }
        },
        {
          index: "02",
          nameZh: "集成市场标题与极光横幅",
          nameEn: "Integrations Hero Banner",
          layoutZh: "单栏左对齐",
          layoutEn: "Left Hero",
          noteZh: "简洁大号 Obviously 标题配合深蓝微光背景，引导开发者按类别探索插件与适配器。",
          noteEn: "Bold Obviously page headline over subtle cosmic gradient introducing the integration directory.",
          bounds: {
            desktop: { topPct: 2.44, heightPct: 13.06 },
            mobile: { topPct: 1.06, heightPct: 3.74 }
          }
        },
        {
          index: "03",
          nameZh: "左侧筛选栏与三列插件卡网",
          nameEn: "Filter Rail & 3-Col Plugin Grid",
          layoutZh: "左筛右三列",
          layoutEn: "Sidebar + 3-Col",
          noteZh: "桌面端左列放置搜索框与分类复选器，右侧以 #23262D 细线卡片三列展示官方与社区插件及下载量；移动端折叠为顶部筛选加单列栈。",
          noteEn: "Left search and category filter rail paired with a 3-column hairline plugin card grid and pagination; collapses to top filter + single column on mobile.",
          bounds: {
            desktop: { topPct: 15.5, heightPct: 70.5 },
            mobile: { topPct: 4.8, heightPct: 83.7 }
          }
        },
        {
          index: "04",
          nameZh: "四栏深空站点地图页脚",
          nameEn: "4-Column Dark Sitemap Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "与首页完全一致的四栏深空目录与开源许可证声明。",
          noteEn: "Consistent 4-column cosmic sitemap footer and community links.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 88.5, heightPct: 11.5 }
          }
        }
      ]
    },
    {
      id: "blog",
      titleZh: "官方博客",
      titleEn: "Blog",
      path: "/blog/",
      url: "https://astro.build/blog/",
      desktopImg: "/catalog/astro/pages/blog-desktop.webp",
      mobileImg: "/catalog/astro/pages/blog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局透明顶部导航栏",
          nameEn: "Global Transparent Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px，保持统一的透明顶栏定位与社区外链入口。",
          noteEn: "80px transparent global header anchoring the editorial blog route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.06 },
            mobile: { topPct: 0, heightPct: 1.13 }
          }
        },
        {
          index: "02",
          nameZh: "博客主标题与精选文章条",
          nameEn: "Blog Masthead & Popular Posts",
          layoutZh: "居中加横排",
          layoutEn: "Title + Strip",
          noteZh: "居中展示 Welcome, world 编辑标题，下方附精选文章快速入口与日期索引。",
          noteEn: "Centered editorial masthead above featured popular posts strip.",
          bounds: {
            desktop: { topPct: 1.06, heightPct: 4.94 },
            mobile: { topPct: 1.13, heightPct: 9.37 }
          }
        },
        {
          index: "03",
          nameZh: "版本发布大图卡片时间流",
          nameEn: "Release Cover Card Stream",
          layoutZh: "单列大图流",
          layoutEn: "Single-Col Feed",
          noteZh: "采用高饱和紫粉、靛蓝与琥珀金大数字版本号封面图串联 Astro 7.x 发布日志与月度汇总，每张卡配发布日期与精简摘要。",
          noteEn: "Vertical stream of bold typographic release covers (7.5, 7.4, 7.3, 0.42, 7.2, 7.1) paired with dates and concise release excerpts.",
          bounds: {
            desktop: { topPct: 6.0, heightPct: 84.5 },
            mobile: { topPct: 10.5, heightPct: 65.5 }
          }
        },
        {
          index: "04",
          nameZh: "翻页条与订阅转化页脚",
          nameEn: "Pagination, Newsletter & Footer",
          layoutZh: "订阅加四列",
          layoutEn: "CTA + 4-Col",
          noteZh: "底部分页切换承接深紫渐变订阅区与四栏站点地图页脚。",
          noteEn: "Pagination controls leading into the gradient newsletter signup and 4-column footer.",
          bounds: {
            desktop: { topPct: 90.5, heightPct: 9.5 },
            mobile: { topPct: 76.0, heightPct: 24.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "astro-sec-01",
      index: "01",
      nameZh: "透明悬浮顶部导航栏",
      nameEn: "Transparent Floating Header",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/astro/sections/01-header.webp",
      noteZh: "实测高 80px、零边框透明顶栏，白色 Astro 火箭标志与五项主导航在深蓝紫星云底上保持极高辨识度。",
      noteEn: "Measured 80px borderless transparent header placing the white Astro rocket mark and 5 nav links over the cosmic aurora."
    },
    {
      id: "astro-sec-02",
      index: "02",
      nameZh: "星云极光首屏与徽标墙",
      nameEn: "Cosmic Aurora Hero & Logos",
      selector: "<section>",
      bbox: "1440 × 840px (y: 80px)",
      img: "/catalog/astro/sections/02-section.webp",
      noteZh: "48px Obviously 粗体主标题配 42px 高纯白全圆角胶囊主按钮、npm create astro@latest 复制条与双排单色大厂标志。",
      noteEn: "48px bold Obviously hero headline with 42px white pill CTA, CLI snippet, and two-row monochrome customer logo wall."
    },
    {
      id: "astro-sec-03",
      index: "03",
      nameZh: "内容驱动架构宣言区块",
      nameEn: "Content-Driven Manifesto Band",
      selector: "<section>",
      bbox: "1440 × 542px (y: 988px)",
      img: "/catalog/astro/sections/03-section.webp",
      noteZh: "36px 细字重 Obviously 宣言大字配下方暗色透视网格线，自然过渡至技术深度区。",
      noteEn: "36px light-weight Obviously architectural statement grounded by a subtle dark perspective grid."
    },
    {
      id: "astro-sec-04",
      index: "04",
      nameZh: "群岛架构性能对比条形图",
      nameEn: "Astro Islands Benchmark Chart",
      selector: "<section>",
      bbox: "1440 × 754px (y: 1530px)",
      img: "/catalog/astro/sections/04-section.webp",
      noteZh: "采用荧光青绿（#4AF2C8）高亮 91% 领先条，其余框架压暗至深灰蓝以突出实测性能差距。",
      noteEn: "Highlights Astro's 91% Core Web Vitals bar in #4AF2C8 mint-teal against muted dark-slate comparator bars."
    },
    {
      id: "astro-sec-05",
      index: "05",
      nameZh: "多前端框架无锁定代码舞台",
      nameEn: "Zero Lock-in Interactive Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2284px)",
      img: "/catalog/astro/sections/05-section.webp",
      noteZh: "顶部圆形单色框架切签联动下方深灰代码窗与右侧预览卡，用 1px 20% 透明灰线界定层次。",
      noteEn: "Circular framework icon toggles above a dark syntax-highlighted code pane and live output card framed by 20% muted hairlines."
    },
    {
      id: "astro-sec-06",
      index: "06",
      nameZh: "核心特性矩阵章节导语",
      nameEn: "Fully Featured Section Header",
      selector: "<section>",
      bbox: "1440 × 156px (y: 3215px)",
      img: "/catalog/astro/sections/06-section.webp",
      noteZh: "左对齐高对比标题配 #BFC1C9 银灰导语，引出下方双列细线功能矩阵。",
      noteEn: "Left-aligned section heading with #BFC1C9 silver-gray lead copy introducing the 2-column feature bento grid."
    }
  ],
  measuredColors: [
    {
      roleZh: "主表面深海蓝黑",
      roleEn: "Primary Dark Surface",
      cssVar: "--brand-surface",
      hex: "#0C0F19",
      share: "65%"
    },
    {
      roleZh: "全局深空画布底",
      roleEn: "Deep Space Canvas",
      cssVar: "--brand-canvas",
      hex: "#060913",
      share: "14%"
    },
    {
      roleZh: "暗紫星云区块底",
      roleEn: "Cosmic Violet Ground",
      cssVar: "--brand-cosmic",
      hex: "#07040F",
      share: "11%"
    },
    {
      roleZh: "卡片微亮浮层灰",
      roleEn: "Elevated Card Surface",
      cssVar: "--brand-elevated",
      hex: "#17191E",
      share: "4%"
    },
    {
      roleZh: "1px 细框边框灰",
      roleEn: "Card Hairline Border",
      cssVar: "--brand-border",
      hex: "#23262D",
      share: "2%"
    },
    {
      roleZh: "主标题冰白文字",
      roleEn: "Primary Ice White Ink",
      cssVar: "--brand-ink",
      hex: "#F2F6FA",
      share: "2%"
    },
    {
      roleZh: "正文说明冷银灰",
      roleEn: "Secondary Silver Copy",
      cssVar: "--brand-muted",
      hex: "#BFC1C9",
      share: "1.5%"
    },
    {
      roleZh: "群岛荧光青绿点缀",
      roleEn: "Islands Mint Accent",
      cssVar: "--brand-accent",
      hex: "#4AF2C8",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Obviously",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "700",
      lineHeight: "52.8px (1.10)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.1; color: #F2F6FA;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Obviously",
      freeAlternative: "Space Grotesk",
      size: "36px",
      weight: "300",
      lineHeight: "40px (1.11)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 36px; font-weight: 300; line-height: 1.11; color: #F2F6FA;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "300",
      lineHeight: "27px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 300; line-height: 1.5; color: #BFC1C9;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "MDIO",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.33; color: #BFC1C9;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏纯白全圆角胶囊按钮",
      targetEn: "Hero White Pill CTA",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 42px · padding: 0 20px",
      cssSnippet:
        "height: 42px; padding: 0 20px; border-radius: 9999px; background: #F2F6FA; color: #060913; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "特性矩阵与集成插件暗卡",
      targetEn: "Feature & Integration Card",
      radius: "12px",
      border: "1px solid rgba(133, 139, 152, 0.2)",
      shadow: "none",
      extra: "background: #17191E",
      cssSnippet:
        "background: #17191E; border: 1px solid rgba(133, 139, 152, 0.2); border-radius: 12px;"
    },
    {
      targetZh: "透明悬浮顶部导航栏",
      targetEn: "Transparent Floating Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 80px · background: transparent",
      cssSnippet: "height: 80px; background: transparent; border-bottom: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白实心胶囊主按钮（Get Started）",
      targetEn: "Primary White Pill CTA",
      restBg: "#F2F6FA",
      restBorder: "#F2F6FA",
      restColor: "#060913",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#060913",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".astro-pill-cta { background: #F2F6FA; color: #060913; border-radius: 9999px; transition: background-color 200ms cubic-bezier(0.4, 0, 0.2, 1); }\n.astro-pill-cta:hover { background: #FFFFFF; }"
    },
    {
      targetZh: "生态集成与特性暗色细线卡片",
      targetEn: "Integration Hairline Card",
      restBg: "#17191E",
      restBorder: "#23262D",
      restColor: "#F2F6FA",
      hoverBg: "#1E222B",
      hoverBorder: "#4AF2C8",
      hoverColor: "#FFFFFF",
      transition: "200ms ease-out",
      cssSnippet:
        ".astro-card { background: #17191E; border: 1px solid #23262D; border-radius: 12px; transition: border-color 200ms ease-out, background-color 200ms ease-out; }\n.astro-card:hover { background: #1E222B; border-color: #4AF2C8; }"
    }
  ]
};
