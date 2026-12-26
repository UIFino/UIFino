import type { CatalogScrapedData } from "@/core/design-md";

export const copilotMoneyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://copilot.money/",
      desktopImg: "/catalog/copilot-money/pages/home-desktop.jpg",
      mobileImg: "/catalog/copilot-money/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "晴空雾蓝顶部导航栏",
          nameEn: "Airy Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "108px 通透顶栏承载圆角纸飞机标志、精简链接与白底描边/钴蓝双胶囊按钮。",
          noteEn: "Airy 108px transparent header with the paper-plane mark, concise links, and twin pill CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.85 },
            mobile: { topPct: 0, heightPct: 0.59 }
          }
        },
        {
          index: "02",
          nameZh: "居中大标与真机首屏",
          nameEn: "Centered Hero & App Mockup",
          layoutZh: "居中单列屏",
          layoutEn: "Centered Hero",
          noteZh: "64px Matter 主标悬浮于晴空渐变上，下方居中呈现 iPhone 财务看板与徽标条。",
          noteEn: "Centered 64px Matter headline floating over a sky-blue gradient above the iPhone app preview.",
          bounds: {
            desktop: { topPct: 0.85, heightPct: 11.3 },
            mobile: { topPct: 0.59, heightPct: 10.41 }
          }
        },
        {
          index: "03",
          nameZh: "柔彩卡片与智能记账",
          nameEn: "Pastel Feature Cards",
          layoutZh: "错落双栏卡",
          layoutEn: "Pastel Cards",
          noteZh: "淡粉紫与暖冰蓝大圆角卡片拆解自动记账分类、周期订阅与趋势预警界面。",
          noteEn: "Large rounded pastel panels illustrating auto-categorization, recurring bills, and trend nudges.",
          bounds: {
            desktop: { topPct: 12.15, heightPct: 15.85 },
            mobile: { topPct: 11.0, heightPct: 17.5 }
          }
        },
        {
          index: "04",
          nameZh: "财务助理与家庭总览",
          nameEn: "Assistant & Wealth Modules",
          layoutZh: "纵向模块流",
          layoutEn: "Feature Flow",
          noteZh: "展示对话式财务助理、个性选择、净值追踪与家庭共享视图等高质感产品截图。",
          noteEn: "Vertical narrative showcasing the money assistant, personas, investments, and household views.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 41.0 },
            mobile: { topPct: 28.5, heightPct: 41.0 }
          }
        },
        {
          index: "05",
          nameZh: "午夜深蓝隐私宣言带",
          nameEn: "Midnight Privacy Band",
          layoutZh: "深蓝宣言带",
          layoutEn: "Dark Banner",
          noteZh: "全幅深海蓝背景形成强烈明暗反差，突出端到端隐私安全承诺与零数据倒卖原则。",
          noteEn: "Full-bleed midnight-navy interlude delivering strong contrast for privacy-first guarantees.",
          bounds: {
            desktop: { topPct: 69.0, heightPct: 9.5 },
            mobile: { topPct: 69.5, heightPct: 9.0 }
          }
        },
        {
          index: "06",
          nameZh: "口碑评分、定价与页脚",
          nameEn: "Ratings, Pricing & Footer",
          layoutZh: "定价加页脚",
          layoutEn: "Plan + Footer",
          noteZh: "4.8 星应用商店口碑衔接单一会员订阅卡片与清爽浅蓝四列页脚。",
          noteEn: "4.8-star rating showcase flowing into a single simple pricing plan and four-column light footer.",
          bounds: {
            desktop: { topPct: 78.5, heightPct: 21.5 },
            mobile: { topPct: 78.5, heightPct: 21.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "copilot-money-sec-01",
      index: "01",
      nameZh: "晴空雾蓝顶部导航栏",
      nameEn: "Airy Top Navbar",
      selector: "<header>",
      bbox: "1440 × 108px (y: 0px)",
      img: "/catalog/copilot-money/sections/01-header.webp",
      noteZh: "108px 通透顶栏配 Copilot 纸飞机标志、精简文字链与双胶囊操作按钮。",
      noteEn: "Open 108px header balancing the paper-plane mark, concise nav links, and twin pills."
    },
    {
      id: "copilot-money-sec-02",
      index: "02",
      nameZh: "居中大标与 iPhone 首屏",
      nameEn: "Hero Title & Phone Frame",
      selector: "<section>",
      bbox: "1440 × 840px (y: 108px)",
      img: "/catalog/copilot-money/sections/02-section.webp",
      noteZh: "晴空渐变承托 64px 居中主标与精致 iOS 财务看板真机框。",
      noteEn: "Sky-blue gradient framing centered 64px typography and a crisp iOS dashboard preview."
    },
    {
      id: "copilot-money-sec-03",
      index: "03",
      nameZh: "媒体口碑徽标条",
      nameEn: "Press Recognition Strip",
      selector: "<section>",
      bbox: "1440 × 238px (y: 1377px)",
      img: "/catalog/copilot-money/sections/03-section.webp",
      noteZh: "低饱和单色媒体图标行在纯白画布上建立权威信任感。",
      noteEn: "Muted monochrome press marks anchoring credibility across a clean white strip."
    },
    {
      id: "copilot-money-sec-04",
      index: "04",
      nameZh: "财务助理章节导语",
      nameEn: "Money Assistant Intro",
      selector: "<section>",
      bbox: "1440 × 245px (y: 1615px)",
      img: "/catalog/copilot-money/sections/04-section.webp",
      noteZh: "大号深海军蓝居中标题留足呼吸空间，引出核心自动化模块。",
      noteEn: "Generously spaced centered navy heading introducing the smart automation modules."
    },
    {
      id: "copilot-money-sec-05",
      index: "05",
      nameZh: "智能交易整理粉彩卡",
      nameEn: "Clean Transactions Card",
      selector: "<article>",
      bbox: "1440 × 720px (y: 1860px)",
      img: "/catalog/copilot-money/sections/05-article.webp",
      noteZh: "左文右图布局以柔紫渐变底板承托自动归类与整洁流水列表。",
      noteEn: "Asymmetric editorial card pairing lavender wash with clean transaction list previews."
    },
    {
      id: "copilot-money-sec-06",
      index: "06",
      nameZh: "细节托管微彩功能卡",
      nameEn: "Automated Details Card",
      selector: "<article>",
      bbox: "1440 × 720px (y: 2580px)",
      img: "/catalog/copilot-money/sections/06-article.webp",
      noteZh: "左右反转排版与暖橙冰蓝柔光背景维持节奏变化。",
      noteEn: "Mirrored split card bathed in warm peach-and-blue tint to keep scrolling rhythmic."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白核心卡片表面",
      roleEn: "Pure White Surface",
      cssVar: "--cp-white",
      hex: "#FFFFFF",
      share: "51.1%"
    },
    {
      roleZh: "晴空雾蓝全局主画布",
      roleEn: "Sky Mist Canvas",
      cssVar: "--cp-canvas",
      hex: "#F1F7FE",
      share: "34.2%"
    },
    {
      roleZh: "柔灰白次级区块底色",
      roleEn: "Soft Gray Surface",
      cssVar: "--cp-surface",
      hex: "#F9FAFB",
      share: "8.4%"
    },
    {
      roleZh: "淡粉紫功能卡微彩底",
      roleEn: "Whisper Lavender Tint",
      cssVar: "--cp-lavender",
      hex: "#FBF9FF",
      share: "2.4%"
    },
    {
      roleZh: "招牌钴蓝强调主色",
      roleEn: "Copilot Cobalt Accent",
      cssVar: "--cp-accent",
      hex: "#437CEF",
      share: "1.9%"
    },
    {
      roleZh: "深海军蓝主文字墨色",
      roleEn: "Deep Navy Ink",
      cssVar: "--cp-ink",
      hex: "#143352",
      share: "2.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Matter",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "600",
      lineHeight: "80px (1.25)",
      tracking: "-0.5px (-0.01em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 64px; font-weight: 600; line-height: 1.25; letter-spacing: -0.01em; color: #143352;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Matter",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "600",
      lineHeight: "55px (1.15)",
      tracking: "-0.5px (-0.01em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.15; letter-spacing: -0.01em; color: #143352;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Matter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #53657B;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Geist Mono", ui-monospace, monospace; font-size: 14px; font-weight: 500; font-variant-numeric: tabular-nums; color: #143352;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "白底细框胶囊按钮（Log in）",
      targetEn: "Glass White Pill Button",
      radius: "40px",
      border: "1px solid rgba(10,14,20,0.1)",
      shadow: "0 1px 4px rgba(10,14,20,0.03), 0 1px 1px -1px rgba(10,14,20,0.08)",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 40px; background: #FFFFFF; border: 1px solid rgba(10,14,20,0.1); color: #143353;"
    },
    {
      targetZh: "大圆角柔彩功能展板",
      targetEn: "Pastel Feature Module",
      radius: "24px",
      border: "1px solid #DCE6F4",
      shadow: "none",
      extra: "pastel wash · airy spacing",
      cssSnippet: "border-radius: 24px; background: #FBF9FF; border: 1px solid #DCE6F4; padding: 48px;"
    },
    {
      targetZh: "午夜深蓝隐私宣言横幅",
      targetEn: "Midnight Privacy Container",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #0C1224 · crisp contrast",
      cssSnippet: "background: #0C1224; color: #F1F7FE; padding: 96px 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝胶囊主行动按钮",
      targetEn: "Cobalt Pill Primary CTA",
      restBg: "#285CD4",
      restBorder: "#285CD4",
      restColor: "#FFFFFF",
      hoverBg: "#1F4BB3",
      hoverBorder: "#1F4BB3",
      hoverColor: "#FFFFFF",
      transition: "200ms ease-out",
      cssSnippet: ".cp-primary { background: #285CD4; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease-out; }\n.cp-primary:hover { background: #1F4BB3; }"
    },
    {
      targetZh: "白底微阴影次级胶囊按钮",
      targetEn: "Soft White Outline Pill",
      restBg: "#FFFFFF",
      restBorder: "#DCE6F4",
      restColor: "#143352",
      hoverBg: "#F1F7FE",
      hoverBorder: "#B9CBE5",
      hoverColor: "#143352",
      transition: "200ms ease-out",
      cssSnippet: ".cp-secondary { background: #FFFFFF; border: 1px solid #DCE6F4; color: #143352; border-radius: 9999px; transition: all 200ms ease-out; }\n.cp-secondary:hover { background: #F1F7FE; border-color: #B9CBE5; }"
    }
  ]
};
