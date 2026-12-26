import type { CatalogScrapedData } from "@/core/design-md";

export const codesandboxScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://codesandbox.io/",
      desktopImg: "/catalog/codesandbox/pages/home-desktop.webp",
      mobileImg: "/catalog/codesandbox/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简顶栏与登录入口",
          nameEn: "Minimal Dark Topbar",
          layoutZh: "单行轻量栏",
          layoutEn: "Topbar",
          noteZh: "透明极黑顶栏承载 CodeSandbox 方框标、精简导航与酸柠绿 #EAFF96 试用按钮。",
          noteEn: "Ultra-slim dark header hosting the hollow-square CodeSandbox mark, concise links, and a lime #EAFF96 Try CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.86 },
            mobile: { topPct: 0, heightPct: 1.59 }
          }
        },
        {
          index: "02",
          nameZh: "巨幅酸柠首屏与徽标",
          nameEn: "Lime Hero & Brand Logos",
          layoutZh: "暗底主视觉",
          layoutEn: "Hero + Logos",
          noteZh: "120px TWK Everett 超紧字距（-6px）巨标题配黑底白字与 Intel/Nvidia/Uber 等企业徽标带。",
          noteEn: "Massive 120px tight-tracked (-6px) display headline above a crisp monochrome enterprise logo bar.",
          bounds: {
            desktop: { topPct: 0.86, heightPct: 15.14 },
            mobile: { topPct: 1.59, heightPct: 12.41 }
          }
        },
        {
          index: "03",
          nameZh: "安全代码生成暗色网格",
          nameEn: "Secure Code Generation",
          layoutZh: "三列网格卡",
          layoutEn: "3-Col Grid",
          noteZh: "纯黑 #0E0E0E 与 #161616 卡片配细边图标，拆解微虚拟机隔离、快启快照与自定义休眠。",
          noteEn: "Low-key #161616 hairline cards detailing microVM isolation, instant cloning, and fast resume.",
          bounds: {
            desktop: { topPct: 16, heightPct: 18 },
            mobile: { topPct: 14, heightPct: 20 }
          }
        },
        {
          index: "04",
          nameZh: "荧光酸柠 AI 代理带",
          nameEn: "Acid Lime Agents Band",
          layoutZh: "满宽撞色带",
          layoutEn: "Lime Block",
          noteZh: "大面积切换至招牌荧光酸柠（#D6FB41），配锋利黑字阐述 AI Agent 沙箱工作流。",
          noteEn: "Explodes into full-bleed acid lime (#D6FB41) paired with razor-sharp #0E0E0E typography for AI agent sandboxes.",
          bounds: {
            desktop: { topPct: 34, heightPct: 18 },
            mobile: { topPct: 34, heightPct: 16 }
          }
        },
        {
          index: "05",
          nameZh: "模板库与开发证言墙",
          nameEn: "Templates & Lime Quotes",
          layoutZh: "暗亮交替带",
          layoutEn: "Bento + Quotes",
          noteZh: "深黑模板展示带衔接酸柠底评价卡片矩阵与 4M+ 用户核心指标。",
          noteEn: "Dark template showcase followed by vibrant acid-lime developer testimonial cards and 4M+ scale metrics.",
          bounds: {
            desktop: { topPct: 52, heightPct: 28 },
            mobile: { topPct: 50, heightPct: 29 }
          }
        },
        {
          index: "06",
          nameZh: "行动横幅与深炭页脚",
          nameEn: "Join CTA & Dark Footer",
          layoutZh: "斜切图加尾",
          layoutEn: "CTA + Footer",
          noteZh: "“Join the future of building”暗底配荧光按钮收束至多列链接页脚。",
          noteEn: "'Join the future of building' showcase banner closing into a crisp dark multi-column footer.",
          bounds: {
            desktop: { topPct: 80, heightPct: 20 },
            mobile: { topPct: 79, heightPct: 21 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "codesandbox-sec-01",
      index: "01",
      nameZh: "巨字首屏与企业徽标带",
      nameEn: "Giant Type Hero & Logos",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/codesandbox/sections/01-hero.webp",
      noteZh: "120px 超大紧字距无衬线标配酸柠微光与单色企业使用方徽标。",
      noteEn: "Dramatic 120px tight-tracked display headline framed by stark dark negative space and monochrome logos."
    },
    {
      id: "codesandbox-sec-02",
      index: "02",
      nameZh: "隔离沙箱能力暗色网格",
      nameEn: "Isolated Sandbox Features",
      selector: "<section>",
      bbox: "1440 × 840px (y: 900px)",
      img: "/catalog/codesandbox/sections/02-secure.webp",
      noteZh: "低饱和 #161616 卡片阵列配合简洁单色线性图标拆解安全特性。",
      noteEn: "Disciplined #161616 feature grid with slender monochrome icons highlighting microVM security."
    },
    {
      id: "codesandbox-sec-03",
      index: "03",
      nameZh: "荧光酸柠 AI 代理满宽带",
      nameEn: "Full-Bleed Lime Agents Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1900px)",
      img: "/catalog/codesandbox/sections/03-agents.webp",
      noteZh: "纯酸柠（#D6FB41）与纯黑（#0E0E0E）极限对比，瞬间引爆视觉记忆。",
      noteEn: "High-voltage #D6FB41 acid-lime slab contrasted with crisp #0E0E0E ink creates unmistakable brand recall."
    },
    {
      id: "codesandbox-sec-04",
      index: "04",
      nameZh: "开发者口碑酸柠卡片墙",
      nameEn: "Testimonial Card Matrix",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3300px)",
      img: "/catalog/codesandbox/sections/04-quotes.webp",
      noteZh: "紧排布荧光绿评价卡配合超大等宽指标强化社区规模感。",
      noteEn: "Tightly packed lime quote tiles grounded by oversized scale statistics."
    },
    {
      id: "codesandbox-sec-05",
      index: "05",
      nameZh: "未来构建横幅与页脚",
      nameEn: "Closing CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 4739px)",
      img: "/catalog/codesandbox/sections/05-footer.webp",
      noteZh: "回到极黑画布收束全页导航、社区与法律信息。",
      noteEn: "Returns to deep matte #0E0E0E to close the experience with structured sitemap links."
    }
  ],
  measuredColors: [
    {
      roleZh: "极黑哑光全局主画布",
      roleEn: "Matte Obsidian Canvas",
      cssVar: "--bg-canvas",
      hex: "#0E0E0E",
      share: "57.6%"
    },
    {
      roleZh: "招牌荧光酸柠撞色面",
      roleEn: "Signature Acid Lime",
      cssVar: "--color-accent",
      hex: "#D6FB41",
      share: "17.7%"
    },
    {
      roleZh: "暗炭黑特性卡片表面",
      roleEn: "Elevated Charcoal Card",
      cssVar: "--bg-surface",
      hex: "#161616",
      share: "12.6%"
    },
    {
      roleZh: "亮酸柠评价卡辅助色",
      roleEn: "Bright Lime Highlight",
      cssVar: "--accent-bright",
      hex: "#E3FF73",
      share: "9.7%"
    },
    {
      roleZh: "柔白主要标题与正文",
      roleEn: "Primary Off-White Ink",
      cssVar: "--text-primary",
      hex: "#F0F0F0",
      share: "8%"
    },
    {
      roleZh: "暗灰细线边框与说明",
      roleEn: "Muted Neutral Gray",
      cssVar: "--text-muted",
      hex: "#A3A3A3",
      share: "4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "TWK Everett",
      freeAlternative: "Space Grotesk",
      size: "120px",
      weight: "500",
      lineHeight: "120px",
      tracking: "-6px",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 120px; font-weight: 500; letter-spacing: -6px; line-height: 1;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 24px; font-weight: 400; line-height: 1.33;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "25.2px",
      tracking: "-0.45px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; letter-spacing: -0.45px; line-height: 1.4;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "14px",
      tracking: "-0.18px",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 14px; font-weight: 400; letter-spacing: -0.18px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光酸柠主行动按钮",
      targetEn: "Primary Acid Lime CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      cssSnippet: "height: 28px; padding: 0 12px; border-radius: 4px; background: #EAFF96; color: #0E0E0E;"
    },
    {
      targetZh: "暗炭黑特性卡片",
      targetEn: "Dark Feature Card",
      radius: "8px",
      border: "1px solid #252525",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #161616; border: 1px solid #252525;"
    },
    {
      targetZh: "酸柠开发者口碑卡",
      targetEn: "Lime Testimonial Tile",
      radius: "4px",
      border: "none",
      shadow: "none",
      cssSnippet: "border-radius: 4px; background: #D6FB41; color: #0E0E0E;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光酸柠试用按钮",
      targetEn: "Primary Try Button",
      restBg: "#EAFF96",
      restBorder: "none",
      restColor: "#0E0E0E",
      hoverBg: "#D6FB41",
      hoverBorder: "none",
      hoverColor: "#0E0E0E",
      transition: "background-color 300ms ease",
      cssSnippet: ".cta { background: #EAFF96; color: #0E0E0E; } .cta:hover { background: #D6FB41; }"
    },
    {
      targetZh: "暗底文字导航链接",
      targetEn: "Dark Header Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#A3A3A3",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#F0F0F0",
      transition: "color 200ms ease",
      cssSnippet: "nav a { color: #A3A3A3; } nav a:hover { color: #F0F0F0; }"
    }
  ]
};
