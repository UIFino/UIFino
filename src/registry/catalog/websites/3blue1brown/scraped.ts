import type { CatalogScrapedData } from "@/core/design-md";

export const threeBlueOneBrownScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.3blue1brown.com/",
      desktopImg: "/catalog/3blue1brown/pages/home-desktop.webp",
      mobileImg: "/catalog/3blue1brown/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑剧场数学首屏",
          nameEn: "Dark Theater Math Hero",
          layoutZh: "暗黑剧场屏",
          layoutEn: "Dark Theater",
          noteZh: "纯黑画布承托 Manim 标志性几何动效视频缩略图与细字重导览标题。",
          noteEn: "Deep black stage highlighting Manim-rendered visual math animations with light Figtree navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 24.6 },
            mobile: { topPct: 0, heightPct: 11.35 }
          }
        },
        {
          index: "02",
          nameZh: "多渠道关注与订阅条",
          nameEn: "Follow & Subscribe Strip",
          layoutZh: "浅灰订阅条",
          layoutEn: "Follow Strip",
          noteZh: "切换至 #FAFAFA 亮白纸面，集中摆放 YouTube、邮件订阅与社媒入口。",
          noteEn: "Transitions to crisp #FAFAFA paper housing YouTube, newsletter, and social links.",
          bounds: {
            desktop: { topPct: 24.6, heightPct: 7.08 },
            mobile: { topPct: 11.35, heightPct: 9.02 }
          }
        },
        {
          index: "03",
          nameZh: "精选视觉数学课程库",
          nameEn: "Visual Math Lesson Grid",
          layoutZh: "双列课程墙",
          layoutEn: "Lesson Grid",
          noteZh: "线性代数、微积分、神经网络等主题缩略图卡片整齐排布于亮白网格。",
          noteEn: "Structured grid surfacing linear algebra, calculus, and neural network visual lessons.",
          bounds: {
            desktop: { topPct: 31.68, heightPct: 22.82 },
            mobile: { topPct: 20.37, heightPct: 33.41 }
          }
        },
        {
          index: "04",
          nameZh: "Patreon 创作赞助模块",
          nameEn: "Patreon Supporter Band",
          layoutZh: "图文赞助带",
          layoutEn: "Supporter Band",
          noteZh: "配搭 #006CA8 数学蓝主按钮说明社区资助与无广告独立制作模式。",
          noteEn: "Pairs the #006CA8 blue supporter button with concise copy explaining ad-free math filmmaking.",
          bounds: {
            desktop: { topPct: 54.5, heightPct: 14.61 },
            mobile: { topPct: 53.78, heightPct: 18.23 }
          }
        },
        {
          index: "05",
          nameZh: "人才招募与协作介绍",
          nameEn: "Talent & Collaboration",
          layoutZh: "图文招募带",
          layoutEn: "Talent Row",
          noteZh: "向数学可视化工程师与动效创作者介绍团队协作机会。",
          noteEn: "Invites math visualization engineers and animators to collaborate on future lessons.",
          bounds: {
            desktop: { topPct: 69.11, heightPct: 15.54 },
            mobile: { topPct: 72.01, heightPct: 11.55 }
          }
        },
        {
          index: "06",
          nameZh: "播客节目与简洁页脚",
          nameEn: "Podcast & Minimal Footer",
          layoutZh: "播客加页脚",
          layoutEn: "Podcast Footer",
          noteZh: "收束 3b1b 播客推荐卡片与清爽单行版权备案信息。",
          noteEn: "Closes with podcast highlights and a calm single-row legal and contact footer.",
          bounds: {
            desktop: { topPct: 84.65, heightPct: 15.35 },
            mobile: { topPct: 83.56, heightPct: 16.44 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "3b1b-sec-01",
      index: "01",
      nameZh: "暗黑剧场式数学主视觉",
      nameEn: "Dark Theater Math Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/3blue1brown/sections/01-header.webp",
      noteZh: "高对比纯黑底板突出蓝褐双色虹膜徽标与几何可视化影片。",
      noteEn: "High-contrast black stage showcasing the iconic blue-brown iris mark and animated geometry."
    },
    {
      id: "3b1b-sec-02",
      index: "02",
      nameZh: "社交与通讯订阅引导带",
      nameEn: "Follow & Updates Band",
      selector: "<section>",
      bbox: "1440 × 250px (y: 869px)",
      img: "/catalog/3blue1brown/sections/02-section.webp",
      noteZh: "由暗转明的 #FAFAFA 过渡带集中提供订阅更新与社群入口。",
      noteEn: "Clean #FAFAFA transition row collecting newsletter and community channel links."
    },
    {
      id: "3b1b-sec-03",
      index: "03",
      nameZh: "核心专题课程缩略图墙",
      nameEn: "Featured Lessons Grid",
      selector: "<section>",
      bbox: "1440 × 806px (y: 1119px)",
      img: "/catalog/3blue1brown/sections/03-section.webp",
      noteZh: "大比例黑底教学图卡自带极高识别度，搭配简洁衬线摘要。",
      noteEn: "Dark mathematical frame thumbnails stand crisply against the airy alabaster reading ground."
    },
    {
      id: "3b1b-sec-04",
      index: "04",
      nameZh: "读者赞助与蓝色主行动",
      nameEn: "Patreon Support Section",
      selector: "<section>",
      bbox: "1440 × 516px (y: 1925px)",
      img: "/catalog/3blue1brown/sections/04-section.webp",
      noteZh: "圆角 10px 蓝底按钮配合温和说明文案引导成为长期支持者。",
      noteEn: "10px-radius blue action button paired with calm copy inviting long-term reader support."
    },
    {
      id: "3b1b-sec-05",
      index: "05",
      nameZh: "开源人才与团队共创带",
      nameEn: "3b1b Talent Callout",
      selector: "<section>",
      bbox: "1440 × 549px (y: 2441px)",
      img: "/catalog/3blue1brown/sections/05-section.webp",
      noteZh: "以轻松直接的杂志排版介绍可视化人才计划与项目合作。",
      noteEn: "Editorial split block introducing the talent fellowship and creative math collaboration."
    },
    {
      id: "3b1b-sec-06",
      index: "06",
      nameZh: "播客专栏收束模块",
      nameEn: "Podcast Closing Band",
      selector: "<section>",
      bbox: "1440 × 433px (y: 2990px)",
      img: "/catalog/3blue1brown/sections/06-section.webp",
      noteZh: "柔和浅灰底板收束音频访谈专题与简洁页脚链接。",
      noteEn: "Quiet closing section surfacing the podcast episodes above a slim bottom bar."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑剧场演示画布",
      roleEn: "Pure Theater Black",
      cssVar: "--b1b-theater",
      hex: "#000000",
      share: "60.9%"
    },
    {
      roleZh: "清爽雪白阅读纸面",
      roleEn: "Crisp Reading Alabaster",
      cssVar: "--b1b-canvas",
      hex: "#FAFAFA",
      share: "38.4%"
    },
    {
      roleZh: "纯白卡片内表面",
      roleEn: "Pure Card Surface",
      cssVar: "--b1b-surface",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "虹膜天蓝视觉主色",
      roleEn: "Iris Sky Blue",
      cssVar: "--b1b-iris-blue",
      hex: "#74C0E3",
      share: "0.5%"
    },
    {
      roleZh: "虹膜暖褐品牌辅色",
      roleEn: "Iris Warm Brown",
      cssVar: "--b1b-iris-brown",
      hex: "#8C6239",
      share: "0.5%"
    },
    {
      roleZh: "高对比操作湛蓝",
      roleEn: "Supporter Action Blue",
      cssVar: "--b1b-accent",
      hex: "#006CA8",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Figtree Variable",
      freeAlternative: "Inter",
      size: "31.5px",
      weight: "400",
      lineHeight: "47.25px (1.50)",
      tracking: "0.05em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 31.5px; font-weight: 400; line-height: 1.5; letter-spacing: 0.05em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Figtree Variable",
      freeAlternative: "Inter",
      size: "25.2px",
      weight: "400",
      lineHeight: "37.8px (1.50)",
      tracking: "0.05em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 25.2px; font-weight: 400; line-height: 1.5; letter-spacing: 0.05em; color: #111114;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Source Serif 4 Variable",
      freeAlternative: "Source Serif 4",
      size: "16.8px",
      weight: "400",
      lineHeight: "33.6px (2.00)",
      tracking: "0em",
      cssSnippet: "font-family: \"Source Serif 4\", Georgia, serif; font-size: 16.8px; font-weight: 400; line-height: 2.0; color: #111114;"
    },
    {
      level: "Formula & Meta",
      detectedFamily: "Source Serif 4 Variable",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 400; color: #57575F;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "赞助支持主行动按钮",
      targetEn: "Supporter Action Button",
      radius: "10px",
      border: "none",
      shadow: "none",
      extra: "height: 50px · bg: #006CA8 · ink: #FFFFFF",
      cssSnippet: "background: #006CA8; color: #FFFFFF; border-radius: 10px; height: 50px; padding: 0 18px; font-weight: 500;"
    },
    {
      targetZh: "黑底课程演示缩略图卡",
      targetEn: "Dark Lesson Media Card",
      radius: "8px",
      border: "1px solid #DCDCE0",
      shadow: "none",
      extra: "16:9 Manim frame · flat layout",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DCDCE0; border-radius: 8px; overflow: hidden;"
    },
    {
      targetZh: "松散书页阅读正文栏",
      targetEn: "Airy Editorial Reading Well",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "max-width: 1200px · line-height: 2.0",
      cssSnippet: "max-width: 1200px; margin: 0 auto; font-family: \"Source Serif 4\", serif; line-height: 2.0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "蓝底赞助主按钮",
      targetEn: "Supporter Blue Button",
      restBg: "#006CA8",
      restBorder: "#006CA8",
      restColor: "#FFFFFF",
      hoverBg: "#005585",
      hoverBorder: "#005585",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".b1b-btn { background: #006CA8; color: #FFFFFF; border-radius: 10px; transition: background 150ms ease; }\n.b1b-btn:hover { background: #005585; }"
    },
    {
      targetZh: "浅底专题卡片链接",
      targetEn: "Lesson Card Surface",
      restBg: "#FFFFFF",
      restBorder: "#DCDCE0",
      restColor: "#111114",
      hoverBg: "#EFF6FB",
      hoverBorder: "#74C0E3",
      hoverColor: "#006CA8",
      transition: "150ms ease",
      cssSnippet: ".b1b-card { background: #FFFFFF; border: 1px solid #DCDCE0; border-radius: 8px; transition: all 150ms ease; }\n.b1b-card:hover { background: #EFF6FB; border-color: #74C0E3; }"
    }
  ]
};
