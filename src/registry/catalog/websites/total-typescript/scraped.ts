import type { CatalogScrapedData } from "@/core/design-md";

export const totalTypescriptScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1024px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.totaltypescript.com/",
      desktopImg: "/catalog/total-typescript/pages/home-desktop.jpg",
      mobileImg: "/catalog/total-typescript/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗海蓝单行功能顶栏",
          nameEn: "Deep-Slate Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 63px（移动 54px），#0F1624 暗蓝底左置品牌名与搜索快捷键（⌘K），右置极简导航与青色高亮入口。",
          noteEn: "63px desktop (54px mobile) #0F1624 header housing the wordmark, ⌘K search pill, and streamlined course links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.41 },
            mobile: { topPct: 0, heightPct: 0.29 }
          }
        },
        {
          index: "02",
          nameZh: "巫师主题首屏与导语",
          nameEn: "TS Wizard Hero Stage",
          layoutZh: "左文右插画",
          layoutEn: "Split Hero",
          noteZh: "60px magnatHead 锐利标题配冰青发光 TS 徽章艺术插画，建立鲜明的个人大师课品牌辨识度。",
          noteEn: "60px editorial display headline paired with bespoke luminous cyan-teal TypeScript Wizard artwork on midnight navy.",
          bounds: {
            desktop: { topPct: 0.41, heightPct: 4.49 },
            mobile: { topPct: 0.29, heightPct: 3.73 }
          }
        },
        {
          index: "03",
          nameZh: "深度进阶长文与教学理念",
          nameEn: "Editorial Manifesto Column",
          layoutZh: "窄栏长文流",
          layoutEn: "Reading Column",
          noteZh: "1024px 聚焦窄栏以 20px / 36px 宽舒行高叙述 TypeScript 实战痛点，穿插大厂徽标与 #88F7F1 青色高亮小标。",
          noteEn: "Comfortable 20px/36px prose column explaining exercise-driven learning accented by #88F7F1 cyan subheadings and employer marks.",
          bounds: {
            desktop: { topPct: 4.9, heightPct: 58.33 },
            mobile: { topPct: 4.02, heightPct: 52.63 }
          }
        },
        {
          index: "04",
          nameZh: "双档 Pro 定价与工坊列表",
          nameEn: "Pro Pricing & Workshop Stack",
          layoutZh: "双卡加目录",
          layoutEn: "Pricing + List",
          noteZh: "对比展示 TypeScript Pro Complete 与 Essentials 方案，下方罗列数百道实战练习模块与开发者口碑墙。",
          noteEn: "Side-by-side Pro Complete and Essentials pricing cards anchored above the complete workshop syllabus and developer testimonials.",
          bounds: {
            desktop: { topPct: 63.23, heightPct: 33.64 },
            mobile: { topPct: 56.65, heightPct: 39.74 }
          }
        },
        {
          index: "05",
          nameZh: "深海暗黑火漆印页脚",
          nameEn: "Wax-Seal Dark Brand Footer",
          layoutZh: "印章加四栏",
          layoutEn: "Seal + 4-Col",
          noteZh: "标志性暗红 TS 火漆印章领衔 Learn / About / Tools / Contact 四列索引，末行简洁收尾。",
          noteEn: "Signature crimson TS wax-seal emblem anchoring 4 organized footer columns over deep midnight navy.",
          bounds: {
            desktop: { topPct: 96.87, heightPct: 3.13 },
            mobile: { topPct: 96.39, heightPct: 3.61 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://www.totaltypescript.com/login",
      desktopImg: "/catalog/total-typescript/pages/login-desktop.webp",
      mobileImg: "/catalog/total-typescript/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "魔法链接暗色登录卡",
          nameEn: "Magic-Link Sign-In Card",
          layoutZh: "居中暗卡片",
          layoutEn: "Centered Form",
          noteZh: "延续首页深海蓝氛围，提供冰青色 Email me a login link 按钮与 GitHub 一键登录。",
          noteEn: "Midnight-navy centered authentication panel with cyan magic-link submit action and GitHub OAuth.",
          bounds: {
            desktop: { topPct: 0, heightPct: 65.41 },
            mobile: { topPct: 0, heightPct: 57.21 }
          }
        },
        {
          index: "02",
          nameZh: "火漆印章多栏页脚",
          nameEn: "Global Dark Brand Footer",
          layoutZh: "印章加四栏",
          layoutEn: "Seal + 4-Col",
          noteZh: "保持与首页一致的暗红 TS 火漆印章与四列课程目录。",
          noteEn: "Consistent wax-seal mark and 4-column sitemap footer matching the homepage.",
          bounds: {
            desktop: { topPct: 65.41, heightPct: 34.59 },
            mobile: { topPct: 57.21, heightPct: 42.79 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tt-sec-01",
      index: "01",
      nameZh: "暗夜巫师首屏主舞台",
      nameEn: "Wizard Hero & TS Art Stage",
      selector: "<section>",
      bbox: "1440 × 747px (y: 0px)",
      img: "/catalog/total-typescript/sections/01-header.webp",
      noteZh: "60px 精致标题与冰青发光 TS 徽章艺术并排，极具个人开发者精品课程识别度。",
      noteEn: "60px display copy juxtaposed against luminous teal-cyan TypeScript Wizard artwork."
    },
    {
      id: "tt-sec-02",
      index: "02",
      nameZh: "进阶共鸣窄栏导语章节",
      nameEn: "Manifesto Editorial Intro",
      selector: "<article>",
      bbox: "1440 × 840px (y: 747px)",
      img: "/catalog/total-typescript/sections/02-article.webp",
      noteZh: "以杂志级窄栏宽舒行距引导读者进入习题驱动式学习方法论。",
      noteEn: "Focused dark-mode essay layout pairing airy line height with clear typographic emphasis."
    },
    {
      id: "tt-sec-03",
      index: "03",
      nameZh: "课程分档标题过渡条",
      nameEn: "Pro Complete Heading Band",
      selector: "<article>",
      bbox: "1440 × 112px (y: 9630px)",
      img: "/catalog/total-typescript/sections/03-article.webp",
      noteZh: "简洁紧凑的 #0F1624 章节抬头，平滑过渡至核心双档定价卡。",
      noteEn: "Compact heading band introducing the two-tier Pro pricing showcase."
    },
    {
      id: "tt-sec-04",
      index: "04",
      nameZh: "双档 Pro 课程定价对比",
      nameEn: "Pro Tier Comparison Cards",
      selector: "<article>",
      bbox: "1440 × 840px (y: 9742px)",
      img: "/catalog/total-typescript/sections/04-article.webp",
      noteZh: "并排呈现 Essentials 与 Complete 课程套餐，配高反差青绿高光与清晰权益清单。",
      noteEn: "Dual pricing tiers illuminated with subtle cyan borders and crisp feature checklists."
    },
    {
      id: "tt-sec-05",
      index: "05",
      nameZh: "暗红火漆印品牌页脚",
      nameEn: "Crimson Seal Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 476px (y: 14755px)",
      img: "/catalog/total-typescript/sections/05-footer.webp",
      noteZh: "深海夜底左置精致红色 TS 火漆印章，右侧分列清爽四栏资源目录。",
      noteEn: "Iconic red TS wax-seal emblem balancing 4 clean link columns over deep #090E19."
    }
  ],
  measuredColors: [
    {
      roleZh: "深海夜蓝主画布",
      roleEn: "Deep Slate Navy Canvas",
      cssVar: "--tt-canvas",
      hex: "#0F1624",
      share: "79.8%"
    },
    {
      roleZh: "次级蓝灰卡片底",
      roleEn: "Elevated Panel Slate",
      cssVar: "--tt-surface",
      hex: "#141B2A",
      share: "12.2%"
    },
    {
      roleZh: "页脚深渊暗蓝底",
      roleEn: "Abyss Footer Base",
      cssVar: "--tt-footer",
      hex: "#090E19",
      share: "7.9%"
    },
    {
      roleZh: "冰蓝银灰正文墨",
      roleEn: "Cool Silver Body Ink",
      cssVar: "--tt-ink",
      hex: "#C1D1E6",
      share: "3.4%"
    },
    {
      roleZh: "纯白核心标题色",
      roleEn: "Crisp White Heading Ink",
      cssVar: "--tt-white",
      hex: "#FFFFFF",
      share: "1.2%"
    },
    {
      roleZh: "荧光冰青强调色",
      roleEn: "Electric Cyan Accent",
      cssVar: "--tt-cyan",
      hex: "#88F7F1",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "magnatHead",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "400",
      lineHeight: "69px (1.15)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 60px; font-weight: 500; line-height: 1.15; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H3 Cyan Subhead",
      detectedFamily: "larsseit",
      freeAlternative: "Plus Jakarta Sans",
      size: "30px",
      weight: "400",
      lineHeight: "36px (1.20)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 30px; font-weight: 500; line-height: 1.2; color: #88F7F1;"
    },
    {
      level: "Body Copy",
      detectedFamily: "larsseit",
      freeAlternative: "Plus Jakarta Sans",
      size: "20px",
      weight: "400",
      lineHeight: "36px (1.80)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.8; color: #C1D1E6;"
    },
    {
      level: "Shortcut & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "600",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 600; color: #CBD5E1;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光冰青行动主按钮",
      targetEn: "Electric Cyan Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "0 0 24px rgba(136, 247, 241, 0.2)",
      extra: "bg: #88F7F1 · ink: #0F1624",
      cssSnippet: "background: #88F7F1; color: #0F1624; border-radius: 6px; padding: 12px 24px; font-weight: 600;"
    },
    {
      targetZh: "暗海蓝课程定价卡片",
      targetEn: "Midnight Pricing Panel",
      radius: "12px",
      border: "1px solid #1F2B41",
      shadow: "none",
      extra: "bg: #141B2A · 1024px reading grid",
      cssSnippet: "background: #141B2A; border: 1px solid #1F2B41; border-radius: 12px;"
    },
    {
      targetZh: "导航栏快捷检索徽章",
      targetEn: "Navbar ⌘K Search Trigger",
      radius: "6px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      shadow: "none",
      extra: "monospace ⌘K hint · #CBD5E1 text",
      cssSnippet: "border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 6px; padding: 6px 10px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光冰青登录与购买主按钮",
      targetEn: "Cyan Primary Action Button",
      restBg: "#88F7F1",
      restBorder: "#88F7F1",
      restColor: "#0F1624",
      hoverBg: "#A8FBF6",
      hoverBorder: "#A8FBF6",
      hoverColor: "#0F1624",
      transition: "180ms ease",
      cssSnippet: ".tt-cta { background: #88F7F1; color: #0F1624; border-radius: 6px; transition: background-color 180ms ease; }\n.tt-cta:hover { background: #A8FBF6; }"
    },
    {
      targetZh: "暗海蓝工坊卡片悬停态",
      targetEn: "Workshop Module Card",
      restBg: "#141B2A",
      restBorder: "#1F2B41",
      restColor: "#C1D1E6",
      hoverBg: "#1A2336",
      hoverBorder: "#88F7F1",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".tt-card { background: #141B2A; border: 1px solid #1F2B41; transition: all 180ms ease; }\n.tt-card:hover { background: #1A2336; border-color: #88F7F1; }"
    }
  ]
};
