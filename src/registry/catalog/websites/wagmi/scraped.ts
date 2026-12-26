import type { CatalogScrapedData } from "@/core/design-md";

export const wagmiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "框架首页",
      titleEn: "Home",
      path: "/",
      url: "https://wagmi.sh/",
      desktopImg: "/catalog/wagmi/pages/home-desktop.webp",
      mobileImg: "/catalog/wagmi/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "清爽单行文档顶栏",
          nameEn: "Clean VitePress Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 极简白底顶栏，左置几何 wagmi 字标与快捷搜索框，右侧排布 React/Core 文档与深浅模式切换。",
          noteEn: "64px airy header housing the geometric wagmi wordmark, search trigger, docs links, and theme toggle.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.19 },
            mobile: { topPct: 0, heightPct: 1.29 }
          }
        },
        {
          index: "02",
          nameZh: "主视觉与上排特性卡",
          nameEn: "Hero & Top 3 Feature Cards",
          layoutZh: "双栏配三列卡",
          layoutEn: "Hero + 3 Cards",
          noteZh: "左侧靛蓝渐变标题搭配胶囊主按钮，右侧柔光金属感标志，下方横排三张 #F6F6F7 特性卡片。",
          noteEn: "Indigo display headline and pill CTA beside a soft blue emblem glow above three #F6F6F7 feature cards.",
          bounds: {
            desktop: { topPct: 2.19, heightPct: 26.75 },
            mobile: { topPct: 1.29, heightPct: 24.36 }
          }
        },
        {
          index: "03",
          nameZh: "下排三列工程特性卡",
          nameEn: "Core Architecture Trio",
          layoutZh: "三列灰底卡片",
          layoutEn: "3-Col Soft Cards",
          noteZh: "整齐陈列缓存去重、模块化架构与基于 Viem 构建三大核心技术特性，无边框留白舒适。",
          noteEn: "Three clean borderless cards highlighting caching, modular architecture, and Viem foundation.",
          bounds: {
            desktop: { topPct: 28.94, heightPct: 9.19 },
            mobile: { topPct: 25.65, heightPct: 21.81 }
          }
        },
        {
          index: "04",
          nameZh: "核心维护者团队双卡",
          nameEn: "Meet The Team Cards",
          layoutZh: "居中双列人像",
          layoutEn: "2-Col Team Duo",
          noteZh: "居中排布两位核心作者圆形头像与 GitHub/X 社交图标，强化开源团队真实信任感。",
          noteEn: "Centered circular avatars for core maintainers with clean GitHub and X handles.",
          bounds: {
            desktop: { topPct: 38.13, heightPct: 22.75 },
            mobile: { topPct: 47.46, heightPct: 15.04 }
          }
        },
        {
          index: "05",
          nameZh: "分级生态赞助商墙",
          nameEn: "Sponsored By Logo Matrix",
          layoutZh: "分级标志网格",
          layoutEn: "Tiered Sponsors",
          noteZh: "采用浅灰底格整齐展示 Paradigm、Tempo、Stripe 等赞助方单色标识与赞助入口胶囊钮。",
          noteEn: "Grid-backed sponsor matrix grouping Paradigm, Tempo, Stripe, and community backers cleanly.",
          bounds: {
            desktop: { topPct: 60.88, heightPct: 35.26 },
            mobile: { topPct: 62.5, heightPct: 34.0 }
          }
        },
        {
          index: "06",
          nameZh: "极简开源协议页脚",
          nameEn: "Minimal MIT Footer",
          layoutZh: "居中单行页脚",
          layoutEn: "Compact Footer",
          noteZh: "底部极细分割线承托双行居中 MIT 协议与版权声明，收尾利落克制。",
          noteEn: "Whisper-thin divider crowning a two-line centered MIT license and copyright notice.",
          bounds: {
            desktop: { topPct: 96.14, heightPct: 3.86 },
            mobile: { topPct: 96.5, heightPct: 3.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "wagmi-sec-01",
      index: "01",
      nameZh: "清爽单行文档顶栏",
      nameEn: "Minimal Light Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/wagmi/sections/01-header.webp",
      noteZh: "64px 白底单行导航集成搜索快捷键框、主文档入口与社交图标。",
      noteEn: "64px light header uniting wordmark, search shortcut box, docs navigation, and social links."
    },
    {
      id: "wagmi-sec-02",
      index: "02",
      nameZh: "主视觉与前三列特性",
      nameEn: "Hero & Top Feature Row",
      selector: "<article>",
      bbox: "1440 × 783px (y: 64px)",
      img: "/catalog/wagmi/sections/02-article.webp",
      noteZh: "左置钴蓝标题与胶囊按钮，右置柔光立体标识，下方紧接三列特性卡片。",
      noteEn: "Cobalt-accented headline and pill CTA beside a soft blue emblem glow above three feature cards."
    },
    {
      id: "wagmi-sec-03",
      index: "03",
      nameZh: "下排三列特性矩阵",
      nameEn: "Lower Feature Trio",
      selector: "<article>",
      bbox: "1440 × 269px (y: 847px)",
      img: "/catalog/wagmi/sections/03-article.webp",
      noteZh: "#F6F6F7 浅灰无框卡片统一内边距，清晰表达缓存、模块化与 Viem 底座。",
      noteEn: "Uniform #F6F6F7 cards outlining caching, modularity, and the underlying Viem layer."
    },
    {
      id: "wagmi-sec-04",
      index: "04",
      nameZh: "核心作者与档案双卡",
      nameEn: "Core Maintainer Cards",
      selector: "<article>",
      bbox: "1440 × 473px (y: 1309px)",
      img: "/catalog/wagmi/sections/05-article.webp",
      noteZh: "对称排布两位核心作者卡片，浅灰柔和衬底配圆头像与社交链接。",
      noteEn: "Balanced two-column maintainer cards on soft neutral fills with circular avatars."
    },
    {
      id: "wagmi-sec-05",
      index: "05",
      nameZh: "顶级赞助商徽标带",
      nameEn: "Lead Sponsor Strip",
      selector: "<article>",
      bbox: "1440 × 244px (y: 1782px)",
      img: "/catalog/wagmi/sections/06-article.webp",
      noteZh: "极简宽格居中展示顶级合作机构标志，秩序冷静。",
      noteEn: "Wide centered grid cell presenting lead ecosystem sponsors cleanly."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布背景",
      roleEn: "Pure White Canvas",
      cssVar: "--wagmi-canvas",
      hex: "#FFFFFF",
      share: "73.2%"
    },
    {
      roleZh: "柔和浅灰卡片表面",
      roleEn: "Soft Slate Surface",
      cssVar: "--wagmi-surface",
      hex: "#F6F6F7",
      share: "26.4%"
    },
    {
      roleZh: "标志钴蓝主强调色",
      roleEn: "Cobalt Indigo Accent",
      cssVar: "--wagmi-accent",
      hex: "#3451B2",
      share: "1.4%"
    },
    {
      roleZh: "深石板灰正文墨色",
      roleEn: "Slate Charcoal Ink",
      cssVar: "--wagmi-ink",
      hex: "#3C3C43",
      share: "1.8%"
    },
    {
      roleZh: "辅助说明中性冷灰",
      roleEn: "Muted Cool Gray",
      cssVar: "--wagmi-muted",
      hex: "#67676C",
      share: "0.8%"
    },
    {
      roleZh: "轻薄发丝边框灰线",
      roleEn: "Whisper Hairline Border",
      cssVar: "--wagmi-border",
      hex: "#E2E2E3",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "56px",
      weight: "700",
      lineHeight: "64px (1.14)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 56px; font-weight: 700; line-height: 1.14; letter-spacing: -0.02em; color: #3451B2;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "32px",
      weight: "600",
      lineHeight: "40px (1.25)",
      tracking: "-0.015em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 32px; font-weight: 600; line-height: 1.25; letter-spacing: -0.015em; color: #3C3C43;'
    },
    {
      level: "Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "600",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 600; line-height: 1.5; color: #3C3C43;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "24px (1.71)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.71; color: #67676C;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浅灰无框特性卡片容器",
      targetEn: "Borderless Feature Card",
      radius: "12px",
      border: "1px solid #F6F6F7",
      shadow: "none",
      extra: "background: #F6F6F7 · padding: 24px",
      cssSnippet:
        "padding: 24px; border-radius: 12px; background: #F6F6F7; border: 1px solid #F6F6F7; box-shadow: none;"
    },
    {
      targetZh: "顶栏快捷键搜索输入框",
      targetEn: "Header Search Trigger",
      radius: "8px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 40px · #F6F6F7 fill",
      cssSnippet:
        "height: 40px; padding: 0 12px; border-radius: 8px; background: #F6F6F7; color: #67676C;"
    },
    {
      targetZh: "钴蓝满圆胶囊行动按钮",
      targetEn: "Cobalt Pill CTA Button",
      radius: "999px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · #FFFFFF ink",
      cssSnippet:
        "height: 40px; padding: 0 20px; border-radius: 999px; background: #3451B2; color: #FFFFFF; font-weight: 600;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝胶囊主行动按钮",
      targetEn: "Primary Cobalt Pill CTA",
      restBg: "#3451B2",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#2B4497",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-color 200ms ease",
      cssSnippet:
        ".wagmi-btn { background: #3451B2; color: #FFFFFF; border-radius: 999px; transition: background-color 200ms ease; }\n.wagmi-btn:hover { background: #2B4497; }"
    },
    {
      targetZh: "顶栏搜索触发器边框",
      targetEn: "Search Button Border",
      restBg: "#F6F6F7",
      restBorder: "transparent",
      restColor: "#67676C",
      hoverBg: "#F6F6F7",
      hoverBorder: "#3451B2",
      hoverColor: "#3C3C43",
      transition: "border-color 250ms ease",
      cssSnippet:
        ".wagmi-search { background: #F6F6F7; border: 1px solid transparent; transition: border-color 250ms ease; }\n.wagmi-search:hover { border-color: #3451B2; }"
    }
  ]
};
