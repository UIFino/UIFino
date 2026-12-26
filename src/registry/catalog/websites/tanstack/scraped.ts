import type { CatalogScrapedData } from "@/core/design-md";

export const tanstackScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://tanstack.com/",
      desktopImg: "/catalog/tanstack/pages/home-desktop.webp",
      mobileImg: "/catalog/tanstack/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "棕榈天空主视觉首屏",
          nameEn: "Palm Sky Display Hero",
          layoutZh: "满幅大字屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "透明顶栏叠置于清爽浅蓝紫棕榈树摄影之上，左下角 61.92px Bricolage Grotesque 超粗主标搭配纯黑全圆角 Browse the Stack 主钮。",
          noteEn: "Transparent header over sunlit palm photography anchoring a 61.92px Bricolage Grotesque headline and solid-black pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 15.86 },
            mobile: { topPct: 0, heightPct: 14.7 }
          }
        },
        {
          index: "02",
          nameZh: "构建意向快捷输入条",
          nameEn: "Prompt Input Strip",
          layoutZh: "居中输入条",
          layoutEn: "Prompt Bar",
          noteZh: "366px 留白带居中嵌置细线圆角输入框，一键直达对应开源栈推荐。",
          noteEn: "Calm whitespace band centering a hairline rounded prompt field guiding developers straight to matching libraries.",
          bounds: {
            desktop: { topPct: 15.86, heightPct: 5.47 },
            mobile: { topPct: 14.7, heightPct: 4.18 }
          }
        },
        {
          index: "03",
          nameZh: "核心工程理念陈述区",
          nameEn: "Stack Manifesto Statement",
          layoutZh: "居中陈述带",
          layoutEn: "Manifesto Band",
          noteZh: "50.59px Bricolage Grotesque 以海青蓝（#288DAD）与暖琥珀高亮点明框架无关、类型安全与生产级定位。",
          noteEn: "50.59px manifesto highlight balancing #288DAD ocean-teal keywords against crisp #111111 ink.",
          bounds: {
            desktop: { topPct: 21.33, heightPct: 9.01 },
            mobile: { topPct: 18.88, heightPct: 6.31 }
          }
        },
        {
          index: "04",
          nameZh: "金牌合作伙伴与生态墙",
          nameEn: "Gold Partners & Stack Grid",
          layoutZh: "徽标加卡片",
          layoutEn: "Partners Grid",
          noteZh: "呈现 Railway、Netlify、Cloudflare、Vercel、WorkOS、Clerk 等生态赞助商及完整库卡片矩阵。",
          noteEn: "Spotlights Railway, Netlify, Cloudflare, Vercel, WorkOS, and Clerk alongside library suite cards.",
          bounds: {
            desktop: { topPct: 30.34, heightPct: 31.85 },
            mobile: { topPct: 25.19, heightPct: 35.54 }
          }
        },
        {
          index: "05",
          nameZh: "全球贡献者地球可视化",
          nameEn: "Global Contributors Globe",
          layoutZh: "居中地球图",
          layoutEn: "Globe Section",
          noteZh: "暖灰单色地球剪影视觉化展示全球开发者共同维护的开源生态网络。",
          noteEn: "Minimal warm-gray globe illustration visualizing TanStack's distributed open-source maintainer community.",
          bounds: {
            desktop: { topPct: 62.19, heightPct: 22.94 },
            mobile: { topPct: 60.73, heightPct: 9.97 }
          }
        },
        {
          index: "06",
          nameZh: "开源动态邮件订阅栏",
          nameEn: "Newsletter Signup Strip",
          layoutZh: "左右订阅行",
          layoutEn: "Signup Strip",
          noteZh: "极简水平表单条引导订阅版本发布与博客动态。",
          noteEn: "Compact horizontal band pairing release-note copy with an understated email input and black Subscribe pill.",
          bounds: {
            desktop: { topPct: 85.13, heightPct: 4.86 },
            mobile: { topPct: 70.7, heightPct: 4.9 }
          }
        },
        {
          index: "07",
          nameZh: "生态分隔装饰过渡条",
          nameEn: "Section Transition Bar",
          layoutZh: "细线过渡带",
          layoutEn: "Divider Band",
          noteZh: "轻量暖沙灰分隔行缓冲页脚视觉密度。",
          noteEn: "Lightweight warm hairline spacer buffering the main footer directory.",
          bounds: {
            desktop: { topPct: 89.99, heightPct: 1.92 },
            mobile: { topPct: 75.6, heightPct: 1.33 }
          }
        },
        {
          index: "08",
          nameZh: "纯白多栏库目录页脚",
          nameEn: "Libraries Sitemap Footer",
          layoutZh: "白底多列脚",
          layoutEn: "Light Footer",
          noteZh: "规整收纳 Query、Router、Table、Form、Start 等全部库入口与开源协议。",
          noteEn: "Clean multi-column directory organizing Query, Router, Table, Form, and Start links with license metadata.",
          bounds: {
            desktop: { topPct: 91.91, heightPct: 8.09 },
            mobile: { topPct: 76.93, heightPct: 23.07 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://tanstack.com/login",
      desktopImg: "/catalog/tanstack/pages/login-desktop.webp",
      mobileImg: "/catalog/tanstack/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "棕榈标志登录卡片与页脚",
          nameEn: "Sign-in Card & Footer",
          layoutZh: "居中单卡页",
          layoutEn: "Centered Auth",
          noteZh: "纯白极简居中卡片展示棕榈圆形徽标与 GitHub / Google OAuth 按钮，下方衔接简洁全站目录页脚。",
          noteEn: "Clean centered white card holding the palm emblem and GitHub / Google OAuth buttons over the minimal footer.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tanstack-sec-01",
      index: "01",
      nameZh: "棕榈实景超大字首屏",
      nameEn: "Palm Tree Display Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/tanstack/sections/01-div.webp",
      noteZh: "一反传统暗黑极客模板，用晴朗天空与棕榈摄影配 Bricolage Grotesque 打造标志性松弛感。",
      noteEn: "Breaks dark-mode dev-tool clichés with sunlit sky photography and playful Bricolage Grotesque typography."
    },
    {
      id: "tanstack-sec-02",
      index: "02",
      nameZh: "居中栈选型提示输入框",
      nameEn: "Centered Prompt Selector",
      selector: "<div>",
      bbox: "1440 × 366px (y: 1060px)",
      img: "/catalog/tanstack/sections/02-div.webp",
      noteZh: "轻量暖灰细线输入框引导开发者快速匹配工具栈。",
      noteEn: "Restrained hairline prompt box bridging the visual hero directly into library discovery."
    },
    {
      id: "tanstack-sec-03",
      index: "03",
      nameZh: "海青蓝关键字工程宣言",
      nameEn: "Teal-Accented Manifesto",
      selector: "<section>",
      bbox: "1440 × 602px (y: 1426px)",
      img: "/catalog/tanstack/sections/03-section.webp",
      noteZh: "50.59px 中粗大标高亮框架无关与类型安全承诺，可读性极强。",
      noteEn: "Bold 50.59px statement highlighting framework-agnostic type safety in #288DAD ocean teal."
    },
    {
      id: "tanstack-sec-04",
      index: "04",
      nameZh: "生态合作伙伴徽标矩阵",
      nameEn: "Gold Partners Logo Matrix",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2028px)",
      img: "/catalog/tanstack/sections/04-div.webp",
      noteZh: "Cloudflare、Vercel、Netlify、Clerk 等头部基础设施伙伴矩阵清晰排布。",
      noteEn: "Balanced showcase highlighting Railway, Netlify, Cloudflare, Vercel, WorkOS, and Clerk."
    },
    {
      id: "tanstack-sec-05",
      index: "05",
      nameZh: "全球开源贡献者地球图",
      nameEn: "Open-Source Globe Graphic",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4157px)",
      img: "/catalog/tanstack/sections/05-section.webp",
      noteZh: "暖灰地球剪影衬托开源社区力量，克制高级无多余光效。",
      noteEn: "Monochrome warm-stone globe graphic underscoring global open-source collaboration."
    },
    {
      id: "tanstack-sec-06",
      index: "06",
      nameZh: "底部动态邮件订阅横条",
      nameEn: "Newsletter Subscribe Strip",
      selector: "<section>",
      bbox: "1440 × 325px (y: 5690px)",
      img: "/catalog/tanstack/sections/06-section.webp",
      noteZh: "紧凑清晰的订阅条配全圆角纯黑按钮干净收束主体内容。",
      noteEn: "Crisp horizontal newsletter bar anchored by a solid-black pill Subscribe button."
    }
  ],
  measuredColors: [
    {
      roleZh: "微暖宣白主画布底色",
      roleEn: "Primary Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FDFDFD",
      share: "40.1%"
    },
    {
      roleZh: "纯净白卡片与内容面",
      roleEn: "Pure White Surface",
      cssVar: "--brand-elevated",
      hex: "#FFFFFF",
      share: "29.6%"
    },
    {
      roleZh: "浅雾灰模块承载底色",
      roleEn: "Soft Neutral Surface",
      cssVar: "--brand-surface",
      hex: "#FAFAFA",
      share: "15.9%"
    },
    {
      roleZh: "纯黑视觉对比强调块",
      roleEn: "Pure Black Contrast",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "14.1%"
    },
    {
      roleZh: "暖棕墨主阅读文字色",
      roleEn: "Warm Espresso Ink",
      cssVar: "--brand-ink",
      hex: "#201B15",
      share: "0.5%"
    },
    {
      roleZh: "海青蓝品牌重点强调",
      roleEn: "Ocean Teal Accent",
      cssVar: "--brand-accent",
      hex: "#288DAD",
      share: "0.5%"
    },
    {
      roleZh: "暖沙石细分割边框线",
      roleEn: "Warm Stone Hairline",
      cssVar: "--brand-border",
      hex: "#AEA691",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Bricolage Grotesque",
      freeAlternative: "Bricolage Grotesque",
      size: "61.92px",
      weight: "800",
      lineHeight: "66.87px (1.08)",
      tracking: "-1.548px",
      cssSnippet:
        "font-family: \"Bricolage Grotesque\", system-ui, sans-serif; font-size: 61.92px; font-weight: 800; line-height: 1.08; letter-spacing: -0.025em; color: #111111;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Bricolage Grotesque",
      freeAlternative: "Bricolage Grotesque",
      size: "50.59px",
      weight: "600",
      lineHeight: "58.18px (1.15)",
      tracking: "-0.51px",
      cssSnippet:
        "font-family: \"Bricolage Grotesque\", system-ui, sans-serif; font-size: 50.59px; font-weight: 600; line-height: 1.15; letter-spacing: -0.01em; color: #111111;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.43; color: #3E3529;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.6px",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.33; letter-spacing: 0.05em; color: #756C5B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角栈导航主钮",
      targetEn: "Black Pill Stack CTA",
      radius: "9999px",
      border: "1px solid #111111",
      shadow: "0 1px 2px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
      extra: "height: 38px · padding: 0 16px · bg #111111",
      cssSnippet:
        "height: 38px; padding: 0 16px; border-radius: 9999px; background: #111111; color: #FFFFFF; box-shadow: 0 1px 2px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.18);"
    },
    {
      targetZh: "暖沙石细边框生态卡片",
      targetEn: "Warm Stone Bordered Tile",
      radius: "12px",
      border: "1px solid #AEA691",
      shadow: "none",
      extra: "bg #FFFFFF · crisp warm hairline",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #AEA691; border-radius: 12px; padding: 24px;"
    },
    {
      targetZh: "顶栏无框悬浮透明导航",
      targetEn: "Transparent Floating Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 99px · transparent backdrop",
      cssSnippet:
        "height: 99px; background: transparent; border-bottom: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全圆角主按钮",
      targetEn: "Solid Black Pill Button",
      restBg: "#111111",
      restBorder: "#111111",
      restColor: "#FFFFFF",
      hoverBg: "#288DAD",
      hoverBorder: "#288DAD",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet:
        ".ts-cta { background: #111111; color: #FFFFFF; border-radius: 9999px; transition: all 150ms ease-out; }\n.ts-cta:hover { background: #288DAD; border-color: #288DAD; }"
    },
    {
      targetZh: "生态库目录卡片",
      targetEn: "Library Directory Tile",
      restBg: "#FFFFFF",
      restBorder: "#AEA691",
      restColor: "#201B15",
      hoverBg: "#FAFAFA",
      hoverBorder: "#111111",
      hoverColor: "#111111",
      transition: "150ms ease",
      cssSnippet:
        ".ts-card { background: #FFFFFF; border: 1px solid #AEA691; border-radius: 12px; transition: all 150ms ease; }\n.ts-card:hover { background: #FAFAFA; border-color: #111111; }"
    }
  ]
};
