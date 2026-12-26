import type { CatalogScrapedData } from "@/core/design-md";

export const lumaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://luma.com/",
      desktopImg: "/catalog/luma/pages/home-desktop.webp",
      mobileImg: "/catalog/luma/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明极简星标顶栏",
          nameEn: "Transparent Minimal Topbar",
          layoutZh: "左星标右签",
          layoutEn: "Sparkle + Sign In",
          noteZh: "实测高 58px，左置星标图标、右置 Discover Events 与浅灰圆角 Sign In 按钮。",
          noteEn: "58px airy transparent header with left sparkle emblem and right Sign In pill.",
          bounds: { desktop: { topPct: 0, heightPct: 1.9 }, mobile: { topPct: 0, heightPct: 1.93 } }
        },
        {
          index: "02",
          nameZh: "环形方图海报簇与洋红渐变大标",
          nameEn: "Floating Poster Field & Gradient Hero",
          layoutZh: "方图绕大标",
          layoutEn: "Posters + Gradient",
          noteZh: "纯粹留白四周散落 1:1 圆角活动海报卡，居中 80px 标题末尾施以洋红至暖琥珀渐变，配多层阴影 #151515 胶囊主钮。",
          noteEn: "Square event posters framing an 80px gradient-accented headline and multi-shadow obsidian pill CTA.",
          bounds: { desktop: { topPct: 1.9, heightPct: 37.1 }, mobile: { topPct: 1.93, heightPct: 34.07 } }
        },
        {
          index: "03",
          nameZh: "东京热门活动、大事件排期与社区分类网格",
          nameEn: "Popular Events, Major Summits & Category Grid",
          layoutZh: "海报网格墙",
          layoutEn: "Poster + Category",
          noteZh: "6 列 1:1 活动卡片配紧凑两行标题，衔接 Upcoming Major Events、全球社区卡片与 12 类兴趣分类网格。",
          noteEn: "6-column city events grid above summit cards, global community cards, and 12-tile category explorer.",
          bounds: { desktop: { topPct: 39.0, heightPct: 45.0 }, mobile: { topPct: 36.0, heightPct: 48.0 } }
        },
        {
          index: "04",
          nameZh: "渐彩结尾号召与细底脚",
          nameEn: "Closing Gradient Prompt & Minimal Footer",
          layoutZh: "尾号召底栏",
          layoutEn: "Closing + Footer",
          noteZh: "在星点纹理淡底上放双线渐彩结尾号召，最下方单行收束页面与社媒链接。",
          noteEn: "Concludes with a warm gradient closing headline above a lightweight dotted footer.",
          bounds: { desktop: { topPct: 84.0, heightPct: 16.0 }, mobile: { topPct: 84.0, heightPct: 16.0 } }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://luma.com/pricing",
      desktopImg: "/catalog/luma/pages/pricing-desktop.webp",
      mobileImg: "/catalog/luma/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明极简顶栏",
          nameEn: "Minimal Transparent Navbar",
          layoutZh: "复用顶栏条",
          layoutEn: "Shared Global Nav",
          noteZh: "实测高 52px，延续全站左侧星标与右侧登录。",
          noteEn: "52px minimal navbar with timezone indicator and Sign In pill.",
          bounds: { desktop: { topPct: 0, heightPct: 2.34 }, mobile: { topPct: 0, heightPct: 1.58 } }
        },
        {
          index: "02",
          nameZh: "Free / Luma Plus 双列比价、加购表与企业框",
          nameEn: "Free vs. Luma Plus Cards, Add-Ons & Enterprise",
          layoutZh: "双卡加加购",
          layoutEn: "2-Tier + Add-Ons",
          noteZh: "居中月付/年付切换下并列纯白卡片对比永久免费与 $59/月洋红按钮方案，下方陈列按量群发价目表。",
          noteEn: "Monthly/Annual pill toggle above obsidian-button Free and vivid-pink $59 Luma Plus cards and add-on table.",
          bounds: { desktop: { topPct: 2.34, heightPct: 88.66 }, mobile: { topPct: 1.58, heightPct: 90.42 } }
        },
        {
          index: "03",
          nameZh: "轻量单行页脚",
          nameEn: "Minimal Closing Footer",
          layoutZh: "轻量细底脚",
          layoutEn: "Clean Footer",
          noteZh: "延续极简版权条款与 App 入口链接。",
          noteEn: "Lightweight single-strip footer matching home route.",
          bounds: { desktop: { topPct: 91.0, heightPct: 9.0 }, mobile: { topPct: 92.0, heightPct: 8.0 } }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "移动应用",
      titleEn: "Mobile App",
      path: "/app",
      url: "https://luma.com/app",
      desktopImg: "/catalog/luma/pages/changelog-desktop.webp",
      mobileImg: "/catalog/luma/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明极简顶栏",
          nameEn: "Minimal Transparent Navbar",
          layoutZh: "复用顶栏条",
          layoutEn: "Shared Global Nav",
          noteZh: "实测高 52px，保留简洁全局切换入口。",
          noteEn: "52px lightweight transparent top header.",
          bounds: { desktop: { topPct: 0, heightPct: 4.95 }, mobile: { topPct: 0, heightPct: 5.42 } }
        },
        {
          index: "02",
          nameZh: "App Store / Google Play 贴纸与居中小卡二维码",
          nameEn: "Sticker Badges & Centered QR Download Stage",
          layoutZh: "贴纸二维码",
          layoutEn: "QR Download Card",
          noteZh: "四周环绕趣味 3D 贴纸，正中展示高对比方块二维码卡片引导扫码安装。",
          noteEn: "Playful floating app badges flanking a clean centered download QR card.",
          bounds: { desktop: { topPct: 4.95, heightPct: 85.05 }, mobile: { topPct: 5.42, heightPct: 84.58 } }
        },
        {
          index: "03",
          nameZh: "页尾基础留白区",
          nameEn: "Minimal Breathing Band",
          layoutZh: "极简收束区",
          layoutEn: "Clean Finish",
          noteZh: "围绕二维码居中收尾。",
          noteEn: "Balanced minimalist whitespace framing the QR stage.",
          bounds: { desktop: { topPct: 90.0, heightPct: 10.0 }, mobile: { topPct: 90.0, heightPct: 10.0 } }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "发现活动",
      titleEn: "Discover",
      path: "/discover",
      url: "https://luma.com/discover",
      desktopImg: "/catalog/luma/pages/docs-desktop.webp",
      mobileImg: "/catalog/luma/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明极简顶栏",
          nameEn: "Minimal Transparent Navbar",
          layoutZh: "复用顶栏条",
          layoutEn: "Shared Global Nav",
          noteZh: "实测高 53px，顶栏保持极简通透。",
          noteEn: "53px minimal header consistent across routes.",
          bounds: { desktop: { topPct: 0, heightPct: 2.46 }, mobile: { topPct: 0, heightPct: 2.45 } }
        },
        {
          index: "02",
          nameZh: "精选活动双列、12 类标签与洲际城市徽章索引",
          nameEn: "Featured Events, Categories & Global City Grid",
          layoutZh: "三层分类索引",
          layoutEn: "Feed + Cities",
          noteZh: "以微网格背景承接 Featured Events、3 列分类卡、Featured Calendars Follow 卡与彩色圆形城市徽标墙。",
          noteEn: "Combines local featured events, 3-col category cards, followable calendars, and colorful circular city badges.",
          bounds: { desktop: { topPct: 2.46, heightPct: 89.54 }, mobile: { topPct: 2.45, heightPct: 89.55 } }
        },
        {
          index: "03",
          nameZh: "轻量单行页脚",
          nameEn: "Minimal Closing Footer",
          layoutZh: "轻量细底脚",
          layoutEn: "Clean Footer",
          noteZh: "收束 Discover 探索动线。",
          noteEn: "Concludes with a lightweight global footer strip.",
          bounds: { desktop: { topPct: 92.0, heightPct: 8.0 }, mobile: { topPct: 92.0, heightPct: 8.0 } }
        }
      ]
    }
  ],
  sections: [
    {
      id: "luma-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 58px (y: 0px)",
      img: "/catalog/luma/sections/01-header.webp",
      nameZh: "58px 全透明轻盈顶栏与浅灰登录胶囊",
      nameEn: "58px Airy Transparent Header & Sign In Pill",
      noteZh: "绝不塞入厚重导航条，仅以左侧四角星标与右侧极简浅灰胶囊建立轻快感。",
      noteEn: "58px breathable header featuring just the four-point sparkle emblem and muted Sign In pill."
    },
    {
      id: "luma-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 58px)",
      img: "/catalog/luma/sections/02-hero.webp",
      nameZh: "环形悬浮海报场、渐彩 start here 与黑丸阴影按钮",
      nameEn: "Floating Poster Halo, Gradient Title & Pill CTA",
      noteZh: "85% 通透留白托举四周 1:1 彩色海报方卡与洋红渐变标题，黑胶囊按钮下垫柔和多层弥散阴影。",
      noteEn: "Square poster halo surrounding crisp gradient typography and a multi-shadow obsidian CTA."
    },
    {
      id: "luma-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 890px)",
      img: "/catalog/luma/sections/03-section.webp",
      nameZh: "6 列热门活动方卡与 Major Events 横卡条",
      nameEn: "6-Column City Events & Major Summits Strip",
      noteZh: "1:1 圆角活动海报搭配两行紧凑标题与浅灰时间戳，呈现极高扫视舒适度。",
      noteEn: "Clean 6-column square poster grid with 2-line titles above horizontal summit badges."
    },
    {
      id: "luma-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1600px)",
      img: "/catalog/luma/sections/04-section.webp",
      nameZh: "全球社区卡片阵与 4×3 兴趣分类瓷砖",
      nameEn: "Global Communities & 4×3 Category Explorer",
      noteZh: "用极轻 1px #EBEBEB 细边框圆角白卡展示社区描述及双色线条图标分类。",
      noteEn: "Hairline-bordered 14px community cards above a 4x3 icon-led category grid."
    },
    {
      id: "luma-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 70px)",
      img: "/catalog/luma/sections/05-pricing-tiers.webp",
      nameZh: "Free 与 $59 洋红 Luma Plus 双列定价卡",
      nameEn: "Free vs. Vivid-Pink $59 Luma Plus Tiers",
      noteZh: "纯粹白卡搭配柔和弥散投影，分别使用炭黑按钮与高饱和洋红主按钮区分免费与升级方案。",
      noteEn: "Dual rounded pricing cards contrasting obsidian Get Started with vivid pink Get Luma Plus."
    },
    {
      id: "luma-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 206px (y: 2853px)",
      img: "/catalog/luma/sections/06-footer.webp",
      nameZh: "Your next unforgettable memory 收尾渐变与精简页脚",
      nameEn: "Warm Gradient Closing Prompt & Minimal Footer",
      noteZh: "用星点纹理衬托渐彩大标，底部单行整齐陈列 Discover/Pricing/App/Help。",
      noteEn: "Warm dotted closing prompt above a tidy single-row global sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白活动画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "84.9%"
    },
    {
      roleZh: "炭黑主钮与主标题墨",
      roleEn: "Charcoal Ink & Pill",
      cssVar: "--brand-ink",
      hex: "#151515",
      share: "11.5%"
    },
    {
      roleZh: "柔和浅灰卡片与顶钮",
      roleEn: "Soft Neutral Surface",
      cssVar: "--brand-surface",
      hex: "#F8F8F8",
      share: "2.0%"
    },
    {
      roleZh: "洋红琥珀标题渐变点睛",
      roleEn: "Magenta-Amber Accent",
      cssVar: "--brand-accent",
      hex: "#E13880",
      share: "0.8%"
    },
    {
      roleZh: "森林绿城市选择器",
      roleEn: "City Switcher Green",
      cssVar: "--brand-city",
      hex: "#538F21",
      share: "0.4%"
    },
    {
      roleZh: "极淡 1px 社区卡边框",
      roleEn: "Subtle Card Border",
      cssVar: "--brand-border",
      hex: "#EBEBEB",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SF Pro / Inter",
      freeAlternative: "Inter",
      size: "80px",
      weight: "500",
      lineHeight: "73.6px (0.92)",
      tracking: "-0.8px",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 80px; font-weight: 500; line-height: 0.92; letter-spacing: -0.8px; color: #151515;"
    },
    {
      level: "H2 Section",
      detectedFamily: "SF Pro / Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "24px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 20px; font-weight: 600; line-height: 1.2; color: #151515;"
    },
    {
      level: "H3 Closing",
      detectedFamily: "SF Pro / Inter",
      freeAlternative: "Inter",
      size: "40px",
      weight: "500",
      lineHeight: "48px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.2; color: #151515;"
    },
    {
      level: "Body Copy",
      detectedFamily: "SF Pro / Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "30px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.5; color: #757575;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑多层弥散阴影胶囊主钮（Create Your First Event）",
      targetEn: "Elevated Obsidian Pill CTA",
      radius: "100px",
      border: "2px solid transparent",
      shadow: "0 17px 14px rgba(0,0,0,0.05), 0 35px 29px rgba(0,0,0,0.06)",
      extra: "width: 235px · height: 45px · bg: #151515",
      cssSnippet: "height: 45px; padding: 0 24px; border-radius: 100px; background: #151515; color: #FFFFFF; box-shadow: 0 17px 14px rgba(0,0,0,0.05);"
    },
    {
      targetZh: "1:1 圆角活动海报图卡",
      targetEn: "1:1 Rounded Event Poster",
      radius: "12px",
      border: "1px solid rgba(0,0,0,0.06)",
      shadow: "0 8px 20px rgba(0,0,0,0.06)",
      extra: "aspect-ratio: 1 / 1",
      cssSnippet: "aspect-ratio: 1 / 1; border-radius: 12px; border: 1px solid rgba(0,0,0,0.06);"
    },
    {
      targetZh: "全球社区四列极简白卡",
      targetEn: "Global Community White Card",
      radius: "14px",
      border: "1px solid #EBEBEB",
      shadow: "none",
      extra: "bg: #FFFFFF · 40px rounded icon + 3-line summary",
      cssSnippet: "border-radius: 14px; background: #FFFFFF; border: 1px solid #EBEBEB; padding: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "Create Your First Event 主钮",
      targetEn: "Primary Event Pill CTA",
      restBg: "#151515",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".luma-cta { background: #151515; color: #FFFFFF; border-radius: 100px; transition: background-color 300ms cubic-bezier(0.4,0,0.2,1); }\n.luma-cta:hover { background: #333333; }"
    },
    {
      targetZh: "城市切换器（Los Angeles）",
      targetEn: "City Selector Accent",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#538F21",
      hoverBg: "#F2F8EC",
      hoverBorder: "transparent",
      hoverColor: "#3D6C17",
      transition: "200ms ease",
      cssSnippet: ".luma-city { color: #538F21; border-radius: 8px; }\n.luma-city:hover { background: #F2F8EC; }"
    }
  ]
};
