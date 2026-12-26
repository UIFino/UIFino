import type { CatalogScrapedData } from "@/core/design-md";

export const oxcScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://oxc.rs/",
      desktopImg: "/catalog/oxc/pages/home-desktop.webp",
      mobileImg: "/catalog/oxc/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗底顶栏与公告细条",
          nameEn: "Dark Header & Promo Strip",
          layoutZh: "双层暗顶栏",
          layoutEn: "Header + Strip",
          noteZh: "桌面 121px（移动 81px）融合顶部版本发布细条与 #16171D 暗底导航栏，1px #3B3440 分割线精致利落，内嵌搜索与社交入口。",
          noteEn: "121px desktop (81px mobile) release announcement strip above the crisp #16171D navbar bordered by a subtle #3B3440 hairline.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.0 },
            mobile: { topPct: 0, heightPct: 0.99 }
          }
        },
        {
          index: "02",
          nameZh: "立体芯片暗夜主首屏",
          nameEn: "Isometric Compiler Hero",
          layoutZh: "左文右立体图",
          layoutEn: "Dark Split Hero",
          noteZh: "60px APK Protocol 负字距（-3px）白字主标搭配右侧堆叠式等轴编译器晶圆插画与 Get Started 白底胶囊钮。",
          noteEn: "60px tight-tracked (-3px) APK Protocol headline left paired against a crisp isometric stacked-chip graphic right.",
          bounds: {
            desktop: { topPct: 2.0, heightPct: 17.55 },
            mobile: { topPct: 0.99, heightPct: 12.21 }
          }
        },
        {
          index: "03",
          nameZh: "工具链模块交替演示区",
          nameEn: "Toolchain Modules Stack",
          layoutZh: "图文交替阵",
          layoutEn: "Module Zigzag",
          noteZh: "依次以青绿光束面板、终端输出与基准柱状图详尽呈现 oxlint、oxfmt、parser、transform、resolver 与 minify 六大工具。",
          noteEn: "Alternates cyan laser backdrops, terminal outputs, and benchmark charts detailing oxlint, oxfmt, parser, transform, resolver, and minify.",
          bounds: {
            desktop: { topPct: 19.55, heightPct: 45.75 },
            mobile: { topPct: 13.2, heightPct: 50.8 }
          }
        },
        {
          index: "04",
          nameZh: "开源支持与赞助商矩阵",
          nameEn: "Open Source & Sponsors",
          layoutZh: "徽标网格墙",
          layoutEn: "Sponsor Grid",
          noteZh: "展示 VoidZero 出品背书、白金/青铜赞助商卡片与社区支持者头像矩阵。",
          noteEn: "Highlights VoidZero backing alongside tiered sponsor cards and community backer avatars.",
          bounds: {
            desktop: { topPct: 65.3, heightPct: 16.4 },
            mobile: { topPct: 64.0, heightPct: 17.5 }
          }
        },
        {
          index: "05",
          nameZh: "青绿光束生态号召通栏",
          nameEn: "Cyan Ecosystem CTA Band",
          layoutZh: "光束居中带",
          layoutEn: "Glow CTA Band",
          noteZh: "高辨识度放射青绿光束铺底，居中排布 Explore the Oxc ecosystem 大标与白底 Get started 按钮。",
          noteEn: "Full-width radial cyan light-beam banner centering the ecosystem CTA and high-contrast white button.",
          bounds: {
            desktop: { topPct: 81.7, heightPct: 7.46 },
            mobile: { topPct: 81.5, heightPct: 5.9 }
          }
        },
        {
          index: "06",
          nameZh: "深炭黑多栏工具链页脚",
          nameEn: "Obsidian Sitemap Footer",
          layoutZh: "黑底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "全幅 #16171D 收束文档、六大工具、博客资源与社区入口。",
          noteEn: "Clean #16171D closing footer unifying guides, toolchain links, resources, and social channels.",
          bounds: {
            desktop: { topPct: 89.16, heightPct: 10.84 },
            mobile: { topPct: 87.4, heightPct: 12.6 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "oxc-sec-01",
      index: "01",
      nameZh: "暗底顶栏与版本公告条",
      nameEn: "Dark Header & Release Strip",
      selector: "<header>",
      bbox: "1440 × 121px (y: 0px)",
      img: "/catalog/oxc/sections/01-header.webp",
      noteZh: "121px 紧凑双层暗底导航栏配细灰边框与快捷键搜索。",
      noteEn: "Compact 121px dark navbar uniting release strip, tool switcher, and Command-K search."
    },
    {
      id: "oxc-sec-02",
      index: "02",
      nameZh: "等轴晶圆插画与暗夜首屏",
      nameEn: "Isometric Chip Hero Banner",
      selector: "<section>",
      bbox: "1440 × 840px (y: 121px)",
      img: "/catalog/oxc/sections/02-hero.webp",
      noteZh: "60px 几何大标搭配多层栈结构芯片图景，硬核编译器气质拉满。",
      noteEn: "60px geometric display type balanced against the layered isometric compiler stack illustration."
    },
    {
      id: "oxc-sec-03",
      index: "03",
      nameZh: "Oxlint 终端演示分栏模块",
      nameEn: "Oxlint Terminal Showcase",
      selector: "<section>",
      bbox: "1440 × 530px (y: 1180px)",
      img: "/catalog/oxc/sections/03-oxlint.webp",
      noteZh: "左侧简洁性能指标列表配合右侧青绿光束包裹的真实 lint 终端输出。",
      noteEn: "Crisp speed bullet points paired against a live terminal diagnostic frame over cyan beams."
    },
    {
      id: "oxc-sec-04",
      index: "04",
      nameZh: "解析器跨工具基准对比带",
      nameEn: "Parser Benchmark Comparison",
      selector: "<section>",
      bbox: "1440 × 510px (y: 2170px)",
      img: "/catalog/oxc/sections/04-parser.webp",
      noteZh: "极简水平条形图直观呈现 Oxc 与 SWC、Biome 的解析耗时差距。",
      noteEn: "Clean dark horizontal bar chart contrasting Oxc parser throughput directly against SWC and Biome."
    },
    {
      id: "oxc-sec-05",
      index: "05",
      nameZh: "青绿放射光束生态行动带",
      nameEn: "Cyan Light-Beam CTA Band",
      selector: "<section>",
      bbox: "1440 × 450px (y: 4930px)",
      img: "/catalog/oxc/sections/05-ecosystem.webp",
      noteZh: "全幅放射青绿视觉打破沉稳暗夜节奏，高对比引导开启体验。",
      noteEn: "Bold full-bleed radial cyan light burst framing a crisp white Get started button."
    },
    {
      id: "oxc-sec-06",
      index: "06",
      nameZh: "深炭黑多栏开源目录页脚",
      nameEn: "Dark Toolchain Footer",
      selector: "<footer>",
      bbox: "1440 × 655px (y: 5380px)",
      img: "/catalog/oxc/sections/06-footer.webp",
      noteZh: "655px 沉稳收束全部工具链接与 VoidZero 生态版权声明。",
      noteEn: "Clean #16171D multi-column footer uniting every compiler module and community channel."
    }
  ],
  measuredColors: [
    {
      roleZh: "暗炭紫黑全局主画布",
      roleEn: "Obsidian Slate Canvas",
      cssVar: "--brand-canvas",
      hex: "#16171D",
      share: "99.3%"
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
    },
    {
      roleZh: "激光青绿核心强调光",
      roleEn: "Laser Cyan Accent",
      cssVar: "--brand-accent",
      hex: "#4BE2EC",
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
      detectedFamily: "KH Teka Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16.5px (1.38)",
      tracking: "0.3px",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.025em; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暗底搜索快捷键触发器",
      targetEn: "Dark Command-K Trigger",
      radius: "8px",
      border: "1px solid #3B3440",
      shadow: "none",
      extra: "height: 38px · bg #14121A · color #98989F",
      cssSnippet:
        "height: 38px; padding: 0 12px; border-radius: 8px; background: #14121A; border: 1px solid #3B3440; color: #98989F;"
    },
    {
      targetZh: "发丝描边工具模块卡片",
      targetEn: "Hairline Toolchain Card",
      radius: "8px",
      border: "1px solid #3B3440",
      shadow: "none",
      extra: "bg #16171D · clean terminal inset",
      cssSnippet:
        "background: #16171D; border: 1px solid #3B3440; border-radius: 8px; overflow: hidden;"
    },
    {
      targetZh: "暗底固定双层顶栏",
      targetEn: "Dual-Tier Dark Header",
      radius: "0px",
      border: "1px solid #3B3440",
      shadow: "none",
      extra: "height: 81px (121px w/ strip) · bg #16171D",
      cssSnippet:
        "height: 81px; background: #16171D; border-bottom: 1px solid #3B3440;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "激光青绿高亮主按钮",
      targetEn: "Primary White-on-Dark CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#16171D",
      hoverBg: "#4BE2EC",
      hoverBorder: "#4BE2EC",
      hoverColor: "#16171D",
      transition: "160ms ease",
      cssSnippet:
        ".oxc-cta { background: #FFFFFF; color: #16171D; border-radius: 8px; transition: all 160ms ease; }\n.oxc-cta:hover { background: #4BE2EC; border-color: #4BE2EC; }"
    },
    {
      targetZh: "细线次级操作按钮",
      targetEn: "Hairline Ghost Button",
      restBg: "#14121A",
      restBorder: "#3B3440",
      restColor: "#FFFFFF",
      hoverBg: "#262732",
      hoverBorder: "#4BE2EC",
      hoverColor: "#4BE2EC",
      transition: "160ms ease",
      cssSnippet:
        ".oxc-ghost { background: #14121A; border: 1px solid #3B3440; color: #FFFFFF; border-radius: 8px; transition: all 160ms ease; }\n.oxc-ghost:hover { background: #262732; border-color: #4BE2EC; color: #4BE2EC; }"
    }
  ]
};
