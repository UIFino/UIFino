import type { CatalogScrapedData } from "@/core/design-md";

export const cerebrasScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.cerebras.ai/",
      desktopImg: "/catalog/cerebras/pages/home-desktop.jpg",
      mobileImg: "/catalog/cerebras/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "72px 暖橙公告带与深炭硬核导航顶栏",
          nameEn: "72px Warm Announcement Strip & Dark Charcoal Navigation Bar",
          layoutZh: "顶部暖杏橙公告条 + 暗黑半透明顶栏 + 左 CEREBRAS 标识 + 右 2px 锐角朱橙 GET STARTED 键",
          layoutEn: "Warm Peach Announcement + Dark Translucent Bar + Left CEREBRAS Wordmark + Right 2px Vermilion CTA",
          noteZh: "72px 工业精密风格顶栏搭配极锐利的 2px 微圆角朱红橙按钮，第一时间树立顶级晶圆级 AI 算力硬件威严。",
          noteEn: "72px precision-hardware header capped with sharp 2px vermilion-orange action buttons signaling wafer-scale silicon authority.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.95 },
            mobile: { topPct: 0, heightPct: 0.88 }
          }
        },
        {
          index: "02",
          nameZh: "64px 细体全大写 Manrope 首屏与熔岩硅晶地平线光效",
          nameEn: "64px Light All-Caps Manrope Hero & Fiery Silicon Wafer Horizon",
          layoutZh: "居中 64px Manrope 300 细体全大写宣言（THE WORLD'S FASTEST AI）+ 朱红橙 2px 主钮 + 暗红橙熔岩硅晶光晕地平线 + 客户墙",
          layoutEn: "Centered 64px Manrope 300 All-Caps Statement + Sharp 2px Vermilion CTA + Fiery Wafer Horizon + Enterprise Logos",
          noteZh: "深邃焦黑 #0A0605 / #1A1A1A 舞台中，炽热朱橙 #F15A27 与琥珀 #FF985C 如晶圆热辐射般从地平线升腾，托起 64px 极克制 300 细体全大写大标及 OpenAI、AWS、Oracle、Meta、IBM 标志带。",
          noteEn: "Deep obsidian-ember #0A0605/#1A1A1A canvas lit by a radiant #F15A27/#FF985C silicon-wafer horizon behind ultra-refined 64px 300-weight all-caps Manrope and enterprise logos (OpenAI, AWS, Oracle, Meta, IBM).",
          bounds: {
            desktop: { topPct: 0.95, heightPct: 16.05 },
            mobile: { topPct: 0.88, heightPct: 17.12 }
          }
        },
        {
          index: "03",
          nameZh: "20x 推理吞吐基准、WSE-3 晶圆引擎与黑白交替模块",
          nameEn: "20x Inference Benchmarks, WSE-3 Wafer Engine & Contrast Bands",
          layoutZh: "暗炭与暖白 #F7F5F2 节奏交替 + 毫秒级推理测速对比 + 晶圆硬件架构解析",
          layoutEn: "Alternating #1A1A1A Charcoal & #F7F5F2 Warm Stone Sections + Speed Benchmarks & WSE-3 Hardware",
          noteZh: "以暗炭 #1A1A1A 与暖石白 #F7F5F2 大段明暗切换展开 WSE-3 晶圆级引擎、2000+ tokens/s 实时推理基准与开发者 API 体验。",
          noteEn: "Alternates poised #1A1A1A dark bands and #F7F5F2 warm stone bands showcasing WSE-3 wafer architecture and 2000+ tok/s inference benchmarks.",
          bounds: {
            desktop: { topPct: 17, heightPct: 47 },
            mobile: { topPct: 18, heightPct: 46 }
          }
        },
        {
          index: "04",
          nameZh: "全球超算客户案例、开发者入口与深炭页脚",
          nameEn: "Supercomputing Case Studies, Developer Portal & Dark Footer",
          layoutZh: "企业与国家级实验室案例 + 底部转化带 + 多栏暗炭页脚",
          layoutEn: "Enterprise & Lab Proofs + Closing CTA + Multi-Column Dark Footer",
          noteZh: "在 #1A1A1A 沉稳深炭底上收束云推理、硬件集群、研究白皮书、新闻与安全入口。",
          noteEn: "Concludes on #1A1A1A charcoal indexing cloud inference, CS-3 clusters, whitepapers, and enterprise contact.",
          bounds: {
            desktop: { topPct: 64, heightPct: 36 },
            mobile: { topPct: 64, heightPct: 36 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.cerebras.ai/pricing",
      desktopImg: "/catalog/cerebras/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/cerebras/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "72px 暗炭精密导航顶栏 + 朱橙锐角主钮",
          layoutEn: "72px Dark Precision Header + Sharp Vermilion CTA",
          noteZh: "72px 暗色顶栏保持硬件与云推理定价页一致视觉坐标。",
          noteEn: "72px dark header uniting hardware and inference cloud pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.25 },
            mobile: { topPct: 0, heightPct: 1.25 }
          }
        },
        {
          index: "02",
          nameZh: "极速推理 API 按量计费与企业专属集群档位",
          nameEn: "High-Speed Inference API Tiers & Dedicated Enterprise Clusters",
          layoutZh: "免费开发档 / 按需付费 / 企业专属晶圆集群三档卡片 + 模型 Token 单价表",
          layoutEn: "Free Dev / Pay-As-You-Go / Dedicated Enterprise Cards + Per-Token Model Rate Table",
          noteZh: "以极清晰锐角数据表格对比开源大模型极速推理吞吐（tokens/s）与百万 Token 单价。",
          noteEn: "Presents crisp tabular model speed (tok/s) and per-million-token pricing alongside dedicated cluster tiers.",
          bounds: {
            desktop: { topPct: 2.25, heightPct: 55.75 },
            mobile: { topPct: 1.25, heightPct: 56.75 }
          }
        },
        {
          index: "03",
          nameZh: "速率配额、企业 SLA 与深炭页脚",
          nameEn: "Rate Limits, Enterprise SLAs & Dark Charcoal Footer",
          layoutZh: "常见问题 + 企业咨询 CTA + 深炭多栏页脚",
          layoutEn: "FAQ + Sales CTA + Dark Multi-Column Footer",
          noteZh: "补充企业数据零留存、专属吞吐 SLA 与私有化部署，收束至暗炭页脚。",
          noteEn: "Details zero-data-retention policies, throughput SLAs, and private cluster sales above the footer.",
          bounds: {
            desktop: { topPct: 58, heightPct: 42 },
            mobile: { topPct: 58, heightPct: 42 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cerebras-sec-01",
      index: "01",
      nameZh: "64px 细体全大写 Manrope 首屏与熔岩硅晶地平线",
      nameEn: "64px Light All-Caps Manrope Hero & Fiery Wafer Horizon",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/cerebras/sections/hero.jpg",
      noteZh: "#1A1A1A 焦黑舞台背后升起炽热 #F15A27 / #FF985C 晶圆光晕，配 64px 300 细体全大写标题与 2px 锐角朱橙按钮，极具顶级半导体工业气魄。",
      noteEn: "#1A1A1A dark obsidian hero lit by a #F15A27/#FF985C silicon wafer glow, pairing 64px 300-weight all-caps Manrope with sharp 2px vermilion buttons."
    },
    {
      id: "cerebras-sec-02",
      index: "02",
      nameZh: "实时极速推理吞吐对比与暖石白交替内容段",
      nameEn: "Real-Time Inference Speed Benchmarks & Warm Stone Band",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/cerebras/sections/features.jpg",
      noteZh: "借由 #F7F5F2 暖石白与 #262626 深炭的强烈明暗节奏展现 20 倍于传统 GPU 的推理速度优势。",
      noteEn: "Contrasts #F7F5F2 warm stone against #262626 charcoal to dramatize 20x inference throughput benchmarks."
    },
    {
      id: "cerebras-sec-03",
      index: "03",
      nameZh: "WSE-3 晶圆级算力引擎与超算级企业部署",
      nameEn: "WSE-3 Wafer-Scale Engine & Enterprise Deployments",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/cerebras/sections/showcase.jpg",
      noteZh: "工业精密摄影与清晰技术指标共同诠释全球最大单芯片 WSE-3 的硬件奇迹。",
      noteEn: "Pairs precision hardware photography and crisp telemetry to showcase the wafer-scale WSE-3 chip."
    },
    {
      id: "cerebras-sec-04",
      index: "04",
      nameZh: "深炭黑半导体企业多栏页脚",
      nameEn: "Charcoal Semiconductor Enterprise Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/cerebras/sections/footer.jpg",
      noteZh: "以 #1A1A1A 纯粹深炭与 #ECE8E4 暖灰文字收束产品、云 API、研究与投资者入口。",
      noteEn: "Closes on #1A1A1A charcoal with #ECE8E4 warm off-white links indexing cloud API, systems, research, and company."
    }
  ],
  measuredColors: [
    { roleZh: "深炭黑半导体主画布", roleEn: "Obsidian Charcoal Primary Canvas", cssVar: "--brand-canvas", hex: "#1A1A1A", share: "41.5%" },
    { roleZh: "暗炭卡片次级表面", roleEn: "Dark Charcoal Card Surface", cssVar: "--brand-surface", hex: "#262626", share: "18.2%" },
    { roleZh: "暖石白节奏交替段底", roleEn: "Warm Stone Alternating Section", cssVar: "--brand-warm-light", hex: "#F7F5F2", share: "14.8%" },
    { roleZh: "炽热朱红橙核心品牌色", roleEn: "Fiery Vermilion Brand Accent", cssVar: "--brand-accent", hex: "#F15A27", share: "8.4%" },
    { roleZh: "熔岩暖杏橙光晕辅助色", roleEn: "Ember Peach Horizon Glow", cssVar: "--brand-glow", hex: "#FF985C", share: "5.6%" },
    { roleZh: "暖砂白高可读正文字色", roleEn: "Warm Sand Primary Ink", cssVar: "--brand-ink", hex: "#ECE8E4", share: "5.4%" },
    { roleZh: "次级深灰浮层面板", roleEn: "Elevated Graphite Panel", cssVar: "--brand-elevated", hex: "#2E2E2E", share: "3.6%" },
    { roleZh: "冷灰结构分割线", roleEn: "Structural Hairline Border", cssVar: "--brand-border", hex: "#DEDFE0", share: "2.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "64px",
      weight: "300",
      lineHeight: "70px (1.09)",
      tracking: "0.04em",
      cssSnippet: "font-family: \"Manrope\", system-ui, sans-serif; font-size: 64px; font-weight: 300; line-height: 1.09; letter-spacing: 0.04em; text-transform: uppercase; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "40px",
      weight: "400",
      lineHeight: "46px (1.15)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Manrope\", system-ui, sans-serif; font-size: 40px; font-weight: 400; line-height: 1.15; color: #ECE8E4;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Manrope\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #ECE8E4;"
    },
    {
      level: "Benchmark & Tok/s Mono",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.03em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; letter-spacing: 0.03em; color: #FF985C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "2px 锐角朱红橙工业主按钮（GET STARTED）",
      targetEn: "2px Sharp Vermilion-Orange Primary CTA",
      radius: "2px",
      border: "1px solid #F15A27",
      shadow: "none",
      extra: "background: #F15A27 · color: #1A1A1A · uppercase tracked engineering precision",
      cssSnippet: "padding: 12px 24px; border-radius: 2px; background: #F15A27; color: #1A1A1A; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;"
    },
    {
      targetZh: "2px 纯黑细框次级按钮（CONTACT US）",
      targetEn: "2px Black Outlined Secondary CTA",
      radius: "2px",
      border: "1px solid #3F3F3F",
      shadow: "none",
      extra: "background: #000000 · color: #ECE8E4",
      cssSnippet: "padding: 12px 24px; border-radius: 2px; background: #000000; border: 1px solid #3F3F3F; color: #ECE8E4; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase;"
    },
    {
      targetZh: "炽热硅晶地平线首屏光晕舞台",
      targetEn: "Fiery Silicon-Wafer Horizon Backdrop",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "radial warm #F15A27 / #FF985C thermal glow anchored at lower horizon on #1A1A1A",
      cssSnippet: "background: radial-gradient(ellipse 75% 42% at 50% 88%, rgba(241, 90, 39, 0.52), rgba(26, 26, 26, 1) 70%);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱红橙 2px 锐角主按钮",
      targetEn: "Vermilion 2px Sharp Primary CTA",
      restBg: "#F15A27",
      restBorder: "#F15A27",
      restColor: "#1A1A1A",
      hoverBg: "#FF985C",
      hoverBorder: "#FF985C",
      hoverColor: "#0A0605",
      transition: "160ms ease",
      cssSnippet: ".cb-btn-primary { background: #F15A27; color: #1A1A1A; border-radius: 2px; transition: background-color 160ms ease; }\n.cb-btn-primary:hover { background: #FF985C; color: #0A0605; }"
    },
    {
      targetZh: "纯黑锐角次级行动按钮",
      targetEn: "Black Sharp Secondary CTA",
      restBg: "#000000",
      restBorder: "#3F3F3F",
      restColor: "#ECE8E4",
      hoverBg: "#262626",
      hoverBorder: "#F15A27",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".cb-btn-secondary { background: #000000; border: 1px solid #3F3F3F; color: #ECE8E4; border-radius: 2px; transition: all 160ms ease; }\n.cb-btn-secondary:hover { background: #262626; border-color: #F15A27; color: #FFFFFF; }"
    }
  ]
};
