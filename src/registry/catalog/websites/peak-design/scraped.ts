import type { CatalogScrapedData } from "@/core/design-md";

export const peakDesignScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.peakdesign.com/",
      desktopImg: "/catalog/peak-design/pages/home-desktop.webp",
      mobileImg: "/catalog/peak-design/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "黑底公告条与白底主导航栏",
          nameEn: "Announcement Strip & Main Navbar",
          layoutZh: "公告加导航",
          layoutEn: "Strip + Nav Bar",
          noteZh: "高度 121px，顶部黑底满宽通告条展示终身质保与免邮政策，下方白底导航居中排布品类链接、内嵌搜索框与购物袋入口。",
          noteEn: "121px combined top chrome: full-bleed black lifetime-warranty announcement strip above a white category navbar with inline search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.12 },
            mobile: { topPct: 0, heightPct: 1.13 }
          }
        },
        {
          index: "02",
          nameZh: "深青拼接首屏与新品大片",
          nameEn: "Slate-Teal Split Editorial Hero",
          layoutZh: "左右拼幅",
          layoutEn: "50/50 Split Hero",
          noteZh: "左半屏以 #233E40 深板岩青承托 64px 衬线主标与 #FBFDFC 亮白直角按钮，右半屏满幅呈现 Roller Lite 登机箱棚拍场景。",
          noteEn: "Left half pairs #233E40 deep slate-teal with 64px Exposure-10 display copy and crisp 4px CTAs; right half showcases Roller Lite photography.",
          bounds: {
            desktop: { topPct: 2.12, heightPct: 12.88 },
            mobile: { topPct: 1.13, heightPct: 8.37 }
          }
        },
        {
          index: "03",
          nameZh: "畅销单品分类切换卡池",
          nameEn: "Best Sellers Tabbed Product Row",
          layoutZh: "四列单品墙",
          layoutEn: "4-Col Product Row",
          noteZh: "按 Travel / Everyday / Mobile 等场景胶囊切换，无框 #F4F4F4 浅灰底托出高反差单品棚拍、多色圆点与售价。",
          noteEn: "Category pill switcher over a 4-column #F4F4F4 studio product shelf with live color swatches and compact specs.",
          bounds: {
            desktop: { topPct: 15, heightPct: 16 },
            mobile: { topPct: 9.5, heightPct: 8 }
          }
        },
        {
          index: "04",
          nameZh: "九宫格全系品类探索矩阵",
          nameEn: "Explore Products 3x3 Visual Grid",
          layoutZh: "三行三列格",
          layoutEn: "3x3 Category Grid",
          noteZh: "以紧凑 3×3 摄影方格平铺背带、快装夹、三脚架、手机壳与骑行支架九大品类，左下角叠加粗体白字与圆箭图标。",
          noteEn: "Tight 3x3 editorial photo matrix covering 9 carry categories from Straps to Motorcycle mounts with bottom-left labels.",
          bounds: {
            desktop: { topPct: 31, heightPct: 26.2 },
            mobile: { topPct: 17.5, heightPct: 37 }
          }
        },
        {
          index: "05",
          nameZh: "品牌使命三卡与深黑纪录片",
          nameEn: "Mission Trio & Dark Film Feature",
          layoutZh: "三卡加暗幕",
          layoutEn: "3-Card + Dark Film",
          noteZh: "上方三列实拍卡呈现使命、环保年报与影片，下方切换至纯黑 #0C0C0C 通栏聚焦公平贸易工厂纪录片。",
          noteEn: "Three-column mission/impact/films strip transitioning into a full-width #0C0C0C dark cinema block for the Fair Trade factory film.",
          bounds: {
            desktop: { topPct: 57.2, heightPct: 19 },
            mobile: { topPct: 54.5, heightPct: 17.7 }
          }
        },
        {
          index: "06",
          nameZh: "门店检索横幅与四栏页脚",
          nameEn: "Retailer Finder & 4-Column Footer",
          layoutZh: "双栏加页脚",
          layoutEn: "Finder + Footer",
          noteZh: "暖米色实体店检索双栏模块收束正文，底部白底页脚排布三列导航、全球直营门店简称、订阅框与 B-Corp 认证徽章。",
          noteEn: "Warm retailer-locator split band leading into a clean white footer with 3 nav columns, global store codes, newsletter, and B-Corp badges.",
          bounds: {
            desktop: { topPct: 76.2, heightPct: 23.8 },
            mobile: { topPct: 72.2, heightPct: 27.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "peak-design-sec-01",
      index: "01",
      nameZh: "黑底通告与白底主导航栏",
      nameEn: "Announcement Bar & Main Header",
      selector: "<header>",
      bbox: "1440 × 121px (y: 0px)",
      img: "/catalog/peak-design/sections/01-header.webp",
      noteZh: "实测总高 121px，顶部 36px 黑底保障公告条与下方白底分类导航、内嵌搜索输入框形成清晰层次。",
      noteEn: "Measured 121px header combining a slim black policy bar over a white category navbar with inline search and cart icons."
    },
    {
      id: "peak-design-sec-02",
      index: "02",
      nameZh: "深板岩青左右拼接首屏",
      nameEn: "Slate-Teal Split Hero Showcase",
      selector: "<div>",
      bbox: "1440 × 840px (y: 121px)",
      img: "/catalog/peak-design/sections/02-div.webp",
      noteZh: "左半 #233E40 深青色块配 64px Exposure-10 衬线大字与双 4px 直角操作按钮，右半无缝衔接棚拍实景。",
      noteEn: "50/50 split pitting #233E40 deep slate-teal typography and crisp 4px buttons against full-bleed Roller Lite photography."
    },
    {
      id: "peak-design-sec-03",
      index: "03",
      nameZh: "全球门店与认证徽章页脚",
      nameEn: "Global Stores & B-Corp Footer",
      selector: "<footer>",
      bbox: "1440 × 828px (y: 4872px)",
      img: "/catalog/peak-design/sections/03-footer.webp",
      noteZh: "纯白底板上三列站点目录配右侧全球门店代码（SF/LA/NY/TYO 等）、紧凑邮件订阅栏及底部可持续认证标。",
      noteEn: "White architectural footer pairing 3 sitemap columns with global PD Store city codes, inline newsletter form, and B-Corp/1% badges."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯白画布",
      roleEn: "Primary Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "31.9%"
    },
    {
      roleZh: "单品棚拍浅灰底",
      roleEn: "Product Tile Surface",
      cssVar: "--brand-surface",
      hex: "#F4F4F4",
      share: "16.4%"
    },
    {
      roleZh: "表单与次级浅雾灰",
      roleEn: "Elevated Neutral Tint",
      cssVar: "--brand-elevated",
      hex: "#EEF1F0",
      share: "2.9%"
    },
    {
      roleZh: "深板岩青品牌焦点色",
      roleEn: "Signature Slate-Teal Accent",
      cssVar: "--brand-accent",
      hex: "#233E40",
      share: "5.5%"
    },
    {
      roleZh: "深炭黑墨绿主字色",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#1A211E",
      share: "4.2%"
    },
    {
      roleZh: "辅助说明深灰字",
      roleEn: "Muted Spec Copy",
      cssVar: "--brand-muted",
      hex: "#606562",
      share: "1.6%"
    },
    {
      roleZh: "暗黑纪录片通栏纯黑",
      roleEn: "Cinema Band Obsidian",
      cssVar: "--brand-obsidian",
      hex: "#0C0C0C",
      share: "37.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Exposure-10",
      freeAlternative: "Newsreader",
      size: "64px",
      weight: "400",
      lineHeight: "70.4px (1.10)",
      tracking: "-1.28px (-0.02em)",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 64px; font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "25.6px",
      weight: "700",
      lineHeight: "35.84px (1.40)",
      tracking: "0px",
      cssSnippet: 'font-family: "Geist", system-ui, sans-serif; font-size: 25.6px; font-weight: 700; line-height: 1.4; color: #1A211E;'
    },
    {
      level: "H3 Product Card",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "16px",
      weight: "700",
      lineHeight: "16px (1.00)",
      tracking: "0px",
      cssSnippet: 'font-family: "Geist", system-ui, sans-serif; font-size: 16px; font-weight: 700; line-height: 1; color: #1A211E;'
    },
    {
      level: "Utility & Spec",
      detectedFamily: "bryant",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "700",
      lineHeight: "19.6px (1.40)",
      tracking: "0.04em",
      cssSnippet: 'font-family: "Geist Mono", ui-monospace, monospace; font-size: 14px; font-weight: 700; line-height: 1.4; letter-spacing: 0.04em; text-transform: uppercase;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏实心直角按钮（Shop Roller Lite）",
      targetEn: "Hero Primary 4px Button",
      radius: "4px",
      border: "1px solid #FBFDFC",
      shadow: "none",
      extra: "height: 48px · padding: 0 24px",
      cssSnippet: "height: 48px; padding: 0 24px; border-radius: 4px; background: #FBFDFC; color: #1A211E; border: 1px solid #FBFDFC; font-size: 13px; font-weight: 700; text-transform: uppercase;"
    },
    {
      targetZh: "畅销单品无框棚拍格",
      targetEn: "Borderless Studio Product Tile",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "background: #F4F4F4 · aspect: 1 / 1",
      cssSnippet: "background: #F4F4F4; border-radius: 4px; padding: 16px;"
    },
    {
      targetZh: "顶部双层通告导航栏",
      targetEn: "Dual-Layer Storefront Header",
      radius: "0px",
      border: "1px solid #E6E9E8",
      shadow: "none",
      extra: "height: 121px · background: #FFFFFF",
      cssSnippet: "height: 121px; background: #FFFFFF; border-bottom: 1px solid #E6E9E8;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深青首屏亮白主按钮",
      targetEn: "Inverse White Hero CTA",
      restBg: "#FBFDFC",
      restBorder: "#FBFDFC",
      restColor: "#1A211E",
      hoverBg: "#E3ECEB",
      hoverBorder: "#E3ECEB",
      hoverColor: "#1A211E",
      transition: "180ms ease-out",
      cssSnippet: ".pd-hero-cta { background: #FBFDFC; color: #1A211E; border: 1px solid #FBFDFC; border-radius: 4px; transition: background-color 180ms ease-out; }\n.pd-hero-cta:hover { background: #E3ECEB; }"
    },
    {
      targetZh: "白底次级幽灵按钮与品类标签",
      targetEn: "Outline Category & Film CTA",
      restBg: "#FFFFFF",
      restBorder: "#1A211E",
      restColor: "#1A211E",
      hoverBg: "#1A211E",
      hoverBorder: "#1A211E",
      hoverColor: "#FFFFFF",
      transition: "180ms ease-out",
      cssSnippet: ".pd-outline-btn { background: #FFFFFF; color: #1A211E; border: 1px solid #1A211E; border-radius: 4px; transition: all 180ms ease-out; }\n.pd-outline-btn:hover { background: #1A211E; color: #FFFFFF; }"
    },
    {
      targetZh: "九宫格品类图片卡片",
      targetEn: "Category Grid Tile Overlay",
      restBg: "#233E40",
      restBorder: "#DDE2E0",
      restColor: "#FFFFFF",
      hoverBg: "#1A211E",
      hoverBorder: "#1A211E",
      hoverColor: "#FBFDFC",
      transition: "220ms cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet: ".pd-cat-tile img { transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1); }\n.pd-cat-tile:hover img { transform: scale(1.03); }"
    }
  ]
};
