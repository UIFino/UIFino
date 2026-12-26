import type { CatalogScrapedData } from "@/core/design-md";

export const kapwingScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1300px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.kapwing.com/",
      desktopImg: "/catalog/kapwing/pages/home-desktop.jpg",
      mobileImg: "/catalog/kapwing/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "洋红橙渐变首屏舞台",
          nameEn: "Magenta-Orange Video Hero",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stage",
          noteZh: "84px 粗体白字叠加于热洋红（#FF3DB5）与烈橙光晕背景之上，底部直连视频生成输入框。",
          noteEn: "84px bold white display copy over a vibrant magenta (#FF3DB5) and orange sweep with an inline prompt bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 14.95 },
            mobile: { topPct: 0, heightPct: 11.4 }
          }
        },
        {
          index: "02",
          nameZh: "创意到初稿工作流区",
          nameEn: "Idea-to-Draft Workflow",
          layoutZh: "双栏图文",
          layoutEn: "Split Stages",
          noteZh: "纯白与浅雾灰（#F6F6F6）板块穿插橙红卡片，展示脚本成片、团队场景与核心剪辑套件。",
          noteEn: "White and #F6F6F6 blocks accented by fiery orange cards walking through storytellers and editing tools.",
          bounds: {
            desktop: { topPct: 14.95, heightPct: 45.05 },
            mobile: { topPct: 11.4, heightPct: 45.6 }
          }
        },
        {
          index: "03",
          nameZh: "AI 剪辑与行业案例展示",
          nameEn: "AI Tools & Industry Cases",
          layoutZh: "深浅交错",
          layoutEn: "Contrast Bands",
          noteZh: "交替展现黑底 AI 工具窗、暖橙客户见证卡片与企业协作功能亮点。",
          noteEn: "Alternates obsidian AI editor previews with bold orange team spotlights and workflow callouts.",
          bounds: {
            desktop: { topPct: 60, heightPct: 30 },
            mobile: { topPct: 57, heightPct: 32 }
          }
        },
        {
          index: "04",
          nameZh: "纯黑巨幅字标页脚",
          nameEn: "Obsidian Giant Wordmark Footer",
          layoutZh: "多列加水印",
          layoutEn: "Sitemap + Mark",
          noteZh: "纯黑背景（#050505）排布多列视频工具索引，底部以巨幅纯白 KAPWING 字标收尾。",
          noteEn: "Pure black (#050505) tool directory grounded by a bold oversized white KAPWING wordmark.",
          bounds: {
            desktop: { topPct: 90, heightPct: 10 },
            mobile: { topPct: 89, heightPct: 11 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.kapwing.com/pricing",
      desktopImg: "/catalog/kapwing/pages/pricing-desktop.webp",
      mobileImg: "/catalog/kapwing/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价首屏与四档方案",
          nameEn: "Pricing Hero & Plans",
          layoutZh: "四列细框",
          layoutEn: "4-Col Cards",
          noteZh: "热洋红顶部条带下方并排展示四档创作套餐卡片与周期切换。",
          noteEn: "Vibrant magenta banner framing four balanced creator and team pricing tiers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 22.3 },
            mobile: { topPct: 0, heightPct: 34.95 }
          }
        },
        {
          index: "02",
          nameZh: "功能对比表与问答区",
          nameEn: "Feature Matrix & FAQ",
          layoutZh: "宽表加折叠",
          layoutEn: "Matrix + FAQ",
          noteZh: "详尽对比分辨率、字幕额度、AI 配额与品牌套件并附折叠问答。",
          noteEn: "Comprehensive comparison table detailing export limits, subtitles, AI credits, and FAQs.",
          bounds: {
            desktop: { topPct: 22.3, heightPct: 58.21 },
            mobile: { topPct: 34.95, heightPct: 50.05 }
          }
        },
        {
          index: "03",
          nameZh: "渐变转化与巨幅黑页脚",
          nameEn: "CTA Banner & Black Footer",
          layoutZh: "通栏加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "烈橙洋红收尾卡衔接标志性纯黑巨幅字标页脚。",
          noteEn: "Bold gradient conversion card resting above the giant white-on-black KAPWING footer.",
          bounds: {
            desktop: { topPct: 80.51, heightPct: 19.49 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "kapwing-sec-01",
      index: "01",
      nameZh: "热洋红视频生成首屏",
      nameEn: "Magenta Prompt Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/kapwing/sections/01-hero.webp",
      noteZh: "高饱和洋红与炽橙视觉背景托出核心提示词输入框，营造鲜明 AI 创作张力。",
      noteEn: "Vibrant magenta and orange hero framing a prominent prompt bar for instant AI video creation."
    },
    {
      id: "kapwing-sec-02",
      index: "02",
      nameZh: "创意成片初稿流程",
      nameEn: "Idea-to-Draft Block",
      selector: "<section>",
      bbox: "1440 × 860px (y: 1500px)",
      img: "/catalog/kapwing/sections/02-draft.webp",
      noteZh: "分步展示从文稿或提示词自动生成分镜、配音与可编辑初稿的时间线过程。",
      noteEn: "Walkthrough showing automatic scene generation, voiceover, and editable draft timelines from scripts."
    },
    {
      id: "kapwing-sec-03",
      index: "03",
      nameZh: "对话式剪辑集成展示",
      nameEn: "Chatbot Video Bridge",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3200px)",
      img: "/catalog/kapwing/sections/03-chatbot.webp",
      noteZh: "白底清晰界面演示通过自然语言指令完成裁切、配乐与字幕调整的互动。",
      noteEn: "Clean product preview showing natural-language commands driving trims, music, and subtitle edits."
    },
    {
      id: "kapwing-sec-04",
      index: "04",
      nameZh: "多轨道核心剪辑套件",
      nameEn: "Core Editing Suite",
      selector: "<section>",
      bbox: "1440 × 860px (y: 5220px)",
      img: "/catalog/kapwing/sections/04-edit.webp",
      noteZh: "规整功能卡片完整汇总多轨剪辑、智能抠像、翻译配音与团队批注工具。",
      noteEn: "Structured grid cataloging multi-track editing, background removal, dubbing, and review comments."
    },
    {
      id: "kapwing-sec-05",
      index: "05",
      nameZh: "团队协作与行业案例",
      nameEn: "Team Video Spotlight",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7200px)",
      img: "/catalog/kapwing/sections/05-pricing.webp",
      noteZh: "以真实市场营销与内容团队案例展示协作提效成果与品牌模板复用能力。",
      noteEn: "Customer spotlight showcasing marketing teams scaling branded video output with shared templates."
    },
    {
      id: "kapwing-sec-06",
      index: "06",
      nameZh: "纯黑巨幅字标页脚",
      nameEn: "Giant Wordmark Footer",
      selector: "<footer>",
      bbox: "1440 × 833px (y: 9200px)",
      img: "/catalog/kapwing/sections/06-footer.webp",
      noteZh: "纯黑底色上以超宽幅白色 KAPWING 字标压阵收尾，搭配规整多列站点索引。",
      noteEn: "Stark obsidian footer anchored by an oversized white KAPWING wordmark below clean directory links."
    }
  ],
  measuredColors: [
    {
      roleZh: "浅雾灰内容区衬底",
      roleEn: "Cool Light Grey Surface",
      cssVar: "--brand-surface",
      hex: "#F6F6F6",
      share: "30.9%"
    },
    {
      roleZh: "纯白主体内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "28.4%"
    },
    {
      roleZh: "暖灰轻质感过渡色",
      roleEn: "Warm Stone Neutral",
      cssVar: "--brand-warm",
      hex: "#F6F5F3",
      share: "8.5%"
    },
    {
      roleZh: "纯黑巨幅字标页脚底",
      roleEn: "Obsidian Black Footer",
      cssVar: "--brand-dark",
      hex: "#050505",
      share: "13.2%"
    },
    {
      roleZh: "热洋红品牌主视觉色",
      roleEn: "Hot Magenta Hero Accent",
      cssVar: "--brand-magenta",
      hex: "#FF3DB5",
      share: "5.3%"
    },
    {
      roleZh: "浅灰描边与分隔线色",
      roleEn: "Neutral Border Grey",
      cssVar: "--brand-border",
      hex: "#CCCCCC",
      share: "13.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "84px",
      weight: "800",
      lineHeight: "84px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Instrument Sans\", sans-serif; font-size: 84px; font-weight: 800; line-height: 1; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "36px",
      weight: "700",
      lineHeight: "41.4px (1.15)",
      tracking: "-0.5px (-0.014em)",
      cssSnippet: "font-family: \"Instrument Sans\", sans-serif; font-size: 36px; font-weight: 700; line-height: 1.15; letter-spacing: -0.014em; color: #0F0F0F;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "48px",
      weight: "800",
      lineHeight: "48px (1.00)",
      tracking: "-1px (-0.02em)",
      cssSnippet: "font-family: \"Instrument Sans\", sans-serif; font-size: 48px; font-weight: 800; line-height: 1; letter-spacing: -0.02em; color: #101010;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inconsolata",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 14px; color: #E0E0E0;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "洋红主行动按钮",
      targetEn: "Magenta Primary Action",
      radius: "10px",
      border: "0px none",
      shadow: "none",
      extra: "height: 44px · padding: 0 22px",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 10px; background: #B8147A; color: #FFFFFF; font-weight: 700;"
    },
    {
      targetZh: "视频编辑与场景卡片",
      targetEn: "Video Tool Feature Card",
      radius: "16px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "background: #F6F6F6",
      cssSnippet: "background: #F6F6F6; border: 1px solid #E5E5E5; border-radius: 16px; padding: 28px;"
    },
    {
      targetZh: "纯黑页脚导航容器",
      targetEn: "Pure-Black Footer Block",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #050505 · color: #F5F5F5",
      cssSnippet: "background: #050505; color: #F5F5F5; padding: 64px 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深洋红主开始创作按钮",
      targetEn: "Primary Berry Action CTA",
      restBg: "#B8147A",
      restBorder: "#B8147A",
      restColor: "#FFFFFF",
      hoverBg: "#990F65",
      hoverBorder: "#990F65",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".kw-cta { background: #B8147A; color: #FFFFFF; border-radius: 10px; transition: background-color 150ms ease; }\n.kw-cta:hover { background: #990F65; }"
    },
    {
      targetZh: "纯黑页脚工具索引链接",
      targetEn: "Dark Footer Tool Link",
      restBg: "#050505",
      restBorder: "#2D2D2D",
      restColor: "#B3B3B3",
      hoverBg: "#1A1A1A",
      hoverBorder: "#404040",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".kw-link { color: #B3B3B3; transition: color 150ms ease; }\n.kw-link:hover { color: #FFFFFF; }"
    }
  ]
};
