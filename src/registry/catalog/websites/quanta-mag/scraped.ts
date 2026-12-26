import type { CatalogScrapedData } from "@/core/design-md";

export const quantaMagScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "杂志首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.quantamagazine.org/",
      desktopImg: "/catalog/quanta-mag/pages/home-desktop.webp",
      mobileImg: "/catalog/quanta-mag/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深紫科学封面主视觉",
          nameEn: "Editorial Cover Artwork Hero",
          layoutZh: "全幅插画头",
          layoutEn: "Full-Bleed Art",
          noteZh: "高辨识定制科研插画铺满首屏，顶部内嵌极简透明刊头导航与橘色标志，建立杂志级第一印象。",
          noteEn: "Bespoke full-bleed scientific illustration frames the transparent masthead navigation and iconic Quanta wordmark.",
          bounds: {
            desktop: { topPct: 0, heightPct: 10.04 },
            mobile: { topPct: 0, heightPct: 3.37 }
          }
        },
        {
          index: "02",
          nameZh: "头条深读与本期文章墙",
          nameEn: "Lead Essay & Issue Grid",
          layoutZh: "杂志不对称",
          layoutEn: "Editorial Grid",
          noteZh: "纯白画布铺陈 45px Noe Display 粗衬线主标配左右双栏/三栏科研深度报道与定制配图。",
          noteEn: "Crisp #FFFFFF paper hosting the 45px Noe Display serif feature title above balanced multi-column science articles and custom art.",
          bounds: {
            desktop: { topPct: 10.04, heightPct: 23.8 },
            mobile: { topPct: 3.37, heightPct: 36.1 }
          }
        },
        {
          index: "03",
          nameZh: "专题视觉横幅报道带",
          nameEn: "Feature Story Panorama",
          layoutZh: "宽幅横插画",
          layoutEn: "Wide Panorama",
          noteZh: "全宽叙事插画搭配居中衬线标题，形成高潮迭起的长文杂志翻页呼吸节奏。",
          noteEn: "Wide panoramic art band paired with a centered display headline pacing the reader through long-form features.",
          bounds: {
            desktop: { topPct: 33.84, heightPct: 13.82 },
            mobile: { topPct: 39.47, heightPct: 4.73 }
          }
        },
        {
          index: "04",
          nameZh: "物理与前沿快讯分栏",
          nameEn: "Latest Science Dispatches",
          layoutZh: "主文加侧栏",
          layoutEn: "Feed + Sidebar",
          noteZh: "左列呈现配图重磅报道，右列收束高频快讯与“Most Read”热门排行列表。",
          noteEn: "Two-column magazine desk combining illustrated feature leads left with a compact 'Most Read' newsrail right.",
          bounds: {
            desktop: { topPct: 47.66, heightPct: 15.6 },
            mobile: { topPct: 44.2, heightPct: 16.95 }
          }
        },
        {
          index: "05",
          nameZh: "炭黑精选视频放映厅",
          nameEn: "Dark Featured Videos Stage",
          layoutZh: "黑底双栏厅",
          layoutEn: "Video Stage",
          noteZh: "强对比切入 #1A1A1A 深炭黑画布，左侧大屏放映科学短片，右侧列排节目队列。",
          noteEn: "High-contrast #1A1A1A dark cinema band showcasing a primary video player alongside a compact playlist column.",
          bounds: {
            desktop: { topPct: 63.26, heightPct: 11.31 },
            mobile: { topPct: 61.15, heightPct: 4.71 }
          }
        },
        {
          index: "06",
          nameZh: "年度特别企划三列墙",
          nameEn: "Special Features Index",
          layoutZh: "三列企划卡",
          layoutEn: "3-Col Features",
          noteZh: "回归纯白编辑纸面，整齐陈列年度专题、科普系列与专题封面索引。",
          noteEn: "Clean #FFFFFF three-column shelf highlighting recurring series, special issues, and deep dives.",
          bounds: {
            desktop: { topPct: 74.57, heightPct: 9.52 },
            mobile: { topPct: 65.86, heightPct: 17.13 }
          }
        },
        {
          index: "07",
          nameZh: "使命宣言订阅与页脚",
          nameEn: "Mission, Newsletter & Footer",
          layoutZh: "宣言加订阅",
          layoutEn: "Mission + Footer",
          noteZh: "大字号衬线宣言配公益新闻说明，衔接细橘边框 Newsletter 订阅条与 #1A1A1A 杂志页脚。",
          noteEn: "Editorial serif mission block leading into the orange-accented newsletter form and structured dark magazine footer.",
          bounds: {
            desktop: { topPct: 84.09, heightPct: 15.91 },
            mobile: { topPct: 82.99, heightPct: 17.01 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "qm-sec-01",
      index: "01",
      nameZh: "全幅定制插画杂志头图",
      nameEn: "Full-Bleed Illustrated Cover",
      selector: "<section>",
      bbox: "1440 × 648px (y: 0px)",
      img: "/catalog/quanta-mag/sections/01-section.webp",
      noteZh: "浓烈几何科研艺术画作奠定杂志辨识度，搭配克制透明顶栏。",
      noteEn: "Lush geometric science artwork opens the issue beneath a minimal overlaid masthead."
    },
    {
      id: "qm-sec-02",
      index: "02",
      nameZh: "头条衬线文章与图文栅格",
      nameEn: "Lead Essay Editorial Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 648px)",
      img: "/catalog/quanta-mag/sections/02-section.webp",
      noteZh: "Noe Display 高对比衬线大标配合细橘色栏目边线，尽显国际一流科普期刊水准。",
      noteEn: "High-contrast Noe Display serif headline with crisp #FF8600 category rules exemplifies prestige journalism."
    },
    {
      id: "qm-sec-03",
      index: "03",
      nameZh: "居中宽幅专题视觉插画",
      nameEn: "Wide Panorama Feature",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2185px)",
      img: "/catalog/quanta-mag/sections/03-section.webp",
      noteZh: "大幅横向插画带来舒缓的纸媒跨页阅读张力。",
      noteEn: "Generous widescreen illustration delivers dramatic print-spread pacing."
    },
    {
      id: "qm-sec-04",
      index: "04",
      nameZh: "图文报道与热门阅读侧栏",
      nameEn: "Dispatches & Most Read Rail",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3077px)",
      img: "/catalog/quanta-mag/sections/04-section.webp",
      noteZh: "典型杂志主副栏比例兼顾深度视觉冲击与快速列表检索。",
      noteEn: "Classic editorial main-plus-rail layout balances visual storytelling with quick headline scanning."
    },
    {
      id: "qm-sec-05",
      index: "05",
      nameZh: "深炭黑精选视频放映区",
      nameEn: "Dark Video Screening Band",
      selector: "<div>",
      bbox: "1440 × 730px (y: 4084px)",
      img: "/catalog/quanta-mag/sections/05-div.webp",
      noteZh: "纯黑炭灰 #1A1A1A 区块切换营造沉浸放映室氛围，橘色标签标明视频时长。",
      noteEn: "Crisp shift to #1A1A1A charcoal creates a focused cinema desk accented with #FF8600 duration tags."
    },
    {
      id: "qm-sec-06",
      index: "06",
      nameZh: "三列特别专题索引墙",
      nameEn: "Special Features Trio",
      selector: "<section>",
      bbox: "1440 × 615px (y: 4814px)",
      img: "/catalog/quanta-mag/sections/06-section.webp",
      noteZh: "白底三栏规则清晰组织常青专题与数学物理深度合集。",
      noteEn: "Clean white three-column index structuring evergreen series and special issues."
    }
  ],
  measuredColors: [
    {
      roleZh: "炭黑放映与页脚色",
      roleEn: "Charcoal Cinema Base",
      cssVar: "--qm-dark",
      hex: "#1A1A1A",
      share: "76.8%"
    },
    {
      roleZh: "纯净白编辑纸画布",
      roleEn: "Pure Editorial White",
      cssVar: "--qm-canvas",
      hex: "#FFFFFF",
      share: "16.1%"
    },
    {
      roleZh: "浅薰衣草专题洗色",
      roleEn: "Soft Periwinkle Wash",
      cssVar: "--qm-tint",
      hex: "#E8E9FE",
      share: "6.2%"
    },
    {
      roleZh: "深灰卡片抬升面",
      roleEn: "Elevated Charcoal",
      cssVar: "--qm-elevated",
      hex: "#262626",
      share: "0.8%"
    },
    {
      roleZh: "量子橘标与分割线",
      roleEn: "Quanta Orange Accent",
      cssVar: "--qm-orange",
      hex: "#FF8600",
      share: "0.5%"
    },
    {
      roleZh: "冷中灰次级导语字",
      roleEn: "Editorial Muted Gray",
      cssVar: "--qm-muted",
      hex: "#6B6B6B",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Pangram",
      freeAlternative: "DM Sans",
      size: "40px",
      weight: "700",
      lineHeight: "46px (1.15)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1.15; color: #1A1A1A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Pangram",
      freeAlternative: "DM Sans",
      size: "22px",
      weight: "700",
      lineHeight: "30.8px (1.40)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 22px; font-weight: 700; line-height: 1.4; color: #1A1A1A;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Noe Display",
      freeAlternative: "Playfair Display",
      size: "45px",
      weight: "700",
      lineHeight: "47.25px (1.05)",
      tracking: "0em",
      cssSnippet: "font-family: \"Playfair Display\", Georgia, serif; font-size: 45px; font-weight: 700; line-height: 1.05; color: #1A1A1A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Pangram",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #595959;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "量子橘顶部栏目细线",
      targetEn: "Quanta Orange Kicker Rule",
      radius: "0px",
      border: "1px solid #FF8600",
      shadow: "none",
      extra: "razor-sharp print grid",
      cssSnippet: "border-top: 1px solid #FF8600; border-radius: 0; padding-top: 8px;"
    },
    {
      targetZh: "无圆角报道图文卡片",
      targetEn: "Sharp Editorial Article Card",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "max-w: 1376px · crisp columns",
      cssSnippet: "background: #FFFFFF; border-radius: 0; display: grid; gap: 16px;"
    },
    {
      targetZh: "订阅邮箱输入框组合",
      targetEn: "Newsletter Input Strip",
      radius: "0px",
      border: "1px solid #1A1A1A",
      shadow: "none",
      extra: "sharp editorial form",
      cssSnippet: "background: #FFFFFF; border: 1px solid #1A1A1A; border-radius: 0; padding: 12px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "报道标题链接",
      targetEn: "Article Headline Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#1A1A1A",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#B85A00",
      transition: "180ms ease",
      cssSnippet: ".qm-link { color: #1A1A1A; transition: color 180ms ease; }\n.qm-link:hover { color: #B85A00; }"
    },
    {
      targetZh: "量子橘订阅按钮",
      targetEn: "Quanta Orange Subscribe CTA",
      restBg: "#FF8600",
      restBorder: "#FF8600",
      restColor: "#1A1A1A",
      hoverBg: "#FFA033",
      hoverBorder: "#FFA033",
      hoverColor: "#1A1A1A",
      transition: "180ms ease",
      cssSnippet: ".qm-cta { background: #FF8600; color: #1A1A1A; border-radius: 0; font-weight: 700; transition: all 180ms ease; }\n.qm-cta:hover { background: #FFA033; }"
    }
  ]
};
