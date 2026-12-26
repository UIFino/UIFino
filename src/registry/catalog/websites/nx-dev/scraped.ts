import type { CatalogScrapedData } from "@/core/design-md";

export const nxDevScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1320px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://nx.dev/",
      desktopImg: "/catalog/nx-dev/pages/home-desktop.jpg",
      mobileImg: "/catalog/nx-dev/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极黑首屏与节点网络",
          nameEn: "Dark Hero & Task Graph",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Graph",
          noteZh: "83% 极黑哑光画布（#0C0C0D）衬托 64px Instrument Sans 大标与发光依赖拓扑图及下载指标。",
          noteEn: "Stark #0C0C0D obsidian hero showcasing 64px Instrument Sans typography, subtle task graph glow, and scale metrics.",
          bounds: {
            desktop: { topPct: 0, heightPct: 16 },
            mobile: { topPct: 0, heightPct: 13 }
          }
        },
        {
          index: "02",
          nameZh: "本地与云端加速特性",
          nameEn: "Local & Cloud CI Speed",
          layoutZh: "双栏网格卡",
          layoutEn: "Feature Grid",
          noteZh: "以深炭细边卡片拆解智能缓存、任务编排、框架集成与 AI 代理赋能。",
          noteEn: "Crisp dark hairline panels unpacking affected graph execution, remote caching, and AI agent integration.",
          bounds: {
            desktop: { topPct: 16, heightPct: 30 },
            mobile: { topPct: 13, heightPct: 32 }
          }
        },
        {
          index: "03",
          nameZh: "反差白底亮点带",
          nameEn: "High-Contrast Light Band",
          layoutZh: "白底撞色带",
          layoutEn: "Light Contrast",
          noteZh: "中段骤然切为纯白底色，以 10.6x 加速数据与立方图标成为全场最醒目记忆点。",
          noteEn: "Sudden crisp white slab anchored by a vivid 10.6x speedup stat and sky-blue isometric VM cube.",
          bounds: {
            desktop: { topPct: 46, heightPct: 16 },
            mobile: { topPct: 45, heightPct: 15 }
          }
        },
        {
          index: "04",
          nameZh: "企业背书与指标证言",
          nameEn: "Enterprise Stories & KPIs",
          layoutZh: "数据加引言",
          layoutEn: "Stats + Video",
          noteZh: "回归深黑画布展示团队实拍证言与 2.8x / 95% 提效数字矩阵。",
          noteEn: "Returns to deep matte dark for video testimonials and bold efficiency metrics (2.8x, 95%).",
          bounds: {
            desktop: { topPct: 62, heightPct: 24 },
            mobile: { topPct: 60, heightPct: 24 }
          }
        },
        {
          index: "05",
          nameZh: "蓝光地平线页脚",
          nameEn: "Blue Horizon Footer",
          layoutZh: "多列加光带",
          layoutEn: "Mega Footer",
          noteZh: "多列站点索引底部划过一抹极窄锐利电蓝光束收束全页。",
          noteEn: "Structured multi-column dark footer anchored along the bottom edge by a sleek electric-blue horizon beam.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://nx.dev/pricing",
      desktopImg: "/catalog/nx-dev/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/nx-dev/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价标题与三档方案",
          nameEn: "Pricing Title & Tiers",
          layoutZh: "三列网格卡",
          layoutEn: "3-Col Tiers",
          noteZh: "在深黑画布上以清晰卡片区分 Hobby、Pro 与 Enterprise 规模方案。",
          noteEn: "Clean dark tier cards contrasting Hobby, Pro, and Enterprise monorepo cloud plans.",
          bounds: {
            desktop: { topPct: 0, heightPct: 30 },
            mobile: { topPct: 0, heightPct: 30 }
          }
        },
        {
          index: "02",
          nameZh: "全量对比表与 FAQ",
          nameEn: "Compare Matrix & FAQs",
          layoutZh: "数据对比表",
          layoutEn: "Data Matrix",
          noteZh: "密集细线表格逐项对比缓存配额、分布式执行与企业合规项。",
          noteEn: "Dense hairline-ruled comparison table spanning caching quotas, agents, and compliance features.",
          bounds: {
            desktop: { topPct: 30, heightPct: 58 },
            mobile: { topPct: 30, heightPct: 56 }
          }
        },
        {
          index: "03",
          nameZh: "蓝光地平线页脚",
          nameEn: "Blue Horizon Footer",
          layoutZh: "多列加光带",
          layoutEn: "Mega Footer",
          noteZh: "复用统一深黑电蓝光带页脚。",
          noteEn: "Consistent dark footer with electric-blue horizon beam.",
          bounds: {
            desktop: { topPct: 88, heightPct: 12 },
            mobile: { topPct: 86, heightPct: 14 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nx-dev-sec-01",
      index: "01",
      nameZh: "极黑首屏与拓扑光网",
      nameEn: "Obsidian Hero & Graph",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/nx-dev/sections/01-hero.webp",
      noteZh: "哑光 #0C0C0D 极黑底搭配紧凑 Instrument Sans 白字大标与微光拓扑图。",
      noteEn: "Matte #0C0C0D obsidian canvas paired with crisp Instrument Sans copy and ambient task-graph lights."
    },
    {
      id: "nx-dev-sec-02",
      index: "02",
      nameZh: "高速配置与多语言矩阵",
      nameEn: "Fast Setup & Tech Icons",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1200px)",
      img: "/catalog/nx-dev/sections/02-speed.webp",
      noteZh: "整齐陈列 React、Vue、Angular、Go、Rust 等生态框架彩色标识。",
      noteEn: "Dark feature card grid introducing broad framework support across JS, Go, and Rust."
    },
    {
      id: "nx-dev-sec-03",
      index: "03",
      nameZh: "反差纯白 VM 性能带",
      nameEn: "Contrast White Speed Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3400px)",
      img: "/catalog/nx-dev/sections/03-vm.webp",
      noteZh: "骤然切入纯白底与 10.6x 巨幅加速指标，极强节奏转折。",
      noteEn: "Dramatic high-contrast white section highlighting a 10.6x performance leap."
    },
    {
      id: "nx-dev-sec-04",
      index: "04",
      nameZh: "客户视频与提效数字",
      nameEn: "Customer Stories & KPIs",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5300px)",
      img: "/catalog/nx-dev/sections/04-stats.webp",
      noteZh: "用克制单色数字矩阵（2.8x / 95%）配真实工程负责人视频卡片。",
      noteEn: "Restrained tabular metrics alongside high-trust engineering team testimonials."
    },
    {
      id: "nx-dev-sec-05",
      index: "05",
      nameZh: "电蓝光束多列页脚",
      nameEn: "Blue Beam Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 7396px)",
      img: "/catalog/nx-dev/sections/05-footer.webp",
      noteZh: "底部锋利电蓝水平光晕优雅收束整个企业级 Monorepo 官网。",
      noteEn: "Sleek electric-blue edge glow closing out a disciplined multi-column dark footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "极黑哑光全局主画布",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--bg-canvas",
      hex: "#0C0C0D",
      share: "83%"
    },
    {
      roleZh: "强对比纯白穿插带",
      roleEn: "Contrast White Band",
      cssVar: "--bg-light",
      hex: "#FFFFFF",
      share: "6.8%"
    },
    {
      roleZh: "深炭黑次级卡片底面",
      roleEn: "Elevated Dark Surface",
      cssVar: "--bg-surface",
      hex: "#19191A",
      share: "2.5%"
    },
    {
      roleZh: "冷灰发丝细边框",
      roleEn: "Subtle Hairline Border",
      cssVar: "--border-rule",
      hex: "#28282A",
      share: "2.1%"
    },
    {
      roleZh: "柔白主要标题与正文",
      roleEn: "Primary Crisp White",
      cssVar: "--text-primary",
      hex: "#FAFAFA",
      share: "8%"
    },
    {
      roleZh: "中性银灰次级说明字",
      roleEn: "Muted Neutral Gray",
      cssVar: "--text-muted",
      hex: "#A3A3A8",
      share: "5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "64px",
      weight: "600",
      lineHeight: "76.8px",
      tracking: "-1.28px",
      cssSnippet: "font-family: \"Instrument Sans\", sans-serif; font-size: 64px; font-weight: 600; letter-spacing: -1.28px;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Instrument Sans",
      freeAlternative: "Instrument Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27px",
      tracking: "normal",
      cssSnippet: "font-family: \"Instrument Sans\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Public Sans",
      freeAlternative: "Public Sans",
      size: "14px",
      weight: "500",
      lineHeight: "18px",
      tracking: "normal",
      cssSnippet: "font-family: \"Public Sans\", sans-serif; font-size: 14px; font-weight: 500; line-height: 1.4;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "System Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 400;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深黑细边特性卡片",
      targetEn: "Dark Feature Panel",
      radius: "8px",
      border: "1px solid #28282A",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #19191A; border: 1px solid #28282A;"
    },
    {
      targetZh: "纯白高对比主按钮",
      targetEn: "White Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      cssSnippet: "border-radius: 6px; background: #FAFAFA; color: #0C0C0D; padding: 10px 18px;"
    },
    {
      targetZh: "半透明暗底轮廓按钮",
      targetEn: "Ghost Dark Button",
      radius: "6px",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      shadow: "none",
      cssSnippet: "border-radius: 6px; background: transparent; border: 1px solid rgba(255,255,255,0.14);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白主要行动按钮",
      targetEn: "Primary White CTA",
      restBg: "#FAFAFA",
      restBorder: "none",
      restColor: "#0C0C0D",
      hoverBg: "#E4E4E7",
      hoverBorder: "none",
      hoverColor: "#000000",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #FAFAFA; color: #0C0C0D; } .cta:hover { background: #E4E4E7; }"
    },
    {
      targetZh: "暗底描边次级按钮",
      targetEn: "Outline Dark CTA",
      restBg: "transparent",
      restBorder: "1px solid #28282A",
      restColor: "#FAFAFA",
      hoverBg: "#19191A",
      hoverBorder: "1px solid #52525B",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".btn:hover { background: #19191A; border-color: #52525B; }"
    }
  ]
};
