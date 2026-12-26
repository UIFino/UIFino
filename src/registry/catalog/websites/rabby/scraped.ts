import type { CatalogScrapedData } from "@/core/design-md";

export const rabbyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://rabby.io/",
      desktopImg: "/catalog/rabby/pages/home-desktop.webp",
      mobileImg: "/catalog/rabby/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简透明双端顶栏",
          nameEn: "Minimal Transparent Navbar",
          layoutZh: "左右双端栏",
          layoutEn: "2-Zone Bar",
          noteZh: "高度 76px，透明融入淡靛蓝首屏背景，左置 Rabby Wallet 蓝白徽标，右侧单列圆角 Download 胶囊按钮。",
          noteEn: "76px height blending cleanly into the pale indigo hero gradient, pairing the Rabby Wallet mark on the left with a single Download action on the right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.35 },
            mobile: { topPct: 0, heightPct: 1.55 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与下载入口",
          nameEn: "Centered Hero & Download Pills",
          layoutZh: "居中叠层",
          layoutEn: "Centered Hero",
          noteZh: "淡蓝紫画布（#EDF0FF）居中展示跃动白兔图标与 60px 双色主标题（Wallet 词组以 #4C65FF 高亮），下方并排 Chrome / Mobile 下载双按钮与安全审计信任条。",
          noteEn: "Soft #EDF0FF lavender-blue canvas centering the rabbit mark, a 60px two-tone headline with #4C65FF accent, dual Chrome/Mobile download buttons, and audit badges.",
          bounds: {
            desktop: { topPct: 1.35, heightPct: 13.15 },
            mobile: { topPct: 1.55, heightPct: 11.45 }
          }
        },
        {
          index: "03",
          nameZh: "全链功能双排钱包画廊",
          nameEn: "8-Card On-Chain Wallet Showcase",
          layoutZh: "四列双排卡",
          layoutEn: "4x2 Screen Grid",
          noteZh: "围绕 Simple, Fast, Secure, Everything On-Chain 展示 8 组真实扩展与移动端深浅界面截图，直观呈现交易签名前余额变动模拟、风险拦截与免 Gas 账户。",
          noteEn: "Showcases eight real extension and mobile UI previews across a crisp pastel-framed grid highlighting pre-sign balance simulation, security alerts, and gas accounts.",
          bounds: {
            desktop: { topPct: 14.5, heightPct: 22.5 },
            mobile: { topPct: 13.0, heightPct: 28.5 }
          }
        },
        {
          index: "04",
          nameZh: "全 EVM 公链生态徽标墙",
          nameEn: "EVM Chains Logo Matrix",
          layoutZh: "两行徽标阵",
          layoutEn: "2-Row Icon Grid",
          noteZh: "纯白底板上以规整圆形徽标矩阵横向铺开支持的所有主流 EVM 公链与二层网络，强化自动切链无缝体验。",
          noteEn: "Clean white band displaying a uniform circular icon matrix of supported Ethereum and EVM layer-2 networks to underscore automatic chain switching.",
          bounds: {
            desktop: { topPct: 37.0, heightPct: 17.5 },
            mobile: { topPct: 41.5, heightPct: 10.0 }
          }
        },
        {
          index: "05",
          nameZh: "Web3 社区口碑推文墙",
          nameEn: "Web3 Community Testimonial Wall",
          layoutZh: "三列口碑流",
          layoutEn: "Social Card Wall",
          noteZh: "高密度展示来自 DeFi 创始人与重度链上用户的真实 X 推文卡片，用浅灰细边白卡承载社区自发推荐。",
          noteEn: "Multi-column wall of authentic X posts from Web3 builders and DeFi power users framed in clean hairline-bordered white testimonial cards.",
          bounds: {
            desktop: { topPct: 54.5, heightPct: 17.0 },
            mobile: { topPct: 51.5, heightPct: 18.0 }
          }
        },
        {
          index: "06",
          nameZh: "钴蓝渐变多端下载矩阵",
          nameEn: "Cobalt Multi-Platform Download Hub",
          layoutZh: "蓝底三端卡",
          layoutEn: "Download Matrix",
          noteZh: "饱和皇家蓝（#4C65FF）圆角容器内将浏览器扩展、iOS/Android 移动端与 macOS/Windows 桌面端分组排布，底部衔接社区社媒图标栏。",
          noteEn: "Vibrant #4C65FF rounded banner grouping Browser Extension, Mobile, and Desktop client download cards above a centered Find Us Here social strip.",
          bounds: {
            desktop: { topPct: 71.5, heightPct: 22.5 },
            mobile: { topPct: 69.5, heightPct: 17.94 }
          }
        },
        {
          index: "07",
          nameZh: "四列清爽浅蓝站点页脚",
          nameEn: "4-Column Light Sitemap Footer",
          layoutZh: "四列浅底脚",
          layoutEn: "4-Col Footer",
          noteZh: "浅靛白底板按 Contact Us / Download / Support / Security & Transparency 四列清晰归档开源仓库、审计报告与帮助中心链接。",
          noteEn: "Pale indigo-tinted footer organizing Contact Us, Download, Support, and Security & Transparency audit links across four balanced columns.",
          bounds: {
            desktop: { topPct: 94.0, heightPct: 6.0 },
            mobile: { topPct: 87.44, heightPct: 12.56 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rabby-sec-01",
      index: "01",
      nameZh: "淡靛蓝首屏与跃动兔标",
      nameEn: "Pale Indigo Hero & Rabbit Emblem",
      selector: '<header class="hero-stage">',
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/rabby/sections/01-header.webp",
      noteZh: "轻盈的 #EDF0FF 蓝紫画布居中托举跃动白兔徽标、60px 双色主标题与清晰 Chrome / Mobile 双端下载入口，摒弃暗黑加密炫技。",
      noteEn: "Airy #EDF0FF blue-lavender hero centering the leaping rabbit mark, two-tone 60px headline, and dual Chrome/Mobile download triggers."
    },
    {
      id: "rabby-sec-02",
      index: "02",
      nameZh: "四列开源安全页脚导航",
      nameEn: "4-Column Security & Audit Footer",
      selector: "<footer>",
      bbox: "1440 × 336px (y: 5269px)",
      img: "/catalog/rabby/sections/02-footer.webp",
      noteZh: "低噪浅底页脚左侧锚定品牌标与版权声明，右侧四列直观呈现 GitHub 开源、SlowMist/Least Authority 审计及集成文档。",
      noteEn: "Low-noise light footer anchoring the brand mark beside four tidy columns covering open-source links, SlowMist audits, and integration docs."
    }
  ],
  measuredColors: [
    {
      roleZh: "首屏淡靛蓝主画布",
      roleEn: "Pale Indigo Hero Canvas",
      cssVar: "--rabby-canvas-tint",
      hex: "#EDF0FF",
      share: "42.5%"
    },
    {
      roleZh: "内容区块纯净白底",
      roleEn: "Pure White Content Canvas",
      cssVar: "--rabby-canvas",
      hex: "#FFFFFF",
      share: "33.8%"
    },
    {
      roleZh: "品牌皇家蓝主强调色",
      roleEn: "Royal Blue Primary Accent",
      cssVar: "--rabby-accent",
      hex: "#4C65FF",
      share: "8.4%"
    },
    {
      roleZh: "深海藏青主标题墨色",
      roleEn: "Deep Navy Headline Ink",
      cssVar: "--rabby-ink",
      hex: "#192945",
      share: "6.2%"
    },
    {
      roleZh: "冷灰蓝次级说明文字",
      roleEn: "Cool Slate Secondary Ink",
      cssVar: "--rabby-muted",
      hex: "#6A7587",
      share: "5.1%"
    },
    {
      roleZh: "柔紫卡片边框与高亮底",
      roleEn: "Soft Periwinkle Surface Border",
      cssVar: "--rabby-border",
      hex: "#D2DAFA",
      share: "4.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SF Pro",
      freeAlternative: "Inter",
      size: "60px",
      weight: "700",
      lineHeight: "72px (1.20)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; color: #192945;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Lato",
      freeAlternative: "Inter",
      size: "32px",
      weight: "700",
      lineHeight: "40px (1.25)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.25; letter-spacing: -0.015em; color: #192945;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "22px (1.47)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.47; color: #556178;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #4C65FF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家蓝主下载按钮（Download）",
      targetEn: "Royal Blue Download Button",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "height: 41px · padding: 0 24px",
      cssSnippet: "height: 41px; padding: 0 24px; border-radius: 12px; background: #4C65FF; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "多端平台下载白底卡片",
      targetEn: "Platform Download White Card",
      radius: "16px",
      border: "1px solid #D2DAFA",
      shadow: "0 8px 24px rgba(25, 41, 69, 0.06)",
      extra: "background: #FFFFFF · padding: 20px",
      cssSnippet: "border-radius: 16px; background: #FFFFFF; border: 1px solid #D2DAFA; box-shadow: 0 8px 24px rgba(25, 41, 69, 0.06);"
    },
    {
      targetZh: "钱包实景演示框与推文卡",
      targetEn: "Wallet Preview & Social Card",
      radius: "16px",
      border: "1px solid #E2E8F5",
      shadow: "0 4px 16px rgba(76, 101, 255, 0.08)",
      extra: "overflow: hidden · light/dark previews",
      cssSnippet: "border-radius: 16px; border: 1px solid #E2E8F5; background: #FFFFFF; box-shadow: 0 4px 16px rgba(76, 101, 255, 0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家蓝主下载按钮（Download）",
      targetEn: "Primary Royal Blue Button",
      restBg: "#4C65FF",
      restBorder: "#4C65FF",
      restColor: "#FFFFFF",
      hoverBg: "#3952EB",
      hoverBorder: "#3952EB",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".rabby-btn { background: #4C65FF; color: #FFFFFF; border-radius: 12px; transition: background-color 150ms ease; }\n.rabby-btn:hover { background: #3952EB; }"
    },
    {
      targetZh: "次级线框下载按钮（Download for Chrome）",
      targetEn: "Outline Client Download Button",
      restBg: "#FFFFFF",
      restBorder: "#4C65FF",
      restColor: "#4C65FF",
      hoverBg: "#EDF0FF",
      hoverBorder: "#3952EB",
      hoverColor: "#3952EB",
      transition: "150ms ease",
      cssSnippet: ".rabby-outline { background: #FFFFFF; border: 1px solid #4C65FF; color: #4C65FF; border-radius: 12px; transition: all 150ms ease; }\n.rabby-outline:hover { background: #EDF0FF; border-color: #3952EB; color: #3952EB; }"
    }
  ]
};
