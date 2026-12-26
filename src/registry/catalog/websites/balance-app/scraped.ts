import type { CatalogScrapedData } from "@/core/design-md";

export const balanceAppScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://balanceapp.com/",
      desktopImg: "/catalog/balance-app/pages/home-desktop.jpg",
      mobileImg: "/catalog/balance-app/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑毛玻璃顶栏",
          nameEn: "Dark Blur Sticky Header",
          layoutZh: "左右两段式",
          layoutEn: "2-Zone Blur Bar",
          noteZh: "高度 78px，半透明深黑底配 blur(16px) 模糊，左置 The Mind Company 彩点标识，右列极简文字导航。",
          noteEn: "78px height with blur(16px) translucent obsidian surface, colorful Mind Company mark left, four text links right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.75 },
            mobile: { topPct: 0, heightPct: 0.93 }
          }
        },
        {
          index: "02",
          nameZh: "纯白巨圆角居中首屏卡",
          nameEn: "White Rounded Hero Card",
          layoutZh: "黑框嵌白卡",
          layoutEn: "Framed White Card",
          noteZh: "暗黑 #0A0A0B 画布内嵌大圆角纯白卡片，正中依次排布蓝青 B 标、88px Graphik 粗标题与纯黑满圆试用按钮。",
          noteEn: "Large-radius #FEFEFD white slab inset on #0A0A0B dark canvas, centering the B icon, 88px Graphik H1, and black pill CTA.",
          bounds: {
            desktop: { topPct: 0.75, heightPct: 7.97 },
            mobile: { topPct: 0.93, heightPct: 6.67 }
          }
        },
        {
          index: "03",
          nameZh: "彩点徽标与运作原理导语",
          nameEn: "How It Works Dark Intro",
          layoutZh: "居中暗场段",
          layoutEn: "Centered Dark Band",
          noteZh: "黑底居中陈列六色圆点串联徽标与 How it works 章节导语，引出下方交互式个性化步骤卡。",
          noteEn: "Centered six-dot colorful emblem and How it works subheading on pure #0A0A0B dark canvas introducing the step stack.",
          bounds: {
            desktop: { topPct: 8.72, heightPct: 4.06 },
            mobile: { topPct: 7.6, heightPct: 3.63 }
          }
        },
        {
          index: "04",
          nameZh: "三段式问答与音频波形步骤卡",
          nameEn: "3-Step Personalization Stack",
          layoutZh: "三卡左文右图",
          layoutEn: "3 Stacked Split",
          noteZh: "三张大圆角纯白卡纵向叠排，左侧大字说明配合右侧人像与彩色对话胶囊、声波轨道呈现自适应冥想机制。",
          noteEn: "Three stacked white rounded cards pairing left editorial copy with right portraits, pastel prompt chips, and audio waveforms.",
          bounds: {
            desktop: { topPct: 12.78, heightPct: 20.93 },
            mobile: { topPct: 11.23, heightPct: 15.99 }
          }
        },
        {
          index: "05",
          nameZh: "免费与订阅双列权益对比卡",
          nameEn: "Free vs. Subscription Card",
          layoutZh: "暗灰双列卡",
          layoutEn: "2-Col Tier Card",
          noteZh: "黑底上以 #1E1E22 炭灰大圆角容器并列 Free 与 With a subscription 权益清单，下方以克制脚注披露年费价格。",
          noteEn: "Single #1E1E22 dark rounded panel comparing Free and subscription perks in two clean columns with transparent pricing notes.",
          bounds: {
            desktop: { topPct: 33.71, heightPct: 7.99 },
            mobile: { topPct: 27.22, heightPct: 10.69 }
          }
        },
        {
          index: "06",
          nameZh: "Google Play 年度应用荣誉带",
          nameEn: "Google Play Best of 2021 Band",
          layoutZh: "居中背书带",
          layoutEn: "Centered Award",
          noteZh: "纯黑留白区突出 Google Play Best of 2021 获奖背书与 4.9 星评分，搭配 #1F72B5 深蓝胶囊了解按钮。",
          noteEn: "Minimal #0A0A0B trust band featuring the Google Play Best of 2021 award, 4.9-star proof, and #1F72B5 pill button.",
          bounds: {
            desktop: { topPct: 41.7, heightPct: 4.9 },
            mobile: { topPct: 37.91, heightPct: 4.31 }
          }
        },
        {
          index: "07",
          nameZh: "薄荷浅青视频原理说明卡",
          nameEn: "Mint Personalized Video Card",
          layoutZh: "薄荷图文卡",
          layoutEn: "Mint Video Card",
          noteZh: "采用柔和 #D4F2F4 冰薄荷大圆角底板呈现 48px 标题与居中播放按钮插画，舒缓暗黑背景的视觉张力。",
          noteEn: "Soft #D4F2F4 icy mint rounded card pairing a 48px Graphik heading with an illustrated video player thumbnail.",
          bounds: {
            desktop: { topPct: 46.6, heightPct: 8.32 },
            mobile: { topPct: 42.22, heightPct: 6 }
          }
        },
        {
          index: "08",
          nameZh: "临床实证百分比条形数据带",
          nameEn: "Clinical Impact Progress Bars",
          layoutZh: "居中数据条",
          layoutEn: "4 Metric Bars",
          noteZh: "黑底居中陈列四组水青色 #73D4DA 实心进度条（85% / 82% / 77% / 69%），量化展示 3,700 名用户冥想改善效果。",
          noteEn: "Four full-width #73D4DA aqua horizontal bars (85%, 82%, 77%, 69%) quantifying mental-wellbeing gains from a 3,700-user study.",
          bounds: {
            desktop: { topPct: 54.92, heightPct: 9.28 },
            mobile: { topPct: 48.22, heightPct: 11.28 }
          }
        },
        {
          index: "09",
          nameZh: "蜜桃与薄荷三卡产品能力阵",
          nameEn: "Pastel Feature Card Trio",
          layoutZh: "粉青三连卡",
          layoutEn: "3 Pastel Splits",
          noteZh: "以 #FAEEE7 暖杏桃与 #D4F2F4 冰薄荷大圆角卡片交替呈现双导师指导、海量冥想曲库与触觉呼吸交互。",
          noteEn: "Alternating #FAEEE7 blush peach and #D4F2F4 mint rounded split cards showcasing coaches, audio library tiles, and haptic sessions.",
          bounds: {
            desktop: { topPct: 64.2, heightPct: 21.3 },
            mobile: { topPct: 59.5, heightPct: 21.5 }
          }
        },
        {
          index: "10",
          nameZh: "天蓝气泡转化卡与彩点页脚",
          nameEn: "Sky-Blue CTA & Dot Footer",
          layoutZh: "蓝卡加五列",
          layoutEn: "Blue CTA + Footer",
          noteZh: "高明度 #2BA0FF 天蓝圆弧卡片承接 Get started today 转化，底部黑场五列页脚饰以八色圆点环标识。",
          noteEn: "Luminous #2BA0FF organic-arc card driving Get started today conversions above a 5-column dark sitemap with 8-dot emblem.",
          bounds: {
            desktop: { topPct: 85.5, heightPct: 14.5 },
            mobile: { topPct: 81, heightPct: 19 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "balance-app-sec-01",
      index: "01",
      nameZh: "暗黑毛玻璃全局顶栏",
      nameEn: "Translucent Dark Header",
      selector: "<header>",
      bbox: "1440 × 78px (y: 0px)",
      img: "/catalog/balance-app/sections/01-header.webp",
      noteZh: "78px 高深黑毛玻璃导航，零底边框线，左侧彩色圆点标志配右侧四项轻盈白字链接。",
      noteEn: "78px borderless dark blur(16px) header with left Mind Company dot emblem and four clean white navigation links."
    },
    {
      id: "balance-app-sec-02",
      index: "02",
      nameZh: "暗场嵌套纯白巨圆角首屏",
      nameEn: "Inset White Rounded Hero",
      selector: "<div>",
      bbox: "1440 × 824px (y: 78px)",
      img: "/catalog/balance-app/sections/02-div.webp",
      noteZh: "88px Graphik Semibold 居中标题与品牌蓝青 B 标坐落于纯白大圆角卡片内，高反差纯黑圆胶囊强化唯一主动作。",
      noteEn: "88px Graphik Semibold headline and teal-blue B mark framed in a crisp white rounded slab with a solid black Try for free pill."
    },
    {
      id: "balance-app-sec-03",
      index: "03",
      nameZh: "How it works 黑场彩点引导",
      nameEn: "How It Works Emblem Band",
      selector: "<section>",
      bbox: "1440 × 420px (y: 902px)",
      img: "/catalog/balance-app/sections/03-section.webp",
      noteZh: "纯黑底板上以六色小圆点图标承上启下，64px 粗体标题与精简副标垂直居中。",
      noteEn: "Pure #0A0A0B dark interlude centering a colorful six-dot badge and crisp Graphik explainer typography."
    },
    {
      id: "balance-app-sec-04",
      index: "04",
      nameZh: "个性化问答交互演示卡",
      nameEn: "Interactive Prompt Step Card",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1322px)",
      img: "/catalog/balance-app/sections/04-section.webp",
      noteZh: "白底圆角双栏结构：左列大号步骤文案，右列深色人物摄影叠放嫩绿/鹅黄/粉红真实问答气泡。",
      noteEn: "Two-column white rounded slab pairing bold step narrative on the left with portrait photography and pastel prompt pills on the right."
    },
    {
      id: "balance-app-sec-05",
      index: "05",
      nameZh: "免费与订阅暗灰对比面板",
      nameEn: "Free vs. Paid Dark Panel",
      selector: "<section>",
      bbox: "1440 × 827px (y: 3487px)",
      img: "/catalog/balance-app/sections/05-section.webp",
      noteZh: "64px 白字疑问标题下嵌套 #1E1E22 暗炭灰双列卡片，以简洁项目列表清晰区分免费与完整会员权益。",
      noteEn: "64px centered FAQ title over a rounded #1E1E22 dark slate surface contrasting Free and subscription meditation libraries."
    },
    {
      id: "balance-app-sec-06",
      index: "06",
      nameZh: "Google Play 年度荣誉背书",
      nameEn: "Google Play Award Section",
      selector: "<section>",
      bbox: "1440 × 507px (y: 4314px)",
      img: "/catalog/balance-app/sections/06-section.webp",
      noteZh: "暗黑底板居中突出 Google Play Best of 2021 认证与 4.9 星口碑，下方居中放置 60px 高 #1F72B5 深蓝满圆胶囊按钮。",
      noteEn: "Minimal #0A0A0B recognition band spotlighting Best of 2021 and 4.9 stars above a 60px-tall #1F72B5 Learn more pill."
    }
  ],
  measuredColors: [
    {
      roleZh: "主暗夜曜石画布",
      roleEn: "Obsidian Outer Canvas",
      cssVar: "--brand-canvas",
      hex: "#0A0A0B",
      share: "47.8%"
    },
    {
      roleZh: "纯白巨圆角主卡片",
      roleEn: "Warm White Hero Card",
      cssVar: "--brand-card-white",
      hex: "#FEFEFD",
      share: "25.9%"
    },
    {
      roleZh: "冰薄荷治愈内容卡",
      roleEn: "Icy Mint Wellness Surface",
      cssVar: "--brand-mint",
      hex: "#D4F2F4",
      share: "11.7%"
    },
    {
      roleZh: "暖杏桃导师特性卡",
      roleEn: "Blush Peach Feature Surface",
      cssVar: "--brand-peach",
      hex: "#FAEEE7",
      share: "4.4%"
    },
    {
      roleZh: "进度条轨道暗灰",
      roleEn: "Track & Subtle Border",
      cssVar: "--brand-border",
      hex: "#3B3B3C",
      share: "3.6%"
    },
    {
      roleZh: "暗炭灰对比面板",
      roleEn: "Dark Comparison Surface",
      cssVar: "--brand-surface",
      hex: "#1E1E22",
      share: "1.9%"
    },
    {
      roleZh: "海洋蓝主胶囊按钮",
      roleEn: "Primary Pill Blue",
      cssVar: "--brand-accent",
      hex: "#1F72B5",
      share: "0.8%"
    },
    {
      roleZh: "水青色实证进度条",
      roleEn: "Aqua Telemetry Fill",
      cssVar: "--brand-aqua",
      hex: "#73D4DA",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Graphik",
      freeAlternative: "DM Sans",
      size: "88px",
      weight: "600",
      lineHeight: "95px (1.08)",
      tracking: "-1.76px (-0.02em)",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 88px; font-weight: 600; line-height: 1.08; letter-spacing: -0.02em; color: #0A0A0B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Graphik",
      freeAlternative: "DM Sans",
      size: "64px",
      weight: "600",
      lineHeight: "69px (1.08)",
      tracking: "-1.28px (-0.02em)",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 600; line-height: 1.08; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Graphik",
      freeAlternative: "DM Sans",
      size: "48px",
      weight: "600",
      lineHeight: "51.8px (1.08)",
      tracking: "-0.96px (-0.02em)",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.08; letter-spacing: -0.02em; color: #0A0A0B;"
    },
    {
      level: "Body & Study Metrics",
      detectedFamily: "Graphik",
      freeAlternative: "IBM Plex Mono",
      size: "18px",
      weight: "400",
      lineHeight: "26px (1.44)",
      tracking: "0px",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.44; font-variant-numeric: tabular-nums;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "品牌主操作大胶囊（Learn more / Try for free）",
      targetEn: "Primary 60px Full-Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 60px · padding: 0 40px",
      cssSnippet:
        "height: 60px; padding: 0 40px; border-radius: 9999px; background: #1F72B5; color: #FFFFFF; font-size: 16px; font-weight: 600;"
    },
    {
      targetZh: "暗场嵌套粉青白内容大卡",
      targetEn: "Inset Pastel Rounded Slab",
      radius: "28px",
      border: "none",
      shadow: "none",
      extra: "surfaces: #FEFEFD / #D4F2F4 / #FAEEE7",
      cssSnippet:
        "border-radius: 28px; background: #FEFEFD; padding: 56px 48px; overflow: hidden;"
    },
    {
      targetZh: "吸顶暗黑毛玻璃顶栏",
      targetEn: "Translucent Dark Glass Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 78px · backdrop-filter: blur(16px)",
      cssSnippet:
        "height: 78px; background: rgba(10, 10, 11, 0.9); backdrop-filter: blur(16px);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深海蓝主操作大胶囊（Learn more）",
      targetEn: "Primary Blue Pill CTA",
      restBg: "#1F72B5",
      restBorder: "#1F72B5",
      restColor: "#FFFFFF",
      hoverBg: "#1863DC",
      hoverBorder: "#1863DC",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".bal-pill-blue { background: #1F72B5; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.bal-pill-blue:hover { background: #1863DC; }"
    },
    {
      targetZh: "白卡内高反差纯黑试用胶囊（Try for free）",
      targetEn: "Inverse Black Hero Pill",
      restBg: "#0A0A0B",
      restBorder: "#0A0A0B",
      restColor: "#FEFEFD",
      hoverBg: "#26262B",
      hoverBorder: "#26262B",
      hoverColor: "#FEFEFD",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".bal-pill-dark { background: #0A0A0B; color: #FEFEFD; border-radius: 9999px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.bal-pill-dark:hover { background: #26262B; }"
    },
    {
      targetZh: "暗黑顶栏纯文字导航项",
      targetEn: "Dark Header Nav Link",
      restBg: "#0A0A0B",
      restBorder: "#0A0A0B",
      restColor: "#A6A6AE",
      hoverBg: "#1E1E22",
      hoverBorder: "#3B3B3C",
      hoverColor: "#FEFEFD",
      transition: "150ms ease",
      cssSnippet:
        ".bal-nav-link { color: #A6A6AE; transition: color 150ms ease; }\n.bal-nav-link:hover { color: #FEFEFD; }"
    }
  ]
};
