import type { CatalogScrapedData } from "@/core/design-md";

export const rolldownScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://rolldown.rs/",
      desktopImg: "/catalog/rolldown/pages/home-desktop.webp",
      mobileImg: "/catalog/rolldown/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗炭紫黑顶栏与搜索",
          nameEn: "Dark Bundler Navbar",
          layoutZh: "单行暗顶栏",
          layoutEn: "Simple Bar",
          noteZh: "81px 高 #16171D 暗底导航栏配 1px #3B3440 下边框，左置橙焰 Rolldown 标志，右侧收纳 Guide、Plugins、API、REPL 与快捷键搜索。",
          noteEn: "81px #16171D navbar framed by a crisp 1px #3B3440 rule uniting the orange Rolldown mark, docs links, REPL, and Command-K search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.19 },
            mobile: { topPct: 0, heightPct: 1.91 }
          }
        },
        {
          index: "02",
          nameZh: "烈焰橙代码演示主首屏",
          nameEn: "Solar Orange Code Hero",
          layoutZh: "左文右代码",
          layoutEn: "Dark Split Hero",
          noteZh: "左侧 60px APK Protocol 紧字距（-3px）白字主标配 Get Started 按钮，右侧在炽热橙光（#ED4D01）上悬浮 rolldown.config.ts 终端卡。",
          noteEn: "60px tight-tracked (-3px) display headline paired against a vivid #ED4D01 solar-orange code config window and quick video intro.",
          bounds: {
            desktop: { topPct: 2.19, heightPct: 22.81 },
            mobile: { topPct: 1.91, heightPct: 26.09 }
          }
        },
        {
          index: "03",
          nameZh: "性能基准与兼容性双栏",
          nameEn: "Speed & Rollup Compat",
          layoutZh: "双列暗网格",
          layoutEn: "2-Col Features",
          noteZh: "左侧以橙白条形图对比打包速度，右侧呈现完整 Rollup 插件钩子兼容徽标列表。",
          noteEn: "Pairs a crisp horizontal speed benchmark left with a Rollup plugin-hook compatibility matrix right.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 18.2 },
            mobile: { topPct: 28.0, heightPct: 20.0 }
          }
        },
        {
          index: "04",
          nameZh: "Esbuild 特性与 Vite 融合",
          nameEn: "Esbuild Parity & Vite",
          layoutZh: "双列立体卡",
          layoutEn: "2-Col Cards",
          noteZh: "两张等轴三维暗色模块图卡分别强调开箱特性平替与作为 Vite 底层引擎的定位。",
          noteEn: "Two isometric hardware-inspired dark panels spotlighting esbuild feature parity and native Vite 8+ integration.",
          bounds: {
            desktop: { topPct: 43.2, heightPct: 13.0 },
            mobile: { topPct: 48.0, heightPct: 16.0 }
          }
        },
        {
          index: "05",
          nameZh: "VoidZero 开源致谢横带",
          nameEn: "Open Source & VoidZero",
          layoutZh: "左文右徽章",
          layoutEn: "OSS Credit Band",
          noteZh: "展示开源社区维护说明与 VoidZero 紫色立体立方体背书视觉。",
          noteEn: "Highlights full-time open-source stewardship alongside the signature VoidZero isometric cube badge.",
          bounds: {
            desktop: { topPct: 56.2, heightPct: 15.6 },
            mobile: { topPct: 64.0, heightPct: 11.4 }
          }
        },
        {
          index: "06",
          nameZh: "炽橙光束底部号召带",
          nameEn: "Orange Beam CTA Banner",
          layoutZh: "光束居中带",
          layoutEn: "Glow CTA Band",
          noteZh: "全宽放射状 #ED4D01 烈焰橙光束衬托纯白 Learn more 行动按钮，极具视觉辨识度。",
          noteEn: "Full-bleed radial #ED4D01 orange burst centering crisp white Learn more copy before the footer.",
          bounds: {
            desktop: { topPct: 71.8, heightPct: 12.2 },
            mobile: { topPct: 75.4, heightPct: 9.4 }
          }
        },
        {
          index: "07",
          nameZh: "暗炭紫黑多栏工具页脚",
          nameEn: "Obsidian Sitemap Footer",
          layoutZh: "黑底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "收拢文档指南、插件 API、团队与社区外链。",
          noteEn: "Minimal #16171D closing footer unifying guide links, team resources, and social channels.",
          bounds: {
            desktop: { topPct: 84.0, heightPct: 16.0 },
            mobile: { topPct: 84.8, heightPct: 15.2 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rolldown-sec-01",
      index: "01",
      nameZh: "暗炭紫黑极简顶栏",
      nameEn: "Obsidian Bundler Navbar",
      selector: "<header>",
      bbox: "1440 × 81px (y: 0px)",
      img: "/catalog/rolldown/sections/01-header.webp",
      noteZh: "81px 高暗底顶栏与 1px #3B3440 细线打造精准工程秩序。",
      noteEn: "81px dark bar anchored by the orange flame mark and crisp #3B3440 hairline."
    },
    {
      id: "rolldown-sec-02",
      index: "02",
      nameZh: "烈焰橙光配置首屏",
      nameEn: "Solar Orange Config Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 81px)",
      img: "/catalog/rolldown/sections/02-hero.webp",
      noteZh: "60px 负字距白标配右侧高饱和 #ED4D01 代码卡片形成强烈第一印象。",
      noteEn: "Tight 60px typography beside a glowing #ED4D01 orange configuration code preview."
    },
    {
      id: "rolldown-sec-03",
      index: "03",
      nameZh: "基准速度与钩子兼容双栏",
      nameEn: "Benchmarks & Rollup Hooks",
      selector: "<section>",
      bbox: "1440 × 550px (y: 1050px)",
      img: "/catalog/rolldown/sections/03-features.webp",
      noteZh: "极简条形图量化打包加速成果，右侧列出完整 Rollup 支持钩子。",
      noteEn: "Direct bundler speed bars paired cleanly with supported Rollup plugin hooks."
    },
    {
      id: "rolldown-sec-04",
      index: "04",
      nameZh: "Esbuild 与 Vite 立体图卡",
      nameEn: "Esbuild & Vite Isometric Cards",
      selector: "<section>",
      bbox: "1440 × 420px (y: 1600px)",
      img: "/catalog/rolldown/sections/04-vite.webp",
      noteZh: "双列暗色等轴插画卡强化下一代统一打包器心智。",
      noteEn: "Dark twin isometric illustrations underscoring esbuild parity and Vite integration."
    },
    {
      id: "rolldown-sec-05",
      index: "05",
      nameZh: "炽橙放射光束行动通栏",
      nameEn: "Solar Orange Glow CTA Band",
      selector: "<section>",
      bbox: "1440 × 450px (y: 2660px)",
      img: "/catalog/rolldown/sections/05-cta.webp",
      noteZh: "全幅炽橙光束制造强烈收尾高潮，纯白按钮干脆利落。",
      noteEn: "Full-width radial orange beam amplifying the closing Learn more call to action."
    },
    {
      id: "rolldown-sec-06",
      index: "06",
      nameZh: "暗炭多栏开源版权页脚",
      nameEn: "Dark Open-Source Footer",
      selector: "<footer>",
      bbox: "1440 × 592px (y: 3110px)",
      img: "/catalog/rolldown/sections/06-footer.webp",
      noteZh: "592px 沉稳收束全部资源入口与 VoidZero 版权声明。",
      noteEn: "Clean #16171D footer organizing documentation, team, and community links."
    }
  ],
  measuredColors: [
    {
      roleZh: "暗炭紫黑全局主画布",
      roleEn: "Obsidian Slate Canvas",
      cssVar: "--brand-canvas",
      hex: "#16171D",
      share: "92.5%"
    },
    {
      roleZh: "烈焰橙核心光束主色",
      roleEn: "Solar Orange Accent",
      cssVar: "--brand-accent",
      hex: "#ED4D01",
      share: "7.1%"
    },
    {
      roleZh: "深玄黑控件承载底色",
      roleEn: "Deep Void Control",
      cssVar: "--brand-surface",
      hex: "#14121A",
      share: "0.5%"
    },
    {
      roleZh: "紫灰发丝结构边框线",
      roleEn: "Muted Plum Hairline",
      cssVar: "--brand-border",
      hex: "#3B3440",
      share: "0.5%"
    },
    {
      roleZh: "纯白高反差核心文字",
      roleEn: "Pure White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "冷雾灰辅助说明文字",
      roleEn: "Cool Muted Gray",
      cssVar: "--brand-muted",
      hex: "#98989F",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "APK Protocol",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "500",
      lineHeight: "67.2px (1.12)",
      tracking: "-3px",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 60px; font-weight: 500; line-height: 1.12; letter-spacing: -0.05em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "APK Protocol",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-1.2px",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.0; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #FFFFFF;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "12px (1.00)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; color: #98989F;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暗底搜索快捷键触发器",
      targetEn: "Command-K Search Trigger",
      radius: "8px",
      border: "1px solid #3B3440",
      shadow: "none",
      extra: "height: 38px · bg #14121A · color #98989F",
      cssSnippet:
        "height: 38px; padding: 0 12px; border-radius: 8px; background: #14121A; border: 1px solid #3B3440; color: #98989F;"
    },
    {
      targetZh: "暗炭紫黑特性双栏卡片",
      targetEn: "Dark Feature Module Card",
      radius: "8px",
      border: "1px solid #3B3440",
      shadow: "none",
      extra: "bg #16171D · isometric render inset",
      cssSnippet:
        "background: #16171D; border: 1px solid #3B3440; border-radius: 8px; overflow: hidden;"
    },
    {
      targetZh: "固定单行暗底顶栏",
      targetEn: "Fixed Dark Header Bar",
      radius: "0px",
      border: "1px solid #3B3440",
      shadow: "none",
      extra: "height: 81px · bg #16171D",
      cssSnippet:
        "height: 81px; background: #16171D; border-bottom: 1px solid #3B3440;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "烈焰橙反白主行动按钮",
      targetEn: "White-on-Dark Primary CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#16171D",
      hoverBg: "#FF7A38",
      hoverBorder: "#FF7A38",
      hoverColor: "#16171D",
      transition: "160ms ease",
      cssSnippet:
        ".rd-cta { background: #FFFFFF; color: #16171D; border-radius: 8px; transition: all 160ms ease; }\n.rd-cta:hover { background: #FF7A38; border-color: #FF7A38; }"
    },
    {
      targetZh: "暗底描边次级链接钮",
      targetEn: "Ghost Secondary Button",
      restBg: "#14121A",
      restBorder: "#3B3440",
      restColor: "#FFFFFF",
      hoverBg: "#282935",
      hoverBorder: "#FF7A38",
      hoverColor: "#FF7A38",
      transition: "160ms ease",
      cssSnippet:
        ".rd-ghost { background: #14121A; border: 1px solid #3B3440; color: #FFFFFF; border-radius: 8px; transition: all 160ms ease; }\n.rd-ghost:hover { background: #282935; border-color: #FF7A38; color: #FF7A38; }"
    }
  ]
};
