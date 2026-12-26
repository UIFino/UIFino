import type { CatalogScrapedData } from "@/core/design-md";

export const mymindScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1368px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://mymind.com/",
      desktopImg: "/catalog/mymind/pages/home-desktop.jpg",
      mobileImg: "/catalog/mymind/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮品牌顶栏",
          nameEn: "Floating Brand Header",
          layoutZh: "单行导航栏",
          layoutEn: "Floating Bar",
          noteZh: "高度 87px，左侧 mymind 标志与居中极简文字菜单，右侧置 #FF5924 暖橙胶囊入口。",
          noteEn: "87px airy header framing the mymind logo, centered text links, and a vibrant #FF5924 pill action.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.46 },
            mobile: { topPct: 0, heightPct: 0.54 }
          }
        },
        {
          index: "02",
          nameZh: "日落橙光晕巨字首屏",
          nameEn: "Sunset Glow Display Hero",
          layoutZh: "居中大标题",
          layoutEn: "Glow Hero",
          noteZh: "140px 紧字距无衬线巨幅标题配柔和 #FF5924 暖橙粉晕染光圈，下方置纯净产品实景窗。",
          noteEn: "140px tight-tracked display headline over a warm radial #FF5924 sunset aura and product preview.",
          bounds: {
            desktop: { topPct: 0.46, heightPct: 8.04 },
            mobile: { topPct: 0.54, heightPct: 6.56 }
          }
        },
        {
          index: "03",
          nameZh: "人文宣言与设计哲学区",
          nameEn: "Editorial Manifesto Band",
          layoutZh: "单栏长文案",
          layoutEn: "Manifesto Col",
          noteZh: "以杂志专栏级留白排布反算法隐私宣言，点缀柔和橙粉过渡光带与小号衬线引言。",
          noteEn: "Magazine-column privacy manifesto framed by generous whitespace and warm peach divider washes.",
          bounds: {
            desktop: { topPct: 8.5, heightPct: 12.6 },
            mobile: { topPct: 7.1, heightPct: 11.9 }
          }
        },
        {
          index: "04",
          nameZh: "无文件夹采集与 AI 整理",
          nameEn: "AI Capture & Auto-Tagging",
          layoutZh: "双段图文区",
          layoutEn: "2-Stage Demo",
          noteZh: "纯白与 #F6F4F2 柔米底板切换，展示一键收藏扩展与 AI 自动打标无感归档体验。",
          noteEn: "Alternating #FFFFFF and #F6F4F2 bands demonstrating instant capture and silent AI auto-tagging.",
          bounds: {
            desktop: { topPct: 21.1, heightPct: 17.3 },
            mobile: { topPct: 19, heightPct: 10.3 }
          }
        },
        {
          index: "05",
          nameZh: "炽橙搜索宣言与灵感瀑布流",
          nameEn: "Orange Banner & Masonry",
          layoutZh: "色块加瀑布",
          layoutEn: "Banner + Grid",
          noteZh: "全幅 #FF5924 炽橙宣言强对比开场，紧接杂志感多尺寸书签卡片瀑布墙与移动端实景。",
          noteEn: "Bold full-bleed #FF5924 statement opening onto a curated masonry wall of visual bookmarks.",
          bounds: {
            desktop: { topPct: 38.4, heightPct: 47.6 },
            mobile: { topPct: 29.3, heightPct: 54.7 }
          }
        },
        {
          index: "06",
          nameZh: "桃粉收尾区与多栏页脚",
          nameEn: "Blush Closing & Footer",
          layoutZh: "柔彩加页脚",
          layoutEn: "Blush + Footer",
          noteZh: "温暖 #FFF1F1 桃粉氛围带承接人群定位与试用邀请，底部归落清爽纯白多栏站点目录。",
          noteEn: "Warm #FFF1F1 blush closing band anchored by a clean pure-white multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://mymind.com/pricing",
      desktopImg: "/catalog/mymind/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/mymind/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮品牌顶栏",
          nameEn: "Floating Brand Header",
          layoutZh: "单行导航栏",
          layoutEn: "Floating Bar",
          noteZh: "高度 87px，叠印于柔粉渐变页头之上，保持跨页一致的轻量导航与主按钮。",
          noteEn: "87px header laid transparently over the soft blush gradient pricing masthead.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 2.2 }
          }
        },
        {
          index: "02",
          nameZh: "柔粉三档会员卡片",
          nameEn: "3-Tier Mind Pricing Cards",
          layoutZh: "三列卡片组",
          layoutEn: "3-Col Cards",
          noteZh: "以温暖插画配 Student / Mastermind / Basic 三张圆角白卡，用细腻橘粉标签呈现订阅层级。",
          noteEn: "Illustrated Student, Mastermind, and Basic rounded cards accented by warm orange labels.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 16.96 },
            mobile: { topPct: 2.2, heightPct: 36.3 }
          }
        },
        {
          index: "03",
          nameZh: "社区评价瀑布与纯白页脚",
          nameEn: "Love Wall & White Footer",
          layoutZh: "瀑布加页脚",
          layoutEn: "Grid + Footer",
          noteZh: "桌面端完整展示多列真实创作者评价瀑布流与底部导航，移动端精简收束于纯白页脚。",
          noteEn: "Desktop displays a rich multi-column community love wall above the clean white footer.",
          bounds: {
            desktop: { topPct: 18, heightPct: 82 },
            mobile: { topPct: 38.5, heightPct: 61.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "mymind-sec-01",
      index: "01",
      nameZh: "透明悬浮品牌顶栏",
      nameEn: "Floating Brand Header",
      selector: "<header>",
      bbox: "1440 × 87px (y: 0px)",
      img: "/catalog/mymind/sections/01-header.webp",
      noteZh: "87px 极简悬浮顶栏，左侧 mymind 矢量字标，右侧高饱和 #FF5924 橙色主行动胶囊。",
      noteEn: "87px minimal floating bar uniting the mymind wordmark and a vivid #FF5924 pill action."
    },
    {
      id: "mymind-sec-02",
      index: "02",
      nameZh: "日落橙光晕巨字首屏",
      nameEn: "Sunset Glow Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 87px)",
      img: "/catalog/mymind/sections/02-hero.webp",
      noteZh: "140px 超紧负字距双行宣言配温柔日落橙光环，建立极强编辑杂志感首屏记忆点。",
      noteEn: "140px tight-tracked two-line statement framed by a warm radial sunset glow ring."
    },
    {
      id: "mymind-sec-03",
      index: "03",
      nameZh: "人文宣言排版区",
      nameEn: "Editorial Manifesto Section",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1615px)",
      img: "/catalog/mymind/sections/03-manifesto.webp",
      noteZh: "宽裕纯白留白中排布隐私优先与无社交噪音的产品宣言，克制精致如印刷画册。",
      noteEn: "Quiet print-inspired manifesto set in spacious white margins championing private thinking."
    },
    {
      id: "mymind-sec-04",
      index: "04",
      nameZh: "AI 自动归档说明区",
      nameEn: "AI Auto-Tagging Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5436px)",
      img: "/catalog/mymind/sections/04-ai-capture.webp",
      noteZh: "柔米灰画布承托自动分类与图像识别卖点，视觉语气安静放松。",
      noteEn: "Warm off-white band articulating effortless capture and invisible AI organization."
    },
    {
      id: "mymind-sec-05",
      index: "05",
      nameZh: "炽橙搜索宣言横幅",
      nameEn: "Vermilion Search Banner",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7292px)",
      img: "/catalog/mymind/sections/05-search-engine.webp",
      noteZh: "整屏 #FF5924 暖橙色块高对比宣言 Folders are dead，打破上方纯净白底节奏。",
      noteEn: "Full-bleed #FF5924 vermilion statement band punctuating the airy neutral canvas rhythm."
    },
    {
      id: "mymind-sec-06",
      index: "06",
      nameZh: "纯白收尾与多栏页脚",
      nameEn: "White Closing & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 18142px)",
      img: "/catalog/mymind/sections/06-footer.webp",
      noteZh: "柔和桃粉过度至纯白底栏，整齐收敛产品入口、浏览器扩展与隐私声明。",
      noteEn: "Smooth blush-to-white closing band organizing app links, extensions, and privacy pledges."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯净白画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "42%"
    },
    {
      roleZh: "冷雾卡片浅灰底",
      roleEn: "Cool Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F9FAFC",
      share: "16%"
    },
    {
      roleZh: "杂志暖米段落底",
      roleEn: "Warm Paper Beige",
      cssVar: "--brand-beige",
      hex: "#F6F4F2",
      share: "12%"
    },
    {
      roleZh: "桃粉日落过渡底",
      roleEn: "Sunset Blush Tint",
      cssVar: "--brand-blush",
      hex: "#FFF1F1",
      share: "10%"
    },
    {
      roleZh: "品牌炽橙焦点色",
      roleEn: "Tangerine Brand Accent",
      cssVar: "--brand-accent",
      hex: "#FF5924",
      share: "8%"
    },
    {
      roleZh: "主标题纯黑字",
      roleEn: "Primary Obsidian Ink",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "7%"
    },
    {
      roleZh: "正文温和板岩灰",
      roleEn: "Slate Body Copy",
      cssVar: "--brand-muted",
      hex: "#4A5465",
      share: "5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Avenir LT Book",
      freeAlternative: "DM Sans",
      size: "140px",
      weight: "400",
      lineHeight: "119px (0.85)",
      tracking: "-8.4px (-0.06em)",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 140px; font-weight: 400; line-height: 0.85; letter-spacing: -0.06em; color: #000000;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Avenir LT Book",
      freeAlternative: "DM Sans",
      size: "52px",
      weight: "400",
      lineHeight: "56px (1.08)",
      tracking: "-2px (-0.04em)",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 52px; font-weight: 400; line-height: 1.08; letter-spacing: -0.04em; color: #000000;'
    },
    {
      level: "Eyebrow Meta",
      detectedFamily: "Avenir LT Book",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px (1.75)",
      tracking: "0.08em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; letter-spacing: 0.08em; text-transform: uppercase; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "44px (2.20)",
      tracking: "-0.4px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 2.2; letter-spacing: -0.02em; color: #4A5465;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "炽橙主行动圆角胶囊",
      targetEn: "Tangerine Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "0 10px 28px rgba(255, 89, 36, 0.25)",
      extra: "height: 44px · padding: 0 24px",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 9999px; background: #FF5924; color: #140804; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "杂志感视觉书签卡片",
      targetEn: "Curated Bookmark Card",
      radius: "16px",
      border: "1px solid #E2E2E2",
      shadow: "0 16px 40px rgba(0, 0, 0, 0.06)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E2E2E2; border-radius: 16px; box-shadow: 0 16px 40px rgba(0, 0, 0, 0.06);"
    },
    {
      targetZh: "定价页插画套餐卡片",
      targetEn: "Pricing Tier Card",
      radius: "20px",
      border: "1px solid rgba(228, 232, 236, 0.8)",
      shadow: "0 20px 50px rgba(74, 84, 101, 0.08)",
      extra: "background: #FFFFFF · max-width: 1368px",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(228, 232, 236, 0.8); border-radius: 20px; box-shadow: 0 20px 50px rgba(74, 84, 101, 0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暖橙品牌主按钮（Sign up）",
      targetEn: "Tangerine Primary CTA",
      restBg: "#FF5924",
      restBorder: "#FF5924",
      restColor: "#140804",
      hoverBg: "#E84B18",
      hoverBorder: "#E84B18",
      hoverColor: "#140804",
      transition: "180ms ease",
      cssSnippet: ".mm-cta { background: #FF5924; color: #140804; border-radius: 9999px; transition: background-color 180ms ease; }\n.mm-cta:hover { background: #E84B18; }"
    },
    {
      targetZh: "顶部极简文字导航",
      targetEn: "Header Text Nav Link",
      restBg: "#FFFFFF",
      restBorder: "#E2E2E2",
      restColor: "#000000",
      hoverBg: "#FFF1F1",
      hoverBorder: "#F5D0C8",
      hoverColor: "#D94312",
      transition: "160ms ease",
      cssSnippet: ".mm-nav-link { color: #000000; transition: color 160ms ease; }\n.mm-nav-link:hover { color: #D94312; }"
    },
    {
      targetZh: "定价页卡片选项（Choose）",
      targetEn: "Pricing Card Button",
      restBg: "#F6F4F2",
      restBorder: "#E2E2E2",
      restColor: "#000000",
      hoverBg: "#FF5924",
      hoverBorder: "#FF5924",
      hoverColor: "#140804",
      transition: "200ms ease",
      cssSnippet: ".mm-tier-btn { background: #F6F4F2; color: #000000; border-radius: 9999px; transition: all 200ms ease; }\n.mm-tier-btn:hover { background: #FF5924; color: #140804; }"
    }
  ]
};
