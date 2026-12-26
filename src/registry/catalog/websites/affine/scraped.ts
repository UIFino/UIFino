import type { CatalogScrapedData } from "@/core/design-md";

export const affineScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1160px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://affine.pro/",
      desktopImg: "/catalog/affine/pages/home-desktop.jpg",
      mobileImg: "/catalog/affine/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简暖白顶部导航栏",
          nameEn: "Minimal Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度约 68px（桌面）/ 60px（移动），#F8F8F7 浅米灰底承载左侧 AFFiNE 几何标、导航项与天蓝色下载按钮。",
          noteEn: "~68px desktop / 60px mobile header placing the AFFiNE mark, links, and sky-blue primary CTA on #F8F8F7.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.51 },
            mobile: { topPct: 0, heightPct: 0.43 }
          }
        },
        {
          index: "02",
          nameZh: "巨字多合一首屏与画布预览",
          nameEn: "90px Hero & Canvas Stage",
          layoutZh: "居中叠卡",
          layoutEn: "Hero + Stage",
          noteZh: "90px Inter 紧密负字距（-6.3px）大字直陈 Write, Draw, Plan, All at Once，下方紧接融合文档与无界白板的真实应用工作台。",
          noteEn: "90px aggressively tracked (-6.3px) Inter headline above an interactive merged docs-and-whiteboard workspace preview.",
          bounds: {
            desktop: { topPct: 0.51, heightPct: 16.49 },
            mobile: { topPct: 0.43, heightPct: 15.57 }
          }
        },
        {
          index: "03",
          nameZh: "文档 / 白板 / 数据库协同区",
          nameEn: "Docs, Whiteboard & DB Trio",
          layoutZh: "图文多栏区",
          layoutEn: "Multi-Col UI",
          noteZh: "通过简洁浅色卡片逐段展示文档双链编辑、无限白板草图与多视图关系数据库。",
          noteEn: "Alternating light panels showcasing bi-directional docs, infinite canvas sketching, and relational databases.",
          bounds: {
            desktop: { topPct: 17.0, heightPct: 26.0 },
            mobile: { topPct: 16.0, heightPct: 25.0 }
          }
        },
        {
          index: "04",
          nameZh: "AI 辅助写作与模板库画廊",
          nameEn: "AI Co-Pilot & Template Gallery",
          layoutZh: "网格画廊卡",
          layoutEn: "Template Grid",
          noteZh: "展示可选本地 AI 协作流与多色精炼模板卡片网格，兼顾个人知识库与团队项目。",
          noteEn: "Optional AI assistance highlights paired with a crisp multi-card template gallery for teams and creators.",
          bounds: {
            desktop: { topPct: 43.0, heightPct: 22.0 },
            mobile: { topPct: 41.0, heightPct: 23.0 }
          }
        },
        {
          index: "05",
          nameZh: "开源本地优先与社区背书",
          nameEn: "Local-First & Open-Source Proof",
          layoutZh: "徽标加证言",
          layoutEn: "OSS + Proof",
          noteZh: "突出 MIT 开源协议、本地数据主权、跨平台客户端及社区星标数据。",
          noteEn: "Emphasizes MIT open-source transparency, local-first privacy, cross-platform apps, and community proof.",
          bounds: {
            desktop: { topPct: 65.0, heightPct: 25.0 },
            mobile: { topPct: 64.0, heightPct: 20.0 }
          }
        },
        {
          index: "06",
          nameZh: "天蓝全宽品牌页脚与巨字水印",
          nameEn: "Sky-Blue Wordmark Footer",
          layoutZh: "天蓝底页脚",
          layoutEn: "Blue Footer",
          noteZh: "全宽 #1E96EB 天蓝色块承载订阅入口、多栏站点地图与巨幅半透明 AFFiNE 品牌字标。",
          noteEn: "Signature full-bleed #1E96EB sky-blue footer uniting newsletter signup, sitemap columns, and giant AFFiNE wordmark.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 84.0, heightPct: 16.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://affine.pro/pricing",
      desktopImg: "/catalog/affine/pages/pricing-desktop.webp",
      mobileImg: "/catalog/affine/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简暖白顶部导航栏",
          nameEn: "Minimal Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度约 68px（桌面）/ 60px（移动），与首页保持一致。",
          noteEn: "~68px desktop / 60px mobile header consistent across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.05 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "全合一工作空间定价套餐",
          nameEn: "All-in-One Pricing Tiers",
          layoutZh: "四列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "展示 Free、Pro、Team 与 Self-Hosted 四档套餐与 AI 增值选项，以天蓝描边突出推荐方案。",
          noteEn: "Displays Free, Pro, Team, and Self-Hosted plans alongside AI add-ons with clean sky-blue accents.",
          bounds: {
            desktop: { topPct: 1.05, heightPct: 38.95 },
            mobile: { topPct: 0.61, heightPct: 45.39 }
          }
        },
        {
          index: "03",
          nameZh: "企业合作、问答与云版对比",
          nameEn: "Enterprise, FAQ & Cloud Value",
          layoutZh: "问答加对比",
          layoutEn: "FAQ + Compare",
          noteZh: "细线分隔的企业定制说明、折叠常见问题及 AFFiNE Cloud 升级亮点。",
          noteEn: "Hairline-separated enterprise callouts, FAQs, and cloud migration comparison cards.",
          bounds: {
            desktop: { topPct: 40.0, heightPct: 40.0 },
            mobile: { topPct: 46.0, heightPct: 35.0 }
          }
        },
        {
          index: "04",
          nameZh: "天蓝全宽品牌页脚",
          nameEn: "Sky-Blue Wordmark Footer",
          layoutZh: "天蓝底页脚",
          layoutEn: "Blue Footer",
          noteZh: "与首页统一的天蓝色全宽站点地图页脚。",
          noteEn: "Consistent full-bleed #1E96EB sky-blue sitemap footer.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 81.0, heightPct: 19.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "affine-sec-01",
      index: "01",
      nameZh: "90px 巨字首屏与白板舞台",
      nameEn: "90px Tight Hero & Workspace",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/affine/sections/01-footer.webp",
      noteZh: "90px Inter 紧负字距（-6.3px）大字配天蓝点缀词与简洁双按钮，视觉张力饱满。",
      noteEn: "90px aggressively tracked (-6.3px) Inter headline paired with sky-blue highlights and clean dual CTAs."
    },
    {
      id: "affine-sec-02",
      index: "02",
      nameZh: "无界画布与文档融合演示",
      nameEn: "Merged Docs & Canvas View",
      selector: "<section>",
      bbox: "1440 × 1063px (y: 2924px)",
      img: "/catalog/affine/sections/02-canvas.webp",
      noteZh: "直观展示文档与无界白板在同一工作台内无缝切换。",
      noteEn: "Illustrates seamless switching between structured pages and infinite edgeless whiteboards."
    },
    {
      id: "affine-sec-03",
      index: "03",
      nameZh: "多场景模板卡片画廊",
      nameEn: "Multi-Use Template Gallery",
      selector: "<section>",
      bbox: "1440 × 1063px (y: 5981px)",
      img: "/catalog/affine/sections/03-bento.webp",
      noteZh: "纯白 1px 10% 黑细线卡片规整陈列个人笔记、项目管理与团队协作模板。",
      noteEn: "Clean white cards framed with 10%-black hairlines showcasing project and note templates."
    },
    {
      id: "affine-sec-04",
      index: "04",
      nameZh: "全宽天蓝品牌字标页脚",
      nameEn: "Full-Bleed Sky-Blue Footer",
      selector: "<footer>",
      bbox: "1440 × 1330px (y: 11962px)",
      img: "/catalog/affine/sections/04-footer.webp",
      noteZh: "标志性 #1E96EB 天蓝满幅页脚托举开源订阅框与巨幅 AFFiNE 字标。",
      noteEn: "Full-width #1E96EB sky-blue anchor holding newsletter signup, sitemap columns, and giant AFFiNE wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局暖米白画布底",
      roleEn: "Warm Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#F8F8F7",
      share: "53%"
    },
    {
      roleZh: "纯白卡片与工作台",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "42%"
    },
    {
      roleZh: "主标题纯炭黑文字",
      roleEn: "Primary Black Ink",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "2%"
    },
    {
      roleZh: "正文说明暖灰墨色",
      roleEn: "Secondary Charcoal Copy",
      cssVar: "--brand-muted",
      hex: "#424149",
      share: "1.5%"
    },
    {
      roleZh: "10% 透明度细边框",
      roleEn: "Subtle Hairline Border",
      cssVar: "--brand-border",
      hex: "#E5E5E5",
      share: "0.8%"
    },
    {
      roleZh: "标志性天蓝品牌色",
      roleEn: "AFFiNE Sky Blue Accent",
      cssVar: "--brand-accent",
      hex: "#1E96EB",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "90px",
      weight: "500",
      lineHeight: "90px (1.00)",
      tracking: "-6.3px (-0.07em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 90px; font-weight: 500; line-height: 1; letter-spacing: -0.07em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "36px",
      weight: "500",
      lineHeight: "43px (1.19)",
      tracking: "-1.44px (-0.04em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.19; letter-spacing: -0.04em; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; letter-spacing: -0.02em; color: #424149;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.54;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "天蓝实心主操作按钮",
      targetEn: "Sky-Blue Primary CTA",
      radius: "8px",
      border: "1px solid #0E70C2",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 8px; background: #0E70C2; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "工作台演示窗与模板卡",
      targetEn: "Workspace & Template Card",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.1)",
      shadow: "0 2px 12px rgba(0, 0, 0, 0.04)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.1); border-radius: 12px; box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);"
    },
    {
      targetZh: "分类标签与次按钮",
      targetEn: "Subtle Outlined Control",
      radius: "8px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "background: #F8F8F7",
      cssSnippet:
        "background: #F8F8F7; border: 1px solid #E5E5E5; border-radius: 8px; color: #424149;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "天蓝实心主按钮（Try AFFiNE）",
      targetEn: "Sky-Blue Primary Button",
      restBg: "#0E70C2",
      restBorder: "#0E70C2",
      restColor: "#FFFFFF",
      hoverBg: "#0B5CA0",
      hoverBorder: "#0B5CA0",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".affine-btn { background: #0E70C2; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.affine-btn:hover { background: #0B5CA0; }"
    },
    {
      targetZh: "纯白细框模板卡片",
      targetEn: "Template Card Hover",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#000000",
      hoverBg: "#F8F8F7",
      hoverBorder: "#1E96EB",
      hoverColor: "#000000",
      transition: "160ms ease-out",
      cssSnippet:
        ".affine-card { background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 12px; transition: border-color 160ms ease-out; }\n.affine-card:hover { border-color: #1E96EB; }"
    }
  ]
};
