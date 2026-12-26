import type { CatalogScrapedData } from "@/core/design-md";

export const carrdScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1264px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://carrd.co/",
      desktopImg: "/catalog/carrd/pages/home-desktop.webp",
      mobileImg: "/catalog/carrd/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明极简登录顶栏",
          nameEn: "Transparent Minimal Header",
          layoutZh: "单行极简栏",
          layoutEn: "Minimal Header",
          noteZh: "高度 56px，深蓝几何底色上仅保留右上 Log In 纯文字入口，极致克制无冗余菜单。",
          noteEn: "56px ultra-clean transparent top bar keeping only the Log In trigger on desktop.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 1.4 }
          }
        },
        {
          index: "02",
          nameZh: "低多边形暗蓝首屏舞台",
          nameEn: "Low-Poly Slate Hero",
          layoutZh: "居中单列区",
          layoutEn: "Centered Hero",
          noteZh: "以低饱和度暗蓝紫几何多边形为底，居中置折纸图标、56px Carrd 标题与 #32ADAA 青绿主按钮。",
          noteEn: "Low-poly slate-blue backdrop centering the folded card mark, 56px Carrd title, and #32ADAA teal CTA.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 18.96 },
            mobile: { topPct: 1.4, heightPct: 12.6 }
          }
        },
        {
          index: "03",
          nameZh: "单页建站特性图文交错",
          nameEn: "One-Page Feature Showcase",
          layoutZh: "左右交错流",
          layoutEn: "Zig-Zag Splits",
          noteZh: "切换至沉稳 #25252D 炭灰底板，以左图右文/左文右图错落展示模板库、响应式与免费额度。",
          noteEn: "Dark #25252D canvas alternating crisp mini-site mockups with Simple, Responsive, and Free highlights.",
          bounds: {
            desktop: { topPct: 20, heightPct: 43.6 },
            mobile: { topPct: 14, heightPct: 45.7 }
          }
        },
        {
          index: "04",
          nameZh: "Go Pro 进阶特性双列网格",
          nameEn: "Go Pro Feature Grid",
          layoutZh: "双列清单格",
          layoutEn: "2-Col Checklist",
          noteZh: "以极简青绿勾选图标对齐 Custom Domains、Forms、Widgets、Analytics 等六项 Pro 能力。",
          noteEn: "2-column checklist with teal check icons detailing Custom Domains, Forms, Widgets, and Analytics.",
          bounds: {
            desktop: { topPct: 63.6, heightPct: 21.4 },
            mobile: { topPct: 59.7, heightPct: 26.3 }
          }
        },
        {
          index: "05",
          nameZh: "收尾行动卡与单行页脚",
          nameEn: "Closing Card & Footer",
          layoutZh: "居中加单行",
          layoutEn: "CTA + Footer",
          noteZh: "精巧居中 Sound good? 转化块配青绿主按钮，底部仅保留单行轻量链接与版权信息。",
          noteEn: "Compact Sound good? conversion block anchored by a single-row minimalist footer.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 86, heightPct: 14 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://carrd.co/docs",
      desktopImg: "/catalog/carrd/pages/docs-desktop.webp",
      mobileImg: "/catalog/carrd/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深灰简约文档导航头",
          nameEn: "Dark Docs Header",
          layoutZh: "单行极简栏",
          layoutEn: "Simple Header",
          noteZh: "高度 56px，左置 Carrd 标志与返回首页入口，保持统一的炭灰视觉秩序。",
          noteEn: "56px dark slate header linking back to Carrd home and main sections.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.7 },
            mobile: { topPct: 0, heightPct: 4.7 }
          }
        },
        {
          index: "02",
          nameZh: "分类目录索引列表",
          nameEn: "Documentation Index",
          layoutZh: "单栏目录表",
          layoutEn: "Single-Col List",
          noteZh: "以极淡 7% 白线分隔 General / Setup / Building / Forms / Account / Pro 六组清晰文档入口。",
          noteEn: "Clean hairline-separated index covering General, Setup, Building, Forms, Account, and Pro docs.",
          bounds: {
            desktop: { topPct: 4.7, heightPct: 84.3 },
            mobile: { topPct: 4.7, heightPct: 83.2 }
          }
        },
        {
          index: "03",
          nameZh: "单行极简版权页脚",
          nameEn: "Single-Row Footer",
          layoutZh: "居中单行条",
          layoutEn: "Minimal Footer",
          noteZh: "居中收纳 About / Terms / Privacy / Contact 四个核心静态链接。",
          noteEn: "Centered single-row footer containing About, Terms, Privacy, and Contact links.",
          bounds: {
            desktop: { topPct: 89, heightPct: 11 },
            mobile: { topPct: 87.9, heightPct: 12.1 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "carrd-sec-01",
      index: "01",
      nameZh: "透明极简登录顶栏",
      nameEn: "Transparent Minimal Header",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/carrd/sections/01-header.webp",
      noteZh: "56px 零干扰顶部留白栏，仅于右上保留 Log In 轻量链接。",
      noteEn: "56px distraction-free header keeping only the subtle top-right Log In link."
    },
    {
      id: "carrd-sec-02",
      index: "02",
      nameZh: "低多边形暗蓝首屏",
      nameEn: "Low-Poly Slate Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 56px)",
      img: "/catalog/carrd/sections/02-hero.webp",
      noteZh: "经典暗蓝紫低多边形背景上居中排布 Carrd 标题、精炼副标与 #32ADAA 青绿行动钮。",
      noteEn: "Signature low-poly slate-violet stage with centered Carrd title and #32ADAA teal CTA."
    },
    {
      id: "carrd-sec-03",
      index: "03",
      nameZh: "单页建站缩略样机带",
      nameEn: "Mini-Site Showcase Strip",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1100px)",
      img: "/catalog/carrd/sections/03-showcase.webp",
      noteZh: "深炭灰 #25252D 底板上以无边框微缩网页截图错落展示单页模板多样性。",
      noteEn: "Dark #25252D backdrop showcasing crisp borderless one-page site thumbnails."
    },
    {
      id: "carrd-sec-04",
      index: "04",
      nameZh: "Go Pro 双列权益清单",
      nameEn: "Go Pro 2-Column Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3442px)",
      img: "/catalog/carrd/sections/04-pro-features.webp",
      noteZh: "以极淡细线分割主卖点区与 Go Pro 进阶特权，青绿勾选符号提亮深灰阅读面。",
      noteEn: "Subtle 7%-white hairline rule introduces a crisp 2-column Pro perks checklist with teal ticks."
    },
    {
      id: "carrd-sec-05",
      index: "05",
      nameZh: "居中转化行动模块",
      nameEn: "Closing Conversion Block",
      selector: "<section>",
      bbox: "1440 × 526px (y: 4750px)",
      img: "/catalog/carrd/sections/05-closing-cta.webp",
      noteZh: "Sound good? 轻量收尾仅用一句邀请语和一枚 #32ADAA 按钮完成全页转化。",
      noteEn: "Compact Sound good? prompt pairing one clear headline with the primary teal button."
    },
    {
      id: "carrd-sec-06",
      index: "06",
      nameZh: "单行极简版权页脚",
      nameEn: "Single-Row Footer",
      selector: "<footer>",
      bbox: "1440 × 131px (y: 5276px)",
      img: "/catalog/carrd/sections/06-footer.webp",
      noteZh: "高 131px，零冗余列阵，居中收敛四个基础信息链接。",
      noteEn: "131px airy footer presenting four clean legal and navigation links."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局炭灰主画布",
      roleEn: "Slate Charcoal Canvas",
      cssVar: "--brand-canvas",
      hex: "#25252D",
      share: "86%"
    },
    {
      roleZh: "次级卡片深灰底",
      roleEn: "Elevated Card Surface",
      cssVar: "--brand-surface",
      hex: "#2E2F3A",
      share: "7%"
    },
    {
      roleZh: "首屏渐变雾蓝紫",
      roleEn: "Hero Polygon Violet",
      cssVar: "--brand-violet",
      hex: "#4A4E6E",
      share: "3%"
    },
    {
      roleZh: "7% 白半透分隔线",
      roleEn: "Hairline Rule (7% White)",
      cssVar: "--brand-border",
      hex: "#3A3B46",
      share: "1.5%"
    },
    {
      roleZh: "主标题纯白墨色",
      roleEn: "Primary White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "1.5%"
    },
    {
      roleZh: "品牌薄荷青绿焦点",
      roleEn: "Signature Teal Accent",
      cssVar: "--brand-accent",
      hex: "#32ADAA",
      share: "0.7%"
    },
    {
      roleZh: "次级说明柔和灰白",
      roleEn: "Muted Copy Slate",
      cssVar: "--brand-muted",
      hex: "#A8AAB8",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "System Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "700",
      lineHeight: "89.6px (1.60)",
      tracking: "-1.4px (-0.025em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 56px; font-weight: 700; line-height: 1.6; letter-spacing: -0.025em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "38.4px (1.60)",
      tracking: "-0.6px (-0.025em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 24px; font-weight: 700; line-height: 1.6; letter-spacing: -0.025em; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px (1.75)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.75; color: #D2D3DC;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "青绿主行动矩形按钮",
      targetEn: "Primary Teal Action Button",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · padding: 0 24px",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 4px; background: #32ADAA; color: #0B1919; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "微缩单页样机卡片",
      targetEn: "Mini-Site Thumbnail Card",
      radius: "4px",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      shadow: "0 16px 36px rgba(0, 0, 0, 0.35)",
      extra: "background: #2E2F3A",
      cssSnippet: "border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0 16px 36px rgba(0, 0, 0, 0.35);"
    },
    {
      targetZh: "极简细线分段容器",
      targetEn: "Hairline Section Divider",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.07)",
      shadow: "none",
      extra: "max-width: 1264px · padding: 80px 0",
      cssSnippet: "max-width: 1264px; margin: 0 auto; border-top: 1px solid rgba(255, 255, 255, 0.07); padding: 80px 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "青绿主按钮（Choose a Starting Point）",
      targetEn: "Teal Primary CTA Button",
      restBg: "#32ADAA",
      restBorder: "#32ADAA",
      restColor: "#0B1919",
      hoverBg: "#3EC4C1",
      hoverBorder: "#3EC4C1",
      hoverColor: "#0B1919",
      transition: "180ms ease",
      cssSnippet: ".carrd-btn { background: #32ADAA; color: #0B1919; border-radius: 4px; transition: background-color 180ms ease; }\n.carrd-btn:hover { background: #3EC4C1; }"
    },
    {
      targetZh: "透明描边次级按钮（Learn More）",
      targetEn: "Outline Secondary Link",
      restBg: "#25252D",
      restBorder: "#565866",
      restColor: "#FFFFFF",
      hoverBg: "#323440",
      hoverBorder: "#7B7E91",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".carrd-outline { background: transparent; border: 1px solid #565866; color: #FFFFFF; border-radius: 4px; transition: all 180ms ease; }\n.carrd-outline:hover { background: #323440; border-color: #7B7E91; }"
    }
  ]
};
