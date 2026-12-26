import type { CatalogScrapedData } from "@/core/design-md";

export const tenPercentScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "冥想首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.happierapp.com/",
      desktopImg: "/catalog/ten-percent/pages/home-desktop.webp",
      mobileImg: "/catalog/ten-percent/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "阳光金黄渐变首屏",
          nameEn: "Sunlit Gold Gradient Hero",
          layoutZh: "居中主屏渐变",
          layoutEn: "Sunlit Hero Band",
          noteZh: "温暖阳光黄 #F3C802 晕染至纯净白底，居中排布 90px 紧致现代哥特体标题与双端应用界面实拍。",
          noteEn: "Warm #F3C802 golden gradient melting into white around 90px tight display copy and real phone mockups.",
          bounds: {
            desktop: { topPct: 0, heightPct: 26.59 },
            mobile: { topPct: 0, heightPct: 21.05 }
          }
        },
        {
          index: "02",
          nameZh: "权威媒体报道徽标带",
          nameEn: "Press Recognition Bar",
          layoutZh: "单色媒体横排",
          layoutEn: "Press Logo Strip",
          noteZh: "白底居中整齐排列多家知名播客与主流媒体黑白徽标，迅速建立正念品牌公信力。",
          noteEn: "Centered monochrome strip of media and podcast logos lending calm editorial credibility.",
          bounds: {
            desktop: { topPct: 26.59, heightPct: 2.82 },
            mobile: { topPct: 21.05, heightPct: 2.86 }
          }
        },
        {
          index: "03",
          nameZh: "日常冥想场景拼贴",
          nameEn: "Go Beyond The Cushion",
          layoutZh: "图文拼接双栏",
          layoutEn: "Photo Collage Duo",
          noteZh: "左侧极简文案与深黑胶囊按钮，右侧以圆角生活方式摄影拼贴展示随时随地正念体验。",
          noteEn: "Editorial headline paired with a warm rounded collage of everyday mindfulness photography.",
          bounds: {
            desktop: { topPct: 29.41, heightPct: 12.95 },
            mobile: { topPct: 23.91, heightPct: 9.69 }
          }
        },
        {
          index: "04",
          nameZh: "靛蓝夜幕口碑评价区",
          nameEn: "Indigo User Stories",
          layoutZh: "渐变证言双卡",
          layoutEn: "Indigo Proof Row",
          noteZh: "宁静蓝紫渐变底色衬托两张洁白圆角用户反馈卡片，突出情绪舒缓与睡眠改善故事。",
          noteEn: "Calm twilight-blue gradient backdrop framing crisp white user quote cards and centered CTA.",
          bounds: {
            desktop: { topPct: 42.36, heightPct: 12.43 },
            mobile: { topPct: 33.6, heightPct: 9.59 }
          }
        },
        {
          index: "05",
          nameZh: "每周正念专栏四格墙",
          nameEn: "Weekly Editorial Articles",
          layoutZh: "双行双列文章",
          layoutEn: "2x2 Article Grid",
          noteZh: "清朗米白底色四格展示精选正念文章与导师音频，缩略图统一圆角矩形与精炼标题。",
          noteEn: "Clean two-by-two editorial guide grid spotlighting weekly mindfulness essays and audio talks.",
          bounds: {
            desktop: { topPct: 54.79, heightPct: 14.2 },
            mobile: { topPct: 43.19, heightPct: 22.19 }
          }
        },
        {
          index: "06",
          nameZh: "常见入门问答手风琴",
          nameEn: "Getting Started FAQ",
          layoutZh: "双栏问答列表",
          layoutEn: "2-Col FAQ List",
          noteZh: "左置清晰疑问标题，右侧极简细线分割折叠问答，保持零干扰阅读体验。",
          noteEn: "Minimal hairline-ruled accordion answering onboarding, pricing, and meditation practice questions.",
          bounds: {
            desktop: { topPct: 68.99, heightPct: 11.37 },
            mobile: { topPct: 65.38, heightPct: 12.1 }
          }
        },
        {
          index: "07",
          nameZh: "暖黄收官转化横幅",
          nameEn: "Final Golden App CTA",
          layoutZh: "渐变主屏收口",
          layoutEn: "Golden App Band",
          noteZh: "再次呼应首屏阳光黄渐变，以真机冥想界面与双端下载引导完成温和转化。",
          noteEn: "Echoes the opening sunlit gradient with phone previews and calm download prompts.",
          bounds: {
            desktop: { topPct: 80.36, heightPct: 13.5 },
            mobile: { topPct: 77.48, heightPct: 11.82 }
          }
        },
        {
          index: "08",
          nameZh: "极简浅白多列页脚",
          nameEn: "Clean Light Footer",
          layoutZh: "浅底多列页脚",
          layoutEn: "Light Footer",
          noteZh: "纯净白底规整罗列关于、支持、隐私条款与社交入口，轻盈克制收尾。",
          noteEn: "Airy white sitemap footer organizing company, support, legal, and social links.",
          bounds: {
            desktop: { topPct: 93.86, heightPct: 6.14 },
            mobile: { topPct: 89.3, heightPct: 10.7 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ten-percent-sec-01",
      index: "01",
      nameZh: "阳光黄渐变主视觉屏",
      nameEn: "Sunlit Gold Gradient Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ten-percent/sections/01-section.webp",
      noteZh: "明朗阳光金渐变衬托 90px 紧致现代标题与真实正念手机界面。",
      noteEn: "Warm golden halo framing 90px tight display typography and mobile meditation previews."
    },
    {
      id: "ten-percent-sec-02",
      index: "02",
      nameZh: "单色媒体背书标志条",
      nameEn: "Monochrome Press Bar",
      selector: "<section>",
      bbox: "1440 × 174px (y: 1642px)",
      img: "/catalog/ten-percent/sections/02-section.webp",
      noteZh: "纯白水平居中展示主流媒体与播客标志，增强信赖感。",
      noteEn: "Balanced white strip showcasing monochrome press and podcast authority marks."
    },
    {
      id: "ten-percent-sec-03",
      index: "03",
      nameZh: "日常正念场景摄影墙",
      nameEn: "Mindfulness Lifestyle Collage",
      selector: "<section>",
      bbox: "1440 × 800px (y: 1816px)",
      img: "/catalog/ten-percent/sections/03-section.webp",
      noteZh: "左文右图拼贴圆角生活化照片，消除严肃禅修距离感。",
      noteEn: "Warm editorial copy beside a rounded photo collage grounding meditation in daily life."
    },
    {
      id: "ten-percent-sec-04",
      index: "04",
      nameZh: "蓝紫夜色证言卡片带",
      nameEn: "Twilight Quote Card Band",
      selector: "<section>",
      bbox: "1440 × 767px (y: 2616px)",
      img: "/catalog/ten-percent/sections/04-section.webp",
      noteZh: "靛蓝夜幕渐变托起两张高对比白色故事卡，氛围沉静温柔。",
      noteEn: "Calm twilight-blue gradient illuminating crisp white testimonial cards."
    },
    {
      id: "ten-percent-sec-05",
      index: "05",
      nameZh: "每周正念精选四宫格",
      nameEn: "Weekly Editorial Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3383px)",
      img: "/catalog/ten-percent/sections/05-section.webp",
      noteZh: "双行双列简洁呈现冥想指南文章与导师肖像缩略图。",
      noteEn: "Clean two-by-two magazine index featuring teacher portraits and concise essay titles."
    },
    {
      id: "ten-percent-sec-06",
      index: "06",
      nameZh: "入门问答折叠列表",
      nameEn: "Onboarding FAQ Accordion",
      selector: "<section>",
      bbox: "1440 × 702px (y: 4260px)",
      img: "/catalog/ten-percent/sections/06-section.webp",
      noteZh: "左右分栏结构与极细灰线分割，高效解答新用户常见顾虑。",
      noteEn: "Split-column hairline accordion keeping common onboarding questions effortless to scan."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主要画布底色",
      roleEn: "Pure White Canvas",
      cssVar: "--hp-canvas",
      hex: "#FFFFFF",
      share: "91.6%"
    },
    {
      roleZh: "阳光金黄品牌主色",
      roleEn: "Sunlit Gold Accent",
      cssVar: "--hp-accent",
      hex: "#F3C802",
      share: "2.4%"
    },
    {
      roleZh: "温润燕麦米白衬底色",
      roleEn: "Soft Oatmeal Surface",
      cssVar: "--hp-surface",
      hex: "#EEEEDA",
      share: "4.7%"
    },
    {
      roleZh: "深炭黑标题与胶囊色",
      roleEn: "Charcoal Ink & Pill",
      cssVar: "--hp-ink",
      hex: "#212121",
      share: "1.3%"
    },
    {
      roleZh: "沉静暮色靛蓝辅强调",
      roleEn: "Twilight Indigo Accent",
      cssVar: "--hp-indigo",
      hex: "#1863DC",
      share: "0.5%"
    },
    {
      roleZh: "柔和浅灰细描边线",
      roleEn: "Soft Hairline Border",
      cssVar: "--hp-border",
      hex: "#EDEDED",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Modern Gothic",
      freeAlternative: "DM Sans",
      size: "90px",
      weight: "400",
      lineHeight: "90px (1.00)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 90px; font-weight: 400; line-height: 1.0; letter-spacing: -0.02em; color: #212121;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Modern Gothic",
      freeAlternative: "DM Sans",
      size: "50px",
      weight: "400",
      lineHeight: "55px (1.10)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 50px; font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; color: #212121;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Modern Gothic",
      freeAlternative: "DM Sans",
      size: "26px",
      weight: "400",
      lineHeight: "28.6px (1.10)",
      tracking: "0px",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 26px; font-weight: 400; line-height: 1.1; color: #212121;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Modern Gothic",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #212121;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑满圆胶囊主按钮",
      targetEn: "Charcoal Full-Pill CTA",
      radius: "999px",
      border: "1px solid #212121",
      shadow: "none",
      extra: "height: 51px · padding: 0 28px",
      cssSnippet:
        "height: 51px; padding: 0 28px; border-radius: 999px; background: #212121; color: #FFFFFF; border: 1px solid #212121;"
    },
    {
      targetZh: "白底圆角证言故事卡片",
      targetEn: "Clean Quote Story Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "padding: 28px; border-radius: 16px; background: #FFFFFF; box-shadow: none;"
    },
    {
      targetZh: "极简细线折叠问答条目",
      targetEn: "Hairline FAQ Row",
      radius: "0px",
      border: "1px solid #EDEDED",
      shadow: "none",
      extra: "bottom border only",
      cssSnippet: "padding: 18px 0; border-bottom: 1px solid #EDEDED; background: transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深黑胶囊试用按钮（Try for free）",
      targetEn: "Primary Charcoal Pill",
      restBg: "#212121",
      restBorder: "#212121",
      restColor: "#FFFFFF",
      hoverBg: "#F3C802",
      hoverBorder: "#212121",
      hoverColor: "#212121",
      transition: "all 280ms ease-out",
      cssSnippet:
        ".hp-btn { background: #212121; color: #FFFFFF; border: 1px solid #212121; border-radius: 999px; transition: all 280ms ease-out; }\n.hp-btn:hover { background: #F3C802; color: #212121; }"
    },
    {
      targetZh: "常见问答折叠触发行",
      targetEn: "FAQ Accordion Trigger",
      restBg: "transparent",
      restBorder: "#EDEDED",
      restColor: "#212121",
      hoverBg: "#FEFEF0",
      hoverBorder: "#212121",
      hoverColor: "#1F1F1F",
      transition: "background-color 220ms ease",
      cssSnippet:
        ".hp-faq { background: transparent; border-bottom: 1px solid #EDEDED; }\n.hp-faq:hover { background: #FEFEF0; }"
    }
  ]
};
