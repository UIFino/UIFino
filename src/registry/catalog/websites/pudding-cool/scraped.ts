import type { CatalogScrapedData } from "@/core/design-md";

export const puddingCoolScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://pudding.cool/",
      desktopImg: "/catalog/pudding-cool/pages/home-desktop.webp",
      mobileImg: "/catalog/pudding-cool/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "立体手写刊头顶栏",
          nameEn: "3D Wordmark Masthead",
          layoutZh: "三段式刊头",
          layoutEn: "3-Zone Masthead",
          noteZh: "120px 宽敞白底顶栏居中摆放手写体立体刊头，左右配置简介与合作方。",
          noteEn: "120px airy white masthead centering the 3D hand-lettered logo with tagline and search cues.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.77 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "精选高饱和专题首排",
          nameEn: "Featured Story Cards",
          layoutZh: "三列彩块墙",
          layoutEn: "3-Col Color Grid",
          noteZh: "草绿、绯红与钴蓝底色框定当期主打视觉长文与紧缩粗衬线标题。",
          noteEn: "Leaf green, crimson, and cobalt frames showcase flagship visual essays with plump serif heads.",
          bounds: {
            desktop: { topPct: 1.77, heightPct: 20.23 },
            mobile: { topPct: 0.7, heightPct: 21.8 }
          }
        },
        {
          index: "03",
          nameZh: "交互式数据专题矩阵",
          nameEn: "Visual Essays Archive",
          layoutZh: "三列画廊网",
          layoutEn: "Gallery Grid",
          noteZh: "持续铺陈多组鲜明单色背景的音乐、社会与文化数据故事卡片。",
          noteEn: "Continuous rhythmic rows of distinct single-color music, culture, and data stories.",
          bounds: {
            desktop: { topPct: 22, heightPct: 48 },
            mobile: { topPct: 22.5, heightPct: 54.5 }
          }
        },
        {
          index: "04",
          nameZh: "周边推广与加载更多",
          nameEn: "Swag Promo & Load More",
          layoutZh: "混排加按钮",
          layoutEn: "Grid & CTA",
          noteZh: "末排嵌入官方周边 T 恤入口，下方居中呈现深灰矩形加载更多按钮与留白。",
          noteEn: "Final rows mix a dark merch promo tile with the centered charcoal Load More trigger and whitespace.",
          bounds: {
            desktop: { topPct: 70, heightPct: 21.75 },
            mobile: { topPct: 77, heightPct: 18 }
          }
        },
        {
          index: "05",
          nameZh: "捐助订阅与徽标页脚",
          nameEn: "Support & Brand Footer",
          layoutZh: "三列刊尾区",
          layoutEn: "3-Col Footer",
          noteZh: "以 Patreon 捐助贴纸、邮件订阅框及大号刊头收束整张白纸。",
          noteEn: "Closes with a Patreon support badge, newsletter signup, and full-size wordmark lockup.",
          bounds: {
            desktop: { topPct: 91.75, heightPct: 8.25 },
            mobile: { topPct: 95, heightPct: 5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pudding-sec-01",
      index: "01",
      nameZh: "标志性立体刊头",
      nameEn: "Signature 3D Masthead",
      selector: "<header>",
      bbox: "1440 × 120px (y: 0px)",
      img: "/catalog/pudding-cool/sections/01-header.webp",
      noteZh: "居中展示 The Pudding 立体手写体 SVG 刊头与左侧极简刊物定位语。",
      noteEn: "Centers the signature 3D hand-lettered SVG wordmark alongside the concise editorial tagline."
    },
    {
      id: "pudding-sec-02",
      index: "02",
      nameZh: "撞色视觉长文首排",
      nameEn: "Colorblock Story Row",
      selector: "<div>",
      bbox: "1440 × 840px (y: 120px)",
      img: "/catalog/pudding-cool/sections/02-div.webp",
      noteZh: "1px 细黑框搭配红、蓝、绿鲜明边框色块，一眼抓住视觉焦点。",
      noteEn: "Crisp 1px ink borders and primary green, red, and cobalt bands pull instant visual focus."
    },
    {
      id: "pudding-sec-03",
      index: "03",
      nameZh: "捐助订阅与出版页脚",
      nameEn: "Support & Press Footer",
      selector: "<footer>",
      bbox: "1440 × 560px (y: 6226px)",
      img: "/catalog/pudding-cool/sections/03-footer.webp",
      noteZh: "三栏排布赞助贴纸、邮件通讯与刊物徽标，底部留白舒展克制。",
      noteEn: "Three-column colophon featuring reader support badge, newsletter box, and wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白画布",
      roleEn: "Paper White",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "45.8%"
    },
    {
      roleZh: "钴蓝专题色",
      roleEn: "Cobalt Story",
      cssVar: "--swatch-cobalt",
      hex: "#4045F3",
      share: "2.0%"
    },
    {
      roleZh: "绯红专题色",
      roleEn: "Crimson Story",
      cssVar: "--swatch-crimson",
      hex: "#B91C1C",
      share: "2.0%"
    },
    {
      roleZh: "草绿专题色",
      roleEn: "Leaf Story",
      cssVar: "--swatch-leaf",
      hex: "#93C469",
      share: "2.0%"
    },
    {
      roleZh: "明黄专题色",
      roleEn: "Marigold Story",
      cssVar: "--swatch-gold",
      hex: "#FBCD51",
      share: "2.0%"
    },
    {
      roleZh: "洋红专题色",
      roleEn: "Magenta Story",
      cssVar: "--swatch-magenta",
      hex: "#DF20DF",
      share: "2.0%"
    },
    {
      roleZh: "石墨墨水字",
      roleEn: "Ink Charcoal",
      cssVar: "--color-ink",
      hex: "#262626",
      share: "12.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H3 Card Title",
      detectedFamily: "Gooper SemiCondensed",
      freeAlternative: "Fraunces",
      size: "32px",
      weight: "500",
      lineHeight: "32px",
      tracking: "-0.8px",
      cssSnippet:
        'font-family: "Fraunces", serif; font-size: 32px; font-weight: 600; line-height: 1; letter-spacing: -0.025em;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Atlas Grotesk",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "400",
      lineHeight: "18.55px",
      tracking: "0px",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.325;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Atlas Typewriter",
      freeAlternative: "Space Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px",
      tracking: "0.02em",
      cssSnippet:
        'font-family: "Space Mono", monospace; font-size: 12px; font-weight: 500; line-height: 1.33;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "立体刊头顶栏",
      targetEn: "Masthead Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 120px",
      cssSnippet: "height: 120px; background: #FFFFFF; border-bottom: none;"
    },
    {
      targetZh: "深灰矩形按钮",
      targetEn: "Ink Action Button",
      radius: "2px",
      border: "0px none",
      shadow: "none",
      extra: "height: 42px; padding: 0 12px",
      cssSnippet:
        "height: 42px; padding: 0 12px; border-radius: 2px; background: #262626; color: #FFFFFF;"
    },
    {
      targetZh: "专题彩框卡片",
      targetEn: "Editorial Story Card",
      radius: "2px",
      border: "1px solid #262626",
      shadow: "none",
      extra: "container-max: 1280px",
      cssSnippet:
        "border-radius: 2px; border: 1px solid #262626; background: #FFFFFF; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深灰主按钮",
      targetEn: "Primary Action Button",
      restBg: "#262626",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#4045F3",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "transform 0.25s ease, background-color 0.2s ease",
      cssSnippet: ".btn-action:hover { background: #4045F3; transform: translateY(-2px); }"
    },
    {
      targetZh: "专题画廊卡片",
      targetEn: "Story Card Frame",
      restBg: "#FFFFFF",
      restBorder: "1px solid #262626",
      restColor: "#262626",
      hoverBg: "#F6F6F3",
      hoverBorder: "1px solid #000000",
      hoverColor: "#000000",
      transition: "transform 0.2s ease, border-color 0.2s ease",
      cssSnippet: ".story-card:hover { transform: translateY(-3px); border-color: #000000; }"
    }
  ]
};
