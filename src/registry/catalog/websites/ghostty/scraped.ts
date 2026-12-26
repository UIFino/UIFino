import type { CatalogScrapedData } from "@/core/design-md";

export const ghosttyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1300px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ghostty.org/",
      desktopImg: "/catalog/ghostty/pages/home-desktop.webp",
      mobileImg: "/catalog/ghostty/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "终端 ASCII 首屏画布",
          nameEn: "ASCII Ghost Hero Canvas",
          layoutZh: "居中单屏框",
          layoutEn: "Centered Term",
          noteZh: "全屏沉浸于 #0F0F11 极黑画布，中央以字符矩阵实时渲染标志性 Ghostty 像素幽灵及 Download / Docs 双按钮。",
          noteEn: "Full-viewport #0F0F11 matte terminal canvas centering an animated ASCII ghost illustration above crisp Download and Docs triggers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 72 },
            mobile: { topPct: 0, heightPct: 67.65 }
          }
        },
        {
          index: "02",
          nameZh: "底部留白与行动区",
          nameEn: "Action & Breathing Space",
          layoutZh: "单栏居中区",
          layoutEn: "Stacked CTA",
          noteZh: "下方留出宽裕哑光深色呼吸空间，移动端将下载与文档按钮纵向叠排。",
          noteEn: "Generous matte-dark negative space below the terminal frame; mobile stacks Download and Documentation buttons vertically.",
          bounds: {
            desktop: { topPct: 72, heightPct: 28 },
            mobile: { topPct: 67.65, heightPct: 32.35 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://ghostty.org/docs",
      desktopImg: "/catalog/ghostty/pages/docs-desktop.webp",
      mobileImg: "/catalog/ghostty/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑三栏文档主体",
          nameEn: "Dark Docs Content",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "深炭 #0F0F11 底色上展开 Ghostty Docs、安装方式、快捷键、配色主题与 VT 终端 API 卡片索引。",
          noteEn: "Structured #0F0F11 documentation shell listing Get Started, Keybindings, Color Themes, Configuration, and Terminal API cards.",
          bounds: {
            desktop: { topPct: 0, heightPct: 93.2 },
            mobile: { topPct: 0, heightPct: 89.06 }
          }
        },
        {
          index: "02",
          nameZh: "极简文档页脚",
          nameEn: "Minimal Docs Footer",
          layoutZh: "单行轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "收敛为单行 Docs / Discord / GitHub 社区链接与年份版权。",
          noteEn: "Sparse single-row footer linking Docs, Discord, GitHub, and copyright attribution.",
          bounds: {
            desktop: { topPct: 93.2, heightPct: 6.8 },
            mobile: { topPct: 89.06, heightPct: 10.94 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ghostty-sec-01",
      index: "01",
      nameZh: "字符幽灵全屏终端",
      nameEn: "ASCII Ghost Terminal",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ghostty/sections/01-section.webp",
      noteZh: "在纯粹的 #0F0F11 黑底上以等宽字符绘出蓝光幽灵，极致克制的终端极客气质。",
      noteEn: "Pure #0F0F11 void framing a glowing blue-accented ASCII ghost portrait — radical developer minimalism."
    },
    {
      id: "ghostty-sec-02",
      index: "02",
      nameZh: "文档中心与快速开始",
      nameEn: "Docs Hub & Quickstart",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ghostty/sections/02-docs.webp",
      noteZh: "延续深炭黑纸感，用 1px #4C4C50 细线边界组织安装指南与核心入口。",
      noteEn: "Consistent matte-dark canvas using crisp 1px #4C4C50 borders to organize installation and doc guides."
    },
    {
      id: "ghostty-sec-03",
      index: "03",
      nameZh: "特性索引与简洁页脚",
      nameEn: "Docs Cards & Footer",
      selector: "<footer>",
      bbox: "1440 × 439px (y: 840px)",
      img: "/catalog/ghostty/sections/03-features.webp",
      noteZh: "双列展示 Keybindings、Color Theme、Configuration 与 Terminal API 导航卡片。",
      noteEn: "Balanced two-column grid indexing Keybindings, Color Theme, Configuration, and Terminal API above a sparse footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "哑光炭黑终端主画布",
      roleEn: "Matte Terminal Canvas",
      cssVar: "--bg-canvas",
      hex: "#0F0F11",
      share: "100%"
    },
    {
      roleZh: "纯白高对比标题与字符",
      roleEn: "Crisp Terminal White",
      cssVar: "--text-primary",
      hex: "#FFFFFF",
      share: "5%"
    },
    {
      roleZh: "柔银正文阅读灰",
      roleEn: "Silver Body Copy",
      cssVar: "--text-body",
      hex: "#C3C3C4",
      share: "8%"
    },
    {
      roleZh: "次级说明金属灰",
      roleEn: "Muted Meta Gray",
      cssVar: "--text-muted",
      hex: "#828286",
      share: "3%"
    },
    {
      roleZh: "终端窗口发丝边框灰",
      roleEn: "Panel Hairline Border",
      cssVar: "--border-default",
      hex: "#4C4C50",
      share: "2%"
    },
    {
      roleZh: "钴蓝焦点高亮边框",
      roleEn: "Ghostty Cobalt Focus",
      cssVar: "--color-accent",
      hex: "#3551F3",
      share: "1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Pretendard Std",
      freeAlternative: "Inter",
      size: "36px",
      weight: "600",
      lineHeight: "43.2px",
      tracking: "-0.5px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 36px; font-weight: 600; letter-spacing: -0.5px;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Pretendard Std",
      freeAlternative: "Inter",
      size: "14px",
      weight: "300",
      lineHeight: "19.6px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.4;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Pretendard Std",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "20px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 14px; line-height: 1.25;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "终端主窗口容器",
      targetEn: "Terminal Window Frame",
      radius: "8px",
      border: "1px solid #4C4C50",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #0F0F11; border: 1px solid #4C4C50;"
    },
    {
      targetZh: "文档索引细边卡片",
      targetEn: "Docs Index Card",
      radius: "6px",
      border: "1px solid #4C4C50",
      shadow: "none",
      cssSnippet: "border-radius: 6px; border: 1px solid #4C4C50; padding: 16px;"
    },
    {
      targetZh: "钴蓝聚焦轮廓按钮",
      targetEn: "Focus Outline Button",
      radius: "4px",
      border: "1px solid #3551F3",
      shadow: "none",
      cssSnippet: "border-radius: 4px; border: 1px solid #3551F3; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "细边线框下载按钮",
      targetEn: "Download Ghost Button",
      restBg: "transparent",
      restBorder: "1px solid #4C4C50",
      restColor: "#F0F0F4",
      hoverBg: "#1E1E22",
      hoverBorder: "1px solid #3551F3",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".btn:hover { background: #1E1E22; border-color: #3551F3; color: #FFFFFF; }"
    },
    {
      targetZh: "文档卡片导航项",
      targetEn: "Docs Feature Tile",
      restBg: "#0F0F11",
      restBorder: "1px solid #4C4C50",
      restColor: "#C3C3C4",
      hoverBg: "#16161A",
      hoverBorder: "1px solid #828286",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".tile:hover { background: #16161A; border-color: #828286; color: #FFFFFF; }"
    }
  ]
};
