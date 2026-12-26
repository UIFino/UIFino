import type { CatalogScrapedData } from "@/core/design-md";

export const opentofuScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://opentofu.org/",
      desktopImg: "/catalog/opentofu/pages/home-desktop.webp",
      mobileImg: "/catalog/opentofu/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深蓝首屏与代码演示",
          nameEn: "Navy Hero & HCL Demo",
          layoutZh: "左文右码区",
          layoutEn: "Hero + Code",
          noteZh: "深海军蓝 #0C192B 画布衬托 OpenTofu 黄白立方标、60px DM Sans 宽字距标题、直角黄按钮与右侧 HCL 代码块。",
          noteEn: "Deep #0C192B navy hero pairing the yellow/white OpenTofu cube mark, wide-tracked DM Sans title, sharp #FFDA18 CTA, and HCL snippet.",
          bounds: {
            desktop: { topPct: 0, heightPct: 16 },
            mobile: { topPct: 0, heightPct: 14 }
          }
        },
        {
          index: "02",
          nameZh: "独有特性网格卡片",
          nameEn: "Unique Features Grid",
          layoutZh: "双栏交替流",
          layoutEn: "Feature Grid",
          noteZh: "炭灰与深蓝卡片展示状态加密、Provider 迭代、早期变量求值等开源基础设施即代码特性。",
          noteEn: "Slate-and-navy panels highlighting state encryption, provider iteration, and early variable evaluation.",
          bounds: {
            desktop: { topPct: 16, heightPct: 38 },
            mobile: { topPct: 14, heightPct: 35 }
          }
        },
        {
          index: "03",
          nameZh: "社区加入与常见问答",
          nameEn: "Community & FAQ List",
          layoutZh: "引导加问答",
          layoutEn: "CTA + FAQ",
          noteZh: "展示开源社区贡献指引与发丝细线分隔的常见问题折叠面板。",
          noteEn: "Highlights open-source community channels above a crisp hairline-ruled FAQ accordion.",
          bounds: {
            desktop: { topPct: 54, heightPct: 28 },
            mobile: { topPct: 49, heightPct: 31 }
          }
        },
        {
          index: "04",
          nameZh: "赞助支持与品牌页脚",
          nameEn: "Supporters & Footer",
          layoutZh: "徽标加页脚",
          layoutEn: "Logos + Footer",
          noteZh: "整齐陈列白金赞助商标识（Gruntwork、env0、Spacelift 等）并收束至简洁页脚。",
          noteEn: "Platinum supporter logo grid (Gruntwork, env0, Spacelift) anchored above a minimal dark footer.",
          bounds: {
            desktop: { topPct: 82, heightPct: 18 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://opentofu.org/docs/",
      desktopImg: "/catalog/opentofu/pages/docs-desktop.webp",
      mobileImg: "/catalog/opentofu/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深蓝三栏文档主体",
          nameEn: "Dark Docs Introduction",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "暗黑技术文档架构呈现版本选择（1.13.x）、快速开始、语言规范与内部原理导览。",
          noteEn: "Dark three-column documentation view indexing versioned quickstarts, language specs, CLI usage, and internals.",
          bounds: {
            desktop: { topPct: 0, heightPct: 81.72 },
            mobile: { topPct: 0, heightPct: 72.75 }
          }
        },
        {
          index: "02",
          nameZh: "深蓝文档页脚",
          nameEn: "Docs Footer",
          layoutZh: "居中轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "简洁展示 OpenTofu 标识、社区链接与 Linux 基金会归属。",
          noteEn: "Clean dark footer with the OpenTofu emblem, social links, and Linux Foundation attribution.",
          bounds: {
            desktop: { topPct: 81.72, heightPct: 18.28 },
            mobile: { topPct: 72.75, heightPct: 27.25 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "opentofu-sec-01",
      index: "01",
      nameZh: "深海军蓝首屏主视觉",
      nameEn: "Deep Navy Hero Banner",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/opentofu/sections/01-hero.webp",
      noteZh: "锐利 0px 直角明黄按钮 #FFDA18 在深海军蓝底色上形成极强行动锚点。",
      noteEn: "Sharp 0px electric-yellow #FFDA18 primary button standing out vividly against deep #0C192B navy."
    },
    {
      id: "opentofu-sec-02",
      index: "02",
      nameZh: "HCL 代码与特性展示",
      nameEn: "HCL & Core Capabilities",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1000px)",
      img: "/catalog/opentofu/sections/02-code.webp",
      noteZh: "在 #282B31 深灰表面内嵌入带语法高亮的 S3 Bucket 资源声明代码。",
      noteEn: "Syntax-highlighted S3 bucket HCL declaration resting cleanly inside #282B31 slate frames."
    },
    {
      id: "opentofu-sec-03",
      index: "03",
      nameZh: "独有特性对比卡片",
      nameEn: "Unique Feature Panels",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2300px)",
      img: "/catalog/opentofu/sections/03-features.webp",
      noteZh: "1px 深蓝半透明细边框整齐划分开源 IaC 差异化功能。",
      noteEn: "Crisp hairline indigo borders framing OpenTofu-exclusive infrastructure capabilities."
    },
    {
      id: "opentofu-sec-04",
      index: "04",
      nameZh: "生态支持与常见问答",
      nameEn: "Ecosystem & FAQ Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3900px)",
      img: "/catalog/opentofu/sections/04-ecosystem.webp",
      noteZh: "平衡呈现社区参与入口与高频技术疑问列表。",
      noteEn: "Balances open-source community links with a well-spaced FAQ section."
    },
    {
      id: "opentofu-sec-05",
      index: "05",
      nameZh: "白金赞助商与深蓝页脚",
      nameEn: "Supporters & Navy Footer",
      selector: "<footer>",
      bbox: "1440 × 600px (y: 5529px)",
      img: "/catalog/opentofu/sections/05-footer.webp",
      noteZh: "清晰陈列支持企业徽标并在深海蓝底上极简收束。",
      noteEn: "Spotlights corporate sponsors above a streamlined dark-navy closing footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "深石板灰主要表面",
      roleEn: "Dark Slate Surface",
      cssVar: "--bg-surface",
      hex: "#282B31",
      share: "65.5%"
    },
    {
      roleZh: "次级深灰卡片容器",
      roleEn: "Elevated Charcoal",
      cssVar: "--bg-elevated",
      hex: "#353A41",
      share: "18.1%"
    },
    {
      roleZh: "深海军蓝全局主底",
      roleEn: "Deep Navy Canvas",
      cssVar: "--bg-canvas",
      hex: "#0C192B",
      share: "12.1%"
    },
    {
      roleZh: "标志性明黄主行动色",
      roleEn: "OpenTofu Brand Yellow",
      cssVar: "--color-accent",
      hex: "#FFDA18",
      share: "1.9%"
    },
    {
      roleZh: "亮白主要标题字色",
      roleEn: "Primary Crisp White",
      cssVar: "--text-primary",
      hex: "#F9F9F9",
      share: "8%"
    },
    {
      roleZh: "钢灰次级正文说明",
      roleEn: "Muted Slate Ink",
      cssVar: "--text-muted",
      hex: "#ABB2BF",
      share: "5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "60px",
      weight: "700",
      lineHeight: "75px",
      tracking: "3px",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 60px; font-weight: 700; letter-spacing: 3px; line-height: 1.25;"
    },
    {
      level: "H2 Section",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "48px",
      weight: "700",
      lineHeight: "48px",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 48px; font-weight: 700; line-height: 1;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "20px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "System Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 14px; font-weight: 400; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "锐利直角明黄主按钮",
      targetEn: "Square Yellow Primary CTA",
      radius: "0px",
      border: "1px solid #FFDA18",
      shadow: "none",
      cssSnippet: "height: 48px; padding: 0 24px; border-radius: 0px; background: #FFDA18; color: #1B1D20;"
    },
    {
      targetZh: "深灰特性说明卡片",
      targetEn: "Dark Slate Feature Card",
      radius: "4px",
      border: "1px solid #353A41",
      shadow: "none",
      cssSnippet: "border-radius: 4px; background: #282B31; border: 1px solid #353A41;"
    },
    {
      targetZh: "HCL 资源配置代码块",
      targetEn: "HCL Code Container",
      radius: "4px",
      border: "1px solid #1E40AF",
      shadow: "none",
      cssSnippet: "border-radius: 4px; background: #14253D; border: 1px solid rgba(30, 64, 175, 0.5);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "直角明黄主要按钮",
      targetEn: "Primary Yellow Button",
      restBg: "#FFDA18",
      restBorder: "1px solid #FFDA18",
      restColor: "#1B1D20",
      hoverBg: "#FFE659",
      hoverBorder: "1px solid #FFE659",
      hoverColor: "#0C192B",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #FFDA18; color: #1B1D20; } .cta:hover { background: #FFE659; }"
    },
    {
      targetZh: "深蓝文档链接轮廓按钮",
      targetEn: "Outline Dark Docs CTA",
      restBg: "transparent",
      restBorder: "1px solid #353A41",
      restColor: "#F9F9F9",
      hoverBg: "#282B31",
      hoverBorder: "1px solid #FFDA18",
      hoverColor: "#FFDA18",
      transition: "all 150ms ease",
      cssSnippet: ".btn-outline:hover { border-color: #FFDA18; color: #FFDA18; }"
    }
  ]
};
