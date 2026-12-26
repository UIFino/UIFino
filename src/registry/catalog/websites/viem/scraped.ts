import type { CatalogScrapedData } from "@/core/design-md";

export const viemScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1120px",
  pages: [
    {
      id: "home",
      titleZh: "库首页",
      titleEn: "Home",
      path: "/",
      url: "https://viem.sh/",
      desktopImg: "/catalog/viem/pages/home-desktop.webp",
      mobileImg: "/catalog/viem/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "主视觉与四格特性",
          nameEn: "Hero & 4 Feature Cards",
          layoutZh: "左文右码四格",
          layoutEn: "Split Hero + 4",
          noteZh: "左侧排布经典衬线 viem 标识、琥珀橙 #FF9318 主按钮与安装指令，右侧悬浮代码卡片，底部横排四列特性卡片。",
          noteEn: "Left serif viem wordmark and #FF9318 amber CTA paired with a floating code card and four feature tiles.",
          bounds: {
            desktop: { topPct: 0, heightPct: 25.48 },
            mobile: { topPct: 0, heightPct: 13.58 }
          }
        },
        {
          index: "02",
          nameZh: "快速上手代码示范",
          nameEn: "Overview Code Snippet",
          layoutZh: "单栏居中代码",
          layoutEn: "Centered Code",
          noteZh: "极简居中文档宽栏展示三步 createPublicClient 完整 TypeScript 范例，搭配浅灰 1px 描边代码块。",
          noteEn: "Focused editorial column presenting a 3-step createPublicClient TypeScript block inside a 1px card.",
          bounds: {
            desktop: { topPct: 25.48, heightPct: 17.52 },
            mobile: { topPct: 13.58, heightPct: 14.42 }
          }
        },
        {
          index: "03",
          nameZh: "开箱特性能力清单",
          nameEn: "Out-of-Box Feature List",
          layoutZh: "清爽单栏列表",
          layoutEn: "Clean Doc List",
          noteZh: "逐条列明 ABI 类型推断、浏览器钱包兼容、Anvil/Hardhat 测试网支持与轻量模块化特性。",
          noteEn: "Bullet list detailing ABI type inference, EIP-712 support, Anvil/Hardhat helpers, and modular imports.",
          bounds: {
            desktop: { topPct: 43.0, heightPct: 16.0 },
            mobile: { topPct: 28.0, heightPct: 21.0 }
          }
        },
        {
          index: "04",
          nameZh: "开源社区与赞助入口",
          nameEn: "Community & Support Links",
          layoutZh: "文档链接双块",
          layoutEn: "Docs Link Pairs",
          noteZh: "以标志性琥珀橙超链接引导 GitHub 讨论、核心作者关注与可持续开源捐赠地址。",
          noteEn: "High-contrast amber text links directing developers to GitHub discussions, authors, and sponsorship.",
          bounds: {
            desktop: { topPct: 59.0, heightPct: 15.0 },
            mobile: { topPct: 49.0, heightPct: 17.0 }
          }
        },
        {
          index: "05",
          nameZh: "生态赞助商标志墙",
          nameEn: "Sponsors Logo Wall",
          layoutZh: "分级标志矩阵",
          layoutEn: "Tiered Logo Grid",
          noteZh: "分层单色呈现 Paradigm、Tempo、Stripe、Circle、Polymarket、Zora 等加密与金融基础设施赞助商。",
          noteEn: "Tiered monochrome logo matrix featuring Paradigm, Tempo, Stripe, Circle, Polymarket, and Zora.",
          bounds: {
            desktop: { topPct: 74.0, heightPct: 26.0 },
            mobile: { topPct: 66.0, heightPct: 34.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "viem-sec-01",
      index: "01",
      nameZh: "首屏代码与四列卡片",
      nameEn: "Hero Code & Feature Row",
      selector: "<article>",
      bbox: "1440 × 747px (y: 0px)",
      img: "/catalog/viem/sections/01-article.webp",
      noteZh: "#FAFAFA 纸感画布左侧排布品牌标识与 #FF9318 橙色行动钮，右侧辅以 TypeScript 终端示例。",
      noteEn: "Warm #FAFAFA canvas pairing the serif wordmark and #FF9318 amber CTA with a crisp TypeScript preview."
    },
    {
      id: "viem-sec-02",
      index: "02",
      nameZh: "概览代码与能力说明",
      nameEn: "Overview Code & Feature List",
      selector: "<article>",
      bbox: "1440 × 840px (y: 747px)",
      img: "/catalog/viem/sections/02-article.webp",
      noteZh: "纯白卡片承接高对比语法高亮代码块与清爽排版的核心能力清单。",
      noteEn: "Clean white bordered code block above scannable capability notes with amber inline code links."
    }
  ],
  measuredColors: [
    {
      roleZh: "温润纸白主画布",
      roleEn: "Paper Off-White Canvas",
      cssVar: "--viem-canvas",
      hex: "#FAFAFA",
      share: "58.0%"
    },
    {
      roleZh: "纯白卡片与代码底色",
      roleEn: "Pure White Surface",
      cssVar: "--viem-surface",
      hex: "#FFFFFF",
      share: "38.2%"
    },
    {
      roleZh: "签名以太坊琥珀橙",
      roleEn: "Ethereum Amber Accent",
      cssVar: "--viem-accent",
      hex: "#FF9318",
      share: "3.8%"
    },
    {
      roleZh: "深炭黑正文字体色",
      roleEn: "Charcoal Body Ink",
      cssVar: "--viem-ink",
      hex: "#2B2B2B",
      share: "1.6%"
    },
    {
      roleZh: "冷静中性灰次级文字",
      roleEn: "Neutral Slate Muted",
      cssVar: "--viem-muted",
      hex: "#717171",
      share: "0.9%"
    },
    {
      roleZh: "发丝描边浅灰分割线",
      roleEn: "Subtle Hairline Border",
      cssVar: "--viem-border",
      hex: "#E9E9E9",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "32px",
      weight: "500",
      lineHeight: "32px (1.00)",
      tracking: "-0.025em",
      cssSnippet:
        'font-family: "Geist", sans-serif; font-size: 32px; font-weight: 500; line-height: 1.0; letter-spacing: -0.025em; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "16px",
      weight: "400",
      lineHeight: "26px (1.63)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Geist", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.63; color: #2B2B2B;'
    },
    {
      level: "Code & Install",
      detectedFamily: "ui-monospace",
      freeAlternative: "Geist Mono",
      size: "15px",
      weight: "400",
      lineHeight: "24px (1.60)",
      tracking: "0.01em",
      cssSnippet:
        'font-family: "Geist Mono", monospace; font-size: 15px; font-weight: 400; line-height: 1.6; color: #2B2B2B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀橙主行动按钮（Get started）",
      targetEn: "Amber Primary CTA Button",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 45px · #000000 ink",
      cssSnippet:
        "height: 45px; padding: 0 20px; border-radius: 8px; background: #FF9318; color: #000000; font-weight: 500;"
    },
    {
      targetZh: "浅灰描边特性与代码卡",
      targetEn: "Hairline Doc & Code Card",
      radius: "8px",
      border: "1px solid #E9E9E9",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "border-radius: 8px; background: #FFFFFF; border: 1px solid #E9E9E9; box-shadow: none;"
    },
    {
      targetZh: "终端安装指令复制条",
      targetEn: "Install Command Pill",
      radius: "8px",
      border: "1px solid #E9E9E9",
      shadow: "none",
      extra: "monospace inline trigger",
      cssSnippet:
        "height: 44px; padding: 0 16px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E9E9E9;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀橙主按钮（Get started）",
      targetEn: "Primary Amber Button",
      restBg: "#FF9318",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#E6800E",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "all 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".viem-btn { background: #FF9318; color: #000000; border-radius: 8px; transition: background-color 150ms ease; }\n.viem-btn:hover { background: #E6800E; }"
    },
    {
      targetZh: "次级描边文档按钮（Why Viem）",
      targetEn: "Secondary Ghost Button",
      restBg: "#FFFFFF",
      restBorder: "#E9E9E9",
      restColor: "#2B2B2B",
      hoverBg: "#F3F3F3",
      hoverBorder: "#D1D1D1",
      hoverColor: "#000000",
      transition: "all 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".viem-btn-sec { background: #FFFFFF; border: 1px solid #E9E9E9; color: #2B2B2B; }\n.viem-btn-sec:hover { background: #F3F3F3; color: #000000; }"
    }
  ]
};
