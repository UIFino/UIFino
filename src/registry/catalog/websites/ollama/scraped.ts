import type { CatalogScrapedData } from "@/core/design-md";

export const ollamaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "960px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ollama.com/",
      desktopImg: "/catalog/ollama/pages/home-desktop.webp",
      mobileImg: "/catalog/ollama/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "80px 极简黑白顶栏与 181K GitHub 星标",
          nameEn: "80px Ultra-Minimal White Header & 181K GitHub Stars",
          layoutZh: "左单线羊驼简笔徽标 + 右 181K 星标 / Download / Models / Docs / Sign in",
          layoutEn: "Left Line-Art Llama Mark + Right 181K Stars & Minimal Links",
          noteZh: "80px 纯白无边框顶栏以极度克制的黑白细线与 181K GitHub 星标呈现开源社区传奇地位。",
          noteEn: "Borderless 80px pure white navbar displaying the iconic line-art llama mark and 181K GitHub stars.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.89 },
            mobile: { topPct: 0, heightPct: 7.2 }
          }
        },
        {
          index: "02",
          nameZh: "极简单屏纯白宣言、纯黑胶囊主钮与 9M+ / 1B+ / 200T+ 生态指标",
          nameEn: "Single-Screen Pure White Manifesto, Black Pill CTA & 9M+/1B+/200T+ Ecosystem Stats",
          layoutZh: "窄栏居中单屏 + 22px 系统体克制宣言 + 纯黑胶囊 Get started + 三列规模数字 + 灰阶巨头徽标 + 极简页脚",
          layoutEn: "Narrow Centered Column + 22px System Manifesto + Black Pill CTA + 3 Metric Columns + Grayscale Logos",
          noteZh: "彻底抛弃一切浮华营销装饰，在 100% 纯白 #FFFFFF 单屏窄栏内仅呈现两句说明、一个纯黑全圆角 Get started 按钮、9M+ / 1B+ / 200T+ 三枚冷静数字以及 NASA / IBM / Visa / Intel 等单色徽标。",
          noteEn: "Rejects all marketing fluff—presenting two concise sentences, a single pure black pill CTA, 9M+/1B+/200T+ stats, and monochrome enterprise marks in one pure #FFFFFF viewport.",
          bounds: {
            desktop: { topPct: 8.89, heightPct: 91.11 },
            mobile: { topPct: 7.2, heightPct: 92.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ollama-sec-01",
      index: "01",
      nameZh: "100% 纯白极简单屏宣言与纯黑胶囊按钮",
      nameEn: "100% Pure White Single-Screen Manifesto & Black Pill CTA",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/ollama/sections/hero.webp",
      noteZh: "#FFFFFF 绝对纯白画布上零图片、零渐变、零阴影，用极致窄栏留白与 22px 冷静文字建立顶尖开源基础设施自信。",
      noteEn: "Absolute #FFFFFF canvas with zero gradients, shadows, or hero illustrations—signaling quiet open-source authority."
    },
    {
      id: "ollama-sec-02",
      index: "02",
      nameZh: "三列冷静生态规模指标（9M+ / 1B+ / 200T+）",
      nameEn: "Three-Column Ecosystem Scale Metrics (9M+ / 1B+ / 200T+)",
      selector: "<section>",
      bbox: "1440 × 760px (y: 140px)",
      img: "/catalog/ollama/sections/features.webp",
      noteZh: "仅用字号与留白排布月活、下载与每日 Token 处理量，不加任何卡片框线或图标装饰。",
      noteEn: "Displays monthly users, total downloads, and daily tokens with pure typography and zero bounding boxes."
    },
    {
      id: "ollama-sec-03",
      index: "03",
      nameZh: "双行极简灰度企业采用墙",
      nameEn: "Two-Row Minimal Monochrome Enterprise Adoption Strip",
      selector: "<section>",
      bbox: "1440 × 760px (y: 140px)",
      img: "/catalog/ollama/sections/showcase.webp",
      noteZh: "统一灰度低对比排列 Meta、Microsoft、Intel、NASA、IBM、Visa 等采用机构徽标。",
      noteEn: "Displays muted grayscale marks for Meta, Microsoft, Intel, NASA, IBM, and Visa in disciplined alignment."
    },
    {
      id: "ollama-sec-04",
      index: "04",
      nameZh: "单行极简纯白底部页脚",
      nameEn: "Single-Line Ultra-Minimal White Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 240px)",
      img: "/catalog/ollama/sections/footer.webp",
      noteZh: "底部仅一行极轻灰小字收束 Blog、Docs、GitHub、Discord、Privacy 与 Terms。",
      noteEn: "Closes with a whisper-quiet single row indexing Blog, Docs, GitHub, Discord, Privacy, and Terms."
    }
  ],
  measuredColors: [
    { roleZh: "绝对纯净白主画布", roleEn: "Absolute Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "91.5%" },
    { roleZh: "纯黑按钮与徽标墨色", roleEn: "Pure Black Pill & Mark Ink", cssVar: "--brand-accent", hex: "#000000", share: "3.2%" },
    { roleZh: "深炭黑克制标题色", roleEn: "Charcoal Headline Ink", cssVar: "--brand-ink", hex: "#171717", share: "2.1%" },
    { roleZh: "中灰辅助说明文字", roleEn: "Muted Neutral Body Ink", cssVar: "--brand-muted", hex: "#737373", share: "1.4%" },
    { roleZh: "淡灰企业徽标与页脚色", roleEn: "Soft Gray Logo & Footer Ink", cssVar: "--brand-subtle", hex: "#A3A3A3", share: "0.8%" },
    { roleZh: "极浅灰悬停表面色", roleEn: "Whisper Gray Hover Surface", cssVar: "--brand-surface", hex: "#FAFAFA", share: "0.5%" },
    { roleZh: "极细浅灰分隔框色", roleEn: "Hairline Light Border", cssVar: "--brand-border", hex: "#E5E5E5", share: "0.3%" },
    { roleZh: "深灰按钮悬停反色", roleEn: "Charcoal Hover Accent", cssVar: "--brand-hover", hex: "#262626", share: "0.2%" }
  ],
  measuredTypography: [
    {
      level: "H1 Statement",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "22px",
      weight: "500",
      lineHeight: "30px (1.36)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Inter\", -apple-system, BlinkMacSystemFont, sans-serif; font-size: 22px; font-weight: 500; line-height: 1.36; letter-spacing: -0.015em; color: #171717;"
    },
    {
      level: "Scale Metric",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "24px",
      weight: "500",
      lineHeight: "30px (1.25)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 24px; font-weight: 500; color: #171717;"
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", -apple-system, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525252;"
    },
    {
      level: "CLI & Model Tags",
      detectedFamily: "SF Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; color: #171717;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角极简胶囊主按钮（Get started）",
      targetEn: "Pure Black Full-Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "background: #000000 · color: #FFFFFF · single unmistakable focal point",
      cssSnippet: "padding: 8px 18px; border-radius: 9999px; background: #000000; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "无边框窄栏居中排布容器",
      targetEn: "Borderless Narrow Centered Reading Column",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "max-width: 540px · over 90% pure white breathing space",
      cssSnippet: "max-width: 540px; margin: 0 auto; background: #FFFFFF;"
    },
    {
      targetZh: "无框三列数字度量行",
      targetEn: "Frameless Three-Column Metric Row",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "zero card chrome, pure typographic alignment",
      cssSnippet: "display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑极简胶囊主按钮",
      targetEn: "Pure Black Minimal Pill CTA",
      restBg: "#000000",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ol-btn-primary { background: #000000; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.ol-btn-primary:hover { background: #262626; }"
    },
    {
      targetZh: "顶栏极简文字导航链接",
      targetEn: "Minimal Text Header Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#525252",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "120ms ease",
      cssSnippet: ".ol-nav-link { color: #525252; transition: color 120ms ease; }\n.ol-nav-link:hover { color: #000000; }"
    }
  ]
};
