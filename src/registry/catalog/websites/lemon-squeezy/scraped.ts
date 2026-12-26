import type { CatalogScrapedData } from "@/core/design-md";

export const lemonSqueezyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1233px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.lemonsqueezy.com/",
      desktopImg: "/catalog/lemon-squeezy/pages/home-desktop.webp",
      mobileImg: "/catalog/lemon-squeezy/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "柠檬黄公告条与电光紫三段导航",
          nameEn: "Amber Announcement & Violet Header",
          layoutZh: "黄条加紫顶",
          layoutEn: "Banner + 3-Zone",
          noteZh: "实测首屏顶栏总高 152px（48px 明黄公告条 + 电光紫通栏导航及安全边距），右置纯白胶囊起步按钮。",
          noteEn: "152px stacked top bar combining the 48px amber banner and electric-violet nav bar with white pill CTA.",
          bounds: { desktop: { topPct: 0, heightPct: 4.05 }, mobile: { topPct: 0, heightPct: 4.58 } }
        },
        {
          index: "02",
          nameZh: "80px 紧凑电光紫舞台与纯白大胶囊",
          nameEn: "80px Electric Violet Hero & Pill CTA",
          layoutZh: "紫幕加白丸",
          layoutEn: "Violet Hero + Pill",
          noteZh: "居中排布 80px Circular 紧字距大标、柔和白字说明及 40px 圆角纯白 Explore Managed Payments 主按钮。",
          noteEn: "Centered 80px regular-weight tight display headline above muted white lead copy and 40px white pill button.",
          bounds: { desktop: { topPct: 4.05, heightPct: 31.43 }, mobile: { topPct: 4.58, heightPct: 36.21 } }
        },
        {
          index: "03",
          nameZh: "四段彩虹细线与编号白底折叠问答",
          nameEn: "Spectrum Hairline & Numbered FAQ Rows",
          layoutZh: "彩线配问答",
          layoutEn: "Rainbow + FAQ",
          noteZh: "用黄/紫/橙/青四色细带明快过渡到纯粹白底，展示 01–09 紫色等宽编号折叠问答列表。",
          noteEn: "4-segment rainbow hairline transitioning into clean numbered (01-09) expandable white FAQ rows.",
          bounds: { desktop: { topPct: 35.48, heightPct: 54.52 }, mobile: { topPct: 40.79, heightPct: 50.21 } }
        },
        {
          index: "04",
          nameZh: "电光紫单行极简版权收尾",
          nameEn: "Compact Electric-Violet Footer Strip",
          layoutZh: "紫底单行脚",
          layoutEn: "Violet Single Row",
          noteZh: "底部重新回归 #5423E7 电光紫背景，一行居中放置 Link/Stripe 版权、Privacy/Terms/DPA 条款。",
          noteEn: "Concludes with a deep #5423E7 band carrying single-line Link/Stripe legal attribution.",
          bounds: { desktop: { topPct: 90.0, heightPct: 10.0 }, mobile: { topPct: 91.0, heightPct: 9.0 } }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "帮助中心",
      titleEn: "Help Center",
      path: "/help",
      url: "https://www.lemonsqueezy.com/help",
      desktopImg: "/catalog/lemon-squeezy/pages/pricing-desktop.webp",
      mobileImg: "/catalog/lemon-squeezy/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与帮助中心紫底主头",
          nameEn: "Amber Banner & Help Center Violet Header",
          layoutZh: "黄条配紫头",
          layoutEn: "Shared Top + Hero",
          noteZh: "延续顶栏公告与电光紫 Help Center 居中抬头。",
          noteEn: "Preserves global header framing the centered Help Center masthead.",
          bounds: { desktop: { topPct: 0, heightPct: 2.47 }, mobile: { topPct: 0, heightPct: 3.07 } }
        },
        {
          index: "02",
          nameZh: "AI 问答助手卡片与彩虹交错图文区",
          nameEn: "AI Support Assistant Card & Staggered Help Blocks",
          layoutZh: "对话卡交错",
          layoutEn: "AI Card + Grid",
          noteZh: "浅灰舞台居顶放置 AI 助手问答白卡，彩虹细线下交错排布柔粉/亮粉 Help Docs、API Reference 与 Guides 模块。",
          noteEn: "Interactive AI help widget above staggered pastel-pink documentation, API reference, and email support rows.",
          bounds: { desktop: { topPct: 2.47, heightPct: 90.53 }, mobile: { topPct: 3.07, heightPct: 89.93 } }
        },
        {
          index: "03",
          nameZh: "电光紫精简版权底栏",
          nameEn: "Compact Electric-Violet Footer",
          layoutZh: "紫底收口脚",
          layoutEn: "Violet Footer",
          noteZh: "延续首页统一纯紫单行版权页脚收尾。",
          noteEn: "Consistent compact violet closing footer.",
          bounds: { desktop: { topPct: 93.0, heightPct: 7.0 }, mobile: { topPct: 93.0, heightPct: 7.0 } }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lemon-squeezy-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 152px (y: 0px)",
      img: "/catalog/lemon-squeezy/sections/01-header.webp",
      nameZh: "明黄公告横幅与电光紫通栏导航",
      nameEn: "Amber Top Bar & Violet Navbar",
      noteZh: "完整包含 48px #FFC233 公告条与 64px #5423E7 导航区及 Logo 底部安全边距，右置 40px 纯白起步胶囊。",
      noteEn: "Full #FFC233 banner and #5423E7 navbar with clean bottom padding around brand mark and white pill CTA."
    },
    {
      id: "lemon-squeezy-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 818px (y: 152px)",
      img: "/catalog/lemon-squeezy/sections/02-hero.webp",
      nameZh: "80px 几何无衬线首屏大标与纯白大胶囊",
      nameEn: "80px Electric-Violet Hero & White Pill",
      noteZh: "紧接顶栏底部起始（y: 152px），纯平电光紫背景居中 80px 紧距主标题配 57px 纯白胶囊主按钮。",
      noteEn: "Starts cleanly below the header (y: 152px) on flat #5423E7 canvas centering 80px typography and white pill CTA."
    },
    {
      id: "lemon-squeezy-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 955px)",
      img: "/catalog/lemon-squeezy/sections/03-section.webp",
      nameZh: "四段彩虹分界细线与 01–06 编号问答前排",
      nameEn: "Rainbow Divider & Numbered FAQ Top Rows",
      noteZh: "以极简四色彩带利落切入纯白阅读区，等宽紫色编号 01–06 对齐细分割线问答。",
      noteEn: "Segmented spectrum line transitioning into spacious white accordion FAQ items 01-06."
    },
    {
      id: "lemon-squeezy-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1700px)",
      img: "/catalog/lemon-squeezy/sections/04-section.webp",
      nameZh: "问答列表下段与高对比细线网格秩序",
      nameEn: "Lower FAQ Matrix & Clean 1px Borders",
      noteZh: "展示 04–09 展开问答列表在纯白背景与 #E5E2F2 细线分隔下的秩序感。",
      noteEn: "FAQ rows 04-09 separated by 1px #E5E2F2 hairlines above the closing band."
    },
    {
      id: "lemon-squeezy-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/help y: 390px)",
      img: "/catalog/lemon-squeezy/sections/05-pricing-tiers.webp",
      nameZh: "帮助中心 AI 助手对话白卡与提问标签",
      nameEn: "Help Center AI Assistant White Card",
      noteZh: "干净无遮挡呈现浅灰底浮动 AI 客服白卡与无重叠边界的提问示例标签。",
      noteEn: "Clean unobstructed AI assistant card over a soft off-white canvas with separated prompt pill rows."
    },
    {
      id: "lemon-squeezy-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 345px (y: 2423px)",
      img: "/catalog/lemon-squeezy/sections/06-footer.webp",
      nameZh: "电光紫单行极简法律条款页脚",
      nameEn: "Single-Line Electric-Violet Footer",
      noteZh: "克制留白的深紫结尾横带，仅单行居中显示版权归属与合规条款链接。",
      noteEn: "Minimalist #5423E7 closing strip centering legal and Stripe compliance links."
    }
  ],
  measuredColors: [
    {
      roleZh: "电光紫主舞台底色",
      roleEn: "Electric Violet Hero",
      cssVar: "--brand-accent",
      hex: "#5423E7",
      share: "61.1%"
    },
    {
      roleZh: "纯净白内容阅读底",
      roleEn: "Pure White Reading Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "35.2%"
    },
    {
      roleZh: "柠檬明黄顶条点缀",
      roleEn: "Lemon Amber Banner",
      cssVar: "--brand-lemon",
      hex: "#FFC233",
      share: "3.0%"
    },
    {
      roleZh: "亮紫序号与文本链接",
      roleEn: "Bright Violet Index",
      cssVar: "--brand-violet-link",
      hex: "#7047EB",
      share: "0.4%"
    },
    {
      roleZh: "深墨炭黑正文墨色",
      roleEn: "Deep Ink Charcoal",
      cssVar: "--brand-ink",
      hex: "#121217",
      share: "0.2%"
    },
    {
      roleZh: "浅紫灰细分割边线",
      roleEn: "Soft Lilac Divider",
      cssVar: "--brand-border",
      hex: "#E5E2F2",
      share: "0.1%"
    },
    {
      roleZh: "帮助中心交错柔粉底板",
      roleEn: "Pastel Blush Card Base",
      cssVar: "--brand-blush",
      hex: "#FDF2FB",
      share: "—"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Circular Pro Book",
      freeAlternative: "Plus Jakarta Sans",
      size: "80px",
      weight: "400",
      lineHeight: "80px (1.00)",
      tracking: "-3.2px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 80px; font-weight: 500; line-height: 1.0; letter-spacing: -3.2px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Circular Pro Book",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "400",
      lineHeight: "63.8px (1.14)",
      tracking: "-1.68px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 56px; font-weight: 500; line-height: 1.14; letter-spacing: -1.68px; color: #121217;"
    },
    {
      level: "H3 Question",
      detectedFamily: "Circular Pro Book",
      freeAlternative: "Plus Jakarta Sans",
      size: "26px",
      weight: "400",
      lineHeight: "31.7px (1.22)",
      tracking: "-0.52px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 26px; font-weight: 500; line-height: 1.22; letter-spacing: -0.52px; color: #121217;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "30.6px (1.70)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.7; color: #5B586E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白 40px 胶囊主行动钮（Explore Managed Payments）",
      targetEn: "White 40px Pill Hero CTA",
      radius: "40px",
      border: "none",
      shadow: "none",
      extra: "width: 360px · height: 57px · bg: #FFFFFF",
      cssSnippet: "height: 57px; padding: 0 32px; border-radius: 40px; background: #FFFFFF; color: #121217; font-weight: 500;"
    },
    {
      targetZh: "64px 电光紫通栏导航栏",
      targetEn: "64px Electric Violet Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · bg: #5423E7",
      cssSnippet: "height: 64px; background: #5423E7; color: #FFFFFF;"
    },
    {
      targetZh: "白底编号折叠问答行",
      targetEn: "Numbered FAQ Accordion Row",
      radius: "0px",
      border: "1px solid #E5E2F2 (bottom)",
      shadow: "none",
      extra: "numbered 01–06 in #7047EB",
      cssSnippet: "border-bottom: 1px solid #E5E2F2; padding: 24px 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白大胶囊按钮",
      targetEn: "White Pill Hero CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#121217",
      hoverBg: "#FFC233",
      hoverBorder: "transparent",
      hoverColor: "#121217",
      transition: "100ms ease",
      cssSnippet: ".ls-cta { background: #FFFFFF; color: #121217; border-radius: 40px; transition: background-color 100ms ease; }\n.ls-cta:hover { background: #FFC233; }"
    },
    {
      targetZh: "折叠问答标题行",
      targetEn: "FAQ Accordion Trigger",
      restBg: "#FFFFFF",
      restBorder: "#E5E2F2",
      restColor: "#121217",
      hoverBg: "#F7F5FF",
      hoverBorder: "#7047EB",
      hoverColor: "#5423E7",
      transition: "150ms ease",
      cssSnippet: ".ls-faq:hover { color: #5423E7; }"
    }
  ]
};
