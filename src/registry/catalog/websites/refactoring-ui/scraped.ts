import type { CatalogScrapedData } from "@/core/design-md";

export const refactoringUiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.refactoringui.com/",
      desktopImg: "/catalog/refactoring-ui/pages/home-desktop.jpg",
      mobileImg: "/catalog/refactoring-ui/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深海石板首屏书封舞台",
          nameEn: "Dark Slate Hero & Book Stage",
          layoutZh: "左文右书封",
          layoutEn: "Split Hero + Book",
          noteZh: "Tailwind CSS 主创打造：深石板蓝（#0F172B）舞台配 64px Inter var 轻盈紧距标题、#74D4FF 天青胶囊试读按钮与右侧实体书精装立体样机。",
          noteEn: "Deep slate (#0F172B) hero by the creators of Tailwind CSS pairing 64px tight 400-weight Inter var copy and a #74D4FF sky-blue pill CTA with the book mockup.",
          bounds: {
            desktop: { topPct: 0, heightPct: 5.95 },
            mobile: { topPct: 0, heightPct: 4.95 }
          }
        },
        {
          index: "02",
          nameZh: "痛点共鸣与好坏并排对照",
          nameEn: "Before/After Critique Story",
          layoutZh: "窄栏加对照",
          layoutEn: "Story + Compare",
          noteZh: "纯白与浅冷灰（#F8FAFC）画布以 56px 引语切入，直观对比「改丑前 / 精修后」真实界面卡片与设计战术批注。",
          noteEn: "Crisp white and #F8FAFC editorial narrative opening with a 56px pull quote and real side-by-side bad-vs-good UI refactor critiques.",
          bounds: {
            desktop: { topPct: 5.95, heightPct: 21.05 },
            mobile: { topPct: 4.95, heightPct: 22.05 }
          }
        },
        {
          index: "03",
          nameZh: "全书章节与视频精讲拆解",
          nameEn: "Book Chapters & Video Gallery",
          layoutZh: "图录加目录",
          layoutEn: "Book + Syllabus",
          noteZh: "细描边白底卡片分栏展示电子书完整章节大纲、全高清视频重构实录与 Fira Code 令牌示例。",
          noteEn: "Clean hairline cards presenting the complete book table of contents, narrated video tutorials, and Fira Code CSS examples.",
          bounds: {
            desktop: { topPct: 27.0, heightPct: 24.5 },
            mobile: { topPct: 27.0, heightPct: 29.0 }
          }
        },
        {
          index: "04",
          nameZh: "组件图鉴、配色板与图标库",
          nameEn: "Components, Palettes & Icons",
          layoutZh: "三阶资产展",
          layoutEn: "Asset Showcases",
          noteZh: "依次铺开低保真布局参考组件库、20+ 手调阶梯色板卡、精选字体搭配卡与 200 枚 SVG 矢量图标预览。",
          noteEn: "Sequentially spotlights the wireframe component gallery, curated color palette scales, font pairing cards, and bespoke SVG icon pack.",
          bounds: {
            desktop: { topPct: 51.5, heightPct: 30.5 },
            mobile: { topPct: 56.0, heightPct: 32.0 }
          }
        },
        {
          index: "05",
          nameZh: "双档深海定价卡与口碑墙",
          nameEn: "Dark Pricing Tiers & FAQ",
          layoutZh: "双卡加问答",
          layoutEn: "Pricing + FAQ",
          noteZh: "重新切回深石板暗底呈现 $99 / $149 双档方案与 20,000+ 开发者口碑，结尾以纯白极简问答与版权条收束。",
          noteEn: "Returns to deep slate for $99/$149 package comparison cards above 20,000+ buyer proof, hairline FAQ rows, and a clean copyright bar.",
          bounds: {
            desktop: { topPct: 82.0, heightPct: 18.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rui-sec-01",
      index: "01",
      nameZh: "深石板书封首屏舞台",
      nameEn: "Slate Hero & Book Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/refactoring-ui/sections/01-header.webp",
      noteZh: "64px 细字重紧距标题配高对比天青（#74D4FF）胶囊按钮与精致立体书封，奠定 Tailwind 经典审美。",
      noteEn: "64px tight light-weight headline, #74D4FF sky pill CTA, and angled hardcover book render on slate navy."
    },
    {
      id: "rui-sec-02",
      index: "02",
      nameZh: "极简纯白细线版权页脚",
      nameEn: "Minimal White Legal Footer",
      selector: "<footer>",
      bbox: "1440 × 137px (y: 18760px)",
      img: "/catalog/refactoring-ui/sections/02-footer.webp",
      noteZh: "单行 1px #E2E8F0 顶线下方居中排布版权字样，彻底告别臃肿装饰。",
      noteEn: "Restrained centered copyright notice separated cleanly by a single 1px #E2E8F0 hairline."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白纸主画布",
      roleEn: "Pure Paper White Canvas",
      cssVar: "--rui-canvas",
      hex: "#FFFFFF",
      share: "50.1%"
    },
    {
      roleZh: "冷雾浅灰过渡底",
      roleEn: "Cool Slate 50 Surface",
      cssVar: "--rui-surface",
      hex: "#F8FAFC",
      share: "34.1%"
    },
    {
      roleZh: "柔雾灰蓝内嵌底",
      roleEn: "Slate 100 Card Base",
      cssVar: "--rui-slate-100",
      hex: "#F1F5F9",
      share: "9.1%"
    },
    {
      roleZh: "石板深蓝主标题墨",
      roleEn: "Slate 900 Primary Ink",
      cssVar: "--rui-ink",
      hex: "#0F172B",
      share: "3.2%"
    },
    {
      roleZh: "明亮天青主按钮色",
      roleEn: "Sky Cyan Pill Accent",
      cssVar: "--rui-sky",
      hex: "#74D4FF",
      share: "1.5%"
    },
    {
      roleZh: "次级正文石板灰",
      roleEn: "Slate 600 Body Copy",
      cssVar: "--rui-muted",
      hex: "#45556C",
      share: "1.2%"
    },
    {
      roleZh: "极细卡片描边灰",
      roleEn: "Slate 200 Hairline",
      cssVar: "--rui-border",
      hex: "#E2E8F0",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter var",
      freeAlternative: "Inter",
      size: "64px",
      weight: "400",
      lineHeight: "76px (1.19)",
      tracking: "-3.2px (-0.05em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 64px; font-weight: 400; line-height: 1.19; letter-spacing: -0.05em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter var",
      freeAlternative: "Inter",
      size: "56px",
      weight: "400",
      lineHeight: "72px (1.29)",
      tracking: "-2.8px (-0.05em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 56px; font-weight: 400; line-height: 1.29; letter-spacing: -0.05em; color: #0F172B;"
    },
    {
      level: "H3 Chapter",
      detectedFamily: "Inter var",
      freeAlternative: "Inter",
      size: "40px",
      weight: "400",
      lineHeight: "56px (1.40)",
      tracking: "-2px (-0.05em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 40px; font-weight: 400; line-height: 1.4; letter-spacing: -0.05em; color: #0F172B;"
    },
    {
      level: "Token Code Sample",
      detectedFamily: "Fira Code VF",
      freeAlternative: "Fira Code",
      size: "16px",
      weight: "500",
      lineHeight: "32px (2.00)",
      tracking: "0em",
      cssSnippet: "font-family: \"Fira Code\", ui-monospace, monospace; font-size: 16px; font-weight: 500; line-height: 2.0; color: #314158;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "天青全圆角胶囊主按钮",
      targetEn: "Sky-Blue Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 42px · padding: 0 24px · ink: #0F172B",
      cssSnippet: "height: 42px; padding: 0 24px; border-radius: 9999px; background: #74D4FF; color: #0F172B; font-weight: 500;"
    },
    {
      targetZh: "对比示例细环圆角图框",
      targetEn: "UI Comparison Screenshot Card",
      radius: "12px",
      border: "1px solid rgba(15, 23, 43, 0.1)",
      shadow: "0 20px 25px -5px rgba(15, 23, 43, 0.08)",
      extra: "1280px showcase container",
      cssSnippet: "border-radius: 12px; border: 1px solid rgba(15,23,43,0.1); box-shadow: 0 20px 25px -5px rgba(15,23,43,0.08);"
    },
    {
      targetZh: "冷雾灰章节资产预览卡",
      targetEn: "Slate Asset Preview Panel",
      radius: "12px",
      border: "1px solid #E2E8F0",
      shadow: "none",
      extra: "bg: #F8FAFC · generous whitespace",
      cssSnippet: "background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "天青试读胶囊主按钮（Get two free chapters）",
      targetEn: "Sky Cyan Pill CTA",
      restBg: "#74D4FF",
      restBorder: "#74D4FF",
      restColor: "#0F172B",
      hoverBg: "#A6E4FF",
      hoverBorder: "#A6E4FF",
      hoverColor: "#0F172B",
      transition: "180ms ease",
      cssSnippet: ".rui-cta { background: #74D4FF; color: #0F172B; border-radius: 9999px; transition: background-color 180ms ease; }\n.rui-cta:hover { background: #A6E4FF; }"
    },
    {
      targetZh: "冰蓝链接与常见问题跳转",
      targetEn: "Editorial Inline Sky Link",
      restBg: "#FFFFFF",
      restBorder: "#E2E8F0",
      restColor: "#0084C7",
      hoverBg: "#F8FAFC",
      hoverBorder: "#74D4FF",
      hoverColor: "#0369A1",
      transition: "150ms ease",
      cssSnippet: ".rui-link { color: #0084C7; transition: color 150ms ease; }\n.rui-link:hover { color: #0369A1; }"
    }
  ]
};
