import type { CatalogScrapedData } from "@/core/design-md";

export const realtimeColorsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1094px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.realtimecolors.com/",
      desktopImg: "/catalog/realtime-colors/pages/home-desktop.webp",
      mobileImg: "/catalog/realtime-colors/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "工具顶部导航栏",
          nameEn: "Global Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面与移动均高 72px，左侧色扇徽标与站名，右侧精简菜单与快速配色文档入口。",
          noteEn: "72px header pairing the color-fan badge with concise documentation and pricing links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.03 },
            mobile: { topPct: 0, heightPct: 0.68 }
          }
        },
        {
          index: "02",
          nameZh: "蒙德里安双栏首屏",
          nameEn: "Mondrian Split Hero",
          layoutZh: "双栏几何带",
          layoutEn: "Split Hero",
          noteZh: "左列 67px 醒目标题与双按钮，右列抽象几何蒙德里安拼块实时演示配色比例。",
          noteEn: "67px Inter headline and dual CTAs paired with a geometric Mondrian swatch visualization.",
          bounds: {
            desktop: { topPct: 1.03, heightPct: 12.12 },
            mobile: { topPct: 0.68, heightPct: 8.49 }
          }
        },
        {
          index: "03",
          nameZh: "三大核心价值卡片",
          nameEn: "Why Realtime Colors",
          layoutZh: "三等列平卡",
          layoutEn: "3-Col Cards",
          noteZh: "淡薰衣草底面平卡概述省时、真实感与极简上手三大产品优势。",
          noteEn: "Three balanced lavender-tinted cards summarizing speed, realism, and simplicity.",
          bounds: {
            desktop: { topPct: 13.15, heightPct: 8.41 },
            mobile: { topPct: 9.17, heightPct: 12.02 }
          }
        },
        {
          index: "04",
          nameZh: "电靛蓝指标便当格",
          nameEn: "Indigo Bento Metrics",
          layoutZh: "不对称便当",
          layoutEn: "Bento Metrics",
          noteZh: "醒目 #2F27CE 靛蓝与纯黑便当格突出 300K+ 用户、100% 免费与插件安装量。",
          noteEn: "High-contrast #2F27CE indigo and obsidian bento cells spotlighting user scale and upvotes.",
          bounds: {
            desktop: { topPct: 21.56, heightPct: 10.23 },
            mobile: { topPct: 21.19, heightPct: 11.25 }
          }
        },
        {
          index: "05",
          nameZh: "四步使用引导流程",
          nameEn: "How Does It Work",
          layoutZh: "四步图文区",
          layoutEn: "Step Guide",
          noteZh: "左侧步骤标题，右侧带色阶演示的四步编号卡片拆解配色到导出全流程。",
          noteEn: "Numbered four-step guide illustrating how palettes move from preview to production export.",
          bounds: {
            desktop: { topPct: 31.79, heightPct: 11.08 },
            mobile: { topPct: 32.44, heightPct: 8.32 }
          }
        },
        {
          index: "06",
          nameZh: "三档套餐定价卡片",
          nameEn: "Plans & Pricing",
          layoutZh: "三列定价卡",
          layoutEn: "3-Col Pricing",
          noteZh: "Basic、Pro 与 Enterprise 三档并排对比，高对比靛蓝按钮凸显推荐版本。",
          noteEn: "Three-tier pricing matrix using sharp indigo fills and outlines to anchor the Pro option.",
          bounds: {
            desktop: { topPct: 42.87, heightPct: 14.09 },
            mobile: { topPct: 40.76, heightPct: 16.14 }
          }
        },
        {
          index: "07",
          nameZh: "用户五星评价矩阵",
          nameEn: "Testimonials Grid",
          layoutZh: "三列评价卡",
          layoutEn: "Quote Grid",
          noteZh: "整齐展示设计师与前端开发者的五星短评强化社区口碑。",
          noteEn: "Compact three-column testimonial cards featuring star ratings and practitioner feedback.",
          bounds: {
            desktop: { topPct: 56.96, heightPct: 8.87 },
            mobile: { topPct: 56.9, heightPct: 11.86 }
          }
        },
        {
          index: "08",
          nameZh: "常见疑问手风琴",
          nameEn: "FAQ Accordion",
          layoutZh: "双栏折叠表",
          layoutEn: "FAQ Stack",
          noteZh: "浅灰描边折叠条清晰整理授权、字体加载与导出格式常见疑问。",
          noteEn: "Clean bordered accordion addressing licensing, font previews, and CSS/Tailwind exports.",
          bounds: {
            desktop: { topPct: 65.83, heightPct: 10.33 },
            mobile: { topPct: 68.76, heightPct: 9.12 }
          }
        },
        {
          index: "09",
          nameZh: "精选文章与页脚",
          nameEn: "Articles & Footer",
          layoutZh: "文章加页脚",
          layoutEn: "Blog + Footer",
          noteZh: "精选配色指南文章列表衔接行动召唤横幅与清爽多列站点页脚。",
          noteEn: "Featured article cards flowing into a closing CTA banner and clean multi-column footer.",
          bounds: {
            desktop: { topPct: 76.16, heightPct: 23.84 },
            mobile: { topPct: 77.88, heightPct: 22.12 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "realtime-colors-sec-01",
      index: "01",
      nameZh: "蒙德里安双栏首屏",
      nameEn: "Mondrian Split Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/realtime-colors/sections/01-div.webp",
      noteZh: "清晰左文右图结构结合五色几何拼块直击工具价值。",
      noteEn: "Balanced split hero illustrating real-time token harmony through geometric color blocks."
    },
    {
      id: "realtime-colors-sec-02",
      index: "02",
      nameZh: "三大产品价值卡片",
      nameEn: "Value Proposition Trio",
      selector: "<div>",
      bbox: "1440 × 586px (y: 916px)",
      img: "/catalog/realtime-colors/sections/02-div.webp",
      noteZh: "三等列淡薰衣草平卡传达效率、真实感与易用性。",
      noteEn: "Three crisp neutral-lavender cards outlining speed, realism, and straightforward workflow."
    },
    {
      id: "realtime-colors-sec-03",
      index: "03",
      nameZh: "靛蓝指标便当格",
      nameEn: "Indigo Bento Proof",
      selector: "<div>",
      bbox: "1440 × 713px (y: 1502px)",
      img: "/catalog/realtime-colors/sections/03-div.webp",
      noteZh: "高对比度电靛蓝与午夜黑块面高亮核心用户量级。",
      noteEn: "High-impact indigo and midnight-black bento grid highlighting community adoption metrics."
    },
    {
      id: "realtime-colors-sec-04",
      index: "04",
      nameZh: "四步工作流说明",
      nameEn: "Four-Step Guide",
      selector: "<div>",
      bbox: "1440 × 772px (y: 2215px)",
      img: "/catalog/realtime-colors/sections/04-div.webp",
      noteZh: "左右分栏结构配合简洁编号卡片拆解工具操作步骤。",
      noteEn: "Asymmetric two-column band walking users cleanly through four palette-building steps."
    },
    {
      id: "realtime-colors-sec-05",
      index: "05",
      nameZh: "三档定价方案对比",
      nameEn: "Pricing Tier Grid",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2987px)",
      img: "/catalog/realtime-colors/sections/05-div.webp",
      noteZh: "整齐三列方案卡配合清晰主按钮与功能清单。",
      noteEn: "Three evenly spaced tier cards pairing clear benefit lists with high-contrast CTAs."
    },
    {
      id: "realtime-colors-sec-06",
      index: "06",
      nameZh: "用户五星评价墙",
      nameEn: "Testimonials Strip",
      selector: "<div>",
      bbox: "1440 × 618px (y: 3969px)",
      img: "/catalog/realtime-colors/sections/06-div.webp",
      noteZh: "整齐五星短评卡片提供轻快可信的社区背书。",
      noteEn: "Crisp three-column quote strip adding approachable social proof without clutter."
    }
  ],
  measuredColors: [
    {
      roleZh: "微紫白主画布",
      roleEn: "Primary Canvas",
      cssVar: "--bg-canvas",
      hex: "#FBFBFE",
      share: "85.0%"
    },
    {
      roleZh: "中性灰卡片面",
      roleEn: "Neutral Surface",
      cssVar: "--bg-neutral",
      hex: "#E1E1E1",
      share: "6.8%"
    },
    {
      roleZh: "电靛蓝主色",
      roleEn: "Primary Indigo",
      cssVar: "--color-primary",
      hex: "#2F27CE",
      share: "3.1%"
    },
    {
      roleZh: "薰衣草辅色",
      roleEn: "Lavender Secondary",
      cssVar: "--color-secondary",
      hex: "#DEDCFF",
      share: "1.2%"
    },
    {
      roleZh: "高亮电蓝点缀",
      roleEn: "Accent Blue",
      cssVar: "--color-accent",
      hex: "#433BFF",
      share: "0.5%"
    },
    {
      roleZh: "午夜黑主文字",
      roleEn: "Midnight Ink",
      cssVar: "--color-text",
      hex: "#050315",
      share: "text"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "67px",
      weight: "700",
      lineHeight: "87px",
      tracking: "-0.02em",
      cssSnippet: "font: 700 67px/1.3 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "50px",
      weight: "700",
      lineHeight: "75px",
      tracking: "-0.015em",
      cssSnippet: "font: 700 50px/1.5 'Inter', sans-serif; letter-spacing: -0.015em;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "38px",
      weight: "700",
      lineHeight: "56px",
      tracking: "-0.01em",
      cssSnippet: "font: 700 38px/1.48 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Fira Code",
      freeAlternative: "Fira Code",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "0em",
      cssSnippet: "font: 400 16px/28px 'Fira Code', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电靛蓝主按钮",
      targetEn: "Primary Indigo Button",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "height: 52px; padding: 0 32px",
      cssSnippet: "height: 52px; padding: 0 32px; border-radius: 8px; background: #2F27CE;"
    },
    {
      targetZh: "便当格指标卡",
      targetEn: "Bento Metric Tile",
      radius: "12px",
      border: "0px none",
      shadow: "none",
      extra: "flat solid fill",
      cssSnippet: "border-radius: 12px; background: #2F27CE; color: #FBFBFE;"
    },
    {
      targetZh: "价值与评价卡片",
      targetEn: "Neutral Feature Card",
      radius: "8px",
      border: "1px solid rgba(5, 3, 21, 0.1)",
      shadow: "none",
      extra: "background: #DEDCFF",
      cssSnippet: "border-radius: 8px; background: #EFEFFD; border: 1px solid rgba(5, 3, 21, 0.1);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主操作靛蓝按钮",
      targetEn: "Primary CTA Button",
      restBg: "#2F27CE",
      restBorder: "0px none",
      restColor: "#FBFBFE",
      hoverBg: "#433BFF",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "transform 0.2s, box-shadow 0.2s",
      cssSnippet: ".cta-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 24px -10px rgba(47,39,206,0.45); }"
    },
    {
      targetZh: "常见问题折叠项",
      targetEn: "FAQ Item Row",
      restBg: "#FFFFFF",
      restBorder: "1px solid rgba(5, 3, 21, 0.1)",
      restColor: "#050315",
      hoverBg: "#EFEFFD",
      hoverBorder: "1px solid #2F27CE",
      hoverColor: "#050315",
      transition: "background-color 0.2s, border-color 0.2s",
      cssSnippet: ".faq-item:hover { background: #EFEFFD; border-color: #2F27CE; }"
    }
  ]
};
