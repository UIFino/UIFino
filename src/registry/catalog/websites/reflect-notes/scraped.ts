import type { CatalogScrapedData } from "@/core/design-md";

export const reflectNotesScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://reflect.app/",
      desktopImg: "/catalog/reflect-notes/pages/home-desktop.jpg",
      mobileImg: "/catalog/reflect-notes/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "星环首屏与工作台预览",
          nameEn: "Eclipse Hero & App Preview",
          layoutZh: "居中纵排",
          layoutEn: "Centered Stack",
          noteZh: "以 72px 居中标题、发光紫色日蚀光环与完整暗色笔记界面确立第一眼宇宙感。",
          noteEn: "Centered 72px display headline over a luminous violet eclipse ring and live dark editor mockup.",
          bounds: {
            desktop: { topPct: 0, heightPct: 11.61 },
            mobile: { topPct: 0, heightPct: 9.24 }
          }
        },
        {
          index: "02",
          nameZh: "核心特性图标带",
          nameEn: "Core Feature Icon Strip",
          layoutZh: "多列网格",
          layoutEn: "Icon Grid",
          noteZh: "在首屏下方紧凑呈现同步、双向链接与端到端加密等关键能力。",
          noteEn: "Compact horizontal capability band introducing sync, backlinks, and privacy highlights.",
          bounds: {
            desktop: { topPct: 11.61, heightPct: 3.29 },
            mobile: { topPct: 9.24, heightPct: 1.53 }
          }
        },
        {
          index: "03",
          nameZh: "AI 写作助手演示",
          nameEn: "AI Assistant Showcase",
          layoutZh: "大图聚焦",
          layoutEn: "Centered Demo",
          noteZh: "展示语音转写、摘要提炼与自定义提示词在笔记流中的沉浸交互。",
          noteEn: "Interactive showcase highlighting voice transcription, summarization, and custom AI prompts.",
          bounds: {
            desktop: { topPct: 14.9, heightPct: 10.99 },
            mobile: { topPct: 10.77, heightPct: 14.16 }
          }
        },
        {
          index: "04",
          nameZh: "光束知识图谱板块",
          nameEn: "Superpowers Beam Section",
          layoutZh: "光束叙事",
          layoutEn: "Beam Narrative",
          noteZh: "以垂落紫色激光光束衔接日历、网络关联与思考工作流介绍。",
          noteEn: "Vertical violet light beam anchoring calendar integration and networked thinking workflows.",
          bounds: {
            desktop: { topPct: 25.89, heightPct: 10.41 },
            mobile: { topPct: 24.93, heightPct: 12.68 }
          }
        },
        {
          index: "05",
          nameZh: "信息永不丢失矩阵",
          nameEn: "Never Lose Information Grid",
          layoutZh: "三列卡片",
          layoutEn: "Feature Grid",
          noteZh: "以径向同心圆环烘托离线访问、版本历史与跨端检索能力矩阵。",
          noteEn: "Concentric halo backdrop framing offline reliability, history, and instant search tiles.",
          bounds: {
            desktop: { topPct: 36.3, heightPct: 9.1 },
            mobile: { topPct: 37.61, heightPct: 9.71 }
          }
        },
        {
          index: "06",
          nameZh: "本地 Markdown 文件",
          nameEn: "Local Markdown Storage",
          layoutZh: "单栏聚焦",
          layoutEn: "Single Focus",
          noteZh: "突出开源本地优先存储与加密同步机制，打消长期数据锁定顾虑。",
          noteEn: "Highlights open-source local Markdown ownership and encrypted sync for long-term trust.",
          bounds: {
            desktop: { topPct: 45.4, heightPct: 7.08 },
            mobile: { topPct: 47.32, heightPct: 4.83 }
          }
        },
        {
          index: "07",
          nameZh: "设备与版本选择",
          nameEn: "Device & Plan Selector",
          layoutZh: "双卡对比",
          layoutEn: "Dual Cards",
          noteZh: "并列对比 Mac 免费开源版与移动端订阅方案，引导快速下载上手。",
          noteEn: "Dual comparison contrasting free Mac open-source build against paid mobile subscriptions.",
          bounds: {
            desktop: { topPct: 52.48, heightPct: 9.93 },
            mobile: { topPct: 52.15, heightPct: 10.72 }
          }
        },
        {
          index: "08",
          nameZh: "口碑学院与全站页脚",
          nameEn: "Reviews, Academy & Footer",
          layoutZh: "复合收尾",
          layoutEn: "Closing Stack",
          noteZh: "汇集旧版迁移提示、用户评价、团队分布、笔记学院、底部光环 CTA 与完整页脚。",
          noteEn: "Brings together Classic migration note, testimonials, team map, academy, closing CTA, and footer.",
          bounds: {
            desktop: { topPct: 62.41, heightPct: 37.59 },
            mobile: { topPct: 62.87, heightPct: 37.13 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "reflect-notes-sec-01",
      index: "01",
      nameZh: "星环首屏英雄区",
      nameEn: "Eclipse Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/reflect-notes/sections/01-section.webp",
      noteZh: "深空底色配合紫色日蚀光环与居中大标题，迅速传递专注、安静的思考氛围。",
      noteEn: "Deep cosmic canvas with violet eclipse ring framing the centered hero headline and app preview."
    },
    {
      id: "reflect-notes-sec-02",
      index: "02",
      nameZh: "特性概览横带",
      nameEn: "Feature Overview Strip",
      selector: "<section>",
      bbox: "1440 × 392px (y: 1385px)",
      img: "/catalog/reflect-notes/sections/02-section.webp",
      noteZh: "承接首屏应用预览，以简洁细线图标与短句汇总核心亮点。",
      noteEn: "Follows the hero window with concise hairline icons and scannable feature summaries."
    },
    {
      id: "reflect-notes-sec-03",
      index: "03",
      nameZh: "AI 助手能力区",
      nameEn: "AI Assistant Section",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1777px)",
      img: "/catalog/reflect-notes/sections/03-section.webp",
      noteZh: "利用紫色微光背景与透明描边浮层展现内置 AI 写作与摘要工作流。",
      noteEn: "Soft violet glow and hairline glass overlay presenting built-in AI editing and summarization."
    },
    {
      id: "reflect-notes-sec-04",
      index: "04",
      nameZh: "光束叙事转场",
      nameEn: "Beam Narrative Transition",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3088px)",
      img: "/catalog/reflect-notes/sections/04-section.webp",
      noteZh: "纵向汇聚光束制造视觉停顿，把读者视线从 AI 功能自然引向知识网络。",
      noteEn: "Vertical violet beam creates dramatic pacing, guiding attention into connected workflows."
    },
    {
      id: "reflect-notes-sec-05",
      index: "05",
      nameZh: "同心圆安全与检索",
      nameEn: "Concentric Reliability Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4329px)",
      img: "/catalog/reflect-notes/sections/05-section.webp",
      noteZh: "低透明度同心圆弧搭配清晰字重对比，突出稳定可靠的长期记录承诺。",
      noteEn: "Subtle concentric radar arcs paired with crisp type contrast reinforcing dependable capture."
    },
    {
      id: "reflect-notes-sec-06",
      index: "06",
      nameZh: "本地文件与隐私",
      nameEn: "Local Files & Privacy",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5415px)",
      img: "/catalog/reflect-notes/sections/06-section.webp",
      noteZh: "以极简暗色面板说明本地 Markdown 存储与加密同步机制，建立信任感。",
      noteEn: "Minimal dark showcase explaining local Markdown files and encrypted ownership."
    }
  ],
  measuredColors: [
    {
      roleZh: "星夜深紫画布底色",
      roleEn: "Cosmic Void Canvas",
      cssVar: "--brand-canvas",
      hex: "#030014",
      share: "99.9%"
    },
    {
      roleZh: "电光鸢尾主强调色",
      roleEn: "Electric Iris Accent",
      cssVar: "--brand-accent",
      hex: "#6D48FF",
      share: "0.5%"
    },
    {
      roleZh: "靛蓝脉冲辅色",
      roleEn: "Indigo Pulse",
      cssVar: "--brand-surface",
      hex: "#5046E4",
      share: "0.5%"
    },
    {
      roleZh: "星光纯白标题文本",
      roleEn: "Starlight White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "159 hits"
    },
    {
      roleZh: "薰衣草柔光正文",
      roleEn: "Lavender Tint Copy",
      cssVar: "--brand-muted",
      hex: "#EFEDFD",
      share: "53 hits"
    },
    {
      roleZh: "兰雾紫高光辅助字",
      roleEn: "Orchid Glow Text",
      cssVar: "--brand-border",
      hex: "#9382FF",
      share: "10 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "AeonikPro",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "500",
      lineHeight: "80px (1.11)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 500; line-height: 80px; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "AeonikPro",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "500",
      lineHeight: "64px (1.14)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 64px; letter-spacing: -0.015em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "AeonikPro",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "500",
      lineHeight: "40px (1.25)",
      tracking: "-0.01em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 500; line-height: 40px; letter-spacing: -0.01em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter V",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 24px; color: #EFEDFD;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "玻璃细线卡片",
      targetEn: "Glass Hairline Card",
      radius: "16px",
      border: "1px solid rgba(255, 255, 255, 0.10)",
      shadow: "none",
      extra: "padding: 24px · background: #0B0622",
      cssSnippet:
        "background: #0B0622; border: 1px solid rgba(255, 255, 255, 0.10); border-radius: 16px; padding: 24px;"
    },
    {
      targetZh: "紫光描边面板",
      targetEn: "Lavender Rim Panel",
      radius: "20px",
      border: "1px solid rgba(196, 187, 255, 0.10)",
      shadow: "0 0 80px rgba(109, 72, 255, 0.18)",
      extra: "padding: 32px",
      cssSnippet:
        "border: 1px solid rgba(196, 187, 255, 0.10); border-radius: 20px; padding: 32px; box-shadow: 0 0 80px rgba(109, 72, 255, 0.18);"
    },
    {
      targetZh: "主操作发光胶囊",
      targetEn: "Primary Glow Pill",
      radius: "9999px",
      border: "1px solid rgba(196, 187, 255, 0.25)",
      shadow: "0 0 24px rgba(109, 72, 255, 0.35)",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 9999px; background: #6D48FF; color: #FFFFFF; border: 1px solid rgba(196, 187, 255, 0.25); box-shadow: 0 0 24px rgba(109, 72, 255, 0.35);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主操作按钮（Download Reflect）",
      targetEn: "Primary Glow Pill CTA",
      restBg: "#6D48FF",
      restBorder: "rgba(196, 187, 255, 0.25)",
      restColor: "#FFFFFF",
      hoverBg: "#5046E4",
      hoverBorder: "rgba(196, 187, 255, 0.45)",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".reflect-btn { background: #6D48FF; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease, box-shadow 180ms ease; }\n.reflect-btn:hover { background: #5046E4; box-shadow: 0 0 32px rgba(109, 72, 255, 0.45); }"
    },
    {
      targetZh: "功能特性玻璃卡片",
      targetEn: "Feature Glass Tile",
      restBg: "#0B0622",
      restBorder: "rgba(255, 255, 255, 0.10)",
      restColor: "#EFEDFD",
      hoverBg: "#140E33",
      hoverBorder: "rgba(147, 130, 255, 0.38)",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet:
        ".reflect-tile { background: #0B0622; border: 1px solid rgba(255, 255, 255, 0.10); border-radius: 16px; transition: border-color 200ms ease, background-color 200ms ease; }\n.reflect-tile:hover { background: #140E33; border-color: rgba(147, 130, 255, 0.38); }"
    }
  ]
};
