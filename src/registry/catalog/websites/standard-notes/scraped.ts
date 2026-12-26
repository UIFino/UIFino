import type { CatalogScrapedData } from "@/core/design-md";

export const standardNotesScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "加密笔记首页",
      titleEn: "Home",
      path: "/",
      url: "https://standardnotes.com/",
      desktopImg: "/catalog/standard-notes/pages/home-desktop.webp",
      mobileImg: "/catalog/standard-notes/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "雪山金库插画首屏",
          nameEn: "Vault Mountain Hero",
          layoutZh: "居中插画主屏",
          layoutEn: "Centered Hero",
          noteZh: "清朗浅灰蓝画布居中呈现 Free your mind. 粗体黑标与暗蓝雪山数字金库插画，凸显隐私安全气质。",
          noteEn: "Airy #F8F9FC canvas centering bold Free your mind. typography over a dramatic dark-navy vault illustration.",
          bounds: {
            desktop: { topPct: 0, heightPct: 21.0 },
            mobile: { topPct: 0, heightPct: 15.0 }
          }
        },
        {
          index: "02",
          nameZh: "多端安全金库图文块",
          nameEn: "Encrypted Vault Features",
          layoutZh: "双栏图文交替",
          layoutEn: "Split Feature Duo",
          noteZh: "对称排布端到端加密能力、跨设备同步与富文本编辑器插画截图，保持干净细线分隔。",
          noteEn: "Alternating two-column modules pairing crisp product mockups with clear zero-knowledge security copy.",
          bounds: {
            desktop: { topPct: 21.0, heightPct: 20.0 },
            mobile: { topPct: 15.0, heightPct: 26.0 }
          }
        },
        {
          index: "03",
          nameZh: "深蓝锁钥加密主题屏",
          nameEn: "End-to-End Encryption Locks",
          layoutZh: "暗底插画横幅",
          layoutEn: "Dark Lock Banner",
          noteZh: "高反差深海蓝与青紫霓虹挂锁插画，视觉化传达 XChaCha20-Poly1305 零知识加密强度。",
          noteEn: "High-contrast deep-navy band illustrating XChaCha20 encryption locks before returning to calm white rows.",
          bounds: {
            desktop: { topPct: 41.0, heightPct: 21.5 },
            mobile: { topPct: 41.0, heightPct: 19.0 }
          }
        },
        {
          index: "04",
          nameZh: "全平台下载与百年指标",
          nameEn: "Downloads & Longevity Stats",
          layoutZh: "图标加指标行",
          layoutEn: "Download + Stats",
          noteZh: "清爽陈列桌面与移动端客户端下载按钮，紧接 100% 开源审计与 50 年持久承诺指标卡。",
          noteEn: "Platform download hub followed by bold #086DD6 blue KPI metrics highlighting 100% open source and longevity.",
          bounds: {
            desktop: { topPct: 62.5, heightPct: 21.5 },
            mobile: { topPct: 60.0, heightPct: 19.0 }
          }
        },
        {
          index: "05",
          nameZh: "媒体评价与简洁页脚",
          nameEn: "Press Proofs & Sitemap Footer",
          layoutZh: "浅底多列页脚",
          layoutEn: "Light Footer",
          noteZh: "汇总 Proton 家族背书与精简多列导航链接，以极淡 #CCD2DA 细线收束全页。",
          noteEn: "Clean sitemap footer structured by subtle #CCD2DA rules with Proton privacy ecosystem links.",
          bounds: {
            desktop: { topPct: 84.0, heightPct: 16.0 },
            mobile: { topPct: 79.0, heightPct: 21.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "订阅方案",
      titleEn: "Pricing",
      path: "/plans",
      url: "https://standardnotes.com/plans",
      desktopImg: "/catalog/standard-notes/pages/pricing-desktop.webp",
      mobileImg: "/catalog/standard-notes/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "三档个人与专业方案",
          nameEn: "Pricing Hero & 3 Plan Cards",
          layoutZh: "三列定价卡片",
          layoutEn: "3-Col Plan Cards",
          noteZh: "清晰对比 Free、Productivity 与 Professional 三档方案，克制蓝白框线突出主力年付定价。",
          noteEn: "Clean three-column comparison of Free, Productivity, and Professional tiers using calm blue borders.",
          bounds: {
            desktop: { topPct: 0, heightPct: 30.0 },
            mobile: { topPct: 0, heightPct: 30.0 }
          }
        },
        {
          index: "02",
          nameZh: "细粒度功能对比矩阵",
          nameEn: "Feature Comparison Table",
          layoutZh: "浅灰对比表格",
          layoutEn: "Spec Matrix Table",
          noteZh: "逐行勾选存储容量、两步验证、加密附件与编辑扩展能力，行距宽松易读。",
          noteEn: "Spacious table comparing storage limits, 2FA, encrypted attachments, and super-note editors.",
          bounds: {
            desktop: { topPct: 30.0, heightPct: 36.0 },
            mobile: { topPct: 30.0, heightPct: 26.0 }
          }
        },
        {
          index: "03",
          nameZh: "常见隐私计费问答",
          nameEn: "Billing & Security FAQ",
          layoutZh: "单栏折叠问答",
          layoutEn: "FAQ Accordion",
          noteZh: "集中解答离线备份、退款保障与 Proton 账号整合等核心疑问。",
          noteEn: "Clean accordion addressing offline exports, refund policies, and Proton ecosystem integration.",
          bounds: {
            desktop: { topPct: 66.0, heightPct: 22.0 },
            mobile: { topPct: 56.0, heightPct: 28.0 }
          }
        },
        {
          index: "04",
          nameZh: "方案页底部导航",
          nameEn: "Plans Sitemap Footer",
          layoutZh: "浅底多列页脚",
          layoutEn: "Light Footer",
          noteZh: "复用一致的浅色多列站点索引与法律声明栏。",
          noteEn: "Consistent light multi-column footer with clear documentation and legal links.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 84.0, heightPct: 16.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://standardnotes.com/features",
      desktopImg: "/catalog/standard-notes/pages/features-desktop.webp",
      mobileImg: "/catalog/standard-notes/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "无妥协安全首屏宣言",
          nameEn: "Security Hero Showcase",
          layoutZh: "双栏插画首屏",
          layoutEn: "Split Hero Band",
          noteZh: "强调 Security without compromise 核心主张，配清晰加密流程图与文档链接。",
          noteEn: "Crisp hero introducing zero-compromise encryption alongside clean diagrammatic visuals.",
          bounds: {
            desktop: { topPct: 0, heightPct: 18.0 },
            mobile: { topPct: 0, heightPct: 16.0 }
          }
        },
        {
          index: "02",
          nameZh: "零知识保护与安全机制",
          nameEn: "Zero-Knowledge Protection",
          layoutZh: "图文交替清单",
          layoutEn: "Alternating Specs",
          noteZh: "深入展示端到端密钥派生、双因子认证、应用锁与云端快照恢复能力。",
          noteEn: "Alternating feature panels covering end-to-end key derivation, 2FA, passcodes, and version history.",
          bounds: {
            desktop: { topPct: 18.0, heightPct: 30.0 },
            mobile: { topPct: 16.0, heightPct: 31.0 }
          }
        },
        {
          index: "03",
          nameZh: "多编辑器与全平台界面",
          nameEn: "Editors, Themes & Sync",
          layoutZh: "截图网格展示",
          layoutEn: "Mockup Feature Row",
          noteZh: "展示 Markdown、代码、表格及深色主题扩展界面的干净桌面与手机实拍。",
          noteEn: "Clean screenshots highlighting Markdown, code, spreadsheet editors, and cross-platform sync.",
          bounds: {
            desktop: { topPct: 48.0, heightPct: 28.0 },
            mobile: { topPct: 47.0, heightPct: 30.0 }
          }
        },
        {
          index: "04",
          nameZh: "开源审计背书与页脚",
          nameEn: "Open-Source Audits & Footer",
          layoutZh: "说明加页脚区",
          layoutEn: "Audits + Footer",
          noteZh: "收束于第三方安全审计报告链接与全站底部索引。",
          noteEn: "Closes with independent security audit disclosures and the standard multi-column footer.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 24.0 },
            mobile: { topPct: 77.0, heightPct: 23.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "standard-notes-sec-01",
      index: "01",
      nameZh: "雪山金库首屏主视觉",
      nameEn: "Encrypted Vault Hero",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/standard-notes/sections/01-main.webp",
      noteZh: "清朗浅底托起 48px 极粗标题与暗蓝数字金库山景插画，视觉聚焦明确。",
      noteEn: "Airy off-white hero framing 48px black display type above a dark-navy vault landscape."
    },
    {
      id: "standard-notes-sec-02",
      index: "02",
      nameZh: "端到端金库功能插画",
      nameEn: "Vault Feature Illustrations",
      selector: "<section>",
      bbox: "1440 × 840px (y: 840px)",
      img: "/catalog/standard-notes/sections/02-vault-features.webp",
      noteZh: "深邃穹顶建筑与桌面应用截图并置，层次鲜明地解释加密存储架构。",
      noteEn: "Illustrated architectural vault paired with crisp interface views demonstrating secure note sync."
    },
    {
      id: "standard-notes-sec-03",
      index: "03",
      nameZh: "密码锁钥加密展示带",
      nameEn: "Encryption Locks Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1680px)",
      img: "/catalog/standard-notes/sections/03-encryption-band.webp",
      noteZh: "深色密码锁视觉带以强烈明暗反差强化零知识隐私保护承诺。",
      noteEn: "High-contrast dark lock graphic band underscoring end-to-end cryptographic protection."
    }
  ],
  measuredColors: [
    {
      roleZh: "清朗浅灰蓝主画布",
      roleEn: "Cool Ice Off-White Canvas",
      cssVar: "--sn-canvas",
      hex: "#F8F9FC",
      share: "67.0%"
    },
    {
      roleZh: "深海午夜蓝插画底色",
      roleEn: "Midnight Vault Navy",
      cssVar: "--sn-navy",
      hex: "#081828",
      share: "9.2%"
    },
    {
      roleZh: "标准信任湛蓝主色",
      roleEn: "Standard Trust Blue",
      cssVar: "--sn-accent",
      hex: "#086DD6",
      share: "2.4%"
    },
    {
      roleZh: "深石板灰正文墨色",
      roleEn: "Slate Charcoal Ink",
      cssVar: "--sn-ink",
      hex: "#313944",
      share: "4.6%"
    },
    {
      roleZh: "纯白卡片与表格表面",
      roleEn: "Pure White Surface",
      cssVar: "--sn-surface",
      hex: "#FFFFFF",
      share: "12.9%"
    },
    {
      roleZh: "浅冷灰发丝描边线",
      roleEn: "Cool Hairline Border",
      cssVar: "--sn-border",
      hex: "#CCD2DA",
      share: "3.9%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Lato",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "900",
      lineHeight: "62.4px (1.30)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 48px; font-weight: 800; line-height: 1.3; color: #181818;'
    },
    {
      level: "Lead Subtitle",
      detectedFamily: "Lato",
      freeAlternative: "Inter",
      size: "18px",
      weight: "500",
      lineHeight: "27px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 18px; font-weight: 500; line-height: 1.5; color: #313944;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Lato",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "24px (1.60)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 15px; font-weight: 400; line-height: 1.6; color: #313944;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "信任蓝主行动按钮",
      targetEn: "Trust Blue Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · #FFFFFF ink",
      cssSnippet:
        "height: 44px; padding: 0 22px; border-radius: 6px; background: #086DD6; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "浅冷灰描边方案卡",
      targetEn: "Hairline Plan Card",
      radius: "8px",
      border: "1px solid #CCD2DA",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "padding: 28px; border-radius: 8px; background: #FFFFFF; border: 1px solid #CCD2DA; box-shadow: none;"
    },
    {
      targetZh: "圆角插画媒体框",
      targetEn: "Rounded Illustration Frame",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "overflow: hidden",
      cssSnippet: "border-radius: 12px; overflow: hidden; border: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "湛蓝主行动按钮",
      targetEn: "Primary Blue CTA",
      restBg: "#086DD6",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#0658AD",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".sn-btn { background: #086DD6; color: #FFFFFF; border-radius: 6px; transition: background-color 180ms ease; }\n.sn-btn:hover { background: #0658AD; }"
    },
    {
      targetZh: "次级描边方案按钮",
      targetEn: "Outlined Plan Button",
      restBg: "#FFFFFF",
      restBorder: "#086DD6",
      restColor: "#086DD6",
      hoverBg: "#EEF5FD",
      hoverBorder: "#0658AD",
      hoverColor: "#0658AD",
      transition: "all 180ms ease",
      cssSnippet:
        ".sn-btn-ghost { background: #FFFFFF; border: 1px solid #086DD6; color: #086DD6; }\n.sn-btn-ghost:hover { background: #EEF5FD; }"
    }
  ]
};
