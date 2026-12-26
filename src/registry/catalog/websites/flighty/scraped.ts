import type { CatalogScrapedData } from "@/core/design-md";

export const flightyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://flighty.com/",
      desktopImg: "/catalog/flighty/pages/home-desktop.jpg",
      mobileImg: "/catalog/flighty/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深蓝横幅与极简白底顶栏",
          nameEn: "Cobalt Alert Strip & Minimal Header",
          layoutZh: "通知条加顶栏",
          layoutEn: "Banner + Clean Nav",
          noteZh: "实测总高 106px，顶部高亮 #032AFF 实时机场通告条，下方纯白导航配小飞机徽标、五项居中链接与右置 Get the app。",
          noteEn: "106px combined top band pairing the #032AFF Flighty Airports ribbon with a crisp white 5-link navbar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 0.63 }
          }
        },
        {
          index: "02",
          nameZh: "65px 标题、手持真机与环形通知流",
          nameEn: "65px Bold Hero, iPhone & Floating Alerts",
          layoutZh: "真机加浮卡",
          layoutEn: "iPhone + Alerts",
          noteZh: "纯白舞台居中 65px 紧字距粗体标题与苹果设计奖徽章，真机画面四周错落环绕透明轻阴影航班提醒浮卡与底部黑底分栏药丸。",
          noteEn: "Centered 65px tight-tracked headline and Apple Design Award seals framing a live Flighty iPhone ringed by translucent flight alerts.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 7.73 },
            mobile: { topPct: 0.63, heightPct: 6.37 }
          }
        },
        {
          index: "03",
          nameZh: "8 家媒体墙与深空雷达延误预测矩阵",
          nameEn: "Media Logo Wall & Midnight Delay Telemetry",
          layoutZh: "暗夜网格卡",
          layoutEn: "Dark Bento Grid",
          noteZh: "画面沉入 #05010D 深空夜幕，以 2×4 暗框媒体背书衔接 25 小时预测、控制塔实况、灵动岛等高对比航电圆角卡。",
          noteEn: "Transitions into #05010D cockpit black featuring 8 monochrome media tiles above delay radar, control tower, and Live Activities cards.",
          bounds: {
            desktop: { topPct: 8.5, heightPct: 33.5 },
            mobile: { topPct: 7.0, heightPct: 34.0 }
          }
        },
        {
          index: "04",
          nameZh: "亲友共享、Passport 护照与机场大屏矩阵",
          nameEn: "Flighty Friends, Passport & Airports Showcase",
          layoutZh: "白底矩阵卡",
          layoutEn: "3-Stage Bento",
          noteZh: "重返明净白灰底展开亲友同步、个人年度航线统计护照与 32 HRS 翻牌延误计时器，以及全球机场实时延误榜。",
          noteEn: "Clean off-white showcase highlighting Flighty Friends sharing, purple Passport globe, 32-hour split-flap clock, and live airport delays.",
          bounds: {
            desktop: { topPct: 42.0, heightPct: 48.0 },
            mobile: { topPct: 41.0, heightPct: 49.0 }
          }
        },
        {
          index: "05",
          nameZh: "苹果全生态设备合集与纯白四列页脚",
          nameEn: "Apple Ecosystem Lineup & 4-Column Footer",
          layoutZh: "全设备页脚",
          layoutEn: "Lineup + Footer",
          noteZh: "底部一字排开 Vision Pro / iPhone / Watch / MacBook / iPad 全平台真机合影，下接简洁四列站点目录与三城地理徽标。",
          noteEn: "Full-width Apple hardware lineup (Vision Pro to iPad) above a clean 4-column footer with Austin, Barcelona, and Oslo badges.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://flighty.com/pricing",
      desktopImg: "/catalog/flighty/pages/pricing-desktop.webp",
      mobileImg: "/catalog/flighty/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通告窄条与暗夜导航顶栏",
          nameEn: "Alert Strip & Midnight Nav Header",
          layoutZh: "通知条加顶栏",
          layoutEn: "Banner + Clean Nav",
          noteZh: "实测总高 106px，#032AFF 蓝色公告条下方承接深黑透明导航。",
          noteEn: "106px top band pairing the #032AFF live alert strip with the dark navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.59 },
            mobile: { topPct: 0, heightPct: 2.1 }
          }
        },
        {
          index: "02",
          nameZh: "Flighty Pro 主推卡、30 项对比表与礼品卡",
          nameEn: "Flighty Pro Card, Feature Matrix & Gift Cards",
          layoutZh: "紫卡加权益表",
          layoutEn: "Pro Card + Matrix",
          noteZh: "深空夜幕舞台展示 $4.99/月渐变紫票面卡（Annual / Weekly / Lifetime / Family 切换）及三十余项 Free 与 Pro 逐条对照矩阵。",
          noteEn: "Dark cockpit stage spotlighting the $4.99/mo violet ticket card above an exhaustive 30-row Free vs. Pro feature matrix.",
          bounds: {
            desktop: { topPct: 2.59, heightPct: 81.41 },
            mobile: { topPct: 2.1, heightPct: 82.9 }
          }
        },
        {
          index: "03",
          nameZh: "FAQ 折叠问答与暗夜四列页脚",
          nameEn: "FAQ Accordion & Midnight Sitemap Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "手风琴常见问题衔接深黑四列目录与品牌收尾。",
          noteEn: "Collapsible FAQ cards closing cleanly with the dark 4-column footer.",
          bounds: {
            desktop: { topPct: 84.0, heightPct: 16.0 },
            mobile: { topPct: 85.0, heightPct: 15.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "飞行护照",
      titleEn: "Passport",
      path: "/passport",
      url: "https://flighty.com/passport",
      desktopImg: "/catalog/flighty/pages/changelog-desktop.webp",
      mobileImg: "/catalog/flighty/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通告窄条与暗夜导航顶栏",
          nameEn: "Alert Strip & Midnight Nav Header",
          layoutZh: "通知条加顶栏",
          layoutEn: "Banner + Clean Nav",
          noteZh: "实测总高 106px，保持全站统一导航节奏。",
          noteEn: "106px header preserving navigation continuity.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.5 },
            mobile: { topPct: 0, heightPct: 3.9 }
          }
        },
        {
          index: "02",
          nameZh: "紫色矩阵护照主图与三大航旅洞察卡",
          nameEn: "Matrix Passport Stage & 3 Insight Cards",
          layoutZh: "护照加三卡",
          layoutEn: "Hero + 3-Col Cards",
          noteZh: "机场字符点阵紫光背景衬托实体感 Flighty Passport 真机画面，下方三列并排年度地图、延迟翻牌钟与高频执飞机型卡。",
          noteEn: "Split-flap dot matrix violet backdrop behind the Passport iPhone above 3 vertical insight cards (Passport, 32 HRS Delay, B737-800).",
          bounds: {
            desktop: { topPct: 4.5, heightPct: 75.5 },
            mobile: { topPct: 3.9, heightPct: 78.1 }
          }
        },
        {
          index: "03",
          nameZh: "暗夜四列站点目录页脚",
          nameEn: "Midnight 4-Column Sitemap Footer",
          layoutZh: "暗夜四列脚",
          layoutEn: "Dark 4-Col Footer",
          noteZh: "深空底收束全页并保留城市图标署名。",
          noteEn: "Concludes with the dark 4-column footer and city badges.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 82.0, heightPct: 18.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "实时机场",
      titleEn: "Airports",
      path: "/airports",
      url: "https://flighty.com/airports",
      desktopImg: "/catalog/flighty/pages/docs-desktop.webp",
      mobileImg: "/catalog/flighty/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "搜索 Ctrl+K 与 TV Mode 专用顶栏",
          nameEn: "Airport Search & TV Mode Utility Header",
          layoutZh: "左标中搜钮",
          layoutEn: "Logo + Search + TV",
          noteZh: "实测高 64px，悬浮半透明胶囊顶栏居中嵌入机场 Ctrl+K 搜索框与深灰 TV Mode 大屏切换钮。",
          noteEn: "64px utility bar integrating centered Ctrl+K airport search and dark TV Mode toggle.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.93 },
            mobile: { topPct: 0, heightPct: 1.94 }
          }
        },
        {
          index: "02",
          nameZh: "全球延误状态点位地图与北美实时排行表",
          nameEn: "Live Delay Map & Ranked Airport Table",
          layoutZh: "地图加排表",
          layoutEn: "Map + Delay Table",
          noteZh: "上方呈现实景浅黄绿点位航图，下方以高密度纯白细线表格实时列出主要机场延误分钟数、取消率与气象预警。",
          noteEn: "Top live airport status map flowing into a structured hairline delay & ground-stop table ranked by disruption severity.",
          bounds: {
            desktop: { topPct: 1.93, heightPct: 95.07 },
            mobile: { topPct: 1.94, heightPct: 95.06 }
          }
        },
        {
          index: "03",
          nameZh: "免责声明与极简法律底栏",
          nameEn: "Data Disclaimer & Minimal Legal Footer",
          layoutZh: "声明极简脚",
          layoutEn: "Notice + Legal",
          noteZh: "底部轻量展示机场数据时效说明与 Terms / Privacy 链接。",
          noteEn: "Lightweight closing disclaimer bar with Terms and Privacy links.",
          bounds: {
            desktop: { topPct: 97.0, heightPct: 3.0 },
            mobile: { topPct: 97.0, heightPct: 3.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "flighty-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 106px (y: 0px)",
      img: "/catalog/flighty/sections/01-header.webp",
      nameZh: "深蓝新特性条与极简纯白导航",
      nameEn: "Cobalt Alert Ribbon & Pure White Navbar",
      noteZh: "106px 组合顶栏采用高饱和 #032AFF 机场实况引流条配极简纯白五项链接与右置 Get the app 入口。",
      noteEn: "106px top band pairing the vivid #032AFF alert ribbon with crisp white navigation links."
    },
    {
      id: "flighty-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 106px)",
      img: "/catalog/flighty/sections/02-hero.webp",
      nameZh: "65px 粗体标题、获奖徽章与手持真机浮卡",
      nameEn: "65px Headline, Award Seals & Hand-Held iPhone",
      noteZh: "纯白舞台中央单手持握显示北美实时航线的 iPhone，左右环绕高真实度登机口/延误推送浮卡与黑底切换药丸。",
      noteEn: "Hand-held Flighty iPhone centered under a 65px tight-tracked headline flanked by translucent alert notifications."
    },
    {
      id: "flighty-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1180px)",
      img: "/catalog/flighty/sections/03-section.webp",
      nameZh: "深空夜幕媒体墙与暗黑导航标题过渡",
      nameEn: "Cockpit Midnight Press Wall & Feature Lead",
      noteZh: "沉浸式切入 #05010D 深空夜幕，以 2×4 单色高质感矩形卡片陈列 CNBC、CNN、WSJ、TechCrunch 等八家报道背书。",
      noteEn: "Dramatic #05010D midnight band presenting 8 monochrome press tiles above the dark telemetry showcase."
    },
    {
      id: "flighty-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2120px)",
      img: "/catalog/flighty/sections/04-section.webp",
      nameZh: "深色延迟雷达双卡：25 小时先知与控制塔预警",
      nameEn: "Dark Telemetry Cards: Early Prediction & Control Tower",
      noteZh: "高对比深空圆角卡展示飞机前序航段追踪与塔台天气延误预警图景，红绿琥珀航空语义色一眼分辨。",
      noteEn: "High-contrast bento cards illustrating incoming-plane tracking and control-tower disruption alerts."
    },
    {
      id: "flighty-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 106px)",
      img: "/catalog/flighty/sections/05-pricing-tiers.webp",
      nameZh: "Flighty Pro 票面渐变计费卡与 30 项对比矩阵",
      nameEn: "Flighty Pro Violet Ticket & Feature Matrix",
      noteZh: "紫色光效 $4.99/月撕口票面卡内置 Annual/Weekly/Lifetime/Family 周期签，下方紧接清晰钩叉权益表。",
      noteEn: "Perforated violet ticket pricing card with billing cycle pills above a structured Free vs. Pro table."
    },
    {
      id: "flighty-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 620px (y: 13238px)",
      img: "/catalog/flighty/sections/06-footer.webp",
      nameZh: "苹果全设备真机陈列与四列纯白页脚",
      nameEn: "Apple Lineup & Crisp 4-Column White Footer",
      noteZh: "Vision Pro 至 iPad 横向排阵收束全站设备兼容力，底部纯白四列目录配三座研发城市彩色图标章。",
      noteEn: "Vision Pro to iPad hardware showcase flowing into a clean 4-column white sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "首屏与真机展示纯白画布",
      roleEn: "Hero Pure White",
      cssVar: "--brand-c1",
      hex: "#FFFFFF",
      share: "59.2%"
    },
    {
      roleZh: "中段暗黑特性与航线雷达底色",
      roleEn: "Cockpit Midnight",
      cssVar: "--brand-c2",
      hex: "#05010D",
      share: "24.4%"
    },
    {
      roleZh: "深色区高密数据卡片表面",
      roleEn: "Obsidian Surface",
      cssVar: "--brand-c3",
      hex: "#0D0A14",
      share: "2.9%"
    },
    {
      roleZh: "航电地图与夜间仪表盘衬底",
      roleEn: "Deep Radar Navy",
      cssVar: "--brand-c4",
      hex: "#010A1A",
      share: "2.9%"
    },
    {
      roleZh: "顶部发布横幅与核心链接高亮",
      roleEn: "Signal Cobalt",
      cssVar: "--brand-c5",
      hex: "#032AFF",
      share: "0.7%"
    },
    {
      roleZh: "延误预警与紧急航班变动标签",
      roleEn: "Delay Alert Red",
      cssVar: "--brand-c6",
      hex: "#C91A1A",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SF Pro Display / system-ui",
      freeAlternative: "Inter",
      size: "65px",
      weight: "700",
      lineHeight: "78px",
      tracking: "-1px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 65px; font-weight: 700; line-height: 78px; letter-spacing: -1px; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "SF Pro Display / system-ui",
      freeAlternative: "Inter",
      size: "56px",
      weight: "700",
      lineHeight: "56px",
      tracking: "-0.28px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 56px; font-weight: 700; line-height: 56px; letter-spacing: -0.28px; color: #FFFFFF;"
    },
    {
      level: "H3 Feature",
      detectedFamily: "SF Pro Display / system-ui",
      freeAlternative: "Inter",
      size: "44px",
      weight: "700",
      lineHeight: "48.4px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 44px; font-weight: 700; line-height: 48.4px; letter-spacing: 0px; color: #FFFFFF;"
    },
    {
      level: "Banner / Meta",
      detectedFamily: "SF Pro Text / system-ui",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "16.8px",
      tracking: "0px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 500; line-height: 16.8px; letter-spacing: 0px; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部 39px 钴蓝公告条叠接 64px 居中极简导航",
      targetEn: "Top Utility Bar",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "39px announcement strip + 64px centered nav · max-w 1200px",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 39px announcement strip + 64px centered nav · max-w 1200px */"
    },
    {
      targetZh: "真机前方悬浮圆润深色分段胶囊，当前态以琥珀金高亮",
      targetEn: "Floating Stage Dock",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "9999px pill container · dark #16131F · active gold pill",
      cssSnippet: "border-radius: 8px; border: 1px solid transparent; /* 9999px pill container · dark #16131F · active gold pill */"
    },
    {
      targetZh: "18px 圆角浅白通知卡片错落排布于真机两侧",
      targetEn: "Alert Stream Cards",
      radius: "18px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "18px radius · white frosted cards · hairline elevation",
      cssSnippet: "border-radius: 18px; border: 1px solid transparent; /* 18px radius · white frosted cards · hairline elevation */"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "悬停或切换阶段时由暗灰文字切为高饱和琥珀金实心胶囊",
      targetEn: "Stage Dock Pill",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#C9C9C9",
      hoverBg: "#FFCA28",
      hoverBorder: "transparent",
      hoverColor: "#05010D",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".flighty-interactive { background: transparent; border-color: transparent; color: #C9C9C9; transition: all 180ms ease; }\n.flighty-interactive:hover { background: #FFCA28; border-color: transparent; color: #05010D; }"
    },
    {
      targetZh: "导航项悬停提升至纯黑高对比",
      targetEn: "Nav Item",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#52525B",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".flighty-interactive { background: transparent; border-color: transparent; color: #52525B; transition: all 180ms ease; }\n.flighty-interactive:hover { background: transparent; border-color: transparent; color: #000000; }"
    }
  ]
};
