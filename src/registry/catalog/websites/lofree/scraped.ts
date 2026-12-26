import type { CatalogScrapedData } from "@/core/design-md";

export const lofreeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1320px",
  pages: [
    {
      id: "home",
      titleZh: "品牌商城首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.lofree.co/",
      desktopImg: "/catalog/lofree/pages/home-desktop.jpg",
      mobileImg: "/catalog/lofree/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与白底主导航栏",
          nameEn: "Promo Strip & White Navbar",
          layoutZh: "公告加导航",
          layoutEn: "Strip + Nav Bar",
          noteZh: "高度 105px，顶部细黑节日通告条下方为极简纯白导航，左置圆润 LOFREE 标、居中品线入口与右置功能图标。",
          noteEn: "105px top chrome pairing a slim black holiday strip above the crisp white LOFREE navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.27 },
            mobile: { topPct: 0, heightPct: 1.71 }
          }
        },
        {
          index: "02",
          nameZh: "节日礼盒主题键盘首屏",
          nameEn: "Holiday Gift Hero Showcase",
          layoutZh: "左文右实拍",
          layoutEn: "Split Hero Band",
          noteZh: "温暖红棕木质与金属键盘礼盒实拍配左侧克制排版折扣标题，零弹窗遮挡。",
          noteEn: "Warm seasonal keyboard photography juxtaposed with clean left-aligned typography and discount callout.",
          bounds: {
            desktop: { topPct: 1.27, heightPct: 7.72 },
            mobile: { topPct: 1.71, heightPct: 8.31 }
          }
        },
        {
          index: "03",
          nameZh: "全系分类与热门单品货架",
          nameEn: "Collections & Trending Shelves",
          layoutZh: "四列单品墙",
          layoutEn: "4-Col SKU Rows",
          noteZh: "依次横向展示核心系列、热门键盘、复古配件、鼠标与键帽五组无边框纯白棚拍陈列。",
          noteEn: "Five breathable white studio rows spanning collections, keyboards, desk accessories, mice, and keycaps.",
          bounds: {
            desktop: { topPct: 8.99, heightPct: 36.09 },
            mobile: { topPct: 10.02, heightPct: 38.55 }
          }
        },
        {
          index: "04",
          nameZh: "桌面美学大片与充电新品",
          nameEn: "Desk Editorial & Power Banks",
          layoutZh: "图文交替排",
          layoutEn: "Editorial Split",
          noteZh: "高质感双栏桌面场景大片衔接复古充电宝专题区，丰富硬件故事层次。",
          noteEn: "Alternating lifestyle workspace photography highlighting statement desk setups and power bank series.",
          bounds: {
            desktop: { topPct: 45.08, heightPct: 31.42 },
            mobile: { topPct: 48.57, heightPct: 26.43 }
          }
        },
        {
          index: "05",
          nameZh: "媒体背书带与玩家社群墙",
          nameEn: "Press Strip & Global Community",
          layoutZh: "徽标加人物",
          layoutEn: "Press + Community",
          noteZh: "单色 Forbes 等权威媒体标志下方呈现全球用户肖像卡片，亲切自然。",
          noteEn: "Monochrome editorial press marks leading into a warm portrait row of worldwide Lofree users.",
          bounds: {
            desktop: { topPct: 76.5, heightPct: 11.5 },
            mobile: { topPct: 75, heightPct: 11 }
          }
        },
        {
          index: "06",
          nameZh: "纯白订阅框与四栏页脚",
          nameEn: "White Newsletter & 4-Col Footer",
          layoutZh: "白底多列脚",
          layoutEn: "White Footer",
          noteZh: "整洁白底细线分隔邮件订阅框、多列商城及支持目录、社媒与付款图标。",
          noteEn: "Airy white footer uniting newsletter capture, sitemap columns, social links, and payment badges.",
          bounds: {
            desktop: { topPct: 88, heightPct: 12 },
            mobile: { topPct: 86, heightPct: 14 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lofree-sec-01",
      index: "01",
      nameZh: "黑底通告与白底主导航栏",
      nameEn: "Promo Strip & White Navbar",
      selector: "<header>",
      bbox: "1440 × 105px (y: 0px)",
      img: "/catalog/lofree/sections/01-header.webp",
      noteZh: "实测总高 105px，细长深黑活动条与纯净白底单行导航对比清晰。",
      noteEn: "Measured 105px header uniting the slim black promo strip with a clean white navigation bar."
    },
    {
      id: "lofree-sec-02",
      index: "02",
      nameZh: "节日礼盒主题键盘首屏",
      nameEn: "Holiday Mechanical Keyboard Hero",
      selector: "<section>",
      bbox: "1440 × 639px (y: 105px)",
      img: "/catalog/lofree/sections/02-section.webp",
      noteZh: "暖光红棕实拍凸显透明复古机械键盘工艺，左侧字体留白考究。",
      noteEn: "Warm seasonal product photography showcasing tactile retro keyboards with clean editorial copy."
    },
    {
      id: "lofree-sec-03",
      index: "03",
      nameZh: "核心系列横向导航货架",
      nameEn: "Shop Collections Strip",
      selector: "<section>",
      bbox: "1440 × 485px (y: 744px)",
      img: "/catalog/lofree/sections/03-section.webp",
      noteZh: "纯白底板上等距陈列五大硬件系列抠图，快速完成分类导流。",
      noteEn: "Borderless studio cutout strip guiding shoppers smoothly into core product families."
    },
    {
      id: "lofree-sec-04",
      index: "04",
      nameZh: "热门机械键盘四列矩阵",
      nameEn: "Trending Keyboards 4-Col Row",
      selector: "<section>",
      bbox: "1440 × 651px (y: 1229px)",
      img: "/catalog/lofree/sections/04-section.webp",
      noteZh: "清爽无框布局突出多款超薄矮轴键盘外形差异与配色圆点。",
      noteEn: "Clean 4-column white shelf spotlighting low-profile keyboard silhouettes and color swatches."
    },
    {
      id: "lofree-sec-05",
      index: "05",
      nameZh: "桌面复古配件货架",
      nameEn: "Retro Desk Accessories Row",
      selector: "<section>",
      bbox: "1440 × 628px (y: 1880px)",
      img: "/catalog/lofree/sections/05-section.webp",
      noteZh: "等距陈列计算器、便携风扇、手托等招牌复古桌面小物。",
      noteEn: "Balanced product row highlighting Lofree's signature calculators, fans, and desk companions."
    },
    {
      id: "lofree-sec-06",
      index: "06",
      nameZh: "流线鼠标四列色系陈列",
      nameEn: "Trending Mice Color Showcase",
      selector: "<section>",
      bbox: "1440 × 627px (y: 2508px)",
      img: "/catalog/lofree/sections/06-section.webp",
      noteZh: "莫兰迪绿、暖白、奶黄与炭灰四款鼠标垂直俯拍整齐排布。",
      noteEn: "Top-down studio showcase of four pastel and neutral mouse colorways on pure white."
    }
  ],
  measuredColors: [
    {
      roleZh: "极净纯白主画布",
      roleEn: "Gallery White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "96.6%"
    },
    {
      roleZh: "浅灰棚拍底面",
      roleEn: "Studio Tile Surface",
      cssVar: "--brand-surface",
      hex: "#F6F6F6",
      share: "0.9%"
    },
    {
      roleZh: "纯黑通告条底色",
      roleEn: "Announcement Bar Black",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "2.4%"
    },
    {
      roleZh: "墨黑主墨与按钮",
      roleEn: "Charcoal Primary Ink",
      cssVar: "--brand-ink",
      hex: "#1A1A1A",
      share: "0.7%"
    },
    {
      roleZh: "森林墨绿点缀",
      roleEn: "Forest Green Tint",
      cssVar: "--brand-forest",
      hex: "#224C2F",
      share: "0.5%"
    },
    {
      roleZh: "冰电青装饰高光",
      roleEn: "Cyan Highlight Cue",
      cssVar: "--brand-cyan",
      hex: "#03E4F8",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Roboto",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "500",
      lineHeight: "39.6px (1.10)",
      tracking: "-0.36px (-0.01em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.1; letter-spacing: -0.01em; color: #1A1A1A;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.57; color: #575757;'
    },
    {
      level: "Promo & Meta",
      detectedFamily: "Roboto",
      freeAlternative: "JetBrains Mono",
      size: "11px",
      weight: "500",
      lineHeight: "18.7px (1.70)",
      tracking: "0.32px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.03em;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "墨黑全圆角主购钮（Shop Now）",
      targetEn: "Charcoal Full-Pill CTA",
      radius: "48px",
      border: "none",
      shadow: "none",
      extra: "height: 53px · padding: 0 24px",
      cssSnippet: "height: 53px; padding: 0 24px; border-radius: 48px; background: #1B1B1B; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "无框白棚商品展示格",
      targetEn: "Borderless Studio SKU Frame",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "background: #FFFFFF · aspect: 4 / 3",
      cssSnippet: "background: #FFFFFF; border-radius: 8px; overflow: hidden;"
    },
    {
      targetZh: "双层通告与导航顶栏",
      targetEn: "Dual-Layer Top Header",
      radius: "0px",
      border: "1px solid #EDEDED",
      shadow: "none",
      extra: "height: 105px · background: #FFFFFF",
      cssSnippet: "height: 105px; background: #FFFFFF; border-bottom: 1px solid #EDEDED;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "实心墨黑商店主按钮",
      targetEn: "Solid Charcoal Shop CTA",
      restBg: "#1B1B1B",
      restBorder: "#1B1B1B",
      restColor: "#FFFFFF",
      hoverBg: "#224C2F",
      hoverBorder: "#224C2F",
      hoverColor: "#FFFFFF",
      transition: "180ms ease-in-out",
      cssSnippet: ".lf-btn { background: #1B1B1B; color: #FFFFFF; border-radius: 48px; transition: background-color 180ms ease-in-out; }\n.lf-btn:hover { background: #224C2F; }"
    },
    {
      targetZh: "浅底单品色系切换圆点",
      targetEn: "Product Swatch Ring Hover",
      restBg: "#FFFFFF",
      restBorder: "#DFDFDF",
      restColor: "#1A1A1A",
      hoverBg: "#F6F6F6",
      hoverBorder: "#1A1A1A",
      hoverColor: "#1A1A1A",
      transition: "160ms ease",
      cssSnippet: ".lf-swatch { border: 1px solid #DFDFDF; border-radius: 9999px; transition: border-color 160ms ease; }\n.lf-swatch:hover { border-color: #1A1A1A; }"
    }
  ]
};
