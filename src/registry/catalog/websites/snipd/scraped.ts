import type { CatalogScrapedData } from "@/core/design-md";

export const snipdScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1152px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.snipd.com/",
      desktopImg: "/catalog/snipd/pages/home-desktop.jpg",
      mobileImg: "/catalog/snipd/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗夜渐变英雄首屏",
          nameEn: "Midnight Podcast Hero",
          layoutZh: "双栏主首屏",
          layoutEn: "Split Hero",
          noteZh: "深邃夜蓝黑底（#101018）搭配 60px Inter 粗体主标与薄荷青绿（#A1F7C2）高光词，右置倾斜移动端播放器样机。",
          noteEn: "Deep midnight (#101018) hero stage pairing a bold 60px Inter headline with mint-green (#A1F7C2) accent copy and an angled phone preview.",
          bounds: {
            desktop: { topPct: 0, heightPct: 9.68 },
            mobile: { topPct: 0, heightPct: 5.62 }
          }
        },
        {
          index: "02",
          nameZh: "热门播客墙与 AI 笔记演示",
          nameEn: "Podcast Grid & AI Note Flows",
          layoutZh: "图墙加演示",
          layoutEn: "Wall + Flows",
          noteZh: "高密度彩色播客封面矩阵下方展开一键耳机摘录、AI 章节总结与播客对话等沉浸式双栏暗色功能块。",
          noteEn: "Vibrant podcast artwork grid followed by alternating dark feature splits for one-tap snips, AI transcripts, and episode chat.",
          bounds: {
            desktop: { topPct: 9.68, heightPct: 48.0 },
            mobile: { topPct: 5.62, heightPct: 49.0 }
          }
        },
        {
          index: "03",
          nameZh: "AI 能力矩阵与用户口碑",
          nameEn: "AI Capabilities & Testimonials",
          layoutZh: "网格加口碑",
          layoutEn: "Grid + Reviews",
          noteZh: "紧凑石板灰卡片（#1E2630 / #1F2937）规整罗列全部 AI 音频特性与长篇听众赞誉墙。",
          noteEn: "Slate cards (#1E2630 / #1F2937) structuring the AI feature index above a dense multi-column listener review wall.",
          bounds: {
            desktop: { topPct: 57.68, heightPct: 38.61 },
            mobile: { topPct: 54.62, heightPct: 39.25 }
          }
        },
        {
          index: "04",
          nameZh: "深灰多栏站点页脚",
          nameEn: "Compact Dark Footer",
          layoutZh: "多列暗页脚",
          layoutEn: "Dark Footer",
          noteZh: "收束于简洁深石板底色多栏导航与版权声明。",
          noteEn: "Clean compact slate footer organizing product links, downloads, and legal notices.",
          bounds: {
            desktop: { topPct: 96.29, heightPct: 3.71 },
            mobile: { topPct: 93.87, heightPct: 6.13 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.snipd.com/pricing",
      desktopImg: "/catalog/snipd/pages/pricing-desktop.webp",
      mobileImg: "/catalog/snipd/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗夜定价卡片与对比表",
          nameEn: "Dark Plans & Comparison Matrix",
          layoutZh: "卡片加对照",
          layoutEn: "Plans + Matrix",
          noteZh: "延续深蓝黑底板并列呈现免费与专业会员卡，紧接全功能对比矩阵、FAQ 与听众好评墙。",
          noteEn: "Consistent dark pricing layout featuring side-by-side plan cards, a crisp comparison table, FAQ accordion, and review wall.",
          bounds: {
            desktop: { topPct: 0, heightPct: 94.69 },
            mobile: { topPct: 0, heightPct: 93.04 }
          }
        },
        {
          index: "02",
          nameZh: "底部简洁导航页脚",
          nameEn: "Compact Dark Footer",
          layoutZh: "多列暗页脚",
          layoutEn: "Dark Footer",
          noteZh: "复用首页 345px 高简洁暗底页脚收束全页。",
          noteEn: "Shared dark footer anchoring the bottom of the pricing route.",
          bounds: {
            desktop: { topPct: 94.69, heightPct: 5.31 },
            mobile: { topPct: 93.04, heightPct: 6.96 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "sn-sec-01",
      index: "01",
      nameZh: "暗夜薄荷青品牌主首屏",
      nameEn: "Midnight Mint Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/snipd/sections/01-hero.webp",
      noteZh: "高对比深蓝黑（#101018）搭配薄荷青绿亮点，突显 AI 播客笔记定位。",
      noteEn: "High-contrast #101018 midnight backdrop with mint-green accents framing the AI podcast hero."
    },
    {
      id: "sn-sec-02",
      index: "02",
      nameZh: "高密度播客节目封面墙",
      nameEn: "Podcast Cover Wall",
      selector: "<div>",
      bbox: "1440 × 840px (y: 900px)",
      img: "/catalog/snipd/sections/02-podcasts.webp",
      noteZh: "深底衬托丰富色彩的方形播客专辑墙，天然形成强视觉冲击力。",
      noteEn: "Dark canvas lets colorful square podcast sleeves deliver effortless organic vibrancy."
    },
    {
      id: "sn-sec-03",
      index: "03",
      nameZh: "一键摘录与对话功能展示",
      nameEn: "One-Tap Snip & Chat UI",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1800px)",
      img: "/catalog/snipd/sections/03-features.webp",
      noteZh: "清晰移动端暗黑播放器截图演示核心知识提取交互。",
      noteEn: "Crisp dark-mode mobile UI previews walking through one-tap audio bookmarking and AI chat."
    },
    {
      id: "sn-sec-04",
      index: "04",
      nameZh: "AI 音频特性卡片矩阵",
      nameEn: "AI Feature Tile Matrix",
      selector: "<div>",
      bbox: "1440 × 840px (y: 5400px)",
      img: "/catalog/snipd/sections/04-ai-tools.webp",
      noteZh: "整齐排列的 #1E2630 石板灰圆角卡归纳转写、总结、同步等能力。",
      noteEn: "Tight grid of #1E2630 slate tiles cataloging transcription, summaries, and PKM exports."
    },
    {
      id: "sn-sec-05",
      index: "05",
      nameZh: "深色瀑布流听众口碑墙",
      nameEn: "Dark Testimonials Masonry",
      selector: "<div>",
      bbox: "1440 × 840px (y: 6550px)",
      img: "/catalog/snipd/sections/05-testimonials.webp",
      noteZh: "多列细边暗灰评价卡片密集呈现重度播客学习者的真实推荐。",
      noteEn: "Multi-column dark review grid presenting verified quotes from avid podcast learners."
    },
    {
      id: "sn-sec-06",
      index: "06",
      nameZh: "石板暗灰结构化页脚",
      nameEn: "Slate Site Footer",
      selector: "<footer>",
      bbox: "1440 × 345px (y: 8951px)",
      img: "/catalog/snipd/sections/06-footer.webp",
      noteZh: "高度紧凑克制的收尾页脚，保持良好深浅层次过渡。",
      noteEn: "Restrained compact dark footer providing tidy navigation and legal attribution."
    }
  ],
  measuredColors: [
    {
      roleZh: "暗夜蓝黑主画布",
      roleEn: "Midnight Ink Canvas",
      cssVar: "--sn-canvas",
      hex: "#101018",
      share: "51.9%"
    },
    {
      roleZh: "深石板卡片底色",
      roleEn: "Slate Card Surface",
      cssVar: "--sn-surface",
      hex: "#1E2630",
      share: "38.4%"
    },
    {
      roleZh: "抬升暗灰区块色",
      roleEn: "Elevated Slate Tint",
      cssVar: "--sn-elevated",
      hex: "#1F2937",
      share: "7.5%"
    },
    {
      roleZh: "薄荷荧光绿强调",
      roleEn: "Mint Highlight Accent",
      cssVar: "--sn-mint",
      hex: "#A1F7C2",
      share: "1.1%"
    },
    {
      roleZh: "电子蓝辅助高亮",
      roleEn: "Electric Blue Tag",
      cssVar: "--sn-blue",
      hex: "#3B82F6",
      share: "0.6%"
    },
    {
      roleZh: "柔雾淡紫正文墨",
      roleEn: "Muted Mist Body Text",
      cssVar: "--sn-muted",
      hex: "#B6B3C0",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "700",
      lineHeight: "75px (1.25)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1.25; color: #F8F9FF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "700",
      lineHeight: "75px (1.25)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1.25; color: #F8F9FF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "40px (1.11)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.11; color: #F8F9FF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #B6B3C0;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "薄荷青高对比主按钮",
      targetEn: "Mint High-Contrast CTA",
      radius: "10px",
      border: "1px solid #A1F7C2",
      shadow: "none",
      extra: "bg: #A1F7C2 · ink: #101018",
      cssSnippet: "background: #A1F7C2; color: #101018; border-radius: 10px; padding: 12px 24px; font-weight: 700;"
    },
    {
      targetZh: "深石板特性卡片容器",
      targetEn: "Slate Feature Card",
      radius: "12px",
      border: "1px solid #374151",
      shadow: "none",
      extra: "bg: #1E2630 · 1152px container",
      cssSnippet: "background: #1E2630; border: 1px solid #374151; border-radius: 12px; padding: 24px;"
    },
    {
      targetZh: "播客笔记引用高亮条",
      targetEn: "Transcript Highlight Chip",
      radius: "8px",
      border: "1px solid rgba(161, 247, 194, 0.35)",
      shadow: "none",
      extra: "bg: rgba(161,247,194,0.12)",
      cssSnippet: "background: rgba(161, 247, 194, 0.12); border: 1px solid rgba(161, 247, 194, 0.35); border-radius: 8px; padding: 8px 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "薄荷绿行动主按钮",
      targetEn: "Mint Primary CTA",
      restBg: "#A1F7C2",
      restBorder: "#A1F7C2",
      restColor: "#101018",
      hoverBg: "#7EF2AD",
      hoverBorder: "#7EF2AD",
      hoverColor: "#101018",
      transition: "180ms ease",
      cssSnippet: ".sn-cta { background: #A1F7C2; color: #101018; border-radius: 10px; transition: all 180ms ease; }\n.sn-cta:hover { background: #7EF2AD; }"
    },
    {
      targetZh: "AI 特性石板卡片",
      targetEn: "Slate Feature Tile",
      restBg: "#1E2630",
      restBorder: "#374151",
      restColor: "#F8F9FF",
      hoverBg: "#222B38",
      hoverBorder: "#A1F7C2",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".sn-card { background: #1E2630; border: 1px solid #374151; transition: all 180ms ease; }\n.sn-card:hover { background: #222B38; border-color: #A1F7C2; }"
    }
  ]
};
