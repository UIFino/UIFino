import type { CatalogScrapedData } from "@/core/design-md";

export const readwiseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://readwise.io/",
      desktopImg: "/catalog/readwise/pages/home-desktop.webp",
      mobileImg: "/catalog/readwise/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸顶栏与登录入口",
          nameEn: "Warm Paper Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 76px（移动 60px），米白纸感画布（#FBF9F3）左置 R 折页徽标，中置精简链接，右侧配 #E8E6E1 胶囊登录按钮。",
          noteEn: "76px desktop (60px mobile) #FBF9F3 header placing the folded-page R emblem left, minimal links centered, and an #E8E6E1 pill sign-in right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.01 },
            mobile: { topPct: 0, heightPct: 0.68 }
          }
        },
        {
          index: "02",
          nameZh: "深青公告条与暖珀主首屏",
          nameEn: "Teal Promo & Amber Serif Hero",
          layoutZh: "横幅加居中",
          layoutEn: "Banner + Hero",
          noteZh: "顶部深青林（#022F2E）发布条直连琥珀光晕渐变舞台，64px Source Serif 4 主标配双设备高亮阅读器样机。",
          noteEn: "Deep forest-teal (#022F2E) launch strip above a warm amber radial glow framing the 64px Source Serif 4 headline and dual-device mockups.",
          bounds: {
            desktop: { topPct: 1.01, heightPct: 17.99 },
            mobile: { topPct: 0.68, heightPct: 19.32 }
          }
        },
        {
          index: "03",
          nameZh: "高亮回顾与知识整理展廊",
          nameEn: "Highlight Review & Organization",
          layoutZh: "双栏卡片流",
          layoutEn: "Alternating Cards",
          noteZh: "米白底色辅以 1px #DBD7CD 细边卡片，图文交替展示每日回顾、间隔记忆与标签整理三大核心阅读流。",
          noteEn: "Warm paper sections with 1px #DBD7CD hairline cards alternating prose and crisp UI snapshots for daily review, recall, and tagging.",
          bounds: {
            desktop: { topPct: 19.0, heightPct: 21.4 },
            mobile: { topPct: 20.0, heightPct: 22.5 }
          }
        },
        {
          index: "04",
          nameZh: "跨工具同步生态图标墙",
          nameEn: "Sync Integrations Grid",
          layoutZh: "居中图标阵",
          layoutEn: "Icon Matrix",
          noteZh: "留白充沛的居中栅格集中陈列 Kindle、Notion、Obsidian、Readwise Reader 等多源高亮导入生态图标。",
          noteEn: "Spacious centered integration matrix linking Kindle, Notion, Obsidian, Apple Books, and web highlight pipelines.",
          bounds: {
            desktop: { topPct: 40.4, heightPct: 9.8 },
            mobile: { topPct: 42.5, heightPct: 7.3 }
          }
        },
        {
          index: "05",
          nameZh: "琥珀暖光读者口碑瀑布流",
          nameEn: "Amber Testimonials Masonry",
          layoutZh: "三列口碑墙",
          layoutEn: "3-Col Wall",
          noteZh: "以柔和橘金径向光底托举白色细边推文评价卡片，强化创作者与深度阅读群体背书。",
          noteEn: "Soft apricot-amber glow backdrop staging crisp white hairline quote cards from power readers and knowledge workers.",
          bounds: {
            desktop: { topPct: 50.2, heightPct: 14.6 },
            mobile: { topPct: 49.8, heightPct: 16.2 }
          }
        },
        {
          index: "06",
          nameZh: "高级高亮能力与指令面板",
          nameEn: "Power Features & Command Palette",
          layoutZh: "图文双列排",
          layoutEn: "Feature Split",
          noteZh: "展示实体书 OCR 扫描、导出模板与全局快捷键检索界面，延续克制的暖纸书卷层次。",
          noteEn: "Editorial split showcases highlighting physical book OCR, export templates, and single-command full-library search.",
          bounds: {
            desktop: { topPct: 64.8, heightPct: 21.4 },
            mobile: { topPct: 66.0, heightPct: 20.5 }
          }
        },
        {
          index: "07",
          nameZh: "超能阅读尾屏与暖灰页脚",
          nameEn: "Closing CTA & Warm Footer",
          layoutZh: "转化加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "左置衬线行动标语与深墨按钮，右侧衔接书页透视插画，底端收束于整洁多栏站点导航页脚。",
          noteEn: "Warm amber closing banner pairing a serif promise and high-contrast CTA with a grounded multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 86.2, heightPct: 13.8 },
            mobile: { topPct: 86.5, heightPct: 13.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://readwise.io/pricing",
      desktopImg: "/catalog/readwise/pages/pricing-desktop.webp",
      mobileImg: "/catalog/readwise/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸顶栏与登录入口",
          nameEn: "Warm Paper Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用首页 76px 米白顶栏（移动 60px），保持定价与产品主站无缝衔接。",
          noteEn: "Shared 76px desktop (60px mobile) #FBF9F3 header connecting pricing seamlessly with the main product site.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.89 },
            mobile: { topPct: 0, heightPct: 1.29 }
          }
        },
        {
          index: "02",
          nameZh: "分档订阅价格卡片区",
          nameEn: "Tiered Subscription Plans",
          layoutZh: "居中方案栈",
          layoutEn: "Stacked Plans",
          noteZh: "米白底色凸显 Full Readwise 主推方案与 Highlights / Reader / Books Plus 轻量子档位。",
          noteEn: "Warm paper layout spotlighting the Full Readwise bundle alongside modular Highlights, Reader, and Books Plus tiers.",
          bounds: {
            desktop: { topPct: 1.89, heightPct: 36.11 },
            mobile: { topPct: 1.29, heightPct: 36.71 }
          }
        },
        {
          index: "03",
          nameZh: "读者评价琥珀暖光墙",
          nameEn: "Reader Reviews Band",
          layoutZh: "瀑布评价卡",
          layoutEn: "Review Grid",
          noteZh: "延续首页暖橘径向渐变情绪，以真实订阅用户反馈消除付费决策摩擦。",
          noteEn: "Signature amber glow section presenting verified reader quotes directly beneath the plan comparison.",
          bounds: {
            desktop: { topPct: 38.0, heightPct: 24.0 },
            mobile: { topPct: 38.0, heightPct: 22.0 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题折叠与页脚",
          nameEn: "FAQ Accordion & Footer",
          layoutZh: "手风琴加脚",
          layoutEn: "FAQ + Footer",
          noteZh: "极简横线分隔的常见问题列表回答学生折扣、试用与导出策略，底部衔接品牌多栏页脚。",
          noteEn: "Hairline-ruled FAQ accordion answering trial, discount, and export questions above the warm multi-column footer.",
          bounds: {
            desktop: { topPct: 62.0, heightPct: 38.0 },
            mobile: { topPct: 60.0, heightPct: 40.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rw-sec-01",
      index: "01",
      nameZh: "极简暖纸单行导航栏",
      nameEn: "Warm Paper Top Navbar",
      selector: "<header>",
      bbox: "1440 × 76px (y: 0px)",
      img: "/catalog/readwise/sections/01-header.webp",
      noteZh: "76px 高米白顶栏承载品牌字标、三项精简导航与柔和砂石色登录胶囊。",
      noteEn: "76px warm-paper top bar housing the brand wordmark, compact navigation, and soft sand pill sign-in."
    },
    {
      id: "rw-sec-02",
      index: "02",
      nameZh: "深青公告与琥珀衬线首屏",
      nameEn: "Teal Bar & Amber Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 76px)",
      img: "/catalog/readwise/sections/02-hero.webp",
      noteZh: "深青墨绿（#022F2E）新闻条与暖金光晕舞台形成高级书房冷暖对撞，突出 Source Serif 4 标题。",
      noteEn: "Deep forest-teal (#022F2E) strip contrasts against a glowing amber halo behind the Source Serif 4 headline."
    },
    {
      id: "rw-sec-03",
      index: "03",
      nameZh: "高亮回顾与记忆功能卡",
      nameEn: "Highlights & Recall Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1580px)",
      img: "/catalog/readwise/sections/03-highlights.webp",
      noteZh: "纸感底板上嵌入 1px #DBD7CD 细框卡片与清晰界面截图，节奏轻盈舒适。",
      noteEn: "Hairline #DBD7CD cards set over #FBF9F3 paper pair crisp copy with focused reading-app previews."
    },
    {
      id: "rw-sec-04",
      index: "04",
      nameZh: "多源同步工具图标矩阵",
      nameEn: "Sync Tools Icon Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3050px)",
      img: "/catalog/readwise/sections/04-sync.webp",
      noteZh: "通过整齐克制的双排品牌图标阵列直观表达全平台高亮导入能力。",
      noteEn: "Clean centered two-row ecosystem strip summarizing multi-platform note and highlight syncing."
    },
    {
      id: "rw-sec-05",
      index: "05",
      nameZh: "暖橘光晕读者口碑瀑布",
      nameEn: "Amber Testimonials Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3890px)",
      img: "/catalog/readwise/sections/05-testimonials.webp",
      noteZh: "柔和橘珀渐变底面托起高可读白底社交口碑卡，赋予工具站温暖人文气息。",
      noteEn: "Warm amber wash elevates crisp white social proof cards, giving a utility product editorial warmth."
    },
    {
      id: "rw-sec-06",
      index: "06",
      nameZh: "超能阅读转化带与页脚",
      nameEn: "Closing CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 860px (y: 6685px)",
      img: "/catalog/readwise/sections/06-footer.webp",
      noteZh: "暖色渐变尾屏叠加简洁行动号召，底端平稳过渡至清爽多栏米白页脚。",
      noteEn: "Sunlit closing CTA band transitioning cleanly into a well-structured warm-paper sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米纸张主画布",
      roleEn: "Warm Paper Canvas",
      cssVar: "--rw-canvas",
      hex: "#FBF9F3",
      share: "48.1%"
    },
    {
      roleZh: "纯白卡片内表面",
      roleEn: "Pure Card Surface",
      cssVar: "--rw-surface",
      hex: "#FFFFFF",
      share: "48.0%"
    },
    {
      roleZh: "深青墨绿公告色",
      roleEn: "Forest Teal Banner",
      cssVar: "--rw-teal",
      hex: "#022F2E",
      share: "2.5%"
    },
    {
      roleZh: "浅麦抬升底色",
      roleEn: "Warm Parchment Tint",
      cssVar: "--rw-elevated",
      hex: "#F5F1E8",
      share: "0.8%"
    },
    {
      roleZh: "细砂石卡片边框",
      roleEn: "Stone Hairline Border",
      cssVar: "--rw-border",
      hex: "#DBD7CD",
      share: "0.5%"
    },
    {
      roleZh: "深炭黑阅读正墨",
      roleEn: "Charcoal Body Ink",
      cssVar: "--rw-ink",
      hex: "#333333",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Source Serif 4",
      freeAlternative: "Source Serif 4",
      size: "64px",
      weight: "600",
      lineHeight: "70.4px (1.10)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Source Serif 4\", Georgia, serif; font-size: 64px; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; color: #1F2421;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "600",
      lineHeight: "40px (1.25)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 600; line-height: 1.25; letter-spacing: -0.02em;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Albert Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "600",
      lineHeight: "30px (1.25)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.25; color: #1F2421;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #5F5D58;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "柔和砂石胶囊登录按钮",
      targetEn: "Sand Pill Secondary CTA",
      radius: "40px",
      border: "0px none transparent",
      shadow: "none",
      extra: "height: 40px · bg: #E8E6E1 · ink: #333333",
      cssSnippet: "background: #E8E6E1; color: #333333; height: 40px; padding: 0 20px; border-radius: 40px; font-weight: 600;"
    },
    {
      targetZh: "暖纸细边框功能卡片",
      targetEn: "Warm Paper Feature Card",
      radius: "16px",
      border: "1px solid #DBD7CD",
      shadow: "0 4px 20px rgba(31, 36, 33, 0.04)",
      extra: "bg: #FFFFFF · max-w: 1344px",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DBD7CD; border-radius: 16px; box-shadow: 0 4px 20px rgba(31, 36, 33, 0.04);"
    },
    {
      targetZh: "深青林顶部通知横幅",
      targetEn: "Forest Teal Announcement Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "bg: #022F2E · ink: #FFFFFF",
      cssSnippet: "background: #022F2E; color: #FFFFFF; padding: 20px 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶部胶囊登录按钮",
      targetEn: "Header Pill Sign-In Button",
      restBg: "#E8E6E1",
      restBorder: "#E8E6E1",
      restColor: "#333333",
      hoverBg: "#DBD7CD",
      hoverBorder: "#DBD7CD",
      hoverColor: "#1F2421",
      transition: "180ms ease",
      cssSnippet: ".rw-pill { background: #E8E6E1; color: #333333; border-radius: 40px; transition: all 180ms ease; }\n.rw-pill:hover { background: #DBD7CD; color: #1F2421; }"
    },
    {
      targetZh: "深青墨绿主行动按钮",
      targetEn: "Forest Teal Primary Button",
      restBg: "#022F2E",
      restBorder: "#022F2E",
      restColor: "#FFFFFF",
      hoverBg: "#064745",
      hoverBorder: "#064745",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".rw-btn { background: #022F2E; color: #FFFFFF; border-radius: 999px; transition: all 180ms ease; }\n.rw-btn:hover { background: #064745; }"
    }
  ]
};
