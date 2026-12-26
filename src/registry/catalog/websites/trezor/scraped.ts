import type { CatalogScrapedData } from "@/core/design-md";

export const trezorScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://trezor.io/",
      desktopImg: "/catalog/trezor/pages/home-desktop.jpg",
      mobileImg: "/catalog/trezor/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "薄荷促销条与悬浮白胶囊顶栏",
          nameEn: "Mint Banner & Floating Nav",
          layoutZh: "双层悬浮栏",
          layoutEn: "Banner + Pill Nav",
          noteZh: "实测高度 125px，顶部薄荷绿（#60E198）满幅促销公告条下浮纯白圆角导航胶囊、搜索钮与币种购物袋组。",
          noteEn: "Measured 125px header stacking a mint (#60E198) promo banner above a floating white pill nav bar and currency/cart cluster.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.8 },
            mobile: { topPct: 0, heightPct: 0.76 }
          }
        },
        {
          index: "02",
          nameZh: "硬件冷钱包首屏与节日礼遇卡",
          nameEn: "Safe 7 Hero & Promo Card",
          layoutZh: "微距接礼卡",
          layoutEn: "Macro + Promo Card",
          noteZh: "全幅 Trezor Safe 7 金属质感微距摄影叠 72px 粗大写宣言与薄荷绿主钮，下接 Trustpilot 信任带与节日礼卡。",
          noteEn: "Full-bleed Trezor Safe 7 macro hero with 72px uppercase headline and mint CTA above Trustpilot proof and holiday card.",
          bounds: {
            desktop: { topPct: 0.8, heightPct: 11 },
            mobile: { topPct: 0.76, heightPct: 11.74 }
          }
        },
        {
          index: "03",
          nameZh: "自主托管宣言与三款机型选型卡",
          nameEn: "Manifesto & 3-Model Lineup",
          layoutZh: "暗章接三卡",
          layoutEn: "Dark + 3 Models",
          noteZh: "深黑双栏警示中心化交易所风险，衔接白底巨幅标语与 Safe 7 / Safe 5 / Safe 3 三列硬件规格对比卡片。",
          noteEn: "Dark self-custody manifesto leading into oversized display typography and 3 white hardware cards (Safe 7, Safe 5, Safe 3).",
          bounds: {
            desktop: { topPct: 11.8, heightPct: 27 },
            mobile: { topPct: 12.5, heightPct: 23 }
          }
        },
        {
          index: "04",
          nameZh: "森林绿 Suite 应用与多链生态",
          nameEn: "Suite App & Coin Ecosystem",
          layoutZh: "深绿接三栏",
          layoutEn: "Forest + Ecosystem",
          noteZh: "深森林绿（#062D16）圆角大舞台展示 Trezor Suite 桌面应用界面，下接三列生态卡片与千种代币支持叙事。",
          noteEn: "Deep forest-green (#062D16) rounded showcase of Trezor Suite followed by 3 ecosystem integration cards and coin stats.",
          bounds: {
            desktop: { topPct: 38.8, heightPct: 20 },
            mobile: { topPct: 35.5, heightPct: 21.5 }
          }
        },
        {
          index: "05",
          nameZh: "创始历史、用户口碑与主权原则",
          nameEn: "Heritage, Reviews & Values",
          layoutZh: "团队接口碑",
          layoutEn: "Story + Reviews",
          noteZh: "100% 独立团队实拍与多国用户评价滑轨下接三项加密主权原则图文拼贴，强化 12 年开源硬件信任。",
          noteEn: "Independent founders showcase and community testimonial strip leading into 3 financial sovereignty principles.",
          bounds: {
            desktop: { topPct: 58.8, heightPct: 23 },
            mobile: { topPct: 57, heightPct: 23.5 }
          }
        },
        {
          index: "06",
          nameZh: "重复标语、问答与暗黑四列页脚",
          nameEn: "Display Band, FAQ & Footer",
          layoutZh: "问答接黑脚",
          layoutEn: "FAQ + Dark Footer",
          noteZh: "订阅条与黑底 TAKE CONTROL 排版衔接七条常见问答及深炭黑 SatoshiLabs 四列品牌页脚。",
          noteEn: "Newsletter banner and bold TAKE CONTROL type above 7 FAQ accordions and the dark SatoshiLabs footer.",
          bounds: {
            desktop: { topPct: 81.8, heightPct: 18.2 },
            mobile: { topPct: 80.5, heightPct: 19.5 }
          }
        }
      ]
    },
    {
      id: "compare",
      titleZh: "机型对比",
      titleEn: "Compare Models",
      path: "/compare",
      url: "https://trezor.io/compare",
      desktopImg: "/catalog/trezor/pages/compare-desktop.jpg",
      mobileImg: "/catalog/trezor/pages/compare-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "薄荷促销条与悬浮白胶囊顶栏",
          nameEn: "Mint Banner & Floating Nav",
          layoutZh: "双层悬浮栏",
          layoutEn: "Banner + Pill Nav",
          noteZh: "实测高度 125px，对比页沿用全站薄荷绿公告带与悬浮白底导航胶囊。",
          noteEn: "Measured 125px mint promo banner and floating white pill navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.51 },
            mobile: { topPct: 0, heightPct: 1.48 }
          }
        },
        {
          index: "02",
          nameZh: "三机型硬件参数分组横评表",
          nameEn: "3-Model Hardware Spec Matrix",
          layoutZh: "三列参数表",
          layoutEn: "3-Col Spec Table",
          noteZh: "顶部并排 Safe 7 / Safe 5 / Safe 3 实物图、配色点与薄荷绿购买按钮，按亮点、兼容性、耐用度、安全芯片与连接性逐行对照。",
          noteEn: "Side-by-side hardware selector with color dots and mint Buy buttons above structured Highlights, Durability, Security, and Connectivity rows.",
          bounds: {
            desktop: { topPct: 1.51, heightPct: 67.49 },
            mobile: { topPct: 1.48, heightPct: 59.02 }
          }
        },
        {
          index: "03",
          nameZh: "全系标配能力与底部购机收口",
          nameEn: "Standard Features & Selector",
          layoutZh: "清单接购机",
          layoutEn: "Features + Buy",
          noteZh: "集中列出千币支持、隐私保护、助记词备份与安全认证标配，末尾复现三款机型配色快捷购机条。",
          noteEn: "Shared standard capabilities (coins, privacy, backup, security) concluding with a repeat 3-model purchase bar.",
          bounds: {
            desktop: { topPct: 69, heightPct: 23.5 },
            mobile: { topPct: 60.5, heightPct: 27.5 }
          }
        },
        {
          index: "04",
          nameZh: "暗黑四列页脚",
          nameEn: "SatoshiLabs Dark Footer",
          layoutZh: "四列暗页脚",
          layoutEn: "4-Col Dark Foot",
          noteZh: "深炭黑四列全站链接与 SatoshiLabs 集团标识。",
          noteEn: "Charcoal 4-column footer with SatoshiLabs group mark.",
          bounds: {
            desktop: { topPct: 92.5, heightPct: 7.5 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    },
    {
      id: "security",
      titleZh: "安全门户",
      titleEn: "Security Portal",
      path: "/security",
      url: "https://trezor.io/security",
      desktopImg: "/catalog/trezor/pages/security-desktop.webp",
      mobileImg: "/catalog/trezor/pages/security-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "薄荷促销条与悬浮白胶囊顶栏",
          nameEn: "Mint Banner & Floating Nav",
          layoutZh: "双层悬浮栏",
          layoutEn: "Banner + Pill Nav",
          noteZh: "实测高度 125px，顶部薄荷绿公告条与白胶囊导航。",
          noteEn: "Measured 125px mint promo bar and white pill navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.2 },
            mobile: { topPct: 0, heightPct: 3.18 }
          }
        },
        {
          index: "02",
          nameZh: "安全门户头图与漏洞赏金计划",
          nameEn: "Security Banner & Bug Bounty",
          layoutZh: "头图接双栏",
          layoutEn: "Banner + Bounty",
          noteZh: "暗调硬件头图引出漏洞赏金规则左文右四项折叠条，配醒目薄荷绿 Report vulnerability 按钮。",
          noteEn: "Moody hardware banner leading into bug-bounty guidelines, 4 accordion rules, and a mint report button.",
          bounds: {
            desktop: { topPct: 4.2, heightPct: 33.8 },
            mobile: { topPct: 3.18, heightPct: 30.82 }
          }
        },
        {
          index: "03",
          nameZh: "已修复漏洞公开记录与安全专题",
          nameEn: "Resolved Advisories & Guides",
          layoutZh: "清单接专题",
          layoutEn: "Logs + Guides",
          noteZh: "带日期与绿色勾选图标的开源漏洞公开档案，下接防钓鱼指南轮播卡片。",
          noteEn: "Dated public vulnerability disclosure list with mint check icons above anti-phishing education cards.",
          bounds: {
            desktop: { topPct: 38, heightPct: 39.5 },
            mobile: { topPct: 34, heightPct: 42 }
          }
        },
        {
          index: "04",
          nameZh: "暗黑四列页脚",
          nameEn: "SatoshiLabs Dark Footer",
          layoutZh: "四列暗页脚",
          layoutEn: "4-Col Dark Foot",
          noteZh: "全站统一的深炭黑四列目录页脚。",
          noteEn: "Consistent dark 4-column footer.",
          bounds: {
            desktop: { topPct: 77.5, heightPct: 22.5 },
            mobile: { topPct: 76, heightPct: 24 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "trezor-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 125px (y: 0px)",
      img: "/catalog/trezor/sections/01-header.webp",
      nameZh: "薄荷公告条与悬浮白胶囊顶栏",
      nameEn: "Mint Strip & Floating Pill Nav",
      noteZh: "实测高度 125px，薄荷绿满幅公告条下悬浮圆角白底主导航胶囊、独立搜索圆钮与币种购物袋块。",
      noteEn: "Measured 125px mint promo bar above a floating white pill navigation bar, search circle, and currency/cart pill."
    },
    {
      id: "trezor-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 760px (y: 125px)",
      img: "/catalog/trezor/sections/02-hero.webp",
      nameZh: "冷钱包硬件微距首屏",
      nameEn: "Hardware Wallet Macro Hero",
      noteZh: "高反差冷金属微距底图配 72px 大写宣言、左侧三项开源卖点摘要与右下薄荷绿 Get Trezor now 按钮。",
      noteEn: "Metallic hardware close-up carrying 72px uppercase typography, 3 open-source callouts, and a #60E198 mint CTA."
    },
    {
      id: "trezor-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 1180px (y: 4780px)",
      img: "/catalog/trezor/sections/03-lineup.webp",
      nameZh: "三款冷钱包硬件对比卡片",
      nameEn: "3-Model Hardware Lineup",
      noteZh: "冷灰画布（#F4F5F7）上并列 Safe 7 / Safe 5 / Safe 3 三张纯白圆角卡，逐项列出屏幕、芯片与价格规格。",
      noteEn: "Cool-gray canvas (#F4F5F7) framing 3 crisp white hardware cards comparing Safe 7, Safe 5, and Safe 3 specs."
    },
    {
      id: "trezor-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 1220px (y: 6100px)",
      img: "/catalog/trezor/sections/04-suite-app.webp",
      nameZh: "森林绿 Trezor Suite 全能应用章",
      nameEn: "Forest-Green Suite Showcase",
      noteZh: "深森林绿（#062D16）圆角舞台嵌 Trezor Suite 桌面转账界面预览、多系统图标与右下薄荷绿按钮。",
      noteEn: "Deep forest-green (#062D16) rounded stage showcasing the Trezor Suite Send Bitcoin UI, OS icons, and mint CTA."
    },
    {
      id: "trezor-sec-05",
      index: "05",
      selector: "<footer>",
      bbox: "1440 × 644px (y: 14990px)",
      img: "/catalog/trezor/sections/05-footer.webp",
      nameZh: "SatoshiLabs 暗黑四列页脚",
      nameEn: "SatoshiLabs 4-Col Dark Footer",
      noteZh: "深炭黑（#1D1F23）四列清晰排布产品、学习与安全公告入口，左侧置 Trezor 与 SatoshiLabs 集团双标。",
      noteEn: "Dark charcoal (#1D1F23) 4-column sitemap anchoring Trezor and SatoshiLabs branding with security portal links."
    }
  ],
  measuredColors: [
    { roleZh: "冷雾灰主画布", roleEn: "Cool Mist Canvas", cssVar: "--brand-canvas", hex: "#F4F5F7", share: "41.2%" },
    { roleZh: "纯净白产品卡", roleEn: "Pure White Card", cssVar: "--brand-surface", hex: "#FFFFFF", share: "25.4%" },
    { roleZh: "工业炭黑宣言底", roleEn: "Industrial Charcoal", cssVar: "--brand-charcoal", hex: "#1D1F23", share: "15.7%" },
    { roleZh: "深森林绿品牌章", roleEn: "Deep Forest Green", cssVar: "--brand-forest", hex: "#062D16", share: "11.5%" },
    { roleZh: "薄荷绿信号焦点", roleEn: "Mint Signal Accent", cssVar: "--brand-accent", hex: "#60E198", share: "3.8%" },
    { roleZh: "浅灰细框描边", roleEn: "Subtle Hairline", cssVar: "--brand-border", hex: "#DDE1E6", share: "2.4%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "700",
      lineHeight: "72px (1.00)",
      tracking: "-0.04em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 72px; font-weight: 700; line-height: 1; letter-spacing: -0.04em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "700",
      lineHeight: "52px (1.08)",
      tracking: "-0.03em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 48px; font-weight: 700; line-height: 1.08; letter-spacing: -0.03em; color: #1D1F23;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "28px",
      weight: "600",
      lineHeight: "34px (1.21)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 28px; font-weight: 600; line-height: 1.21; letter-spacing: -0.02em; color: #1D1F23;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Satoshi",
      freeAlternative: "Plus Jakarta Sans",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; letter-spacing: -0.01em; color: #3A4048;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 13px; font-weight: 500; line-height: 1.38; color: #0A5C32;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "悬浮毛玻璃双层导航栏（125px）",
      targetEn: "Floating Frosted Nav Bar",
      radius: "16px",
      border: "1px solid rgba(29, 31, 35, 0.06)",
      shadow: "0 4px 20px rgba(29, 31, 35, 0.06)",
      extra: "height: 125px · backdrop-filter: blur(12px)",
      cssSnippet: "height: 125px; background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(12px); border-radius: 16px;"
    },
    {
      targetZh: "薄荷绿高对比主按钮（Get Trezor now）",
      targetEn: "Mint Signal Primary CTA",
      radius: "12px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px · bg: #60E198 · ink: #062D16",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 12px; background: #60E198; color: #062D16; font-weight: 600;"
    },
    {
      targetZh: "纯白大圆角硬件型号对比卡",
      targetEn: "White Hardware Lineup Card",
      radius: "20px",
      border: "1px solid #E2E5EA",
      shadow: "0 4px 16px rgba(29, 31, 35, 0.04)",
      extra: "padding: 28px · bg: #FFFFFF on #F4F5F7",
      cssSnippet: "padding: 28px; border-radius: 20px; border: 1px solid #E2E5EA; background: #FFFFFF; box-shadow: 0 4px 16px rgba(29, 31, 35, 0.04);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "薄荷绿主购买按钮",
      targetEn: "Mint Buy CTA",
      restBg: "#60E198",
      restBorder: "#60E198",
      restColor: "#062D16",
      hoverBg: "#49D486",
      hoverBorder: "#49D486",
      hoverColor: "#062D16",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".trezor-mint-btn { background: #60E198; color: #062D16; border-radius: 12px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.trezor-mint-btn:hover { background: #49D486; }"
    },
    {
      targetZh: "深森林绿次级对比按钮",
      targetEn: "Forest Secondary Action Button",
      restBg: "#062D16",
      restBorder: "#062D16",
      restColor: "#FFFFFF",
      hoverBg: "#0B4222",
      hoverBorder: "#0B4222",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".trezor-forest-btn { background: #062D16; color: #FFFFFF; border-radius: 12px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.trezor-forest-btn:hover { background: #0B4222; }"
    }
  ]
};
