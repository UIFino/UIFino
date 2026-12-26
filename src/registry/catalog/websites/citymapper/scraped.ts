import type { CatalogScrapedData } from "@/core/design-md";

export const citymapperScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "940px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://citymapper.com/",
      desktopImg: "/catalog/citymapper/pages/home-desktop.webp",
      mobileImg: "/catalog/citymapper/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白色单行顶栏",
          nameEn: "Minimal White Navbar",
          layoutZh: "单行白顶栏",
          layoutEn: "Simple Bar",
          noteZh: "高度 56px，白底居中排布 Citymapper 绿标与紧凑城市切换入口，干净利落无多余下拉干扰。",
          noteEn: "56px crisp white header centering the green Citymapper icon/wordmark with clean navigation controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.21 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "路线检索首屏与鲜绿下载区",
          nameEn: "Journey Planner & Green App Bands",
          layoutZh: "居中叠层带",
          layoutEn: "Stacked Bands",
          noteZh: "纯白标题（Making Cities Usable）之下依次堆叠钢蓝路线规划卡片（#417193）、交通绿（#37AB2F）App 展示带、城市地图球及 B2G / 广告双栏。",
          noteEn: "Stacks a steel-blue web journey card (#417193), vibrant transit-green (#37AB2F) app band, world coverage map, and Cities/Ads rows.",
          bounds: {
            desktop: { topPct: 1.21, heightPct: 55.69 },
            mobile: { topPct: 0.7, heightPct: 38.82 }
          }
        },
        {
          index: "03",
          nameZh: "AI 能力更新资讯卡片",
          nameEn: "AI Powers News Card",
          layoutZh: "三列资讯卡",
          layoutEn: "3-Col News",
          noteZh: "浅灰（#F6F6F6）背景网格开启新闻专栏，首排展示 AI 路线功能、UChicago 校园版与 2025 年度总结封面。",
          noteEn: "News stream row over #F6F6F6 highlighting AI routing updates, UChicago launch, and 2025 annual wrap-up.",
          bounds: {
            desktop: { topPct: 56.9, heightPct: 8.17 },
            mobile: { topPct: 39.52, heightPct: 14.21 }
          }
        },
        {
          index: "04",
          nameZh: "公交体验优化动态条",
          nameEn: "Bus Experience Update",
          layoutZh: "三列资讯卡",
          layoutEn: "3-Col News",
          noteZh: "图文并排展示实时公交车厢拥挤度与列车方向提示功能更新。",
          noteEn: "Editorial updates showcasing improved bus riding cues and train direction hints.",
          bounds: {
            desktop: { topPct: 65.07, heightPct: 7.82 },
            mobile: { topPct: 53.73, heightPct: 9.35 }
          }
        },
        {
          index: "05",
          nameZh: "加入 Via 与全美新城扩展",
          nameEn: "Via Merger & US Cities",
          layoutZh: "双行资讯卡",
          layoutEn: "News Rows",
          noteZh: "持续以轻量平铺卡片记录公司并购、CLUB 功能免费化以及美国新开通城市。",
          noteEn: "Clean flat news cards covering the Via partnership, CLUB features going free, and new US launches.",
          bounds: {
            desktop: { topPct: 72.89, heightPct: 17.42 },
            mobile: { topPct: 63.08, heightPct: 26.92 }
          }
        },
        {
          index: "06",
          nameZh: "深炭灰居中品牌页脚",
          nameEn: "Centered Charcoal Footer",
          layoutZh: "居中暗页脚",
          layoutEn: "Dark Footer",
          noteZh: "高度 447px，#4A4A4A 深炭灰底板居中陈列 Citymapper 标语、简明链接与双端商店下载徽章。",
          noteEn: "447px #4A4A4A charcoal footer centering the brand tagline, clean horizontal links, and app store badges.",
          bounds: {
            desktop: { topPct: 90.31, heightPct: 9.69 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "citymapper-sec-01",
      index: "01",
      nameZh: "极简白色品牌顶栏",
      nameEn: "Minimal White Header",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/citymapper/sections/01-header.webp",
      noteZh: "56px 紧凑清爽白底顶栏，左侧保留标志性圆角交通绿箭头图标与 Citymapper 字标。",
      noteEn: "56px airy white bar anchored by the signature transit-green rounded-square icon and wordmark."
    },
    {
      id: "citymapper-sec-02",
      index: "02",
      nameZh: "路线搜索与鲜绿下载通栏",
      nameEn: "Planner & Green Download Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 56px)",
      img: "/catalog/citymapper/sections/02-div.webp",
      noteZh: "钢蓝（#417193）Web 规划框与交通绿（#37AB2F）App 宣传带上下无缝叠放，直达出行核心需求。",
      noteEn: "Stacked #417193 steel-blue route planner card and #37AB2F transit-green mobile app banner."
    },
    {
      id: "citymapper-sec-03",
      index: "03",
      nameZh: "AI 导航与年度回顾新闻流",
      nameEn: "AI Routing News Trio",
      selector: "<article>",
      bbox: "1440 × 377px (y: 2626px)",
      img: "/catalog/citymapper/sections/03-article.webp",
      noteZh: "3 列简洁图文卡片展示最新城市功能与大字号 2025 绿底年度回顾封面。",
      noteEn: "3-column flat article strip featuring bright green editorial covers and concise summaries."
    },
    {
      id: "citymapper-sec-04",
      index: "04",
      nameZh: "公交体验优化更新条目",
      nameEn: "Bus Experience Update Row",
      selector: "<article>",
      bbox: "1440 × 361px (y: 3003px)",
      img: "/catalog/citymapper/sections/04-article.webp",
      noteZh: "以轻量地铁图符号配精炼文案直观讲解日常通勤体验升级。",
      noteEn: "Clean typographic announcement cards illustrating improved bus navigation and train direction cues."
    },
    {
      id: "citymapper-sec-05",
      index: "05",
      nameZh: "加入 Via 品牌动态行",
      nameEn: "Via Partnership Update Row",
      selector: "<article>",
      bbox: "1440 × 360px (y: 3364px)",
      img: "/catalog/citymapper/sections/05-article.webp",
      noteZh: "延续 940px 居中窄栏网格，保证信息密度克制且易扫读。",
      noteEn: "Maintains the crisp 940px centered editorial grid with flat photography and zero shadow clutter."
    },
    {
      id: "citymapper-sec-06",
      index: "06",
      nameZh: "美国新城扩展新闻尾行",
      nameEn: "US City Launches Row",
      selector: "<article>",
      bbox: "1440 × 444px (y: 3724px)",
      img: "/catalog/citymapper/sections/06-article.webp",
      noteZh: "以城市地图缩略图与“All News”绿字外链 cleanly 收尾资讯板块。",
      noteEn: "Concludes the news stream with crisp city thumbnails and a clean green 'All News' link."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "66.3%"
    },
    {
      roleZh: "浅雾灰新闻区块底",
      roleEn: "Soft Gray Surface",
      cssVar: "--brand-surface",
      hex: "#F6F6F6",
      share: "17.3%"
    },
    {
      roleZh: "交通信号绿品牌主色",
      roleEn: "Transit Signal Green",
      cssVar: "--brand-accent",
      hex: "#37AB2F",
      share: "7.4%"
    },
    {
      roleZh: "深炭灰页脚与标题色",
      roleEn: "Charcoal Footer & Title",
      cssVar: "--brand-muted",
      hex: "#4A4A4A",
      share: "5.6%"
    },
    {
      roleZh: "钢青蓝路线规划卡片",
      roleEn: "Steel Blue Planner Band",
      cssVar: "--brand-blue",
      hex: "#417193",
      share: "2.4%"
    },
    {
      roleZh: "深墨灰正文阅读墨色",
      roleEn: "Dark Slate Body Ink",
      cssVar: "--brand-ink",
      hex: "#383838",
      share: "0.5%"
    },
    {
      roleZh: "极简浅灰分割线色",
      roleEn: "Subtle Hairline Border",
      cssVar: "--brand-border",
      hex: "#E5E5E5",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "proxima-soft",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "700",
      lineHeight: "48.4px (1.10)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 700; line-height: 1.1; color: #4A4A4A;"
    },
    {
      level: "H2 Band Title",
      detectedFamily: "proxima-soft",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "700",
      lineHeight: "44px (1.10)",
      tracking: "-0.01em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1.1; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "proxima-soft",
      freeAlternative: "DM Sans",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #383838;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "交通绿圆角行动按钮（GO / Tell me more）",
      targetEn: "Transit Green Pill CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · bg #267B20 · ink #FFFFFF",
      cssSnippet:
        "height: 36px; padding: 0 18px; border-radius: 6px; background: #267B20; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "全幅钢蓝/翠绿主题色带",
      targetEn: "Flat Color Utility Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #417193 / #37AB2F",
      cssSnippet:
        "width: 100%; background: #37AB2F; color: #FFFFFF; padding: 48px 24px;"
    },
    {
      targetZh: "极简扁平新闻图文卡片",
      targetEn: "Flat News Article Card",
      radius: "8px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "background: #FFFFFF · clean thumbnail top",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 8px; overflow: hidden; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "交通绿核心按钮（GO / Tell me more）",
      targetEn: "Transit Green Button",
      restBg: "#267B20",
      restBorder: "#267B20",
      restColor: "#FFFFFF",
      hoverBg: "#1F661A",
      hoverBorder: "#1F661A",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet:
        ".cm-btn { background: #267B20; color: #FFFFFF; border-radius: 6px; transition: background-color 160ms ease; }\n.cm-btn:hover { background: #1F661A; }"
    },
    {
      targetZh: "浅底文字导航链接（All News）",
      targetEn: "Green Editorial Link",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#267B20",
      hoverBg: "#EDF7EC",
      hoverBorder: "#37AB2F",
      hoverColor: "#1F661A",
      transition: "150ms ease",
      cssSnippet:
        ".cm-link { color: #267B20; transition: color 150ms ease; }\n.cm-link:hover { color: #1F661A; }"
    }
  ]
};
