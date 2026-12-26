import type { CatalogScrapedData } from "@/core/design-md";

export const togetherAiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.together.ai/",
      desktopImg: "/catalog/together-ai/pages/home-desktop.webp",
      mobileImg: "/catalog/together-ai/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "三色花瓣顶栏导航",
          nameEn: "Tricolor Mark Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "纯白极简顶栏，左侧洋红/淡紫/橙红三叶徽标，右侧配青绿强调胶囊与登录按钮。",
          noteEn: "Clean white global header pairing the tri-petal mark with crisp product links and a cyan/black action group.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "AI 原生云双栏首屏",
          nameEn: "AI Native Cloud Split Hero",
          layoutZh: "左文右动效",
          layoutEn: "Split Hero",
          noteZh: "64px The Future 紧字距大标题配右侧高饱和洋红与淡紫 3D 花瓣几何视觉，下方紧跟客户标志栏。",
          noteEn: "64px tight-tracked display headline paired with vibrant magenta/lavender geometric petals above a customer logo strip.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 11.09 },
            mobile: { topPct: 0.9, heightPct: 8.56 }
          }
        },
        {
          index: "03",
          nameZh: "开源模型速览卡片带",
          nameEn: "Open-Source Models Gallery",
          layoutZh: "单栏加卡列",
          layoutEn: "Model Strip",
          noteZh: "以极淡灰细框横向陈列 Llama、DeepSeek、Qwen 等优化开源模型卡片，直达推理调用与定价。",
          noteEn: "Hairline-framed horizontal showcase of optimized open-source models with quick inference links.",
          bounds: {
            desktop: { topPct: 12.19, heightPct: 10.79 },
            mobile: { topPct: 9.46, heightPct: 7.66 }
          }
        },
        {
          index: "04",
          nameZh: "平台架构切换与暗色代码窗",
          nameEn: "Platform Tabs & Code Stage",
          layoutZh: "切卡加代码",
          layoutEn: "Tabs + Code",
          noteZh: "Inference / Compute / Model Shaping 三项切卡联动下方纯黑代码终端演示窗口。",
          noteEn: "3-tab platform selector synced to a dark interactive SDK code stage with tabular telemetry.",
          bounds: {
            desktop: { topPct: 22.98, heightPct: 15.88 },
            mobile: { topPct: 17.12, heightPct: 14.9 }
          }
        },
        {
          index: "05",
          nameZh: "深紫黑前沿科研插叙带",
          nameEn: "Dark Research Highlight Band",
          layoutZh: "全幅暗带",
          layoutEn: "Dark Research",
          noteZh: "切入深靛紫暗色通栏突出 FlashAttention 与前沿推理研究论文，打破纯白长页节奏。",
          noteEn: "Deep indigo-black full-bleed band spotlighting foundational FlashAttention and inference research.",
          bounds: {
            desktop: { topPct: 38.86, heightPct: 13.09 },
            mobile: { topPct: 32.02, heightPct: 16.53 }
          }
        },
        {
          index: "06",
          nameZh: "AI 原生团队案例与动态",
          nameEn: "Customer Stories & News Grid",
          layoutZh: "双段三列格",
          layoutEn: "2-Band Grid",
          noteZh: "上段展示工程师访谈视频卡片，下段以彩底圆角小图呈现最新发布动态与博客。",
          noteEn: "Upper row of engineering video testimonials paired with a lower 3-column release news grid.",
          bounds: {
            desktop: { topPct: 51.95, heightPct: 26.43 },
            mobile: { topPct: 48.55, heightPct: 35.66 }
          }
        },
        {
          index: "07",
          nameZh: "居中转化与巨幅字标页脚",
          nameEn: "Closing CTA & Watermark Footer",
          layoutZh: "横幅加巨标",
          layoutEn: "CTA + Big Mark",
          noteZh: "顶部双侧淡彩花瓣衬托 Start building on Together AI 转化区，底部以通栏浅灰 together.ai 水印收尾。",
          noteEn: "Closing Start building banner leading into an architectural sitemap and oversized muted together.ai watermark.",
          bounds: {
            desktop: { topPct: 78.38, heightPct: 21.62 },
            mobile: { topPct: 84.21, heightPct: 15.79 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.together.ai/pricing",
      desktopImg: "/catalog/together-ai/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/together-ai/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "三色花瓣顶栏导航",
          nameEn: "Tricolor Mark Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，纯白顶栏与首页保持一致，承载模型、平台、定价与登录入口。",
          noteEn: "72px white header consistent with the homepage, linking models, pricing, and signup.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.65 },
            mobile: { topPct: 0, heightPct: 3.2 }
          }
        },
        {
          index: "02",
          nameZh: "算力与推理定价主表",
          nameEn: "Inference & GPU Rate Matrix",
          layoutZh: "多表分组列",
          layoutEn: "Rate Tables",
          noteZh: "桌面端完整展开 Serverless、Dedicated、GPU Clusters 与微调价格表；移动端自动折叠为清晰手风琴分组。",
          noteEn: "Expanded per-token and per-GPU pricing matrices on desktop; cleanly collapsed accordions on mobile.",
          bounds: {
            desktop: { topPct: 0.65, heightPct: 85.0 },
            mobile: { topPct: 3.2, heightPct: 38.0 }
          }
        },
        {
          index: "03",
          nameZh: "客户徽标信任横条",
          nameEn: "Trusted-By Logo Strip",
          layoutZh: "居中徽标行",
          layoutEn: "Logo Strip",
          noteZh: "单色灰白企业标识居中横排，承接定价列表与底部转化区。",
          noteEn: "Monochrome enterprise logo strip separating pricing tables from the closing callout.",
          bounds: {
            desktop: { topPct: 85.65, heightPct: 1.82 },
            mobile: { topPct: 41.2, heightPct: 8.22 }
          }
        },
        {
          index: "04",
          nameZh: "居中转化与巨幅字标页脚",
          nameEn: "Closing CTA & Watermark Footer",
          layoutZh: "横幅加巨标",
          layoutEn: "CTA + Big Mark",
          noteZh: "与首页统一的构建引导横幅及巨幅 together.ai 水印页脚。",
          noteEn: "Unified closing CTA and oversized muted together.ai watermark footer.",
          bounds: {
            desktop: { topPct: 87.47, heightPct: 12.53 },
            mobile: { topPct: 49.42, heightPct: 50.58 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "together-ai-sec-01",
      index: "01",
      nameZh: "AI 原生云双栏首屏",
      nameEn: "AI Native Cloud Split Hero",
      selector: "<section>",
      bbox: "1440 × 780px (y: 0px)",
      img: "/catalog/together-ai/sections/01-section.webp",
      noteZh: "纯白底板承载 64px 紧字距黑字主标题与右侧洋红/淡紫标志性几何花瓣视觉。",
      noteEn: "Crisp white hero pairing a 64px tight-tracked black headline with vibrant magenta/lavender geometric petals."
    },
    {
      id: "together-ai-sec-02",
      index: "02",
      nameZh: "优化开源模型展示栏",
      nameEn: "Optimized Open Models Band",
      selector: "<section>",
      bbox: "1440 × 690px (y: 780px)",
      img: "/catalog/together-ai/sections/02-section.webp",
      noteZh: "简洁 40px 标题下横排开源大模型卡片，突出速度与单位成本优势。",
      noteEn: "40px heading introducing optimized open-source model tiles with clean hairline framing."
    },
    {
      id: "together-ai-sec-03",
      index: "03",
      nameZh: "平台切换与暗色代码终端",
      nameEn: "Platform Tabs & Code Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1470px)",
      img: "/catalog/together-ai/sections/03-section.webp",
      noteZh: "白底三段标签栏无缝衔接纯黑 SDK 代码演练框，黑白反差锋利利落。",
      noteEn: "Light 3-tab capability selector anchored above a stark black SDK code playground."
    },
    {
      id: "together-ai-sec-04",
      index: "04",
      nameZh: "深紫黑前沿研究通栏",
      nameEn: "Dark Research Highlight Band",
      selector: "<section>",
      bbox: "1440 × 838px (y: 2486px)",
      img: "/catalog/together-ai/sections/04-section.webp",
      noteZh: "深暗靛紫底板展示底层推理研究与系统论文，强化硬核学术工程定位。",
      noteEn: "Deep dark-indigo band presenting systems research and FlashAttention breakthroughs."
    },
    {
      id: "together-ai-sec-05",
      index: "05",
      nameZh: "AI 原生团队证言卡片",
      nameEn: "AI-Native Builder Testimonials",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3324px)",
      img: "/catalog/together-ai/sections/05-section.webp",
      noteZh: "真实工程负责人高对比肖像卡片配简明引用，形成饱满页面视觉节拍。",
      noteEn: "High-contrast engineering founder video cards paired with crisp attribution quotes."
    },
    {
      id: "together-ai-sec-06",
      index: "06",
      nameZh: "最新发布与彩底动态网格",
      nameEn: "Latest Releases & News Grid",
      selector: "<section>",
      bbox: "1440 × 804px (y: 4211px)",
      img: "/catalog/together-ai/sections/06-section.webp",
      noteZh: "白底三列动态卡以洋红、淡紫与冰青微彩封图点缀，清爽不凌乱。",
      noteEn: "3-column release news grid accented with restrained pastel-tinted graphic thumbnails."
    }
  ],
  measuredColors: [
    {
      roleZh: "画廊纯白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--together-canvas",
      hex: "#FFFFFF",
      share: "97.8%"
    },
    {
      roleZh: "纯黑主标题与暗窗",
      roleEn: "Primary Ink & Code Stage",
      cssVar: "--together-ink",
      hex: "#000000",
      share: "2.2%"
    },
    {
      roleZh: "标志洋红花瓣彩",
      roleEn: "Brand Magenta Petal",
      cssVar: "--together-magenta",
      hex: "#EF2CC1",
      share: "0.6%"
    },
    {
      roleZh: "柔薰衣草花瓣彩",
      roleEn: "Brand Lavender Petal",
      cssVar: "--together-lavender",
      hex: "#CAAEF5",
      share: "0.5%"
    },
    {
      roleZh: "品牌炽橙强调彩",
      roleEn: "Brand Vermilion Dot",
      cssVar: "--together-orange",
      hex: "#FC4C02",
      share: "0.4%"
    },
    {
      roleZh: "冰青公告行动钮",
      roleEn: "Ice Cyan Banner Pill",
      cssVar: "--together-cyan",
      hex: "#70E9F0",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "The Future",
      freeAlternative: "Space Grotesk",
      size: "64px",
      weight: "500",
      lineHeight: "70.4px (1.10)",
      tracking: "-1.92px (-0.03em)",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.1; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "The Future",
      freeAlternative: "Space Grotesk",
      size: "40px",
      weight: "500",
      lineHeight: "48px (1.20)",
      tracking: "-0.8px (-0.02em)",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.2; letter-spacing: -0.02em; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "The Future",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "21px (1.40)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.4; color: #4A4A52;"
    },
    {
      level: "Code & SDK",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; line-height: 1.5; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "冰青色公告行动胶囊",
      targetEn: "Cyan Announcement Action Pill",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 12px · bg: #70E9F0 · ink: #000000",
      cssSnippet:
        "height: 36px; padding: 0 12px; border-radius: 8px; background: #70E9F0; color: #000000; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "纯白细框模型与动态卡",
      targetEn: "Model & News Hairline Card",
      radius: "10px",
      border: "1px solid #E5E5EA",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E5E5EA; border-radius: 10px;"
    },
    {
      targetZh: "纯黑 SDK 交互代码窗",
      targetEn: "Dark SDK Code Playground",
      radius: "12px",
      border: "1px solid #1E1E24",
      shadow: "none",
      extra: "background: #000000 · ink: #FFFFFF",
      cssSnippet:
        "background: #000000; border: 1px solid #1E1E24; border-radius: 12px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "冰青色公告与亮点按钮",
      targetEn: "Cyan Accent Action Pill",
      restBg: "#70E9F0",
      restBorder: "#70E9F0",
      restColor: "#000000",
      hoverBg: "#52DCE5",
      hoverBorder: "#52DCE5",
      hoverColor: "#000000",
      transition: "200ms cubic-bezier(0.215, 0.61, 0.355, 1)",
      cssSnippet:
        ".together-cyan { background: #70E9F0; color: #000000; border-radius: 8px; transition: background-color 200ms ease; }\n.together-cyan:hover { background: #52DCE5; }"
    },
    {
      targetZh: "纯黑主操作按钮",
      targetEn: "Primary Black CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#26262B",
      hoverBorder: "#26262B",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet:
        ".together-primary { background: #000000; color: #FFFFFF; border-radius: 8px; transition: background-color 200ms ease; }\n.together-primary:hover { background: #26262B; }"
    }
  ]
};
