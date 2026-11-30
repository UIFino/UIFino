import type { CatalogScrapedData } from "@/core/design-md";

export const groqScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://groq.com/",
      desktopImg: "/catalog/groq/pages/home-desktop.jpg",
      mobileImg: "/catalog/groq/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "朱橙公告细带与极简暖石顶栏",
          nameEn: "Vermilion Announcement Strip & Minimal Warm-Stone Header",
          layoutZh: "极细暖石底公告条 + 左 groq 徽标 + 右极简导航与朱橙 START BUILDING 入口",
          layoutEn: "Warm-Stone Strip + Left groq Mark + Right Minimal Nav & Vermilion CTA",
          noteZh: "暖米石 #F3F3EE 底板上以纤细朱红橙 #F43E01 链接预告融资动态并衔接极克制全大写顶栏。",
          noteEn: "Warm stone #F3F3EE canvas topped by a fine #F43E01 vermilion announcement above an ultra-minimal uppercase header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.82 },
            mobile: { topPct: 0, heightPct: 3.1 }
          }
        },
        {
          index: "02",
          nameZh: "建筑宣言式暖米石排版首屏与朱橙几何方标",
          nameEn: "Architectural Warm-Stone Typographic Manifesto & Vermilion Markers",
          layoutZh: "大面积暖米石 #F3F3EE 留白 + 淡米灰阶梯宣言长句 + 左右对称 #F43E01 朱橙几何坐标标",
          layoutEn: "Vast Warm-Stone #F3F3EE Whitespace + Stepped Manifesto + Flanking #F43E01 Geometric Brackets",
          noteZh: "彻底抛弃花哨芯片渲染图，在温润如建筑混凝土纸的 #F3F3EE 画布上以沉静浅石色排布「Every customer served. / That's inference.」极速推理宣言，仅用左右两枚锐利朱橙 #F43E01 像素折标锚定空间张力。",
          noteEn: "Forgoes flashy chip renders for an architectural typographic manifesto on matte #F3F3EE paper-stone, punctuated solely by sharp #F43E01 vermilion geometric brackets.",
          bounds: {
            desktop: { topPct: 2.82, heightPct: 34.18 },
            mobile: { topPct: 3.1, heightPct: 36.9 }
          }
        },
        {
          index: "03",
          nameZh: "LPU 极速推理基准、GroqCloud 开发者入口与架构阐述",
          nameEn: "LPU Inference Speed, GroqCloud Access & Architecture Narrative",
          layoutZh: "极简暖石编辑分栏 + 朱橙细框胶囊操作键",
          layoutEn: "Minimal Warm-Stone Editorial Splits + Vermilion-Bordered Pill CTAs",
          noteZh: "以极简工业印刷感阐释确定性 LPU 推理速度优势、实时吞吐能力与 GroqCloud API 接入。",
          noteEn: "Explains deterministic LPU inference throughput and GroqCloud API onboarding with Swiss industrial print restraint.",
          bounds: {
            desktop: { topPct: 37, heightPct: 43 },
            mobile: { topPct: 40, heightPct: 40 }
          }
        },
        {
          index: "04",
          nameZh: "暖米石极简工业页脚",
          nameEn: "Warm-Stone Industrial Print Footer",
          layoutZh: "细石线分隔 + 多栏轻量技术导航页脚",
          layoutEn: "Hairline Stone Divider + Minimal Multi-Column Footer",
          noteZh: "延续 #F3F3EE 暖米石与 #CECEBF 细线收束开发者文档、定价、模型状态与公司信息。",
          noteEn: "Continues the #F3F3EE stone canvas and #CECEBF hairlines indexing docs, pricing, status, and company info.",
          bounds: {
            desktop: { topPct: 80, heightPct: 20 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "groq-sec-01",
      index: "01",
      nameZh: "建筑暖米石宣言排版首屏与朱橙几何折标",
      nameEn: "Architectural Warm-Stone Manifesto & Vermilion Brackets",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/groq/sections/hero.jpg",
      noteZh: "#F3F3EE 温润哑光暖米石底色配极度克制的浅石色宣言体与两枚锐利 #F43E01 朱红橙坐标标，宛如瑞士工业设计年鉴。",
      noteEn: "Matte #F3F3EE architectural stone canvas pairing restrained stepped manifesto lines with two razor-sharp #F43E01 vermilion coordinate marks."
    },
    {
      id: "groq-sec-02",
      index: "02",
      nameZh: "实时推理价值叙事与极速 LPU 架构段",
      nameEn: "Real-Time Inference Narrative & LPU Architecture",
      selector: "<section>",
      bbox: "1440 × 760px (y: 701px)",
      img: "/catalog/groq/sections/features.jpg",
      noteZh: "以极简石色分栏与朱橙全大写胶囊按钮凸显超低延迟推理云体验。",
      noteEn: "Uses minimal stone-toned editorial blocks and uppercase vermilion pill buttons to anchor low-latency inference."
    },
    {
      id: "groq-sec-03",
      index: "03",
      nameZh: "GroqCloud 开发者平台与吞吐性能展示",
      nameEn: "GroqCloud Developer Platform & Throughput Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1509px)",
      img: "/catalog/groq/sections/showcase.jpg",
      noteZh: "保持极高留白与 #302B28 深褐炭字色展示 API 快速接入与企业级推理规模。",
      noteEn: "Maintains generous breathing room and #302B28 deep espresso ink highlighting API onboarding and enterprise scale."
    },
    {
      id: "groq-sec-04",
      index: "04",
      nameZh: "暖米石极简工业多栏页脚",
      nameEn: "Warm-Stone Industrial Multi-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 2035px)",
      img: "/catalog/groq/sections/footer.jpg",
      noteZh: "以极细 #CECEBF 暖灰线收束 GroqCloud、控制台、文档与新闻室入口。",
      noteEn: "Closes with #CECEBF stone hairlines indexing GroqCloud, Console, documentation, and press."
    }
  ],
  measuredColors: [
    { roleZh: "暖米石哑光主画布", roleEn: "Warm Matte Stone Canvas", cssVar: "--brand-canvas", hex: "#F3F3EE", share: "76.0%" },
    { roleZh: "极浅纸灰次级面", roleEn: "Soft Paper-Stone Surface", cssVar: "--brand-surface", hex: "#EAEAE3", share: "8.2%" },
    { roleZh: "Groq 标志朱红橙", roleEn: "Groq Signature Vermilion", cssVar: "--brand-accent", hex: "#F43E01", share: "4.8%" },
    { roleZh: "暖石灰宣言大字色", roleEn: "Stone-Gray Manifesto Ink", cssVar: "--brand-stone-ink", hex: "#CECEBF", share: "4.2%" },
    { roleZh: "深褐炭主标题与正文", roleEn: "Deep Espresso Primary Ink", cssVar: "--brand-ink", hex: "#302B28", share: "3.1%" },
    { roleZh: "中橄榄灰辅助文字", roleEn: "Muted Olive-Stone Copy", cssVar: "--brand-muted", hex: "#69695D", share: "2.0%" },
    { roleZh: "暖石细结构分割线", roleEn: "Warm Stone Hairline Border", cssVar: "--brand-border", hex: "#D8D8CC", share: "1.1%" },
    { roleZh: "深朱红悬停强化色", roleEn: "Deep Vermilion Hover", cssVar: "--brand-accent-dark", hex: "#D63500", share: "0.6%" }
  ],
  measuredTypography: [
    {
      level: "Manifesto Display",
      detectedFamily: "esBuild",
      freeAlternative: "Space Grotesk",
      size: "44px",
      weight: "400",
      lineHeight: "52px (1.18)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", \"Inter\", sans-serif; font-size: 44px; font-weight: 400; line-height: 1.18; letter-spacing: -0.02em; color: #302B28;"
    },
    {
      level: "H2 Section",
      detectedFamily: "esBuild",
      freeAlternative: "Space Grotesk",
      size: "32px",
      weight: "500",
      lineHeight: "38px (1.19)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 32px; font-weight: 500; line-height: 1.19; color: #302B28;"
    },
    {
      level: "Body Copy",
      detectedFamily: "esBuild",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.57; color: #69695D;"
    },
    {
      level: "Announcement & CTA Mono",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.06em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: #F43E01;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "朱橙细框全圆角胶囊按钮（START BUILDING）",
      targetEn: "Vermilion-Bordered Full-Pill CTA",
      radius: "9999px",
      border: "1px solid #F43E01",
      shadow: "none",
      extra: "background: transparent · color: #F43E01 · razor-sharp industrial print feel",
      cssSnippet: "padding: 8px 18px; border-radius: 9999px; background: transparent; border: 1px solid #F43E01; color: #F43E01; font-size: 12px; text-transform: uppercase;"
    },
    {
      targetZh: "对称朱橙像素折标坐标符号",
      targetEn: "Symmetrical Vermilion Geometric Coordinate Marks",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "sharp 0px vermilion blocks flanking architectural manifesto copy",
      cssSnippet: "width: 12px; height: 12px; background: #F43E01; border-radius: 0px;"
    },
    {
      targetZh: "哑光暖米石极简无框版面",
      targetEn: "Matte Warm-Stone Borderless Editorial Canvas",
      radius: "0px",
      border: "1px solid #D8D8CC",
      shadow: "none",
      extra: "background: #F3F3EE · tactile Dieter Rams / Braun industrial restraint",
      cssSnippet: "background: #F3F3EE; border-top: 1px solid #D8D8CC;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱橙描边胶囊行动键",
      targetEn: "Vermilion Outlined Pill CTA",
      restBg: "transparent",
      restBorder: "#F43E01",
      restColor: "#F43E01",
      hoverBg: "#F43E01",
      hoverBorder: "#F43E01",
      hoverColor: "#F3F3EE",
      transition: "150ms ease",
      cssSnippet: ".gq-btn-primary { background: transparent; border: 1px solid #F43E01; color: #F43E01; border-radius: 9999px; transition: all 150ms ease; }\n.gq-btn-primary:hover { background: #F43E01; color: #F3F3EE; }"
    },
    {
      targetZh: "深褐炭文字导航链接",
      targetEn: "Espresso Minimal Text Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#302B28",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#F43E01",
      transition: "120ms ease",
      cssSnippet: ".gq-link { color: #302B28; transition: color 120ms ease; }\n.gq-link:hover { color: #F43E01; }"
    }
  ]
};
