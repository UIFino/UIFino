import type { CatalogScrapedData } from "@/core/design-md";

export const thirdwebScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1138px",
  pages: [
    {
      id: "home",
      titleZh: "开发者首页",
      titleEn: "Home",
      path: "/",
      url: "https://thirdweb.com/",
      desktopImg: "/catalog/thirdweb/pages/home-desktop.webp",
      mobileImg: "/catalog/thirdweb/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑主视觉与多链图标",
          nameEn: "Obsidian Hero & Chain Strip",
          layoutZh: "暗底居中主屏",
          layoutEn: "Dark Hero Band",
          noteZh: "纯粹 #000000 幕布呈现 48px 紧字距白字标题、洋红 #F213A4 主按钮与合作公链单色横带。",
          noteEn: "Pure #000000 stage pairing 48px tight-tracked white headline, #F213A4 CTA, and chain logos.",
          bounds: {
            desktop: { topPct: 0, heightPct: 12.0 },
            mobile: { topPct: 0, heightPct: 8.0 }
          }
        },
        {
          index: "02",
          nameZh: "兑换亮点与邮件订阅",
          nameEn: "Swap Showcase & Newsletter",
          layoutZh: "兑换加订阅",
          layoutEn: "Swap + Signup",
          noteZh: "高亮呈现跨链兑换横幅与极简暗底邮件订阅输入栏。",
          noteEn: "Crisp inline feature showcase above a minimal dark newsletter signup input.",
          bounds: {
            desktop: { topPct: 12.0, heightPct: 10.0 },
            mobile: { topPct: 8.0, heightPct: 10.0 }
          }
        },
        {
          index: "03",
          nameZh: "平台能力与 x402 卡片",
          nameEn: "Platform Bento & x402 Grid",
          layoutZh: "双列暗灰卡片",
          layoutEn: "2-Col Dark Bento",
          noteZh: "对称排布代币、跨链支付 x402、智能代理钱包与链上索引六张 1px 描边暗面卡片。",
          noteEn: "Structured dark bento modules covering tokens, x402 payments, agent wallets, and indexing.",
          bounds: {
            desktop: { topPct: 22.0, heightPct: 24.0 },
            mobile: { topPct: 18.0, heightPct: 24.0 }
          }
        },
        {
          index: "04",
          nameZh: "顶级客户徽标与指标",
          nameEn: "Trust Logos & Scale Stats",
          layoutZh: "徽标加数据行",
          layoutEn: "Proof + Metrics",
          noteZh: "醒目单色呈现 Safe、Animoca、Coinbase 等客户标识及链上调用规模数据。",
          noteEn: "Monochrome Safe, Animoca, and Coinbase proof marks above concise scale metrics.",
          bounds: {
            desktop: { topPct: 46.0, heightPct: 16.0 },
            mobile: { topPct: 42.0, heightPct: 20.0 }
          }
        },
        {
          index: "05",
          nameZh: "三档开发者定价方案",
          nameEn: "Developer Plan Tiers",
          layoutZh: "三列暗调定价",
          layoutEn: "3-Col Dark Plans",
          noteZh: "整齐陈列 Growth、Scale 与 Pro 三档订阅方案，以钴蓝 #2663EB 高亮主力按钮。",
          noteEn: "Three-column Growth, Scale, and Pro cards anchored by a cobalt #2663EB featured trigger.",
          bounds: {
            desktop: { topPct: 62.0, heightPct: 20.0 },
            mobile: { topPct: 62.0, heightPct: 20.0 }
          }
        },
        {
          index: "06",
          nameZh: "末屏转化与纯黑页脚",
          nameEn: "Final CTA & Dark Footer",
          layoutZh: "黑底多列页脚",
          layoutEn: "Dark Mega Footer",
          noteZh: "居中洋红渐变徽标收口转化引导，底部完整展开产品、资源与法律链接列。",
          noteEn: "Centered magenta-lit brand callout closing into a structured obsidian sitemap footer.",
          bounds: {
            desktop: { topPct: 82.0, heightPct: 18.0 },
            mobile: { topPct: 82.0, heightPct: 18.0 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://thirdweb.com/login",
      desktopImg: "/catalog/thirdweb/pages/login-desktop.webp",
      mobileImg: "/catalog/thirdweb/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简暗底顶栏",
          nameEn: "Minimal Dark Topbar",
          layoutZh: "单行暗调顶栏",
          layoutEn: "Dark Topbar",
          noteZh: "76px 纯黑顶栏左置品牌标志，右置文档与反馈快捷链接。",
          noteEn: "76px obsidian bar keeping the brand mark paired with concise Docs and Feedback links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 6.33 },
            mobile: { topPct: 0, heightPct: 6.33 }
          }
        },
        {
          index: "02",
          nameZh: "居中多模态认证卡片",
          nameEn: "Centered Multi-Auth Card",
          layoutZh: "暗底单卡登录",
          layoutEn: "Centered Auth",
          noteZh: "集成社交账号、邮箱密码、Passkey 与 Web3 钱包连接的一体化暗面登录框。",
          noteEn: "Compact dark authentication panel unifying social logins, email, passkeys, and wallet connect.",
          bounds: {
            desktop: { topPct: 6.33, heightPct: 93.67 },
            mobile: { topPct: 6.33, heightPct: 93.67 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "thirdweb-sec-01",
      index: "01",
      nameZh: "纯黑主视觉与链标横带",
      nameEn: "Obsidian Hero & Chains",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/thirdweb/sections/01-main.webp",
      noteZh: "#000000 极黑背景居中排布粗体白字标题与洋红主按钮。",
      noteEn: "Stark #000000 stage pairing tight white display copy with a punchy magenta CTA."
    },
    {
      id: "thirdweb-sec-02",
      index: "02",
      nameZh: "双列产品能力 Bento 网格",
      nameEn: "Platform Bento Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1600px)",
      img: "/catalog/thirdweb/sections/02-platform-bento.webp",
      noteZh: "极细 #262626 描边暗灰卡片矩阵呈现代币、兑换与 x402 代理支付。",
      noteEn: "Hairline #262626 dark cards visualizing token deployment, swaps, and x402 payments."
    },
    {
      id: "thirdweb-sec-03",
      index: "03",
      nameZh: "三档定价与对比卡片",
      nameEn: "Pricing Plans Row",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4800px)",
      img: "/catalog/thirdweb/sections/03-plans.webp",
      noteZh: "三等列暗色定价卡片突出钴蓝 #2663EB 升级按钮与透明配额清单。",
      noteEn: "Three crisp dark pricing cards accented by cobalt #2663EB actions and clear quotas."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑主舞台画布底色",
      roleEn: "Pure Obsidian Canvas",
      cssVar: "--tw-canvas",
      hex: "#000000",
      share: "94.0%"
    },
    {
      roleZh: "深炭黑面板容器表面",
      roleEn: "Charcoal Card Surface",
      cssVar: "--tw-surface",
      hex: "#0F0F0F",
      share: "2.6%"
    },
    {
      roleZh: "招牌电光洋红强调色",
      roleEn: "Electric Magenta Accent",
      cssVar: "--tw-accent",
      hex: "#F213A4",
      share: "0.7%"
    },
    {
      roleZh: "电光钴蓝方案主色",
      roleEn: "Cobalt Action Blue",
      cssVar: "--tw-blue",
      hex: "#2663EB",
      share: "0.6%"
    },
    {
      roleZh: "极细暗灰卡片描边",
      roleEn: "Graphite Hairline Border",
      cssVar: "--tw-border",
      hex: "#262626",
      share: "1.1%"
    },
    {
      roleZh: "中性浅灰辅助文字",
      roleEn: "Neutral Muted Gray",
      cssVar: "--tw-muted",
      hex: "#A3A3A3",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "600",
      lineHeight: "57.6px (1.20)",
      tracking: "-0.04em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 48px; font-weight: 600; line-height: 1.2; letter-spacing: -0.04em; color: #F5F5F5;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "32px",
      weight: "600",
      lineHeight: "38px (1.19)",
      tracking: "-0.03em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 32px; font-weight: 600; line-height: 1.19; letter-spacing: -0.03em; color: #E5E5E5;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 14px; font-weight: 500; line-height: 1.43; color: #A3A3A3;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光洋红主行动按钮",
      targetEn: "Magenta Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · #FFFFFF ink",
      cssSnippet:
        "height: 44px; padding: 0 22px; border-radius: 8px; background: #F213A4; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "极细暗灰 Bento 卡片",
      targetEn: "Dark Hairline Bento Card",
      radius: "12px",
      border: "1px solid #262626",
      shadow: "none",
      extra: "background: #0F0F0F",
      cssSnippet:
        "padding: 24px; border-radius: 12px; background: #0F0F0F; border: 1px solid #262626; box-shadow: none;"
    },
    {
      targetZh: "钴蓝主力方案按钮",
      targetEn: "Cobalt Plan Button",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · #2663EB fill",
      cssSnippet:
        "height: 40px; width: 100%; border-radius: 8px; background: #2663EB; color: #FFFFFF; font-weight: 500;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光洋红主行动按钮",
      targetEn: "Primary Magenta CTA",
      restBg: "#F213A4",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#D40E8E",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".tw-btn { background: #F213A4; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.tw-btn:hover { background: #D40E8E; }"
    },
    {
      targetZh: "暗底 Bento 卡片边框",
      targetEn: "Dark Bento Card Hover",
      restBg: "#0F0F0F",
      restBorder: "#262626",
      restColor: "#FAFAFA",
      hoverBg: "#171717",
      hoverBorder: "#404040",
      hoverColor: "#FFFFFF",
      transition: "all 180ms ease",
      cssSnippet:
        ".tw-card { background: #0F0F0F; border: 1px solid #262626; }\n.tw-card:hover { background: #171717; border-color: #404040; }"
    }
  ]
};
