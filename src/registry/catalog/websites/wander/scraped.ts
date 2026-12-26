import type { CatalogScrapedData } from "@/core/design-md";

export const wanderScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.wander.com/",
      desktopImg: "/catalog/wander/pages/home-desktop.webp",
      mobileImg: "/catalog/wander/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮透明搜索顶栏",
          nameEn: "Floating Search Header",
          layoutZh: "单行悬浮栏",
          layoutEn: "Floating Bar",
          noteZh: "72px 高透明顶栏悬浮于峡谷实景之上，中央嵌置纯白全圆角 Where/When/Who 搜索胶囊与黑色 Search 按钮，右侧提供 For operators 入口。",
          noteEn: "72px transparent top bar over twilight scenery centering a white pill Where/When/Who search capsule with black Search button and For operators pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.21 },
            mobile: { topPct: 0, heightPct: 1.88 }
          }
        },
        {
          index: "02",
          nameZh: "精选度假屋图墙网格",
          nameEn: "Vacation Homes Gallery",
          layoutZh: "五列大图墙",
          layoutEn: "5-Col Photo Grid",
          noteZh: "纯白画布满幅排布多组 12px 圆角高质感建筑实拍卡片，紧凑呈现地名、房型人数、评分与森林绿（#008433）直订优惠提示。",
          noteEn: "Clean white gallery organizing 12px-radius luxury home cards by collection, pairing photography with concise guest counts and #008433 savings notes.",
          bounds: {
            desktop: { topPct: 2.21, heightPct: 65.52 },
            mobile: { topPct: 1.88, heightPct: 49.39 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑直订保障承诺带",
          nameEn: "Direct Booking Trust Band",
          layoutZh: "黑底四格述",
          layoutEn: "Dark Trust Band",
          noteZh: "全幅切换至 #000000 纯黑底板，以锐利白字与 2×2 轻量信息格阐述零中间商、专业托管与全天候礼宾保障。",
          noteEn: "Full-bleed #000000 band contrasting crisp white headings against four structured promises covering vetted operators and direct pricing.",
          bounds: {
            desktop: { topPct: 67.73, heightPct: 16.87 },
            mobile: { topPct: 51.27, heightPct: 23.54 }
          }
        },
        {
          index: "04",
          nameZh: "极简白底多栏页脚",
          nameEn: "Minimal White Footer",
          layoutZh: "白底多列脚",
          layoutEn: "Light Footer",
          noteZh: "收束于纯净 #FFFFFF 多栏目录与地球线标，保持全站建筑画册般的克制秩序。",
          noteEn: "Airy #FFFFFF closing footer pairing the minimal globe mark with structured sitemap columns and legal notices.",
          bounds: {
            desktop: { topPct: 84.6, heightPct: 15.4 },
            mobile: { topPct: 74.81, heightPct: 25.19 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://www.wander.com/changelog",
      desktopImg: "/catalog/wander/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/wander/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "白底极简子页导航",
          nameEn: "Minimal Subpage Navbar",
          layoutZh: "单行白顶栏",
          layoutEn: "Simple Bar",
          noteZh: "72px 纯白顶栏维持全站统一导航节奏与地球线标。",
          noteEn: "72px crisp white bar maintaining consistent global navigation across the changelog timeline.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.65 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "日志页导语区",
          nameEn: "Changelog Intro Band",
          layoutZh: "左对齐导语",
          layoutEn: "Page Intro",
          noteZh: "清爽 Instrument Sans 居中窄栏呈现更新日志标题与筛选引导。",
          noteEn: "Focused editorial header introducing product updates in crisp Instrument Sans typography.",
          bounds: {
            desktop: { topPct: 0.65, heightPct: 2.02 },
            mobile: { topPct: 0.58, heightPct: 1.56 }
          }
        },
        {
          index: "03",
          nameZh: "折扣码与功能更新流",
          nameEn: "Discount Code Release",
          layoutZh: "单栏图文流",
          layoutEn: "Article Entry",
          noteZh: "以日期侧签与宽幅界面截图详述折扣规则优化。",
          noteEn: "Date-anchored release block documenting discount code controls with clean product screenshots.",
          bounds: {
            desktop: { topPct: 2.67, heightPct: 10.53 },
            mobile: { topPct: 2.14, heightPct: 10.49 }
          }
        },
        {
          index: "04",
          nameZh: "自定义房源合集更新",
          nameEn: "Custom Collections Entry",
          layoutZh: "多图时间轴",
          layoutEn: "Feature Entry",
          noteZh: "展示房源合集管理后台与精选列表多状态界面图。",
          noteEn: "Detailed walkthrough of curated collection tooling illustrated with high-res dashboard captures.",
          bounds: {
            desktop: { topPct: 13.2, heightPct: 38.24 },
            mobile: { topPct: 12.63, heightPct: 36.91 }
          }
        },
        {
          index: "05",
          nameZh: "智能报价生成功能",
          nameEn: "Create Quote Entry",
          layoutZh: "图解更新块",
          layoutEn: "Feature Entry",
          noteZh: "配清晰步骤截图说明运营商自定义报价发送工作流。",
          noteEn: "Step-by-step release notes demonstrating custom operator quote generation and booking previews.",
          bounds: {
            desktop: { topPct: 51.44, heightPct: 32.9 },
            mobile: { topPct: 49.54, heightPct: 33.01 }
          }
        },
        {
          index: "06",
          nameZh: "自定义收费项更新",
          nameEn: "Custom Charges Entry",
          layoutZh: "紧凑更新条",
          layoutEn: "Compact Entry",
          noteZh: "收束费用配置与账单明细改动，排版延续克制留白。",
          noteEn: "Concise update block covering custom line-item fees and transparent checkout totals.",
          bounds: {
            desktop: { topPct: 84.34, heightPct: 10.66 },
            mobile: { topPct: 82.55, heightPct: 9.35 }
          }
        },
        {
          index: "07",
          nameZh: "订阅与品牌目录页脚",
          nameEn: "Newsletter & Footer",
          layoutZh: "多列白底脚",
          layoutEn: "Light Footer",
          noteZh: "底部整合邮箱订阅框与统一站点链接。",
          noteEn: "Closing footer pairing newsletter signup with clean multi-column company links.",
          bounds: {
            desktop: { topPct: 95, heightPct: 5 },
            mobile: { topPct: 91.9, heightPct: 8.1 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "wander-sec-01",
      index: "01",
      nameZh: "悬浮透明搜索顶栏",
      nameEn: "Floating Pill Search Header",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/wander/sections/01-header.webp",
      noteZh: "72px 极简顶栏居中嵌入全圆角三段式搜索胶囊与纯黑 Search 按钮，通透利落。",
      noteEn: "72px floating navbar centering a crisp pill search bar and solid-black Search button."
    },
    {
      id: "wander-sec-02",
      index: "02",
      nameZh: "实景建筑首屏与精选房源墙",
      nameEn: "Architectural Hero & Homes Grid",
      selector: "<div>",
      bbox: "1440 × 840px (y: 72px)",
      img: "/catalog/wander/sections/02-div.webp",
      noteZh: "52px Instrument Sans 紧密标题无缝衔接五列无框建筑摄影卡片墙。",
      noteEn: "Tight 52px Instrument Sans hero headline flowing directly into a crisp five-column luxury home grid."
    },
    {
      id: "wander-sec-03",
      index: "03",
      nameZh: "纯黑直订信任保障通栏",
      nameEn: "Pure Black Trust Promise Band",
      selector: "<div>",
      bbox: "1440 × 549px (y: 2204px)",
      img: "/catalog/wander/sections/03-div.webp",
      noteZh: "以stark 纯黑底板与极简线性图标强烈突出直订零中介价值主张。",
      noteEn: "Stark #000000 full-bleed band underscoring direct-from-operator bookings with crisp minimal icons."
    },
    {
      id: "wander-sec-04",
      index: "04",
      nameZh: "纯白极简多栏页脚",
      nameEn: "Airy White Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 501px (y: 2753px)",
      img: "/catalog/wander/sections/04-footer.webp",
      noteZh: "501px 高通透白底规整收纳多栏目录与品牌线标。",
      noteEn: "501px crisp white footer balancing structured directory columns with generous architectural margin."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白画廊主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "75.9%"
    },
    {
      roleZh: "纯黑保障带与胶囊钮",
      roleEn: "Pure Black Contrast",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "23.8%"
    },
    {
      roleZh: "柔和浅灰辅助底色",
      roleEn: "Soft Neutral Surface",
      cssVar: "--brand-surface",
      hex: "#F0F0F0",
      share: "0.5%"
    },
    {
      roleZh: "深炭黑主标题墨色",
      roleEn: "Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#202020",
      share: "0.5%"
    },
    {
      roleZh: "中性灰辅助文字色",
      roleEn: "Muted Metadata Gray",
      cssVar: "--brand-muted",
      hex: "#636363",
      share: "0.5%"
    },
    {
      roleZh: "直订省钱森林绿标",
      roleEn: "Direct Savings Green",
      cssVar: "--brand-accent",
      hex: "#008433",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "instrumentSans",
      freeAlternative: "Instrument Sans",
      size: "52px",
      weight: "550",
      lineHeight: "56px (1.08)",
      tracking: "-1.04px",
      cssSnippet:
        "font-family: \"Instrument Sans\", system-ui, sans-serif; font-size: 52px; font-weight: 500; line-height: 1.08; letter-spacing: -0.02em; color: #F7F7F7;"
    },
    {
      level: "H2 Section",
      detectedFamily: "instrumentSans",
      freeAlternative: "Instrument Sans",
      size: "16px",
      weight: "550",
      lineHeight: "20px (1.25)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Instrument Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 600; line-height: 1.25; color: #202020;"
    },
    {
      level: "Body Copy",
      detectedFamily: "instrumentSans",
      freeAlternative: "Inter",
      size: "18px",
      weight: "450",
      lineHeight: "24px (1.33)",
      tracking: "-0.16px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.33; letter-spacing: -0.01em; color: #202020;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角搜索主按钮",
      targetEn: "Black Pill Search CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px · bg #000000",
      cssSnippet:
        "height: 40px; padding: 0 16px; border-radius: 9999px; background: #000000; color: #F7F7F7; transition: transform 0.25s cubic-bezier(0.165, 0.84, 0.44, 1);"
    },
    {
      targetZh: "无框建筑摄影度假屋卡",
      targetEn: "Borderless Home Card",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.05)",
      shadow: "none",
      extra: "aspect-ratio: 4/3 · crisp photo edge",
      cssSnippet:
        "border-radius: 12px; border: 1px solid rgba(0, 0, 0, 0.05); overflow: hidden; box-shadow: none;"
    },
    {
      targetZh: "悬浮三段式搜索胶囊",
      targetEn: "Floating Search Capsule",
      radius: "9999px",
      border: "1px solid rgba(0, 0, 0, 0.05)",
      shadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
      extra: "height: 52px · bg #FFFFFF",
      cssSnippet:
        "height: 52px; border-radius: 9999px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.05); padding: 6px 6px 6px 20px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全圆角搜索按钮",
      targetEn: "Black Pill Search Button",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#F7F7F7",
      hoverBg: "#282828",
      hoverBorder: "#282828",
      hoverColor: "#FFFFFF",
      transition: "250ms cubic-bezier(0.165, 0.84, 0.44, 1)",
      cssSnippet:
        ".wander-search-btn { background: #000000; color: #F7F7F7; border-radius: 9999px; transition: background-color 250ms ease; }\n.wander-search-btn:hover { background: #282828; }"
    },
    {
      targetZh: "直订房源图片卡片",
      targetEn: "Vacation Home Photo Card",
      restBg: "#FFFFFF",
      restBorder: "rgba(0,0,0,0.05)",
      restColor: "#202020",
      hoverBg: "#F5F5F5",
      hoverBorder: "rgba(0,0,0,0.12)",
      hoverColor: "#000000",
      transition: "220ms ease",
      cssSnippet:
        ".wander-card { background: #FFFFFF; border: 1px solid rgba(0,0,0,0.05); border-radius: 12px; transition: all 220ms ease; }\n.wander-card:hover { background: #F5F5F5; border-color: rgba(0,0,0,0.12); }"
    }
  ]
};
