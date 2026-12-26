import type { CatalogScrapedData } from "@/core/design-md";

export const anyscaleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.anyscale.com/",
      desktopImg: "/catalog/anyscale/pages/home-desktop.webp",
      mobileImg: "/catalog/anyscale/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "80px 藏青公告带与洁净浅灰顶栏导航",
          nameEn: "80px Navy Announcement Strip & Crisp Light Navigation Bar",
          layoutZh: "顶部 #0A0A3E 藏青 KubeRay 赠金条 + 浅白顶栏 + 左 Anyscale 标识 + 右钴蓝 4px 主钮",
          layoutEn: "Top #0A0A3E Navy Banner + Light Bar + Left Anyscale Mark + Right Cobalt 4px CTA",
          noteZh: "80px 紧凑结构顶栏用深海藏青公告带与纯白主栏建立清晰的分布式计算平台秩序。",
          noteEn: "80px disciplined header pairing a deep #0A0A3E announcement banner with a crisp white navigation rail.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.05 },
            mobile: { topPct: 0, heightPct: 0.88 }
          }
        },
        {
          index: "02",
          nameZh: "52px Geist 钴蓝双色首屏与冰蓝几何 Ray 算力块插画",
          nameEn: "52px Geist Cobalt Split Hero & Ice-Blue Layered Ray Compute Art",
          layoutZh: "左 52px Geist 600 黑蓝双色标题（Foundation Model builders scale multimodal data curation）+ 4px 钴蓝/细框双按钮 + 右层叠冰蓝 #CDE1FF 与半透明白 Ray 分布式计算块阵列 + 底部客户墙",
          layoutEn: "Left 52px Geist 600 Headline with #2563EB Highlight + 4px Cobalt/Outline CTAs + Right Layered #CDE1FF Ice-Blue Compute Blocks + Customer Strip",
          noteZh: "清爽 #FAFAFA 画布左侧以精准 #2563EB 钴蓝高亮核心场景词「multimodal data curation」，右侧以极具现代建筑美感的层叠冰蓝 #CDE1FF 几何块具象化 Ray 分布式集群调度，并紧接 Reflection、Runway、Physical Intelligence 等前沿模型团队徽标。",
          noteEn: "Crisp #FAFAFA canvas spotlighting 'multimodal data curation' in #2563EB cobalt beside architectural layered #CDE1FF ice-blue Ray compute blocks and frontier AI logos (Reflection, Runway, Physical Intelligence).",
          bounds: {
            desktop: { topPct: 1.05, heightPct: 16.95 },
            mobile: { topPct: 0.88, heightPct: 17.12 }
          }
        },
        {
          index: "03",
          nameZh: "Ray 多模态数据治理、大规模训练推理与跨云弹性调度",
          nameEn: "Ray Multimodal Data Curation, Distributed Training & Serving",
          layoutZh: "洁净 #FFFFFF 细灰描边架构卡 + Python/Ray 工作流代码与吞吐指标",
          layoutEn: "Clean #FFFFFF Hairline Cards + Ray Python Code & Cluster Utilization Metrics",
          noteZh: "以极高工程清晰度分步拆解从单机 Python 到数万卡多云集群的 Ray Data、Ray Train 与 Ray Serve 统一算力引擎。",
          noteEn: "Breaks down unified Ray Data, Ray Train, and Ray Serve execution across multi-cloud GPU clusters with crisp hairline cards.",
          bounds: {
            desktop: { topPct: 18, heightPct: 46 },
            mobile: { topPct: 18, heightPct: 46 }
          }
        },
        {
          index: "04",
          nameZh: "企业级安全合规、Ray 开源社区与深炭多栏页脚",
          nameEn: "Enterprise Governance, Ray Ecosystem & Dark Charcoal Footer",
          layoutZh: "客户成果指标 + KubeRay 社区入口 + 深色多栏技术页脚",
          layoutEn: "Customer Proof + KubeRay Open Ecosystem + Multi-Column Dark Footer",
          noteZh: "在沉稳暗底 #161616 区域收束平台文档、Ray 开源生态、基准测试、定价与安全合规链接。",
          noteEn: "Concludes on composed #161616 charcoal indexing platform docs, Ray open-source ecosystem, benchmarks, and security.",
          bounds: {
            desktop: { topPct: 64, heightPct: 36 },
            mobile: { topPct: 64, heightPct: 36 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "anyscale-sec-01",
      index: "01",
      nameZh: "52px Geist 钴蓝重点词首屏与冰蓝几何 Ray 算力块",
      nameEn: "52px Geist Cobalt-Accented Hero & Ice-Blue Ray Compute Blocks",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/anyscale/sections/hero.webp",
      noteZh: "#FAFAFA 清爽工程浅灰底配 #2563EB 钴蓝重点短语、4px 锐洁按钮与右侧冰蓝 #CDE1FF 层叠分布式算力几何构图，理性利落。",
      noteEn: "#FAFAFA crisp engineering canvas pairing #2563EB cobalt emphasis, sharp 4px buttons, and layered #CDE1FF ice-blue geometric Ray compute blocks."
    },
    {
      id: "anyscale-sec-02",
      index: "02",
      nameZh: "统一分布式 AI 算力栈与多模态数据管线",
      nameEn: "Unified Distributed AI Compute Stack & Multimodal Pipelines",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/anyscale/sections/features.webp",
      noteZh: "在 #FFFFFF 卡片与 #EBEBEB 细灰网格中清晰拆解数据处理、分布式训练与低延迟推理的统一 Ray 运行时。",
      noteEn: "Details unified Ray Data, Train, and Serve runtimes inside crisp #FFFFFF hairline-bordered grid cards."
    },
    {
      id: "anyscale-sec-03",
      index: "03",
      nameZh: "跨云 GPU 弹性编排与前沿基础模型客户实证",
      nameEn: "Multi-Cloud GPU Orchestration & Frontier Model Customer Proof",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/anyscale/sections/showcase.webp",
      noteZh: "以理性工程指标展示大规模 GPU 集群利用率提升、异构芯片调度与零停机容错恢复。",
      noteEn: "Presents hard engineering telemetry around GPU cluster utilization, heterogeneous scaling, and fault recovery."
    },
    {
      id: "anyscale-sec-04",
      index: "04",
      nameZh: "深炭黑分布式计算生态与技术文档页脚",
      nameEn: "Dark Charcoal Distributed Compute Ecosystem Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/anyscale/sections/footer.webp",
      noteZh: "以深炭 #161616 多栏页脚收束 Ray 开源文档、云平台、Ray Summit 与企业支持通道。",
      noteEn: "Closes on #161616 charcoal indexing Ray open-source docs, cloud console, Ray Summit, and enterprise support."
    }
  ],
  measuredColors: [
    { roleZh: "极浅工程灰主画布", roleEn: "Crisp Engineering Light Canvas", cssVar: "--brand-canvas", hex: "#FAFAFA", share: "46.0%" },
    { roleZh: "纯净白内容卡片面", roleEn: "Pure White Card Surface", cssVar: "--brand-surface", hex: "#FFFFFF", share: "22.5%" },
    { roleZh: "冰蓝 Ray 算力几何块色", roleEn: "Pastel Ice-Blue Ray Block Fill", cssVar: "--brand-ice", hex: "#CDE1FF", share: "10.4%" },
    { roleZh: "电光钴蓝核心品牌色", roleEn: "Vivid Cobalt Brand Accent", cssVar: "--brand-accent", hex: "#2563EB", share: "6.8%" },
    { roleZh: "深海藏青公告与强调底", roleEn: "Deep Navy Banner Surface", cssVar: "--brand-navy", hex: "#0A0A3E", share: "4.8%" },
    { roleZh: "深炭黑高对比标题墨色", roleEn: "Near-Black Primary Ink", cssVar: "--brand-ink", hex: "#0A0A0A", share: "4.2%" },
    { roleZh: "中性石墨灰辅助正文", roleEn: "Graphite Gray Secondary Copy", cssVar: "--brand-muted", hex: "#4D4D4D", share: "3.1%" },
    { roleZh: "1px 细灰网格描边线", roleEn: "1px Structural Hairline Border", cssVar: "--brand-border", hex: "#EBEBEB", share: "2.2%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "52px",
      weight: "600",
      lineHeight: "58px (1.12)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 52px; font-weight: 600; line-height: 1.12; letter-spacing: -0.03em; color: #0A0A0A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "36px",
      weight: "600",
      lineHeight: "42px (1.17)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.17; color: #0A0A0A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #4D4D4D;"
    },
    {
      level: "Cluster & Ray Code Mono",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 13px; color: #2563EB;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "4px 钴蓝锐洁主行动按钮（Start for free）",
      targetEn: "4px Crisp Cobalt Primary CTA",
      radius: "4px",
      border: "1px solid #2563EB",
      shadow: "none",
      extra: "background: #2563EB · color: #FFFFFF · crisp developer precision",
      cssSnippet: "padding: 10px 20px; border-radius: 4px; background: #2563EB; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "4px 细灰框次级演示按钮（Get a Demo）",
      targetEn: "4px Hairline Outlined Secondary CTA",
      radius: "4px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF · color: #0A0A0A",
      cssSnippet: "padding: 10px 20px; border-radius: 4px; background: #FFFFFF; border: 1px solid #E5E7EB; color: #0A0A0A;"
    },
    {
      targetZh: "层叠冰蓝 Ray 分布式算力几何块艺术",
      targetEn: "Layered Ice-Blue Ray Compute Block Art",
      radius: "6px",
      border: "1px solid rgba(37, 99, 235, 0.16)",
      shadow: "0 10px 28px rgba(10, 10, 62, 0.06)",
      extra: "layered #CDE1FF ice-blue and translucent #FFFFFF isometric blocks",
      cssSnippet: "background: #CDE1FF; border: 1px solid rgba(37, 99, 235, 0.16); border-radius: 6px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝 4px 主行动按钮",
      targetEn: "Cobalt 4px Primary CTA",
      restBg: "#2563EB",
      restBorder: "#2563EB",
      restColor: "#FFFFFF",
      hoverBg: "#1D4ED8",
      hoverBorder: "#1D4ED8",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".as-btn-primary { background: #2563EB; color: #FFFFFF; border-radius: 4px; transition: background-color 150ms ease; }\n.as-btn-primary:hover { background: #1D4ED8; }"
    },
    {
      targetZh: "纯白细框次级按钮",
      targetEn: "White Hairline Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#E5E7EB",
      restColor: "#0A0A0A",
      hoverBg: "#F3F4F6",
      hoverBorder: "#2563EB",
      hoverColor: "#0A0A0A",
      transition: "150ms ease",
      cssSnippet: ".as-btn-secondary { background: #FFFFFF; border: 1px solid #E5E7EB; color: #0A0A0A; border-radius: 4px; transition: all 150ms ease; }\n.as-btn-secondary:hover { background: #F3F4F6; border-color: #2563EB; }"
    }
  ]
};
