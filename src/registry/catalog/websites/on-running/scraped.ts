import type { CatalogScrapedData } from "@/core/design-md";

export const onRunningScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.on.com/",
      desktopImg: "/catalog/on-running/pages/home-desktop.webp",
      mobileImg: "/catalog/on-running/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮瑞士顶栏",
          nameEn: "Transparent Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "90px 极简透明顶栏叠于大幅户外摄影之上，仅置标志、导航与搜索购物图标。",
          noteEn: "90px frameless overlay bar pairing the geometric On mark with sparse navigation icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.45 },
            mobile: { topPct: 0, heightPct: 1.22 }
          }
        },
        {
          index: "02",
          nameZh: "满幅户外运动主视觉",
          nameEn: "Full-Bleed Campaign Hero",
          layoutZh: "满幅大图首屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "震撼宽幅奔跑人像承托左下角极简白字标题与纯白圆角胶囊主按钮。",
          noteEn: "Edge-to-edge athletic photography anchored by a compact bottom-left headline and pill CTA.",
          bounds: {
            desktop: { topPct: 1.45, heightPct: 13.05 },
            mobile: { topPct: 1.22, heightPct: 13.98 }
          }
        },
        {
          index: "03",
          nameZh: "三大品类竖幅橱窗",
          nameEn: "Shop Category Trio",
          layoutZh: "三列竖版图卡",
          layoutEn: "3-Col Portrait",
          noteZh: "无边框三等列展示跑鞋、服装与配件，仅以左下方微缩文字标识直达分区。",
          noteEn: "Borderless three-column portrait tiles for Shoes, Apparel, and Accessories with sparse labels.",
          bounds: {
            desktop: { topPct: 14.5, heightPct: 14.5 },
            mobile: { topPct: 15.2, heightPct: 11.3 }
          }
        },
        {
          index: "04",
          nameZh: "运动场景列表与鞋款轮播",
          nameEn: "Activities & Shoe Strip",
          layoutZh: "大字目录加鞋",
          layoutEn: "Type List + Row",
          noteZh: "先以高耸无衬线运动场景清单导向检索，下接纯白底侧向跑鞋棚拍横滑带。",
          noteEn: "Oversized typographic sport directory leading into a clean white-ground shoe silhouette carousel.",
          bounds: {
            desktop: { topPct: 29.0, heightPct: 19.5 },
            mobile: { topPct: 26.5, heightPct: 17.0 }
          }
        },
        {
          index: "05",
          nameZh: "新品上架四列棚拍网格",
          nameEn: "New Arrivals Product Grid",
          layoutZh: "四列极简货架",
          layoutEn: "4-Col Shelf",
          noteZh: "统一 #F5F5F5 柔白方底陈列新季跑鞋与夹克，严格对齐品名、简介与价格。",
          noteEn: "Uniform light-ground cards showcasing seasonal footwear and outerwear with razor-clean metadata.",
          bounds: {
            desktop: { topPct: 48.5, heightPct: 15.0 },
            mobile: { topPct: 43.5, heightPct: 11.0 }
          }
        },
        {
          index: "06",
          nameZh: "品牌故事四格杂志画廊",
          nameEn: "Stories Editorial Grid",
          layoutZh: "四列故事图卡",
          layoutEn: "4-Col Editorial",
          noteZh: "高张力人物纪录摄影搭配黑白反差排版呈现品牌企划与选鞋工具。",
          noteEn: "Documentary athlete photography curated in a crisp editorial strip linking stories and fit tools.",
          bounds: {
            desktop: { topPct: 63.5, heightPct: 16.3 },
            mobile: { topPct: 54.5, heightPct: 12.08 }
          }
        },
        {
          index: "07",
          nameZh: "品牌使命宣言与横滑",
          nameEn: "Our Mission Statement",
          layoutZh: "图文并排专题",
          layoutEn: "Split Mission",
          noteZh: "左侧克制使命文案与纯黑胶囊按钮，右侧顺延大幅户外团队摄影。",
          noteEn: "Left-aligned brand ethos and solid black pill CTA balanced against bright group running imagery.",
          bounds: {
            desktop: { topPct: 79.8, heightPct: 11.54 },
            mobile: { topPct: 66.58, heightPct: 9.87 }
          }
        },
        {
          index: "08",
          nameZh: "邮件订阅与极简瑞士页脚",
          nameEn: "Newsletter & Clean Footer",
          layoutZh: "白底多列页脚",
          layoutEn: "Clean Footer",
          noteZh: "极简底线输入邮件订阅条承接多列支持、门店与品牌链接及瑞士极简版权行。",
          noteEn: "Airy white sitemap uniting a minimal email input with crisp help, company, and social links.",
          bounds: {
            desktop: { topPct: 91.34, heightPct: 8.66 },
            mobile: { topPct: 76.45, heightPct: 23.55 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "on-running-sec-01",
      index: "01",
      nameZh: "透明悬浮导航栏",
      nameEn: "Transparent Header Bar",
      selector: "<header>",
      bbox: "1440 × 90px (y: 0px)",
      img: "/catalog/on-running/sections/01-header.webp",
      noteZh: "无背景 90px 顶栏直接叠放于户外摄影首屏之上，极致轻量克制。",
      noteEn: "Borderless 90px transparent bar floating effortlessly over the full-bleed campaign frame."
    },
    {
      id: "on-running-sec-02",
      index: "02",
      nameZh: "满幅主题海报首屏",
      nameEn: "Campaign Hero Frame",
      selector: "<article>",
      bbox: "1440 × 840px (y: 90px)",
      img: "/catalog/on-running/sections/02-article.webp",
      noteZh: "以大片摄影主导情绪，仅保留左下角极简标题与纯白圆角按钮。",
      noteEn: "Cinematic outdoor photography carries the mood with minimal corner typography and pill CTA."
    },
    {
      id: "on-running-sec-03",
      index: "03",
      nameZh: "四列新品上架货架",
      nameEn: "New Arrivals Shelf",
      selector: "<section>",
      bbox: "1440 × 928px (y: 2972px)",
      img: "/catalog/on-running/sections/05-new-arrivals.webp",
      noteZh: "零多余边框与徽章堆砌，靠精准对齐的棚拍白底与清晰字体塑造高级感。",
      noteEn: "Zero badge clutter lets crisp studio silhouettes and disciplined typography shine."
    },
    {
      id: "on-running-sec-04",
      index: "04",
      nameZh: "运动故事杂志画廊",
      nameEn: "Stories Editorial Row",
      selector: "<section>",
      bbox: "1440 × 959px (y: 3931px)",
      img: "/catalog/on-running/sections/06-stories.webp",
      noteZh: "杂志感四列纪实图卡高效串联鞋款导购与品牌文化内容。",
      noteEn: "Magazine-grade four-column visual cards seamlessly blending product discovery and culture."
    },
    {
      id: "on-running-sec-05",
      index: "05",
      nameZh: "品牌使命专题横幅",
      nameEn: "Mission Statement Band",
      selector: "<article>",
      bbox: "1440 × 715px (y: 4941px)",
      img: "/catalog/on-running/sections/03-article.webp",
      noteZh: "极简左文右图节奏搭配纯黑 40px 圆角胶囊按钮传递瑞士克制美学。",
      noteEn: "Balanced copy-and-imagery block punctuated by a stark #000000 pill button."
    },
    {
      id: "on-running-sec-06",
      index: "06",
      nameZh: "纯净白底多列页脚",
      nameEn: "Minimal Swiss Footer",
      selector: "<footer>",
      bbox: "1440 × 536px (y: 5656px)",
      img: "/catalog/on-running/sections/04-footer.webp",
      noteZh: "极致留白的订阅输入栏与清晰分栏导航收束整页瑞士网格秩序。",
      noteEn: "High-whitespace sitemap and inline subscription prompt closing the Swiss grid cleanly."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布底色",
      roleEn: "Pure White Canvas",
      cssVar: "--on-canvas",
      hex: "#FFFFFF",
      share: "75.9%"
    },
    {
      roleZh: "纯墨黑正文与按钮色",
      roleEn: "Obsidian Ink & CTA",
      cssVar: "--on-ink",
      hex: "#000000",
      share: "0.5%"
    },
    {
      roleZh: "中性灰摄影与过渡色",
      roleEn: "Neutral Studio Gray",
      cssVar: "--on-gray",
      hex: "#999999",
      share: "23.1%"
    },
    {
      roleZh: "极浅灰描边与分隔线",
      roleEn: "Soft Hairline Border",
      cssVar: "--on-border",
      hex: "#E5E5E5",
      share: "0.5%"
    },
    {
      roleZh: "炭灰次级说明文字",
      roleEn: "Charcoal Muted Text",
      cssVar: "--on-muted",
      hex: "#4D4D4D",
      share: "0.0%"
    },
    {
      roleZh: "冷白棚拍商品容器底",
      roleEn: "Product Tile Surface",
      cssVar: "--on-surface",
      hex: "#F5F5F5",
      share: "0.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "On",
      freeAlternative: "Inter",
      size: "49.6px",
      weight: "700",
      lineHeight: "54.5px (1.10)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 50px; font-weight: 700; line-height: 1.1; letter-spacing: -0.01em; color: #000000;'
    },
    {
      level: "H1 Hero",
      detectedFamily: "On",
      freeAlternative: "Inter",
      size: "30.8px",
      weight: "700",
      lineHeight: "37.0px (1.20)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 31px; font-weight: 700; line-height: 1.2; letter-spacing: -0.01em; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "On",
      freeAlternative: "Inter",
      size: "24.2px",
      weight: "700",
      lineHeight: "31.4px (1.30)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 24px; font-weight: 700; line-height: 1.3; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "On",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px (1.40)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.4; color: #333333;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角主行动钮",
      targetEn: "Black Pill Action CTA",
      radius: "40px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 48px · #FFFFFF ink",
      cssSnippet:
        "height: 48px; padding: 0 24px; border-radius: 40px; background: #000000; color: #FFFFFF; border: 1px solid #000000;"
    },
    {
      targetZh: "无边框满幅品类图卡",
      targetEn: "Borderless Category Tile",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "sharp Swiss edge framing",
      cssSnippet:
        "border-radius: 0px; overflow: hidden; background: #F5F5F5; box-shadow: none;"
    },
    {
      targetZh: "极简细边框订阅输入",
      targetEn: "Minimal Email Input",
      radius: "4px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 44px · crisp outline",
      cssSnippet:
        "height: 44px; padding: 0 14px; border-radius: 4px; border: 1px solid #000000; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全圆角主行动钮",
      targetEn: "Primary Pill CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease, border-color 180ms ease",
      cssSnippet:
        ".on-btn { background: #000000; color: #FFFFFF; border-radius: 40px; transition: background-color 180ms ease; }\n.on-btn:hover { background: #333333; }"
    },
    {
      targetZh: "反白透明描边按钮",
      targetEn: "Hero Ghost Pill",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#000000",
      hoverBg: "#E5E5E5",
      hoverBorder: "#E5E5E5",
      hoverColor: "#000000",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".on-btn-light { background: #FFFFFF; color: #000000; border-radius: 40px; }\n.on-btn-light:hover { background: #E5E5E5; }"
    }
  ]
};
