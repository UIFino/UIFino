import type { CatalogScrapedData } from "@/core/design-md";

export const huggingfaceScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://huggingface.co/",
      desktopImg: "/catalog/huggingface/pages/home-desktop.jpg",
      mobileImg: "/catalog/huggingface/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "65px 纯白全局搜索顶栏与社区导航",
          nameEn: "65px White Global Search Header & Hub Navigation",
          layoutZh: "左微笑抱抱标识 + 中央全站快捷键搜索框（Ctrl K）+ Models/Datasets/Spaces 导航与登录",
          layoutEn: "Left Hugging Face Mark + Central Ctrl-K Search Bar + Hub Links & Auth",
          noteZh: "65px 极简白底顶栏以高实用性的 `8px` 全站搜索输入框为核心，直达数百万开源模型、数据集与在线 Space 应用。",
          noteEn: "65px crisp white utility header centered on an 8px Ctrl-K search bar connecting millions of open-source models, datasets, and Spaces.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.09 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "白底内嵌 16px 黑曜石圆角首屏与实时仓库卡片",
          nameEn: "White Canvas Framed 16px Obsidian Hero & Live Repository Cards",
          layoutZh: "白底留边内嵌 #0B0F19 深空黑大圆角卡片 + 左明黄标识与 48px Source Sans Pro 粗体标 + 右实时暗色模型/数据集卡片流",
          layoutEn: "White Canvas Inset #0B0F19 Rounded Hero + Left Yellow Mark & 48px Bold Title + Right Live Repo Cards",
          noteZh: "独具辨识度的「白页嵌暗盒」构图：#FFFFFF 纯白底板内嵌 16px 圆角 #0B0F19 黑曜石舞台，左以 #FFD21E 暖日黄标志与 48px 粗体宣言领衔，右嵌可实时浏览的模型与 Space 列表。",
          noteEn: "Distinctive light-canvas inset obsidian-card hero: #0B0F19 rounded 16px stage pairing the #FFD21E mascot and 48px bold Source Sans Pro statement with live model and Space repo cards.",
          bounds: {
            desktop: { topPct: 1.09, heightPct: 18.91 },
            mobile: { topPct: 0.85, heightPct: 19.15 }
          }
        },
        {
          index: "03",
          nameZh: "本周热门趋势榜、开源库矩阵与企业算力服务",
          nameEn: "Weekly Trending Hub, Open-Source Stack & Enterprise Compute",
          layoutZh: "白底高密度双列趋势卡片（Trending Models / Spaces / Datasets）+ Transformers/Diffusers 生态段",
          layoutEn: "High-Density Trending Grid (Models/Spaces/Datasets) + Open-Source Library Matrix",
          noteZh: "回归纯白 #FFFFFF 开发社区本色，以清晰等宽数字标签、下载计数与活跃徽章高效呈现全网最热开源模型与演示应用。",
          noteEn: "Returns to pure #FFFFFF utility surfaces presenting live trending models, datasets, and Spaces with tabular counters and open-source stack cards.",
          bounds: {
            desktop: { topPct: 20, heightPct: 48 },
            mobile: { topPct: 20, heightPct: 48 }
          }
        },
        {
          index: "04",
          nameZh: "全球组织墙、开源生态统计与极简白底页脚",
          nameEn: "Global AI Organizations, Open Ecosystem & Clean White Footer",
          layoutZh: "研究机构与科技企业徽标阵 + 多栏浅色文档与社区页脚",
          layoutEn: "AI Labs & Enterprise Logo Wall + Multi-Column Light Footer",
          noteZh: "以紧凑清晰的纯白社区多栏页脚收束网站地图、API 文档、开源项目、伦理准则与企业支持入口。",
          noteEn: "Closes with a compact multi-column white footer indexing hub docs, open-source libraries, policies, and enterprise plans.",
          bounds: {
            desktop: { topPct: 68, heightPct: 32 },
            mobile: { topPct: 68, heightPct: 32 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://huggingface.co/pricing",
      desktopImg: "/catalog/huggingface/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/huggingface/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "65px 纯白全局搜索顶栏 + 导航入口",
          layoutEn: "65px White Global Search Header + Nav",
          noteZh: "65px 统一全局搜索与导航顶栏，快速切换模型库与付费方案。",
          noteEn: "65px persistent search and navigation bar across hub and pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.07 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "免费开源社区、PRO 个人版与 Enterprise Hub 分层矩阵",
          nameEn: "Free Open Hub, PRO & Enterprise Hub Tier Matrix",
          layoutZh: "三至四栏清晰白底描边套餐卡 + 按小时 GPU 推理端点算力表",
          layoutEn: "Clean Bordered Tier Cards + Per-Hour Spaces GPU & Inference Endpoints Table",
          noteZh: "以极高透明度呈现免费无限开源托管、PRO 加速与企业级 SSO/私有存储及 Spaces GPU 硬件单价。",
          noteEn: "Transparently compares free open-source hosting, PRO quotas, Enterprise Hub security, and per-hour GPU hardware rates.",
          bounds: {
            desktop: { topPct: 1.07, heightPct: 52.93 },
            mobile: { topPct: 0.85, heightPct: 53.15 }
          }
        },
        {
          index: "03",
          nameZh: "推理算力选配、安全合规问答与白底页脚",
          nameEn: "Dedicated Hardware Options, Compliance FAQ & Light Footer",
          layoutZh: "推理端点与硬件规格说明 + 企业 FAQ + 多栏浅色页脚",
          layoutEn: "Hardware Specs + Enterprise FAQ + Multi-Column Light Footer",
          noteZh: "补充私有端点 SLA、区域部署与计费细则，并收束至社区全站页脚。",
          noteEn: "Covers private endpoint SLAs, regional deployment, and billing details above the community footer.",
          bounds: {
            desktop: { topPct: 54, heightPct: 46 },
            mobile: { topPct: 54, heightPct: 46 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "huggingface-sec-01",
      index: "01",
      nameZh: "白页内嵌 16px 黑曜石首屏卡片与实时模型库窗口",
      nameEn: "White Canvas Framed 16px Obsidian Hero & Live Repo Browser",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/huggingface/sections/hero.jpg",
      noteZh: "#FFFFFF 洁净白底与 65px 搜索栏之下嵌入 #0B0F19 黑曜石大圆角舞台，明黄 #FFD21E 标志与 48px 粗体 Source Sans Pro 并列实时暗色模型卡。",
      noteEn: "Clean #FFFFFF page and 65px search bar framing a 16px-rounded #0B0F19 obsidian hero pairing #FFD21E yellow mark and 48px bold type with live model cards."
    },
    {
      id: "huggingface-sec-02",
      index: "02",
      nameZh: "本周热门开源模型、Space 应用与数据集榜单",
      nameEn: "Weekly Trending Models, Spaces & Datasets Grid",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1556px)",
      img: "/catalog/huggingface/sections/features.jpg",
      noteZh: "高信息密度白底细框列表卡片，直观展示社区实时点赞数、下载量与任务类型标签。",
      noteEn: "High-density white bordered list cards surfacing real-time community likes, downloads, and task pills."
    },
    {
      id: "huggingface-sec-03",
      index: "03",
      nameZh: "开源 AI 工具栈与企业级托管协作矩阵",
      nameEn: "Open-Source AI Stack & Enterprise Hub Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 3352px)",
      img: "/catalog/huggingface/sections/showcase.jpg",
      noteZh: "呈现 Transformers、Diffusers、PEFT 等核心开源生态与全球顶尖 AI 实验室入驻矩阵。",
      noteEn: "Highlights Transformers, Diffusers, and core open-source packages alongside global AI research orgs."
    },
    {
      id: "huggingface-sec-04",
      index: "04",
      nameZh: "开源社区极简白底多栏页脚",
      nameEn: "Clean White Multi-Column Community Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 5326px)",
      img: "/catalog/huggingface/sections/footer.jpg",
      noteZh: "在清爽浅灰细分隔白底上收束模型库、开源文档、定价与社区资源链接。",
      noteEn: "Closes on crisp white with hairline dividers indexing hub resources, docs, pricing, and community."
    }
  ],
  measuredColors: [
    { roleZh: "纯净社区白主画布", roleEn: "Clean Community White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "54.0%" },
    { roleZh: "内嵌黑曜石首屏舞台", roleEn: "Inset Obsidian Hero Container", cssVar: "--brand-hero-dark", hex: "#0B0F19", share: "18.5%" },
    { roleZh: "柔雾浅灰卡片与搜索底", roleEn: "Soft Mist Surface & Search Bar", cssVar: "--brand-surface", hex: "#F9FAFB", share: "10.2%" },
    { roleZh: "纯黑粗体标题墨色", roleEn: "Pure Black Primary Ink", cssVar: "--brand-ink", hex: "#000000", share: "6.4%" },
    { roleZh: "标志性明黄品牌色", roleEn: "Signature Sunny Brand Yellow", cssVar: "--brand-yellow", hex: "#FFD21E", share: "3.8%" },
    { roleZh: "暖橙活跃与渐变点缀", roleEn: "Warm Orange Accent", cssVar: "--brand-accent", hex: "#FF9D00", share: "2.6%" },
    { roleZh: "中性石板灰次级信息", roleEn: "Slate Gray Secondary Copy", cssVar: "--brand-muted", hex: "#6B7280", share: "2.5%" },
    { roleZh: "1px 细灰仓库卡描边", roleEn: "1px Repo Card Hairline Border", cssVar: "--brand-border", hex: "#E5E7EB", share: "2.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "Source Sans 3",
      size: "48px",
      weight: "700",
      lineHeight: "54px (1.13)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Source Sans 3\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.13; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "Source Sans 3",
      size: "28px",
      weight: "700",
      lineHeight: "34px (1.21)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Source Sans 3\", system-ui, sans-serif; font-size: 28px; font-weight: 700; line-height: 1.21; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "Source Sans 3",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Source Sans 3\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #6B7280;"
    },
    {
      level: "Repo Path & Metric Mono",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; color: #374151;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "白页内嵌黑曜石首屏大卡片",
      targetEn: "Inset Obsidian Hero Container Card",
      radius: "16px",
      border: "1px solid #1F2937",
      shadow: "0 14px 36px rgba(11, 15, 25, 0.14)",
      extra: "background: #0B0F19 · framed inside #FFFFFF canvas",
      cssSnippet: "background: #0B0F19; border: 1px solid #1F2937; border-radius: 16px; padding: 36px;"
    },
    {
      targetZh: "65px 顶栏全局搜索框与操作按钮",
      targetEn: "Header Global Search Input & Action Buttons",
      radius: "8px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #F9FAFB · Ctrl K shortcut badge",
      cssSnippet: "background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 8px 14px; font-size: 14px;"
    },
    {
      targetZh: "模型/数据集高密度开源仓库卡",
      targetEn: "High-Density Open Repo Card",
      radius: "8px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "clean tabular stats (downloads, likes, updated time)",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px; padding: 14px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "首屏暗底深灰圆角行动按钮",
      targetEn: "Hero Obsidian Action Button",
      restBg: "#1F2937",
      restBorder: "#374151",
      restColor: "#FFFFFF",
      hoverBg: "#FFD21E",
      hoverBorder: "#FFD21E",
      hoverColor: "#0B0F19",
      transition: "150ms ease",
      cssSnippet: ".hf-hero-btn { background: #1F2937; border: 1px solid #374151; color: #FFFFFF; border-radius: 8px; transition: all 150ms ease; }\n.hf-hero-btn:hover { background: #FFD21E; border-color: #FFD21E; color: #0B0F19; }"
    },
    {
      targetZh: "白底开源仓库卡片",
      targetEn: "White Repository List Card",
      restBg: "#FFFFFF",
      restBorder: "#E5E7EB",
      restColor: "#111827",
      hoverBg: "#F9FAFB",
      hoverBorder: "#D1D5DB",
      hoverColor: "#000000",
      transition: "140ms ease",
      cssSnippet: ".hf-repo-card { background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px; transition: all 140ms ease; }\n.hf-repo-card:hover { background: #F9FAFB; border-color: #D1D5DB; }"
    }
  ]
};
