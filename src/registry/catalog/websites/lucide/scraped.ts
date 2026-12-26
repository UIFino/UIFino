import type { CatalogScrapedData } from "@/core/design-md";

export const lucideScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1364px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://lucide.dev/",
      desktopImg: "/catalog/lucide/pages/home-desktop.webp",
      mobileImg: "/catalog/lucide/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "紧凑导航顶栏",
          nameEn: "Compact Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面与移动均高 64px，左侧 Lucide 徽标，右侧集成 Ctrl+K 搜索、图标入口与社交链接。",
          noteEn: "64px top bar integrating the Lucide mark, Ctrl+K search trigger, doc links, and social icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.17 },
            mobile: { topPct: 0, heightPct: 1.4 }
          }
        },
        {
          index: "02",
          nameZh: "双栏主视觉区",
          nameEn: "Split Hero Band",
          layoutZh: "双栏图文带",
          layoutEn: "Split Hero",
          noteZh: "左列大标题与珊瑚红胶囊按钮，右列为标志性双环几何线条图形与快捷搜索框。",
          noteEn: "Left-aligned headline and coral pill CTAs paired with the oversized interlocking line-art ring and search bar.",
          bounds: {
            desktop: { topPct: 2.17, heightPct: 17.83 },
            mobile: { topPct: 1.4, heightPct: 15.6 }
          }
        },
        {
          index: "03",
          nameZh: "六项特性网格",
          nameEn: "Feature Card Grid",
          layoutZh: "六卡网格",
          layoutEn: "3x2 Card Grid",
          noteZh: "轻量化、一致性、可定制、多包支持、按需摇树与活跃社区六张冷灰平卡。",
          noteEn: "Six #F6F6F7 flat cards covering scalability, consistency, customization, packages, tree-shaking, and community.",
          bounds: {
            desktop: { topPct: 20.0, heightPct: 14.0 },
            mobile: { topPct: 17.0, heightPct: 27.0 }
          }
        },
        {
          index: "04",
          nameZh: "生态框架图标带",
          nameEn: "Framework Icons Row",
          layoutZh: "居中徽标带",
          layoutEn: "Framework Row",
          noteZh: "横向陈列 React、Vue、Svelte、Angular 等主流前端框架生态支持标识。",
          noteEn: "Horizontal showcase of officially supported framework packages including React, Vue, Svelte, and Angular.",
          bounds: {
            desktop: { topPct: 34.0, heightPct: 8.0 },
            mobile: { topPct: 44.0, heightPct: 5.5 }
          }
        },
        {
          index: "05",
          nameZh: "实时描边调试器",
          nameEn: "Live Icon Styler",
          layoutZh: "交互演示区",
          layoutEn: "Live Styler",
          noteZh: "左侧颜色、线宽与尺寸滑块联动右侧等距图标矩阵，直观展现矢量定制能力。",
          noteEn: "Interactive color, stroke-width, and size sliders wired directly to a responsive icon matrix preview.",
          bounds: {
            desktop: { topPct: 42.0, heightPct: 14.0 },
            mobile: { topPct: 49.5, heightPct: 13.0 }
          }
        },
        {
          index: "06",
          nameZh: "核心团队介绍",
          nameEn: "Meet The Team",
          layoutZh: "3 等列人像",
          layoutEn: "3-Col Team",
          noteZh: "三张等宽冷灰圆角卡片展示核心维护者头像、职责简介与赞助/社交入口。",
          noteEn: "Three balanced #F6F6F7 cards profiling core maintainers with circular avatars and sponsor links.",
          bounds: {
            desktop: { topPct: 56.0, heightPct: 18.0 },
            mobile: { topPct: 62.5, heightPct: 22.0 }
          }
        },
        {
          index: "07",
          nameZh: "开源赞助与部署",
          nameEn: "Sponsor & Hosting",
          layoutZh: "居中赞助带",
          layoutEn: "Sponsor Band",
          noteZh: "Open Collective 徽标搭配珊瑚红赞助按钮及底部的 Vercel 托管标识。",
          noteEn: "Centered Open Collective wordmark, coral sponsor pill CTA, and Powered by Vercel badge.",
          bounds: {
            desktop: { topPct: 74.0, heightPct: 22.17 },
            mobile: { topPct: 84.5, heightPct: 8.99 }
          }
        },
        {
          index: "08",
          nameZh: "极简许可页脚",
          nameEn: "Minimal License Footer",
          layoutZh: "双栏单行尾",
          layoutEn: "Minimal Footer",
          noteZh: "底部细线分隔，精简列出 ISC 开源协议、版权年份与核心文档/社区链接。",
          noteEn: "Hairline-separated footer listing ISC license notice, copyright, and compact utility links.",
          bounds: {
            desktop: { topPct: 96.17, heightPct: 3.83 },
            mobile: { topPct: 93.49, heightPct: 6.51 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lucide-sec-01",
      index: "01",
      nameZh: "紧凑导航顶栏",
      nameEn: "Compact Top Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/lucide/sections/01-header.webp",
      noteZh: "高 64px，精简导航与全局快捷键搜索融于一体。",
      noteEn: "64px VitePress masthead pairing crisp brand mark with Ctrl+K search and concise links."
    },
    {
      id: "lucide-sec-02",
      index: "02",
      nameZh: "首屏与特性卡片",
      nameEn: "Hero & Feature Cards",
      selector: "<article>",
      bbox: "1440 × 729px (y: 64px)",
      img: "/catalog/lucide/sections/02-article.webp",
      noteZh: "左字右图首屏搭配 1px 描边搜索栏与首排三列冷灰特性卡。",
      noteEn: "Split hero band featuring oversized geometric ring art, search input, and first row of feature cards."
    },
    {
      id: "lucide-sec-03",
      index: "03",
      nameZh: "框架生态与调试器",
      nameEn: "Ecosystem & Live Styler",
      selector: "<article>",
      bbox: "1440 × 840px (y: 793px)",
      img: "/catalog/lucide/sections/03-article.webp",
      noteZh: "横向框架支持徽标带下方紧接实时描边与尺寸滑块演示区。",
      noteEn: "Multi-framework support row flowing directly into the live interactive icon styling playground."
    },
    {
      id: "lucide-sec-04",
      index: "04",
      nameZh: "极简许可页脚",
      nameEn: "Minimal License Footer",
      selector: "<footer>",
      bbox: "1440 × 113px (y: 2836px)",
      img: "/catalog/lucide/sections/04-footer.webp",
      noteZh: "细线分隔的单行双栏页脚，保持克制的开源工具文档气质。",
      noteEn: "Clean hairline-separated footer maintaining quiet open-source documentation restraint."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主画布",
      roleEn: "Primary Canvas",
      cssVar: "--vp-c-bg",
      hex: "#FFFFFF",
      share: "70.6%"
    },
    {
      roleZh: "冷灰卡片底",
      roleEn: "Feature Surface",
      cssVar: "--vp-c-bg-soft",
      hex: "#F6F6F7",
      share: "29.0%"
    },
    {
      roleZh: "次级控件底",
      roleEn: "Elevated Control",
      cssVar: "--vp-c-default-soft",
      hex: "#EBEBEF",
      share: "0.5%"
    },
    {
      roleZh: "珊瑚红强调",
      roleEn: "Brand Coral Accent",
      cssVar: "--vp-c-brand-1",
      hex: "#F56565",
      share: "0.5%"
    },
    {
      roleZh: "主文字炭灰",
      roleEn: "Primary Ink",
      cssVar: "--vp-c-text-1",
      hex: "#3C3C43",
      share: "text"
    },
    {
      roleZh: "细线边框灰",
      roleEn: "Hairline Border",
      cssVar: "--vp-c-divider",
      hex: "#E2E2E3",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "56px",
      tracking: "-0.02em",
      cssSnippet: "font: 700 48px/56px 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "32px",
      tracking: "-0.015em",
      cssSnippet: "font: 600 24px/32px 'Inter', sans-serif; letter-spacing: -0.015em;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "600",
      lineHeight: "24px",
      tracking: "0em",
      cssSnippet: "font: 600 16px/24px 'Inter', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "22px",
      tracking: "0em",
      cssSnippet: "font: 400 14px/22px 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px",
      tracking: "0em",
      cssSnippet: "font: 500 12px/18px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部导航栏",
      targetEn: "Top Navbar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 64px",
      cssSnippet: "height: 64px; background: rgba(255, 255, 255, 0.85);"
    },
    {
      targetZh: "胶囊操作按钮",
      targetEn: "Pill Action Button",
      radius: "9999px",
      border: "1px solid #E2E2E3",
      shadow: "none",
      extra: "height: 38px; padding: 0 20px",
      cssSnippet: "height: 38px; padding: 0 20px; border-radius: 9999px; border: 1px solid #E2E2E3;"
    },
    {
      targetZh: "特性与团队卡片",
      targetEn: "Feature & Team Card",
      radius: "12px",
      border: "1px solid #E2E2E3",
      shadow: "none",
      extra: "background: #F6F6F7",
      cssSnippet: "background: #F6F6F7; border: 1px solid #E2E2E3; border-radius: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "赞助胶囊按钮",
      targetEn: "Sponsor Pill Button",
      restBg: "#F6F6F7",
      restBorder: "1px solid #E2E2E3",
      restColor: "#3C3C43",
      hoverBg: "#EBEBEF",
      hoverBorder: "1px solid #C2C2C4",
      hoverColor: "#3C3C43",
      transition: "border-color 0.25s, color 0.25s",
      cssSnippet: ".vp-button:hover { border-color: #C2C2C4; background: #EBEBEF; }"
    },
    {
      targetZh: "顶栏导航链接",
      targetEn: "Navbar Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#3C3C43",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#F56565",
      transition: "color 0.25s",
      cssSnippet: ".nav-link:hover { color: #F56565; }"
    }
  ]
};
