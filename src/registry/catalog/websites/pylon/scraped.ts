import type { CatalogScrapedData } from "@/core/design-md";

export const pylonScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.usepylon.com/",
      desktopImg: "/catalog/pylon/pages/home-desktop.webp",
      mobileImg: "/catalog/pylon/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与黑色悬浮导航栏",
          nameEn: "Banner & Floating Nav",
          layoutZh: "双层悬浮条",
          layoutEn: "Banner + Float Bar",
          noteZh: "顶部深靛紫 #260072 活动通告条衔接圆角纯黑 #000000 悬浮顶栏，左侧品牌圆标，右侧双操作入口。",
          noteEn: "Deep indigo #260072 announcement strip above a rounded black floating navbar with emblem mark and right CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.83 },
            mobile: { topPct: 0, heightPct: 1.63 }
          }
        },
        {
          index: "02",
          nameZh: "电光紫横向光束首屏",
          nameEn: "Electric Violet Beam Hero",
          layoutZh: "底部双栏式",
          layoutEn: "Bottom Split Hero",
          noteZh: "高饱和 #5D4DFC 动感速度光束铺满首屏，左下 72px Die Grotesk 粗体主标题，右下白底邮箱输入与演示按钮。",
          noteEn: "High-energy #5D4DFC motion-streak hero anchoring 72px Die Grotesk display text left and a crisp white email CTA form right.",
          bounds: {
            desktop: { topPct: 1.83, heightPct: 9.42 },
            mobile: { topPct: 1.63, heightPct: 7.2 }
          }
        },
        {
          index: "03",
          nameZh: "客户徽标与智能体能力展示",
          nameEn: "Logo Strip & Agent Showcase",
          layoutZh: "舞台加卡片",
          layoutEn: "Stage + Card Rail",
          noteZh: "白底单色 B2B 客户标墙下接电光紫放射线对话控制台与 1px 细框浅紫智能体功能卡片轮播。",
          noteEn: "Monochrome customer logos lead into an interactive violet prompt console and 1px bordered agent capability cards.",
          bounds: {
            desktop: { topPct: 11.25, heightPct: 31.86 },
            mobile: { topPct: 8.83, heightPct: 30.78 }
          }
        },
        {
          index: "04",
          nameZh: "三栏虚线集成目录网格",
          nameEn: "3-Col Dashed Integration Matrix",
          layoutZh: "三列虚线表",
          layoutEn: "3-Col Dashed Grid",
          noteZh: "纯白底板上以极细虚线格排布 Slack、Salesforce、Claude、MCP 等 23 项工具与右侧大写等宽分类标签。",
          noteEn: "Hairline dashed 3-column directory mapping 23 channel, CRM, warehouse, and LLM connectors with uppercase category tags.",
          bounds: {
            desktop: { topPct: 43.11, heightPct: 11.26 },
            mobile: { topPct: 39.61, heightPct: 17.98 }
          }
        },
        {
          index: "05",
          nameZh: "透视放射线客户引言横幅",
          nameEn: "Radial Perspective Quote Band",
          layoutZh: "嵌白双栏卡",
          layoutEn: "Inset Quote Card",
          noteZh: "淡薰衣草蓝 #DBE1FF 底板叠加透视放射紫线，居中嵌白卡片左排 Cognition 证言，右配蓝紫双色调摄影。",
          noteEn: "Periwinkle #DBE1FF band with radial violet guide lines framing a crisp white Cognition quote card and duotone photo.",
          bounds: {
            desktop: { topPct: 54.37, heightPct: 11.74 },
            mobile: { topPct: 57.59, heightPct: 8.2 }
          }
        },
        {
          index: "06",
          nameZh: "三列细框最新动态与研报",
          nameEn: "3-Col Latest Releases Grid",
          layoutZh: "三列细框卡",
          layoutEn: "3-Col Hairline",
          noteZh: "左对齐 42px 章节标题配右上纯黑按钮，下方三张等宽直角细框文章卡，右下角统一配 45 度跳转箭头。",
          noteEn: "Left-aligned heading with black resource CTA above three sharp-cornered hairline cards anchored by diagonal arrows.",
          bounds: {
            desktop: { topPct: 66.11, heightPct: 9.54 },
            mobile: { topPct: 65.79, heightPct: 14.61 }
          }
        },
        {
          index: "07",
          nameZh: "暗紫光晕底部转化横幅",
          nameEn: "Dark Violet Closing CTA",
          layoutZh: "居中暗底栏",
          layoutEn: "Centered Dark CTA",
          noteZh: "深黑底板叠加水平电光紫光带，居中白色大标题与纯白直角 Book a demo 行动按钮。",
          noteEn: "Near-black canvas sliced by a luminous violet horizon band centering display copy and a sharp white CTA button.",
          bounds: {
            desktop: { topPct: 75.65, heightPct: 10 },
            mobile: { topPct: 80.4, heightPct: 7.61 }
          }
        },
        {
          index: "08",
          nameZh: "纯黑多栏架构页脚",
          nameEn: "Black Multi-Column Footer",
          layoutZh: "品牌加多列",
          layoutEn: "Brand + 4-Col",
          noteZh: "纯黑 #000000 底板左侧品牌标志与标语，右侧分 AI & Agents、Resources、Compare、Legal 等细字目录，移动端折叠为手风琴。",
          noteEn: "Pure #000000 footer pairing brand mark and tagline with clean gray sitemap columns that collapse into accordions on mobile.",
          bounds: {
            desktop: { topPct: 85.65, heightPct: 14.35 },
            mobile: { topPct: 88.01, heightPct: 11.99 }
          }
        }
      ]
    },
    {
      id: "integrations",
      titleZh: "生态集成",
      titleEn: "Integrations",
      path: "/integrations",
      url: "https://www.usepylon.com/integrations",
      desktopImg: "/catalog/pylon/pages/integrations-desktop.jpg",
      mobileImg: "/catalog/pylon/pages/integrations-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "黑色悬浮导航栏",
          nameEn: "Floating Black Navbar",
          layoutZh: "单行悬浮条",
          layoutEn: "Floating Bar",
          noteZh: "无顶部公告条，独立纯黑悬浮导航栏承载品牌标志、7 项主导航及双演示入口。",
          noteEn: "Standalone rounded black navbar spanning brand mark, 7 navigation links, and Sign in / Book a demo controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.75 },
            mobile: { topPct: 0, heightPct: 0.45 }
          }
        },
        {
          index: "02",
          nameZh: "电光紫放射线集成首屏",
          nameEn: "Radial Violet Integrations Hero",
          layoutZh: "单栏居中式",
          layoutEn: "Centered Hero",
          noteZh: "电光紫 #5D4DFC 放射光束背景上居中排布大字标题与生态连接导语，视觉直入目录。",
          noteEn: "Radiating #5D4DFC violet starburst background centering display typography and ecosystem summary copy.",
          bounds: {
            desktop: { topPct: 0.75, heightPct: 5.31 },
            mobile: { topPct: 0.45, heightPct: 4.21 }
          }
        },
        {
          index: "03",
          nameZh: "左编号目录与十二类集成网格",
          nameEn: "Numbered Rail & Integration Grid",
          layoutZh: "左锚右三列",
          layoutEn: "Rail + 3-Col Grid",
          noteZh: "桌面端左侧 01–12 编号索引栏联动右侧 3 列 1px 细框生态卡片，涵盖 LLM、消息、CRM、工单与数仓。",
          noteEn: "Numbered 01–12 category rail paired with hairline 3-column cards spanning LLMs, Messaging, CRM, Issue Tracking, and Data Warehouses.",
          bounds: {
            desktop: { topPct: 6.06, heightPct: 80.16 },
            mobile: { topPct: 4.66, heightPct: 89.48 }
          }
        },
        {
          index: "04",
          nameZh: "暗紫收尾转化与黑色页脚",
          nameEn: "Closing CTA & Black Footer",
          layoutZh: "暗底加多列",
          layoutEn: "CTA + Footer",
          noteZh: "沿用首页统一的暗紫水平光束转化带与纯黑多栏站点地图页脚。",
          noteEn: "Consistent dark violet horizon conversion banner seamlessly transitioning into the pure black multi-column footer.",
          bounds: {
            desktop: { topPct: 86.22, heightPct: 13.78 },
            mobile: { topPct: 94.14, heightPct: 5.86 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pylon-sec-01",
      index: "01",
      nameZh: "公告条、悬浮黑顶栏与光束首屏",
      nameEn: "Banner, Floating Nav & Violet Hero",
      selector: "<section>",
      bbox: "1440 × 675px (y: 0px)",
      img: "/catalog/pylon/sections/01-section.webp",
      noteZh: "深靛紫公告条 + 纯黑悬浮导航 + 电光紫 #5D4DFC 动感横向光束首屏，左下 72px 白字主标题配右下邮箱表单。",
      noteEn: "Indigo announcement bar + black floating nav over an electric violet #5D4DFC motion hero with 72px headline and email input."
    },
    {
      id: "pylon-sec-02",
      index: "02",
      nameZh: "单色 B2B 客户徽标横条",
      nameEn: "Monochrome B2B Logo Strip",
      selector: "<section>",
      bbox: "1440 × 246px (y: 675px)",
      img: "/catalog/pylon/sections/02-section.webp",
      noteZh: "纯白 #FFFFFF 画布两端渐隐的单色灰度客户标墙，标注 1,800+ B2B 企业背书。",
      noteEn: "Pure #FFFFFF canvas with edge-faded grayscale B2B customer logos anchoring 1,800+ enterprise proof."
    },
    {
      id: "pylon-sec-03",
      index: "03",
      nameZh: "电光紫放射线智能体交互舞台",
      nameEn: "Radial Violet Agent Prompt Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 921px)",
      img: "/catalog/pylon/sections/03-section.webp",
      noteZh: "电光紫放射光束承载居中自然语言指令输入框与半透明白细线指令列表，下方配四段细线进度标签。",
      noteEn: "Violet starburst panel hosting a centered prompt box, translucent hairline command rows, and 4-tab progress rail below."
    },
    {
      id: "pylon-sec-04",
      index: "04",
      nameZh: "三栏虚线生态数据集成表",
      nameEn: "3-Column Dashed Integration Table",
      selector: "<section>",
      bbox: "1440 × 676px (y: 2587px)",
      img: "/catalog/pylon/sections/04-section.webp",
      noteZh: "以极细虚线框规整排列 23 项渠道、CRM 与 AI 工具图标，右侧以等宽大写微标标注系统类别。",
      noteEn: "Crisp dashed-border 3-column grid indexing 23 connectors with right-aligned uppercase mono category labels."
    },
    {
      id: "pylon-sec-05",
      index: "05",
      nameZh: "放射线淡紫客户引言卡",
      nameEn: "Radial Periwinkle Testimonial Card",
      selector: "<section>",
      bbox: "1440 × 704px (y: 3263px)",
      img: "/catalog/pylon/sections/05-section.webp",
      noteZh: "淡薰衣草蓝 #DBE1FF 放射透视底纹内嵌纯白直角卡片，左文右紫调摄影形成鲜明层次。",
      noteEn: "Periwinkle #DBE1FF radial perspective backdrop framing an inset white quote card with violet duotone photography."
    },
    {
      id: "pylon-sec-06",
      index: "06",
      nameZh: "三列直角细框动态卡片组",
      nameEn: "3-Column Hairline Releases Grid",
      selector: "<section>",
      bbox: "1440 × 573px (y: 3967px)",
      img: "/catalog/pylon/sections/06-section.webp",
      noteZh: "零阴影、1px #DFDFDF 细灰边框三列等宽卡片，大写微标配右下 45 度跳转箭头。",
      noteEn: "Zero-shadow 1px #DFDFDF hairline 3-column cards pairing uppercase category labels with diagonal jump arrows."
    }
  ],
  measuredColors: [
    {
      roleZh: "主体画布纯白",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "44.4%"
    },
    {
      roleZh: "深墨黑功能与暗段底",
      roleEn: "Obsidian Dark Surface",
      cssVar: "--brand-dark-surface",
      hex: "#121212",
      share: "18.7%"
    },
    {
      roleZh: "导航与页脚纯黑底",
      roleEn: "Pure Black Bar & Footer",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "14.6%"
    },
    {
      roleZh: "浅薰衣草紫功能卡底",
      roleEn: "Periwinkle Tint Surface",
      cssVar: "--brand-tint",
      hex: "#DBE1FF",
      share: "11.0%"
    },
    {
      roleZh: "品牌电光紫主强调色",
      roleEn: "Electric Violet Accent",
      cssVar: "--brand-accent",
      hex: "#5D4DFC",
      share: "10.5%"
    },
    {
      roleZh: "顶部通告深靛紫",
      roleEn: "Deep Indigo Banner",
      cssVar: "--brand-banner",
      hex: "#260072",
      share: "0.8%"
    },
    {
      roleZh: "1px 细灰网格边框",
      roleEn: "1px Neutral Grid Border",
      cssVar: "--brand-border",
      hex: "#DFDFDF",
      share: "—",
    },
    {
      roleZh: "次级说明中灰字",
      roleEn: "Muted Secondary Copy",
      cssVar: "--brand-muted",
      hex: "#484848",
      share: "—"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Die Grotesk Vf Roman",
      freeAlternative: "Inter",
      size: "72px",
      weight: "500",
      lineHeight: "72px (1.00)",
      tracking: "0.4px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 72px; font-weight: 500; line-height: 1; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Die Grotesk Vf Roman",
      freeAlternative: "Inter",
      size: "42px",
      weight: "400",
      lineHeight: "42px (1.00)",
      tracking: "0.4px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 42px; font-weight: 400; line-height: 1; letter-spacing: -0.015em; color: #121212;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Die Grotesk Vf Roman",
      freeAlternative: "Inter",
      size: "16px",
      weight: "300",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #121212;"
    },
    {
      level: "Category Tag & Index",
      detectedFamily: "Die Grotesk Vf Roman",
      freeAlternative: "JetBrains Mono",
      size: "11px",
      weight: "500",
      lineHeight: "16px (1.45)",
      tracking: "0.08em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #575757;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "悬浮纯黑导航栏容器",
      targetEn: "Floating Black Navbar Shell",
      radius: "6px",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      shadow: "0 12px 32px rgba(0, 0, 0, 0.28)",
      extra: "height: 56px · background: #000000",
      cssSnippet: "height: 56px; border-radius: 6px; background: #000000; border: 1px solid rgba(255, 255, 255, 0.14); padding: 0 20px;"
    },
    {
      targetZh: "直角细框动态与集成卡",
      targetEn: "Sharp Hairline Content Card",
      radius: "4px",
      border: "1px solid #DFDFDF",
      shadow: "none",
      extra: "background: #FFFFFF · padding: 24px",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DFDFDF; border-radius: 4px; padding: 24px;"
    },
    {
      targetZh: "直角高反差行动按钮",
      targetEn: "Sharp High-Contrast CTA",
      radius: "4px",
      border: "1px solid #121212",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 4px; background: #121212; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "实心黑色主行动按钮（Book a demo）",
      targetEn: "Solid Black Primary CTA",
      restBg: "#121212",
      restBorder: "#121212",
      restColor: "#FFFFFF",
      hoverBg: "#5D4DFC",
      hoverBorder: "#5D4DFC",
      hoverColor: "#FFFFFF",
      transition: "180ms ease-out",
      cssSnippet: ".pylon-cta { background: #121212; color: #FFFFFF; border-radius: 4px; transition: background-color 180ms ease-out; }\n.pylon-cta:hover { background: #5D4DFC; }"
    },
    {
      targetZh: "1px 细灰边框生态集成与文章卡",
      targetEn: "Hairline Integration & Post Card",
      restBg: "#FFFFFF",
      restBorder: "#DFDFDF",
      restColor: "#121212",
      hoverBg: "#F7F8FC",
      hoverBorder: "#5D4DFC",
      hoverColor: "#121212",
      transition: "160ms ease",
      cssSnippet: ".pylon-card { background: #FFFFFF; border: 1px solid #DFDFDF; transition: border-color 160ms ease, background-color 160ms ease; }\n.pylon-card:hover { background: #F7F8FC; border-color: #5D4DFC; }"
    }
  ]
};
