import type { CatalogScrapedData } from "@/core/design-md";

export const astralShScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://astral.sh/",
      desktopImg: "/catalog/astral-sh/pages/home-desktop.webp",
      mobileImg: "/catalog/astral-sh/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "酸橙像素块首屏与导航",
          nameEn: "Acid-Block Hero",
          layoutZh: "几何撞色首",
          layoutEn: "Pixel Hero",
          noteZh: "暖灰纸白 #F4F4F1 画布叠加 #D7FF64 酸橙直角像素块，居中展示深梅紫 #261230 大标题与 ASTRAL 块状字标。",
          noteEn: "Warm #F4F4F1 canvas layered with sharp #D7FF64 chartreuse pixel blocks, deep plum #261230 display type, and the blocky ASTRAL wordmark.",
          bounds: {
            desktop: { topPct: 0, heightPct: 15.4 },
            mobile: { topPct: 0, heightPct: 1.93 }
          }
        },
        {
          index: "02",
          nameZh: "光速基准与深梅紫终端",
          nameEn: "Benchmark Bar Card",
          layoutZh: "深紫基准带",
          layoutEn: "Benchmark Band",
          noteZh: "苔绿 #78876E 过渡带托起深梅紫 #261230 卡片与 #D7FF64 等宽耗时条形图（0.16s），直击性能卖点。",
          noteEn: "Sage-olive #78876E backdrop framing a deep plum #261230 card with crisp #D7FF64 Roboto Mono timing bars (0.16s).",
          bounds: {
            desktop: { topPct: 15.4, heightPct: 22.97 },
            mobile: { topPct: 1.93, heightPct: 35.66 }
          }
        },
        {
          index: "03",
          nameZh: "开源社区口碑引述区块",
          nameEn: "Open-Source Quotes",
          layoutZh: "双栏口碑带",
          layoutEn: "Quote Grid",
          noteZh: "回到 #F4F4F1 亮底展示真实开发者背书卡片与细线分隔排版。",
          noteEn: "Returns to #F4F4F1 light ground for understated developer testimonials separated by clean hairlines.",
          bounds: {
            desktop: { topPct: 38.37, heightPct: 15.54 },
            mobile: { topPct: 37.59, heightPct: 11.61 }
          }
        },
        {
          index: "04",
          nameZh: "深梅紫开源宣言全幅带",
          nameEn: "Built in the Open",
          layoutZh: "深紫宣言带",
          layoutEn: "Dark Manifesto",
          noteZh: "纯正 #261230 深梅紫全幅背景配像素块与等宽光标符号，传递克制的开源工程信念。",
          noteEn: "Full-bleed #261230 plum manifesto punctuated by pixel accents and a monospace cursor bar.",
          bounds: {
            desktop: { topPct: 53.91, heightPct: 16.98 },
            mobile: { topPct: 49.2, heightPct: 11.14 }
          }
        },
        {
          index: "05",
          nameZh: "生态公告与深紫工具页脚",
          nameEn: "News & Tool Footer",
          layoutZh: "卡片收尾脚",
          layoutEn: "News & Footer",
          noteZh: "并排呈现加入 OpenAI 公告与 ty 1.0 发布卡片，底部收拢于 #261230 深梅紫页脚与 RUFF/UV/TY 彩标。",
          noteEn: "Pairs the OpenAI news and ty 1.0 announcement cards above a compact #261230 footer displaying RUFF, UV, and TY badges.",
          bounds: {
            desktop: { topPct: 70.89, heightPct: 29.11 },
            mobile: { topPct: 60.34, heightPct: 39.66 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hero",
      index: "01",
      nameZh: "酸橙像素块首屏",
      nameEn: "Acid-Block Hero",
      selector: "<header>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/astral-sh/sections/01-header.webp",
      noteZh: "暖白 #F4F4F1 画布铺设 #D7FF64 酸橙几何阶梯块，托起 100px 深梅紫工业标题。",
      noteEn: "Warm #F4F4F1 ground dressed with #D7FF64 stepped blocks framing the 100px deep plum headline."
    },
    {
      id: "benchmark",
      index: "02",
      nameZh: "苔绿深紫性能基准图",
      nameEn: "Speed Benchmark Chart",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1130px)",
      img: "/catalog/astral-sh/sections/02-section.webp",
      noteZh: "苔绿过渡背景内嵌深梅紫性能对比卡片，用酸橙条形图突出 Ruff 极速优势。",
      noteEn: "Sage-olive section nesting a plum benchmark panel with chartreuse bars highlighting Ruff speed."
    },
    {
      id: "testimonials",
      index: "03",
      nameZh: "开发者真实背书引述",
      nameEn: "Developer Testimonials",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2816px)",
      img: "/catalog/astral-sh/sections/03-section.webp",
      noteZh: "干净利落的亮底引述带，展现开源生态重度用户的真实反馈。",
      noteEn: "Clean light testimonial band spotlighting real feedback from open-source Python maintainers."
    },
    {
      id: "manifesto",
      index: "04",
      nameZh: "深梅紫开源构建宣言",
      nameEn: "Open-Source Manifesto",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3957px)",
      img: "/catalog/astral-sh/sections/04-section.webp",
      noteZh: "整屏深梅紫 #261230 留白配合 built in the open| 标题与微量像素方块。",
      noteEn: "Full-width #261230 plum statement featuring built in the open| typography and minimal pixel dots."
    },
    {
      id: "announcements",
      index: "05",
      nameZh: "品牌公告与 ty 1.0 卡",
      nameEn: "News & ty 1.0 Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5203px)",
      img: "/catalog/astral-sh/sections/05-section.webp",
      noteZh: "双卡联动呈现 ASTRAL 品牌字标公告与 ty 类型检查器 1.0 视觉封面。",
      noteEn: "Split feature cards highlighting the ASTRAL announcement and the ty 1.0 type-checker release."
    },
    {
      id: "footer",
      index: "06",
      nameZh: "深梅紫转化带与页脚",
      nameEn: "Plum CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 6500px)",
      img: "/catalog/astral-sh/sections/06-footer.webp",
      noteZh: "顶部收口于深梅紫转化区与酸橙按键，下方整齐陈列 RUFF/UV/TY 工具徽标与导航链接。",
      noteEn: "Dark plum CTA paired with chartreuse controls above a crisp footer listing RUFF, UV, and TY badges."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖灰纸白主画布底色",
      roleEn: "Warm Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#F4F4F1",
      share: "42.4%"
    },
    {
      roleZh: "深梅紫主文字与暗带",
      roleEn: "Deep Plum Ink & Band",
      cssVar: "--brand-plum",
      hex: "#261230",
      share: "35.4%"
    },
    {
      roleZh: "苔绿性能基准过渡带",
      roleEn: "Sage Olive Backdrop",
      cssVar: "--brand-sage",
      hex: "#78876E",
      share: "19.8%"
    },
    {
      roleZh: "纯白新闻卡片衬底色",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "2.1%"
    },
    {
      roleZh: "酸橙荧光像素与数据条",
      roleEn: "Chartreuse Pixel Accent",
      cssVar: "--brand-accent",
      hex: "#D7FF64",
      share: "0.5%"
    },
    {
      roleZh: "柔雾灰紫次级辅助文字",
      roleEn: "Muted Mauve Text",
      cssVar: "--brand-muted",
      hex: "#6F5D6F",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Alliance Platt",
      freeAlternative: "Space Grotesk",
      size: "100px",
      weight: "500",
      lineHeight: "105px (1.05)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 100px; font-weight: 500; line-height: 1.05; letter-spacing: -0.01em; color: #261230;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Alliance Platt",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "500",
      lineHeight: "50.4px (1.05)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.05; letter-spacing: -0.01em; color: #261230;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Alliance Text",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "30px (1.50)",
      tracking: "0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.5; color: #261230;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Roboto Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "0.1em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; line-height: 1.5; letter-spacing: 0.1em; color: #D7FF64;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "酸橙荧光基准耗时条",
      targetEn: "Chartreuse Benchmark Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #D7FF64",
      cssSnippet: "background: #D7FF64; border-radius: 0; height: 6px;"
    },
    {
      targetZh: "深梅紫方正主按钮",
      targetEn: "Sharp Plum Primary CTA",
      radius: "2px",
      border: "1px solid #261230",
      shadow: "none",
      extra: "height: 40px · padding: 0 20px",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 2px; background: #261230; color: #D7FF64; font-weight: 500;"
    },
    {
      targetZh: "纯白新闻发布资讯卡",
      targetEn: "Crisp White News Card",
      radius: "0px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "酸橙底深紫行动按钮",
      targetEn: "Chartreuse Action CTA",
      restBg: "#D7FF64",
      restBorder: "#D7FF64",
      restColor: "#261230",
      hoverBg: "#C2EE4A",
      hoverBorder: "#C2EE4A",
      hoverColor: "#261230",
      transition: "150ms ease",
      cssSnippet: ".astral-cta { background: #D7FF64; color: #261230; border-radius: 2px; transition: background-color 150ms ease; }\n.astral-cta:hover { background: #C2EE4A; }"
    },
    {
      targetZh: "深梅紫暗带线框按钮",
      targetEn: "Dark Plum Ghost Button",
      restBg: "#261230",
      restBorder: "rgba(255, 255, 255, 0.25)",
      restColor: "#FFFFFF",
      hoverBg: "#3B1E4A",
      hoverBorder: "#D7FF64",
      hoverColor: "#D7FF64",
      transition: "150ms ease",
      cssSnippet: ".astral-ghost { background: #261230; border: 1px solid rgba(255,255,255,0.25); color: #FFFFFF; transition: all 150ms ease; }\n.astral-ghost:hover { background: #3B1E4A; border-color: #D7FF64; color: #D7FF64; }"
    }
  ]
};
