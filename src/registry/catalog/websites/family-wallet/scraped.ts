import type { CatalogScrapedData } from "@/core/design-md";

export const familyWalletScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1072px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://family.co/",
      desktopImg: "/catalog/family-wallet/pages/home-desktop.webp",
      mobileImg: "/catalog/family-wallet/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白邮票花标全局顶栏",
          nameEn: "Clean White Scallop Navbar",
          layoutZh: "单行白底顶栏",
          layoutEn: "Clean White Bar",
          noteZh: "94px 纯白顶栏，左侧为邮票花边方孔标志与三组下拉菜单，右侧并列燕麦灰登录胶囊与炭黑开始胶囊。",
          noteEn: "94px #FFFFFF header pairing the scalloped Family stamp mark and 3 nav links with 32px #F6F4EF / #171717 pill CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.83 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "几何角色首屏与探索五宫",
          nameEn: "Mascot Hero & 5-Card Bento",
          layoutZh: "双翼配五宫格",
          layoutEn: "Hero + 5-Bento",
          noteZh: "左右环绕天蓝邮票花、绿豆与橙红云朵吉祥物烘托 68px 居中大标，下接 #FBFAF9 暖米色五宫格微交互卡片。",
          noteEn: "Playful character cluster framing a 68px headline and 32px pills above a 5-card #FBFAF9 warm-cream bento grid.",
          bounds: {
            desktop: { topPct: 0.83, heightPct: 12.0 },
            mobile: { topPct: 0.48, heightPct: 15.58 }
          }
        },
        {
          index: "03",
          nameZh: "三机核心流与六大能力表",
          nameEn: "3-iPhone Trio & 6-Spec Grid",
          layoutZh: "三机配双排表",
          layoutEn: "3-Phone + 3x2",
          noteZh: "并排三台深色 iPhone 真机演示转账、二维码收款与闪兑，紧接 3×2 纯文字要点与多媒体藏品、观察钱包展示。",
          noteEn: "Three dark-mode iOS mockups (Send, QR Receive, Swap) above a 3x2 feature grid, NFT media formats, and watch-wallets.",
          bounds: {
            desktop: { topPct: 12.83, heightPct: 31.82 },
            mobile: { topPct: 16.06, heightPct: 36.32 }
          }
        },
        {
          index: "04",
          nameZh: "人类可读活动与自托管盾",
          nameEn: "Readable Feed, Safety & Trio",
          layoutZh: "双栏配三机排",
          layoutEn: "2-Col + 3-Phone",
          noteZh: "拆解可读交易流水与蓝花自托管吉祥物，下方再以三台真机展示引导建账、多钱包总控台与长按拖拽排序。",
          noteEn: "Human-readable activity and self-custody mascot split followed by a 3-iPhone Onboarding & Mission Control showcase.",
          bounds: {
            desktop: { topPct: 44.65, heightPct: 20.07 },
            mobile: { topPct: 52.38, heightPct: 23.15 }
          }
        },
        {
          index: "05",
          nameZh: "微交互四宫口碑与花朵底",
          nameEn: "Details Bento, Proof & Footer",
          layoutZh: "四宫配插画底",
          layoutEn: "2x2 + Wall + CTA",
          noteZh: "实时进度与交易预演 2×2 细节卡、社区推文口碑墙与折叠问答，最后以花园插画收尾横幅衔接纯白页脚。",
          noteEn: "2x2 micro-detail bento, 'Friends of Family' social wall, FAQ accordion, garden mascot callout, and 3-column footer.",
          bounds: {
            desktop: { topPct: 64.72, heightPct: 35.28 },
            mobile: { topPct: 75.53, heightPct: 24.47 }
          }
        }
      ]
    },
    {
      id: "faqs",
      titleZh: "常见问答",
      titleEn: "FAQs",
      path: "/faqs",
      url: "https://family.co/faqs",
      desktopImg: "/catalog/family-wallet/pages/faqs-desktop.webp",
      mobileImg: "/catalog/family-wallet/pages/faqs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白轻量全局导航栏",
          nameEn: "Minimal White Global Navbar",
          layoutZh: "单行白底顶栏",
          layoutEn: "Clean White Bar",
          noteZh: "94px 纯白顶栏保持与首页一致的邮票标志与双胶囊操作组。",
          noteEn: "94px #FFFFFF topbar keeping the scalloped brand mark and dual 32px pill buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.94 },
            mobile: { topPct: 0, heightPct: 2.58 }
          }
        },
        {
          index: "02",
          nameZh: "窄版心十四项橙十字问答",
          nameEn: "Single-Col 14-Row Accordion",
          layoutZh: "单列细线折叠",
          layoutEn: "1-Col Accordion",
          noteZh: "居中窄栏以橙红色加号图标引导十四道自托管安全、网络支持与备份恢复高频问题，留白充沛。",
          noteEn: "Focused single-column accordion pairing warm orange `+` icons with 14 self-custody, network, and backup questions.",
          bounds: {
            desktop: { topPct: 3.94, heightPct: 65.2 },
            mobile: { topPct: 2.58, heightPct: 65.08 }
          }
        },
        {
          index: "03",
          nameZh: "花园角色客服横幅与页脚",
          nameEn: "Garden Support Callout & Footer",
          layoutZh: "左文右画收尾",
          layoutEn: "2-Col CTA + Foot",
          noteZh: "暖灰底收尾区左侧引导邮件联系客服，右侧配蜜蜂花朵与天蓝吉祥物插画，下方接三列纯白页脚。",
          noteEn: "Warm #FBFAF9 support banner with bee-and-flower character art above the clean 3-column sitemap footer.",
          bounds: {
            desktop: { topPct: 69.14, heightPct: 30.86 },
            mobile: { topPct: 67.66, heightPct: 32.34 }
          }
        }
      ]
    },
    {
      id: "blog",
      titleZh: "官方博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://family.co/blog",
      desktopImg: "/catalog/family-wallet/pages/blog-desktop.webp",
      mobileImg: "/catalog/family-wallet/pages/blog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白邮票花标全局顶栏",
          nameEn: "Clean White Scallop Navbar",
          layoutZh: "单行白底顶栏",
          layoutEn: "Clean White Bar",
          noteZh: "94px 纯白顶栏，无分割线直接融于文章索引画布。",
          noteEn: "Borderless 94px #FFFFFF header merging seamlessly into the editorial index.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.57 },
            mobile: { topPct: 0, heightPct: 2.39 }
          }
        },
        {
          index: "02",
          nameZh: "筛选胶囊与三栏年代文表",
          nameEn: "Filter Pills & 3-Col Ledger",
          layoutZh: "三栏编年目录",
          layoutEn: "3-Col Editorial",
          noteZh: "标题右侧置燕麦灰分类胶囊，下方免去花哨配图，纯靠日期、加粗标题与摘要构成瑞士网格三栏文章表。",
          noteEn: "Header with #F6F4EF filter pills above an image-free 3-column Swiss ledger (date, bold title, concise abstract).",
          bounds: {
            desktop: { topPct: 3.57, heightPct: 71.29 },
            mobile: { topPct: 2.39, heightPct: 67.66 }
          }
        },
        {
          index: "03",
          nameZh: "探索钱包花园横幅与页脚",
          nameEn: "Explore Family CTA & Footer",
          layoutZh: "插画横幅配底",
          layoutEn: "Garden CTA + 3C",
          noteZh: "暖白底下载引导区搭配蜜蜂花朵角色插画，底部为精简三列链接。",
          noteEn: "Soft #FBFAF9 download callout with playful garden characters above the minimal 3-column footer.",
          bounds: {
            desktop: { topPct: 74.86, heightPct: 25.14 },
            mobile: { topPct: 70.05, heightPct: 29.95 }
          }
        }
      ]
    },
    {
      id: "account",
      titleZh: "架构长文",
      titleEn: "Family Accounts",
      path: "/blog/why-family-accounts",
      url: "https://family.co/blog/why-family-accounts",
      desktopImg: "/catalog/family-wallet/pages/account-desktop.webp",
      mobileImg: "/catalog/family-wallet/pages/account-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白全局阅读导航顶栏",
          nameEn: "Clean White Reading Topbar",
          layoutZh: "单行白底顶栏",
          layoutEn: "Clean White Bar",
          noteZh: "94px 轻量纯白顶栏仅在首屏顶部出现，向下阅读时不遮挡正文。",
          noteEn: "Unobtrusive 94px #FFFFFF topbar framing the technical essay without sticky reading clutter.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.85 },
            mobile: { topPct: 0, heightPct: 0.57 }
          }
        },
        {
          index: "02",
          nameZh: "痛点拆解与建账时序图",
          nameEn: "Thesis & Creation Sequence",
          layoutZh: "单栏文配时序",
          layoutEn: "Essay + Sequence",
          noteZh: "640px 舒适阅读栏宽阐述助记词痛点与无托管通行密钥方案，嵌入暖米底双泳道建账加密时序图。",
          noteEn: "Focused 640px prose detailing seed-phrase pitfalls and passkey custody, crowned by a #FBFAF9 sequence diagram.",
          bounds: {
            desktop: { topPct: 0.85, heightPct: 44.48 },
            mobile: { topPct: 0.57, heightPct: 45.43 }
          }
        },
        {
          index: "03",
          nameZh: "会话鉴权与多重恢复流图",
          nameEn: "Auth & Recovery Flowcharts",
          layoutZh: "三张泳道流图",
          layoutEn: "3 Flow Diagrams",
          noteZh: "连续以三幅高清晰度泳道时序图搭配柠檬黄高亮节点，拆解挑战响应鉴权、跨设备恢复与离线恢复码。",
          noteEn: "Three crisp client-server sequence diagrams with soft yellow highlights explaining challenge-response and recovery.",
          bounds: {
            desktop: { topPct: 45.33, heightPct: 45.34 },
            mobile: { topPct: 46.0, heightPct: 43.8 }
          }
        },
        {
          index: "04",
          nameZh: "作者署名订阅框与花园底",
          nameEn: "Byline, Subscribe & Footer",
          layoutZh: "署名配插画底",
          layoutEn: "Meta + CTA + 3C",
          noteZh: "文末附 Avara 团队说明、深黑按钮订阅栏与标志性花园吉祥物下载横幅。",
          noteEn: "Article metadata and Stay Updated bar followed by the signature garden mascot banner and white footer.",
          bounds: {
            desktop: { topPct: 90.67, heightPct: 9.33 },
            mobile: { topPct: 89.8, heightPct: 10.2 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "family-sec-01",
      index: "01",
      nameZh: "邮票花边标志与双胶囊顶栏",
      nameEn: "Scallop Stamp & Dual-Pill Navbar",
      selector: "<header>",
      bbox: "1440 × 94px (y: 0px)",
      img: "/catalog/family-wallet/sections/01-header.webp",
      noteZh: "94px 纯白无边框顶栏，右侧为 32px 圆角燕麦暖灰登录钮与 #171717 炭黑主按钮。",
      noteEn: "94px borderless #FFFFFF topbar pairing the scalloped Family icon with 32px #F6F4EF and #171717 pills."
    },
    {
      id: "family-sec-02",
      index: "02",
      nameZh: "彩色几何吉祥物环绕首屏",
      nameEn: "Playful Geometric Mascot Hero",
      selector: "<section.SectionIntro>",
      bbox: "1440 × 554px (y: 95px)",
      img: "/catalog/family-wallet/sections/02-section.webp",
      noteZh: "两侧散落天蓝花朵、绿豆与猫咪徽章，中央排印 68px 温润大标题与黑白双胶囊按钮。",
      noteEn: "68px friendly display headline flanked by colorful vector mascots above 48px-tall iOS download and video pills."
    },
    {
      id: "family-sec-03",
      index: "03",
      nameZh: "暖米色无框五宫格探索区",
      nameEn: "Borderless #FBFAF9 5-Card Bento",
      selector: "<section.SectionExplore>",
      bbox: "1440 × 802px (y: 649px)",
      img: "/catalog/family-wallet/sections/03-section.webp",
      noteZh: "左高右四的五宫格暖米卡片，分别承载深色动作菜单、绿底备份状态、蓝线进度与圆形表情徽章。",
      noteEn: "Asymmetric 5-card #FBFAF9 bento showcasing dark action sheets, green `Backing Up` pill, timeline steps, and avatars."
    },
    {
      id: "family-sec-04",
      index: "04",
      nameZh: "收发闪兑三台真机并列舞台",
      nameEn: "Send, Receive & Swap 3-iPhone Stage",
      selector: "<section.SectionSendReceiveSwap>",
      bbox: "1440 × 708px (y: 1452px)",
      img: "/catalog/family-wallet/sections/04-section.webp",
      noteZh: "三张暖米底座并列深色 iPhone 样机，直观对比联系人转账、居中品牌二维码与滑块闪兑。",
      noteEn: "Three #FBFAF9 pedestals framing dark iOS screens for contact Send, branded QR Receive, and $20 ETH Swap."
    },
    {
      id: "family-sec-05",
      index: "05",
      nameZh: "自托管安全清单与蓝花护盾",
      nameEn: "Self-Custody Checklist & Blue Mascot",
      selector: "<section.SectionSafety>",
      bbox: "1440 × 730px (y: 5052px)",
      img: "/catalog/family-wallet/sections/05-section.webp",
      noteZh: "左列五项天蓝对勾拆解无锁自托管承诺，右列天蓝邮票花角色悬浮多枚柔和浅蓝安全锁徽章。",
      noteEn: "2-column split pairing 5 sky-blue custody checkmarks with the smiling scalloped blue mascot and shield badges."
    },
    {
      id: "family-sec-06",
      index: "06",
      nameZh: "花园角色下载横幅与白页脚",
      nameEn: "Garden Callout & Clean White Footer",
      selector: "<footer-cta>",
      bbox: "1440 × 662px (y: 10653px)",
      img: "/catalog/family-wallet/sections/06-footer.webp",
      noteZh: "暖白收尾带右侧绽放小花蜜蜂与惬意蓝花吉祥物，底部为克制的三列浅灰导航。",
      noteEn: "Warm cream closing banner with garden character illustration above a minimalist 3-column #FFFFFF footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局呼吸画布",
      roleEn: "Pure White Breathing Canvas",
      cssVar: "--family-canvas",
      hex: "#FFFFFF",
      share: "78.1%"
    },
    {
      roleZh: "无描边暖米色便当卡底",
      roleEn: "Warm Cream Bento Surface",
      cssVar: "--family-surface",
      hex: "#FBFAF9",
      share: "16.2%"
    },
    {
      roleZh: "燕麦暖灰次级胶囊底",
      roleEn: "Oatmeal Secondary Pill Fill",
      cssVar: "--family-elevated",
      hex: "#F6F4EF",
      share: "2.4%"
    },
    {
      roleZh: "深暖炭黑主标题与胶囊",
      roleEn: "Warm Charcoal Headline & CTA",
      cssVar: "--family-ink",
      hex: "#171717",
      share: "1.6%"
    },
    {
      roleZh: "中性暖灰说明与导航字",
      roleEn: "Warm Gray Body & Meta Copy",
      cssVar: "--family-muted",
      hex: "#848281",
      share: "1.1%"
    },
    {
      roleZh: "清澈苹果蓝链接与勾标",
      roleEn: "Crisp Sky-Blue Action Accent",
      cssVar: "--family-accent",
      hex: "#0077ED",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Family",
      freeAlternative: "Plus Jakarta Sans",
      size: "68px",
      weight: "500",
      lineHeight: "74.8px (1.10)",
      tracking: "-1.36px (-0.02em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", -apple-system, sans-serif; font-size: 68px; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; color: #282624;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Family",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "600",
      lineHeight: "48px (1.09)",
      tracking: "-0.88px (-0.02em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", -apple-system, sans-serif; font-size: 44px; font-weight: 600; line-height: 1.09; letter-spacing: -0.02em; color: #282624;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "-0.09px",
      cssSnippet:
        'font-family: "Inter", -apple-system, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; letter-spacing: -0.006em; color: #575553;'
    },
    {
      level: "Sequence & Status",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "0em",
      cssSnippet:
        'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.54; color: #282624;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏炭黑主下载胶囊（Download on iOS）",
      targetEn: "Charcoal Primary Pill CTA",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "width: 210px · height: 48px",
      cssSnippet:
        "height: 48px; padding: 0 26px; border-radius: 32px; background: #171717; color: #FFFFFF; font-size: 17px; font-weight: 500;"
    },
    {
      targetZh: "燕麦暖灰视频次按钮（Watch the Video）",
      targetEn: "Warm Oatmeal Secondary Pill",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "width: 198px · height: 48px",
      cssSnippet:
        "height: 48px; padding: 0 24px; border-radius: 32px; background: #F6F4EF; color: #121212; font-size: 17px; font-weight: 500;"
    },
    {
      targetZh: "无描边暖米色微交互便当卡片",
      targetEn: "Borderless Warm-Cream Bento Card",
      radius: "24px",
      border: "none",
      shadow: "none",
      extra: "background: #FBFAF9 · zero harsh border",
      cssSnippet:
        "background: #FBFAF9; border-radius: 24px; padding: 28px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭黑主下载胶囊（Download on iOS / Get Started）",
      targetEn: "Charcoal 32px Primary Pill",
      restBg: "#171717",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#2E2D2B",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-color 100ms ease, transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet:
        ".family-pill-dark { background: #171717; color: #FFFFFF; border-radius: 32px; transition: background-color 100ms ease, transform 150ms ease; }\n.family-pill-dark:hover { background: #2E2D2B; transform: scale(1.02); }"
    },
    {
      targetZh: "燕麦暖灰次胶囊（Watch the Video / Log In）",
      targetEn: "Oatmeal 32px Secondary Pill",
      restBg: "#F6F4EF",
      restBorder: "transparent",
      restColor: "#121212",
      hoverBg: "#EDE9E0",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "background-color 100ms ease, transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet:
        ".family-pill-oat { background: #F6F4EF; color: #121212; border-radius: 32px; transition: background-color 100ms ease, transform 150ms ease; }\n.family-pill-oat:hover { background: #EDE9E0; }"
    },
    {
      targetZh: "顶部纯白导航下拉项（Developers / Resources）",
      targetEn: "Topbar Dropdown Trigger",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#282624",
      hoverBg: "#F6F4EF",
      hoverBorder: "transparent",
      hoverColor: "#121212",
      transition: "background 200ms ease, color 200ms ease",
      cssSnippet:
        ".family-nav-item { background: #FFFFFF; color: #282624; border-radius: 6px; transition: background 200ms ease; }\n.family-nav-item:hover { background: #F6F4EF; }"
    }
  ]
};
