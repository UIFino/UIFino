import type { CatalogScrapedData } from "@/core/design-md";

export const epicwebDevScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1024px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.epicweb.dev/",
      desktopImg: "/catalog/epicweb-dev/pages/home-desktop.webp",
      mobileImg: "/catalog/epicweb-dev/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "星夜单行导航栏",
          nameEn: "Midnight Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 52px，深海蓝黑底（#080B16）左侧排布蓝青渐变新月火箭徽标，右侧以紧凑等宽小字承接 Learn / Search / Login。",
          noteEn: "52px dark header (#080B16) pairing the crescent-rocket emblem left with crisp Learn/Search/Login links right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.06 },
            mobile: { topPct: 0, heightPct: 0.76 }
          }
        },
        {
          index: "02",
          nameZh: "开发者叙事首屏与长文信",
          nameEn: "Centered Hero & Manifesto",
          layoutZh: "窄栏居中流",
          layoutEn: "Narrow Column",
          noteZh: "48px DM Sans 粗体大标居中悬于星光深蓝画布，下方以 1024px 窄栏编排带讲师人像的开发者进阶长文叙事。",
          noteEn: "Centered 48px DM Sans 700 hero heading transitioning into a focused single-column engineering manifesto and instructor showcase.",
          bounds: {
            desktop: { topPct: 1.06, heightPct: 46.05 },
            mobile: { topPct: 0.76, heightPct: 30.76 }
          }
        },
        {
          index: "03",
          nameZh: "TypeScript 与全栈工坊主卡",
          nameEn: "Flagship Workshop Cards",
          layoutZh: "双栏图配文",
          layoutEn: "2-Col Workshops",
          noteZh: "深靛蓝卡片（#0F1629）内以立体插画配左侧章节说明，醒目陈列 Practical TypeScript 与全栈实战大师课。",
          noteEn: "Elevated #0F1629 cards pairing vibrant 3D technical artwork with concise workshop outlines for TypeScript and full-stack mastery.",
          bounds: {
            desktop: { topPct: 47.11, heightPct: 14.62 },
            mobile: { topPct: 31.52, heightPct: 22.53 }
          }
        },
        {
          index: "04",
          nameZh: "专题微课卡片与订阅框",
          nameEn: "Topic Grid & Community CTA",
          layoutZh: "三列加订阅",
          layoutEn: "3-Col + Signup",
          noteZh: "三列展示 Tailwind / Testing 等进阶专题工坊，尾部以 40,000+ 开发者邮件订阅卡片收拢社区转化。",
          noteEn: "3-column specialized workshop cards above a glowing blue-accented email signup box reaching 40,000+ developers.",
          bounds: {
            desktop: { topPct: 61.73, heightPct: 27.73 },
            mobile: { topPct: 54.05, heightPct: 31.52 }
          }
        },
        {
          index: "05",
          nameZh: "深黑多栏索引页脚",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "五栏索引脚",
          layoutEn: "5-Col Footer",
          noteZh: "深海夜蓝底板整齐分布课程、技巧、资源、联系与站内搜索栏，末行以版权细字克制收尾。",
          noteEn: "Structured dark footer organizing workshop tracks, free tutorials, contact links, and an inline search bar.",
          bounds: {
            desktop: { topPct: 89.46, heightPct: 10.54 },
            mobile: { topPct: 85.57, heightPct: 14.43 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://www.epicweb.dev/login",
      desktopImg: "/catalog/epicweb-dev/pages/login-desktop.webp",
      mobileImg: "/catalog/epicweb-dev/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "居中魔法链接登录区",
          nameEn: "Magic-Link Login Card",
          layoutZh: "单卡居中排",
          layoutEn: "Centered Form",
          noteZh: "深邃午夜蓝画布中央摆置邮箱输入框、#4F75FF 电光蓝登录按钮与 GitHub / Discord 快捷授权。",
          noteEn: "Centered login stack offering email magic-link authentication alongside GitHub and Discord OAuth buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 63.56 },
            mobile: { topPct: 0, heightPct: 46.12 }
          }
        },
        {
          index: "02",
          nameZh: "全站导航页脚",
          nameEn: "Global Site Footer",
          layoutZh: "五栏索引脚",
          layoutEn: "5-Col Footer",
          noteZh: "沿用首页统一的深海暗底多栏站点目录与站内搜索入口。",
          noteEn: "Consistent dark sitemap footer matching the primary homepage navigation grid.",
          bounds: {
            desktop: { topPct: 63.56, heightPct: 36.44 },
            mobile: { topPct: 46.12, heightPct: 53.88 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "epicweb-sec-01",
      index: "01",
      nameZh: "深空渐变顶栏与首屏主标",
      nameEn: "Midnight Header & Hero",
      selector: "<section>",
      bbox: "1440 × 401px (y: 0px)",
      img: "/catalog/epicweb-dev/sections/01-header.webp",
      noteZh: "居中 48px DM Sans 粗标配星云暗光背景，突出清晰克制的全栈开发者进阶主张。",
      noteEn: "Centered 48px DM Sans 700 headline suspended over subtle cosmic navy lighting."
    },
    {
      id: "epicweb-sec-02",
      index: "02",
      nameZh: "讲师理念长文与卡片过渡",
      nameEn: "Manifesto Editorial Column",
      selector: "<article>",
      bbox: "1440 × 840px (y: 401px)",
      img: "/catalog/epicweb-dev/sections/02-article.webp",
      noteZh: "窄栏 20px 正文以极佳 1.8 行距呈现长篇开发者共鸣故事，穿插微光卡片与讲师签名视觉。",
      noteEn: "Focused reading column using relaxed 20px/36px typography to guide learners into the workshop curriculum."
    },
    {
      id: "epicweb-sec-03",
      index: "03",
      nameZh: "TypeScript 旗舰实战卡",
      nameEn: "TypeScript Workshop Card",
      selector: "<article>",
      bbox: "1440 × 428px (y: 2307px)",
      img: "/catalog/epicweb-dev/sections/03-article.webp",
      noteZh: "左置立体蓝色工坊徽章插画、右置紧凑介绍与课程数量标签，在 #0F1629 暗卡上层次清晰。",
      noteEn: "Two-column #0F1629 showcase card pairing bespoke blue 3D artwork with concise workshop metadata."
    },
    {
      id: "epicweb-sec-04",
      index: "04",
      nameZh: "全栈实战大师课横幅卡",
      nameEn: "Full-Stack Masterclass Row",
      selector: "<article>",
      bbox: "1440 × 288px (y: 2735px)",
      img: "/catalog/epicweb-dev/sections/04-article.webp",
      noteZh: "横向微透明描边卡片紧凑排列全栈大师课核心标题与直达入口，拒绝臃肿阴影。",
      noteEn: "Compact horizontal workshop row using a subtle 5%-white border to maintain clean visual density."
    },
    {
      id: "epicweb-sec-05",
      index: "05",
      nameZh: "三列专项工坊与订阅模块",
      nameEn: "3-Col Topics & Signup Card",
      selector: "<article>",
      bbox: "1440 × 840px (y: 3023px)",
      img: "/catalog/epicweb-dev/sections/05-article.webp",
      noteZh: "下方并排呈现 Tailwind、Vitest 测试与基础入门三列工坊卡，衔接社区邮件订阅表单。",
      noteEn: "3-column specialized track grid leading directly into the community newsletter signup panel."
    },
    {
      id: "epicweb-sec-06",
      index: "06",
      nameZh: "结构化暗底多栏站点页脚",
      nameEn: "Structured Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 516px (y: 4381px)",
      img: "/catalog/epicweb-dev/sections/06-footer.webp",
      noteZh: "沉稳深蓝黑底面整齐排布站内资源分类、社交链接与简洁暗色检索输入框。",
      noteEn: "Deep midnight footer organizing course links, free tutorials, and a restrained inline search control."
    }
  ],
  measuredColors: [
    {
      roleZh: "星夜深海主画布",
      roleEn: "Midnight Navy Canvas",
      cssVar: "--epic-canvas",
      hex: "#080B16",
      share: "64.3%"
    },
    {
      roleZh: "深靛蓝卡片底板",
      roleEn: "Deep Indigo Card Surface",
      cssVar: "--epic-surface",
      hex: "#0F1629",
      share: "16.0%"
    },
    {
      roleZh: "纯黑页脚过渡底",
      roleEn: "Void Black Footer Base",
      cssVar: "--epic-black",
      hex: "#000000",
      share: "13.5%"
    },
    {
      roleZh: "柔和冷白正文墨",
      roleEn: "Crisp Silver Body Ink",
      cssVar: "--epic-ink",
      hex: "#E5E7EB",
      share: "3.8%"
    },
    {
      roleZh: "纯白核心标题字",
      roleEn: "Pure White Heading Ink",
      cssVar: "--epic-white",
      hex: "#FFFFFF",
      share: "1.4%"
    },
    {
      roleZh: "电光钴蓝品牌主色",
      roleEn: "Electric Blue Brand Accent",
      cssVar: "--epic-blue",
      hex: "#4F75FF",
      share: "0.5%"
    },
    {
      roleZh: "淡靛紫等宽眉标",
      roleEn: "Soft Indigo Mono Tint",
      cssVar: "--epic-indigo-tint",
      hex: "#C7D2FE",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "48px",
      weight: "700",
      lineHeight: "48px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.0; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "36px",
      weight: "700",
      lineHeight: "40px (1.11)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.11; letter-spacing: -0.015em; color: #F3F4F6;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "20px",
      weight: "400",
      lineHeight: "36px (1.80)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.8; color: #E5E7EB;"
    },
    {
      level: "Code & Nav Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "700",
      lineHeight: "16px (1.33)",
      tracking: "0.6px (0.05em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.05em; color: #C7D2FE;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "星夜细边工坊卡片",
      targetEn: "Indigo Workshop Card",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.05)",
      shadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
      extra: "bg: #0F1629 · 1024px focused container",
      cssSnippet: "background: #0F1629; border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 12px; max-width: 1024px;"
    },
    {
      targetZh: "电光蓝登录与订阅主按钮",
      targetEn: "Electric Blue Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "0 0 24px rgba(79, 117, 255, 0.25)",
      extra: "bg: #4F75FF · ink: #FFFFFF",
      cssSnippet: "background: #4F75FF; color: #FFFFFF; border-radius: 6px; padding: 10px 20px; font-weight: 600;"
    },
    {
      targetZh: "紧凑深空导航与搜索栏",
      targetEn: "Minimal Dark Search Input",
      radius: "6px",
      border: "1px solid #1F2937",
      shadow: "none",
      extra: "height: 40px · bg: #080B16",
      cssSnippet: "height: 40px; background: #080B16; border: 1px solid #1F2937; border-radius: 6px; color: #E5E7EB;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光蓝行动按钮（Email Magic Link）",
      targetEn: "Primary Electric Blue CTA",
      restBg: "#4F75FF",
      restBorder: "#4F75FF",
      restColor: "#FFFFFF",
      hoverBg: "#6486FF",
      hoverBorder: "#6486FF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".epic-cta { background: #4F75FF; color: #FFFFFF; border-radius: 6px; transition: background-color 180ms ease; }\n.epic-cta:hover { background: #6486FF; }"
    },
    {
      targetZh: "暗底工坊导航链接卡片",
      targetEn: "Workshop Track Card Link",
      restBg: "#0F1629",
      restBorder: "#1F2937",
      restColor: "#E5E7EB",
      hoverBg: "#151F3A",
      hoverBorder: "#4F75FF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".epic-card { background: #0F1629; border: 1px solid #1F2937; transition: all 200ms ease; }\n.epic-card:hover { background: #151F3A; border-color: #4F75FF; }"
    }
  ]
};
