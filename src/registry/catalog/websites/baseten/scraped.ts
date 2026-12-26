import type { CatalogScrapedData } from "@/core/design-md";

export const basetenScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1368px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.baseten.co/",
      desktopImg: "/catalog/baseten/pages/home-desktop.webp",
      mobileImg: "/catalog/baseten/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简像素标顶栏",
          nameEn: "Minimal Pixel-Mark Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，纯白底板搭配像素阶梯 baseten 标识、简洁导航与 0px 直角浅灰绿按钮。",
          noteEn: "72px stark white navbar featuring the stepped pixel baseten mark, clean links, and sharp 0px-radius CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.29 },
            mobile: { topPct: 0, heightPct: 1.38 }
          }
        },
        {
          index: "02",
          nameZh: "巨幅标题首屏与客户标志栏",
          nameEn: "104px Hero & Customer Strip",
          layoutZh: "左字右块图",
          layoutEn: "Split Hero",
          noteZh: "104px 常规字重超紧字距主标题配合荧光绿/粉蓝/墨黑等距几何块，下接单色企业标志矩阵。",
          noteEn: "104px regular-weight tight-tracked headline paired with mint/blue/black isometric geometry and logo strip.",
          bounds: {
            desktop: { topPct: 1.29, heightPct: 20.06 },
            mobile: { topPct: 1.38, heightPct: 22.4 }
          }
        },
        {
          index: "03",
          nameZh: "核心推理宣言文字带",
          nameEn: "Durable Intelligence Statement",
          layoutZh: "单栏大段字",
          layoutEn: "Editorial Lead",
          noteZh: "大面积留白承载精准克制的平台宣言，建立工程权威感。",
          noteEn: "Generous white space framing a concise platform positioning statement.",
          bounds: {
            desktop: { topPct: 21.35, heightPct: 9.18 },
            mobile: { topPct: 23.78, heightPct: 10.5 }
          }
        },
        {
          index: "04",
          nameZh: "全场景 AI 工作负载网格",
          nameEn: "AI Workload Isometric Cards",
          layoutZh: "三列方块格",
          layoutEn: "3-Col Grid",
          noteZh: "纯黑、亮薄荷绿与浅粉紫等距几何插画直白拆解训练、推理与定制执行工作流。",
          noteEn: "Crisp isometric block illustrations in mint, black, and lavender separating core AI inference workloads.",
          bounds: {
            desktop: { topPct: 30.53, heightPct: 19.21 },
            mobile: { topPct: 34.28, heightPct: 19.69 }
          }
        },
        {
          index: "05",
          nameZh: "生产指标与纯黑巨标页脚",
          nameEn: "Production Metrics & Dark Foot",
          layoutZh: "指标加暗底",
          layoutEn: "KPI + Footer",
          noteZh: "99.99% 等宽性能指标衔接结尾转化区与纯黑底巨幅白色 baseten 字标页脚。",
          noteEn: "99.99% tabular uptime metrics leading into a bold black footer crowned by the massive white baseten wordmark.",
          bounds: {
            desktop: { topPct: 49.74, heightPct: 50.26 },
            mobile: { topPct: 53.97, heightPct: 46.03 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.baseten.co/pricing/",
      desktopImg: "/catalog/baseten/pages/pricing-desktop.webp",
      mobileImg: "/catalog/baseten/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简像素标顶栏",
          nameEn: "Minimal Pixel-Mark Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，与首页保持完全统一的直角极简导航。",
          noteEn: "72px sharp monochrome global navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.03 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "定价首屏与起步双卡",
          nameEn: "Pricing Hero & Starter Cards",
          layoutZh: "双列微彩卡",
          layoutEn: "2-Col Tiers",
          noteZh: "浅薄荷绿 #D7FACE 与中性浅灰绿 #F1F5F0 锐角卡片区分按量起步与定制企业算力。",
          noteEn: "Sharp-cornered #D7FACE mint and #F1F5F0 stone cards contrasting pay-as-you-go vs. reserved capacity.",
          bounds: {
            desktop: { topPct: 1.03, heightPct: 13.69 },
            mobile: { topPct: 0.7, heightPct: 10.97 }
          }
        },
        {
          index: "03",
          nameZh: "GPU 与模型 API 费率总表",
          nameEn: "GPU & Model API Rate Tables",
          layoutZh: "多表分组列",
          layoutEn: "Rate Tables",
          noteZh: "以 Geist Mono 等宽字体严格对齐每小时 GPU 单价与百万 Token 费率。",
          noteEn: "Geist Mono tabular tables aligning per-hour GPU compute and per-million-token API pricing.",
          bounds: {
            desktop: { topPct: 14.72, heightPct: 62.09 },
            mobile: { topPct: 11.67, heightPct: 72.78 }
          }
        },
        {
          index: "04",
          nameZh: "粉彩几何转化与纯黑页脚",
          nameEn: "Capacity CTA & Dark Footer",
          layoutZh: "彩块加暗底",
          layoutEn: "CTA + Footer",
          noteZh: "淡粉彩几何切片视觉引出算力预订入口，下方接纯黑巨幅 baseten 字标页脚。",
          noteEn: "Pastel geometric graphic framing reserved-capacity sales above the stark black baseten footer.",
          bounds: {
            desktop: { topPct: 76.81, heightPct: 23.19 },
            mobile: { topPct: 84.45, heightPct: 15.55 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog/",
      url: "https://www.baseten.co/changelog/",
      desktopImg: "/catalog/baseten/pages/changelog-desktop.webp",
      mobileImg: "/catalog/baseten/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简像素标顶栏",
          nameEn: "Minimal Pixel-Mark Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，统一全站直角网格边界。",
          noteEn: "72px consistent global navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.83 },
            mobile: { topPct: 0, heightPct: 2.62 }
          }
        },
        {
          index: "02",
          nameZh: "更新日志主标题区",
          nameEn: "Changelog Title Banner",
          layoutZh: "单栏左对齐",
          layoutEn: "Title Banner",
          noteZh: "极简无衬线大字配清爽等宽日期标签。",
          noteEn: "Crisp left-aligned display title leading directly into release notes.",
          bounds: {
            desktop: { topPct: 2.83, heightPct: 6.57 },
            mobile: { topPct: 2.62, heightPct: 4.68 }
          }
        },
        {
          index: "03",
          nameZh: "左日期轴版本更新流",
          nameEn: "Release Timeline Stream",
          layoutZh: "左窄右宽流",
          layoutEn: "2-Col Timeline",
          noteZh: "按时间倒序展示模型下线通告、限流策略与 Serverless Loops 新功能卡片。",
          noteEn: "Reverse-chronological timeline pairing mono date markers with concise engineering updates.",
          bounds: {
            desktop: { topPct: 9.4, heightPct: 30.21 },
            mobile: { topPct: 7.3, heightPct: 31.89 }
          }
        },
        {
          index: "04",
          nameZh: "结尾转化与纯黑巨标页脚",
          nameEn: "Closing CTA & Dark Footer",
          layoutZh: "彩块加暗底",
          layoutEn: "CTA + Footer",
          noteZh: "橙色等距方块收尾横幅衔接全站纯黑巨幅 baseten 字标页脚。",
          noteEn: "Warm orange isometric CTA block anchored by the monumental black baseten footer.",
          bounds: {
            desktop: { topPct: 39.61, heightPct: 60.39 },
            mobile: { topPct: 39.19, heightPct: 60.81 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/guides/",
      url: "https://www.baseten.co/guides/",
      desktopImg: "/catalog/baseten/pages/docs-desktop.webp",
      mobileImg: "/catalog/baseten/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简像素标顶栏",
          nameEn: "Minimal Pixel-Mark Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，统一全站导航规范。",
          noteEn: "72px consistent global navigation header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.32 },
            mobile: { topPct: 0, heightPct: 2.26 }
          }
        },
        {
          index: "02",
          nameZh: "工程指南几何封图网格",
          nameEn: "Engineering Guides Card Grid",
          layoutZh: "三列卡片格",
          layoutEn: "3-Col Cards",
          noteZh: "以薄荷绿、亮青蓝与纯黑等距图形构成极具辨识度的 AI 工程指南封面墙。",
          noteEn: "Distinctive mint, cyan, and obsidian graphic thumbnails organizing deep technical AI guides.",
          bounds: {
            desktop: { topPct: 3.32, heightPct: 52.79 },
            mobile: { topPct: 2.26, heightPct: 68.74 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑巨幅字标页脚",
          nameEn: "Monumental Black Footer",
          layoutZh: "全幅暗页脚",
          layoutEn: "Dark Footer",
          noteZh: "全站统一的纯黑 baseten 巨标页脚收束指南列表。",
          noteEn: "Sitewide black footer with oversized white baseten wordmark.",
          bounds: {
            desktop: { topPct: 56.11, heightPct: 43.89 },
            mobile: { topPct: 71, heightPct: 29 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "baseten-sec-01",
      index: "01",
      nameZh: "纯白直角像素标顶栏",
      nameEn: "Sharp Monochrome Top Header",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/baseten/sections/01-header.webp",
      noteZh: "实测 72px 纯白顶栏，左侧像素阶梯徽标，全栏零圆角与 Geist Mono 眉标质感。",
      noteEn: "Measured 72px white navbar featuring the pixel-stepped mark and razor-sharp 0px geometry."
    },
    {
      id: "baseten-sec-02",
      index: "02",
      nameZh: "104px 巨幅标题首屏舞台",
      nameEn: "104px Display Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 72px)",
      img: "/catalog/baseten/sections/02-section.webp",
      noteZh: "104px 超紧负字距标题左对齐，右侧碰撞薄荷绿 #D7FACE 与墨黑等距几何块。",
      noteEn: "Monumental 104px tight-tracked display headline paired with crisp mint and black isometric blocks."
    },
    {
      id: "baseten-sec-03",
      index: "03",
      nameZh: "核心推理平台宣言区",
      nameEn: "Platform Positioning Statement",
      selector: "<section>",
      bbox: "1440 × 418px (y: 1196px)",
      img: "/catalog/baseten/sections/04-section.webp",
      noteZh: "极致克制的大留白正文陈述区，配合 1px #E3EAE1 淡灰绿网格线分割。",
      noteEn: "Generous gallery whitespace framing the core inference statement separated by 1px #E3EAE1 hairlines."
    },
    {
      id: "baseten-sec-04",
      index: "04",
      nameZh: "AI 工作负载等距方块展台",
      nameEn: "Workload Isometric Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1710px)",
      img: "/catalog/baseten/sections/06-section.webp",
      noteZh: "荧光绿 #19E76E、淡薄荷 #D7FACE 与纯黑等距模块形成冷峻前卫的工业 AI 视觉。",
      noteEn: "Vivid #19E76E green, #D7FACE mint, and black isometric graphics defining each AI workload."
    }
  ],
  measuredColors: [
    {
      roleZh: "画廊纯白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--baseten-canvas",
      hex: "#FFFFFF",
      share: "85.2%"
    },
    {
      roleZh: "纯黑页脚与墨字",
      roleEn: "Obsidian Ink & Footer",
      cssVar: "--baseten-black",
      hex: "#000000",
      share: "5.7%"
    },
    {
      roleZh: "淡薄荷绿功能底",
      roleEn: "Soft Mint Highlight",
      cssVar: "--baseten-mint",
      hex: "#D7FACE",
      share: "4.2%"
    },
    {
      roleZh: "灰绿 1px 细边框",
      roleEn: "Sage Hairline Border",
      cssVar: "--baseten-border",
      hex: "#E3EAE1",
      share: "2.7%"
    },
    {
      roleZh: "浅雾灰绿按钮底",
      roleEn: "Sage Stone Surface",
      cssVar: "--baseten-surface",
      hex: "#F1F5F0",
      share: "2%"
    },
    {
      roleZh: "冰蓝几何点缀底",
      roleEn: "Ice Blue Accent Wash",
      cssVar: "--baseten-ice",
      hex: "#D4EBFF",
      share: "0.5%"
    },
    {
      roleZh: "荧光绿信号强调",
      roleEn: "Signal Emerald Green",
      cssVar: "--baseten-signal",
      hex: "#19E76E",
      share: "0.4%"
    },
    {
      roleZh: "次级灰绿辅助字",
      roleEn: "Muted Sage Ink",
      cssVar: "--baseten-muted",
      hex: "#575D56",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "beausite",
      freeAlternative: "Plus Jakarta Sans",
      size: "103.97px",
      weight: "400",
      lineHeight: "103.97px (1.00)",
      tracking: "-3.12px (-0.03em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 104px; font-weight: 400; line-height: 1; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "Body Statement",
      detectedFamily: "beausite",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "400",
      lineHeight: "44px (1.10)",
      tracking: "-0.4px (-0.01em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 400; line-height: 1.1; letter-spacing: -0.01em; color: #000000;"
    },
    {
      level: "Kicker & Table Mono",
      detectedFamily: "geistMono",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "400",
      lineHeight: "14.4px (1.20)",
      tracking: "0.24px (0.02em)",
      cssSnippet:
        "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 12px; line-height: 1.2; letter-spacing: 0.02em; font-variant-numeric: tabular-nums; color: #000000;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 锐利直角行动按钮",
      targetEn: "0px Sharp Action Button",
      radius: "0px",
      border: "1px solid #E3EAE1",
      shadow: "none",
      extra: "height: 38px · padding: 0 14px · bg: #F1F5F0",
      cssSnippet:
        "height: 38px; padding: 0 14px; border-radius: 0px; background: #F1F5F0; color: #000000; border: 1px solid #E3EAE1;"
    },
    {
      targetZh: "淡薄荷绿直角特性卡",
      targetEn: "Mint Sharp Feature Block",
      radius: "0px",
      border: "1px solid #E3EAE1",
      shadow: "none",
      extra: "background: #D7FACE",
      cssSnippet:
        "background: #D7FACE; border: 1px solid #E3EAE1; border-radius: 0px; color: #000000;"
    },
    {
      targetZh: "纯黑巨幅字标页脚容器",
      targetEn: "Monumental Black Footer Band",
      radius: "0px",
      border: "1px solid #323432",
      shadow: "none",
      extra: "background: #000000 · wordmark: #FFFFFF",
      cssSnippet:
        "background: #000000; color: #FFFFFF; border-top: 1px solid #323432; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "灰绿直角次级按钮",
      targetEn: "Stone Sharp Action Button",
      restBg: "#F1F5F0",
      restBorder: "#E3EAE1",
      restColor: "#000000",
      hoverBg: "#D7FACE",
      hoverBorder: "#19E76E",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".baseten-btn { background: #F1F5F0; border: 1px solid #E3EAE1; color: #000000; border-radius: 0px; transition: all 150ms ease; }\n.baseten-btn:hover { background: #D7FACE; border-color: #19E76E; }"
    },
    {
      targetZh: "信号荧光绿主操作按钮",
      targetEn: "Signal Mint Primary CTA",
      restBg: "#19E76E",
      restBorder: "#19E76E",
      restColor: "#000000",
      hoverBg: "#12C95E",
      hoverBorder: "#12C95E",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".baseten-primary { background: #19E76E; color: #000000; border-radius: 0px; transition: background-color 150ms ease; }\n.baseten-primary:hover { background: #12C95E; }"
    }
  ]
};
