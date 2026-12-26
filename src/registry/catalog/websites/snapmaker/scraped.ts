import type { CatalogScrapedData } from "@/core/design-md";

export const snapmakerScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1272px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.snapmaker.com/",
      desktopImg: "/catalog/snapmaker/pages/home-desktop.webp",
      mobileImg: "/catalog/snapmaker/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "倒计时公告与暗调主导航",
          nameEn: "Announcement Bar & Dark Navbar",
          layoutZh: "公告加导航",
          layoutEn: "Strip + Navbar",
          noteZh: "顶部深色圣诞促销倒计时公告条下接透明暗调导航，左侧为 Snapmaker 字标，右侧置 #1863DC 蓝色胶囊 Store 按钮。",
          noteEn: "Dark holiday sale announcement strip above a crisp dark nav bar anchored by the Snapmaker wordmark and cobalt Store pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.9 },
            mobile: { topPct: 0, heightPct: 1.8 }
          }
        },
        {
          index: "02",
          nameZh: "全幅彩色浮雕作品首屏轮播",
          nameEn: "Full-Bleed Lithophane Hero",
          layoutZh: "左文右实拍",
          layoutEn: "Full-Bleed Hero",
          noteZh: "深炭暗场左置大号标题与黄色胶囊按钮，右侧高亮展示彩色浮雕打印画作实拍。",
          noteEn: "Moody studio hero pairing bold left-aligned display copy with vibrant multi-color lithophane prints.",
          bounds: {
            desktop: { topPct: 1.9, heightPct: 10.1 },
            mobile: { topPct: 1.8, heightPct: 8.2 }
          }
        },
        {
          index: "03",
          nameZh: "2×2 核心硬件生态矩阵",
          nameEn: "2x2 Hardware Bento Matrix",
          layoutZh: "双列圆角卡",
          layoutEn: "2x2 Bento Grid",
          noteZh: "纯白底面排布 3D 打印机、高性能耗材、模型平台与切片软件四张 #FAFAFA 圆角大卡。",
          noteEn: "Four balanced #FAFAFA rounded cards showcasing 3D printers, filaments, Snapmaker Space, and Orca/App software.",
          bounds: {
            desktop: { topPct: 12.0, heightPct: 19.2 },
            mobile: { topPct: 10.0, heightPct: 24.8 }
          }
        },
        {
          index: "04",
          nameZh: "应用场景四格与暗幕色彩章",
          nameEn: "Use-Case Grid & Dark Color Band",
          layoutZh: "四图加暗幕",
          layoutEn: "Grid + Dark Band",
          noteZh: "两行两列彩色场景卡直述家居、玩具、DIY 与时尚应用，紧接深黑 Make Something Colorful 过渡带。",
          noteEn: "Colorful 2x2 lifestyle grid highlighting Home, Toys, DIY, and Art followed by a dramatic pure-black transition band.",
          bounds: {
            desktop: { topPct: 31.2, heightPct: 24.3 },
            mobile: { topPct: 34.8, heightPct: 20.2 }
          }
        },
        {
          index: "05",
          nameZh: "达人实拍与科技媒体评测墙",
          nameEn: "Influencers & Press Reviews",
          layoutZh: "视频加三栏",
          layoutEn: "Video + Press",
          noteZh: "创客评测视频横排卡片下方衔接三列带红/蓝高对比评分数据的科技媒体赞誉卡。",
          noteEn: "Creator spotlight carousel stacked above three crisp press-quote cards carrying high-impact numerical scores.",
          bounds: {
            desktop: { topPct: 55.5, heightPct: 20.5 },
            mobile: { topPct: 55.0, heightPct: 19.5 }
          }
        },
        {
          index: "06",
          nameZh: "精选博客与服务保障图标条",
          nameEn: "Featured Blogs & Service Strip",
          layoutZh: "四栏加服务",
          layoutEn: "Blogs + Trust",
          noteZh: "四列教程文章缩略图配底部产品支持、官方维基、客服团队与灵感社区四项服务保障条。",
          noteEn: "Four-column tutorial strip paired with a clean service trust bar covering Support, Wiki, Contact, and Community.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 14.0 },
            mobile: { topPct: 74.5, heightPct: 13.5 }
          }
        },
        {
          index: "07",
          nameZh: "深黑订阅与多列品牌页脚",
          nameEn: "Dark Multi-Column Footer",
          layoutZh: "暗底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "整块 #111111 底板收束邮件订阅胶囊、五列站点导航、支付与社媒图标及版权说明。",
          noteEn: "Full-width #111111 footer uniting the newsletter pill form, five sitemap columns, badges, and legal line.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "snapmaker-sec-01",
      index: "01",
      nameZh: "深暗新品耗材轮播首屏",
      nameEn: "Dark Filament Hero Banner",
      selector: "<article>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/snapmaker/sections/01-article.webp",
      noteZh: "840px 暗场首屏聚焦多彩耗材卷轴与蓝色胶囊 Store 入口。",
      noteEn: "840px dark hero spotlighting filament spools beneath the cobalt Store pill navbar."
    },
    {
      id: "snapmaker-sec-02",
      index: "02",
      nameZh: "模型平台与软件双列 Bento 卡",
      nameEn: "Models & Software Bento Pair",
      selector: "<article>",
      bbox: "1440 × 658px (y: 1518px)",
      img: "/catalog/snapmaker/sections/02-article.webp",
      noteZh: "双列浅灰圆角卡片并置 U1 可打印模型生态与切片软件界面。",
      noteEn: "Twin tinted rounded cards pairing printable U1 model assets with multi-device software previews."
    },
    {
      id: "snapmaker-sec-03",
      index: "03",
      nameZh: "家居与玩具应用场景双卡",
      nameEn: "Home & Toys Use-Case Row",
      selector: "<article>",
      bbox: "1440 × 383px (y: 2176px)",
      img: "/catalog/snapmaker/sections/03-article.webp",
      noteZh: "两列满幅生活摄影直述 3D 打印实用器物与多彩潮玩。",
      noteEn: "Vibrant two-column lifestyle photography illustrating household tools and printed toys."
    },
    {
      id: "snapmaker-sec-04",
      index: "04",
      nameZh: "DIY 时尚场景与纯黑过渡带",
      nameEn: "DIY Grid & Black Transition",
      selector: "<article>",
      bbox: "1440 × 840px (y: 2559px)",
      img: "/catalog/snapmaker/sections/04-article.webp",
      noteZh: "下方纯黑横幅 Make Something Colorful 强力切换视觉情绪。",
      noteEn: "Secondary use-case tiles opening onto a stark pure-black headline transition band."
    },
    {
      id: "snapmaker-sec-05",
      index: "05",
      nameZh: "达人评测视频与媒体认可",
      nameEn: "Creator Spotlights & Press",
      selector: "<article>",
      bbox: "1440 × 840px (y: 3870px)",
      img: "/catalog/snapmaker/sections/05-article.webp",
      noteZh: "横向展示真实创客装机视频与 Tom's Hardware 等权威标志。",
      noteEn: "Social-proof showcase pairing real maker videos with tech publication wordmarks."
    },
    {
      id: "snapmaker-sec-06",
      index: "06",
      nameZh: "权威赞誉指标卡与精选博客",
      nameEn: "Press Metrics & Featured Blogs",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4867px)",
      img: "/catalog/snapmaker/sections/06-article.webp",
      noteZh: "红蓝高亮评测数据卡紧接四列教程图文卡片。",
      noteEn: "Crisp white review metric cards leading directly into a four-column editorial blog shelf."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "41.3%"
    },
    {
      roleZh: "深黑幕墙与首屏",
      roleEn: "Dark Hero & Band",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "22.5%"
    },
    {
      roleZh: "浅雾灰 Bento 卡底",
      roleEn: "Bento Card Surface",
      cssVar: "--brand-surface",
      hex: "#FAFAFA",
      share: "22.1%"
    },
    {
      roleZh: "深炭黑多列页脚",
      roleEn: "Charcoal Footer Ground",
      cssVar: "--brand-footer",
      hex: "#111111",
      share: "11.9%"
    },
    {
      roleZh: "钴蓝商店强调按钮",
      roleEn: "Cobalt Store Accent",
      cssVar: "--brand-accent",
      hex: "#1863DC",
      share: "0.9%"
    },
    {
      roleZh: "明黄促销辅助亮点",
      roleEn: "Solar Yellow Highlight",
      cssVar: "--brand-yellow",
      hex: "#FFCD00",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Roboto",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "700",
      lineHeight: "64px (1.14)",
      tracking: "-0.24px",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 56px; font-weight: 700; line-height: 1.14; letter-spacing: -0.24px; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "32px",
      weight: "700",
      lineHeight: "36px (1.13)",
      tracking: "-0.24px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.13; color: #1C1E20;'
    },
    {
      level: "Body & Meta",
      detectedFamily: "Roboto",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.57; color: #5C5C5C;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全圆角双生胶囊按钮（Shop All / Compare All）",
      targetEn: "Twin Pill Action Controls",
      radius: "9999px",
      border: "1px solid #1C1E20",
      shadow: "none",
      extra: "height: 36px · padding: 0 20px",
      cssSnippet: "height: 36px; padding: 0 20px; border-radius: 9999px; background: #1C1E20; color: #FFFFFF; font-size: 13px; font-weight: 600;"
    },
    {
      targetZh: "2×2 浅灰硬件 Bento 大卡",
      targetEn: "Rounded Hardware Bento Card",
      radius: "16px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FAFAFA · overflow: hidden",
      cssSnippet: "background: #FAFAFA; border: 1px solid #E5E7EB; border-radius: 16px; overflow: hidden;"
    },
    {
      targetZh: "顶部钴蓝胶囊 Store 按钮",
      targetEn: "Cobalt Header Store Pill",
      radius: "9999px",
      border: "0px none",
      shadow: "none",
      extra: "height: 34px · background: #1863DC",
      cssSnippet: "height: 34px; padding: 0 18px; border-radius: 9999px; background: #1863DC; color: #FFFFFF; font-size: 13px; font-weight: 600;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深墨黑主胶囊按钮",
      targetEn: "Primary Dark Pill CTA",
      restBg: "#1C1E20",
      restBorder: "#1C1E20",
      restColor: "#FFFFFF",
      hoverBg: "#1863DC",
      hoverBorder: "#1863DC",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".sm-btn { background: #1C1E20; color: #FFFFFF; border-radius: 9999px; transition: all 200ms ease; }\n.sm-btn:hover { background: #1863DC; }"
    },
    {
      targetZh: "次级浅灰线框胶囊按钮",
      targetEn: "Secondary Tinted Pill CTA",
      restBg: "#FFFFFF",
      restBorder: "#D1D5DB",
      restColor: "#1C1E20",
      hoverBg: "#F3F4F6",
      hoverBorder: "#1C1E20",
      hoverColor: "#111111",
      transition: "200ms ease",
      cssSnippet: ".sm-btn-sec { background: #FFFFFF; color: #1C1E20; border: 1px solid #D1D5DB; border-radius: 9999px; transition: all 200ms ease; }\n.sm-btn-sec:hover { background: #F3F4F6; border-color: #1C1E20; }"
    }
  ]
};
