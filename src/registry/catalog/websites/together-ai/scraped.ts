import type { CatalogScrapedData } from "@/core/design-md";

export const togetherAiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.together.ai/",
      desktopImg: "/catalog/together-ai/pages/home-desktop.jpg",
      mobileImg: "/catalog/together-ai/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑通告条与 60px 极简白底顶栏",
          nameEn: "Black Announcement Strip & 60px Minimal White Header",
          layoutZh: "纯黑顶条 + 极净纯白导航 + 左 together.ai 标识 + 右简洁菜单",
          layoutEn: "Black Top Strip + Pure White Nav + Minimal Right Actions",
          noteZh: "顶部纯黑细条承载前沿模型发布公告，下方 60px 纯白顶栏极度克制，为右侧大画幅 3D 丝带主视觉留足空间。",
          noteEn: "Slim black top strip above a quiet 60px pure white header yielding room to the vibrant 3D ribbon hero graphic.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.93 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "64px The Future 双色主标与珊瑚紫蓝 3D 算力雕塑首屏",
          nameEn: "64px The Future Dual-Tone Hero & 3D Coral-Indigo Sculpture",
          layoutZh: "左 64px 黑灰双色标题 + 等宽大写按钮 + 右高饱和 3D 珊瑚/靛蓝云算力丝带雕塑 + 客户徽标条",
          layoutEn: "Left 64px Black/Gray Headline + Uppercase Mono CTAs + Right 3D Coral/Violet Sculpture + Logos",
          noteZh: "纯净 #FFFFFF 画布左侧以 #000000 实黑与中灰排出「Build what's next / on the AI Native Cloud」，配锐利 0px 黑底等宽 GET API KEY 按钮，右侧以极具活力的珊瑚橙、钴蓝与紫罗兰 3D 丝带几何模型点亮科研云算力想象力。",
          noteEn: "Crisp #FFFFFF hero pairing a 64px black-and-gray headline and sharp black mono CTAs with a striking coral, cobalt, and violet 3D sculptural ribbon graphic.",
          bounds: {
            desktop: { topPct: 0.93, heightPct: 15.07 },
            mobile: { topPct: 0.9, heightPct: 16.1 }
          }
        },
        {
          index: "03",
          nameZh: "开源模型极速推理、GPU 集群训练与推理基准对比",
          nameEn: "Open-Source Model Inference, GPU Clusters & Benchmarks",
          layoutZh: "浅灰细框模型矩阵 + 性能曲线与吞吐对比卡",
          layoutEn: "Hairline Model Cards + Throughput & Latency Benchmarks",
          noteZh: "展开 Llama、DeepSeek、Qwen、FLUX 等 200+ 开源模型按 Token 极速调用及专用 H200/B200 集群训练方案。",
          noteEn: "Details 200+ open-source models via serverless APIs alongside dedicated H200/B200 GPU training clusters.",
          bounds: {
            desktop: { topPct: 16, heightPct: 48 },
            mobile: { topPct: 17, heightPct: 47 }
          }
        },
        {
          index: "04",
          nameZh: "科研团队背书、转化区与极净深色页脚",
          nameEn: "Research Credibility, Closing CTA & Crisp Dark Footer",
          layoutZh: "客户案例 + 行动横幅 + 纯黑多栏页脚",
          layoutEn: "Customer Stories + CTA Band + Obsidian Footer",
          noteZh: "以高反差纯黑 #000000 页脚收束 API 文档、模型目录、前沿研究与企业算力合作。",
          noteEn: "Closes in a high-contrast #000000 footer indexing API docs, model catalog, research papers, and enterprise sales.",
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
      url: "https://www.together.ai/pricing",
      desktopImg: "/catalog/together-ai/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/together-ai/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "纯黑顶条 + 60px 纯白主导航",
          layoutEn: "Black Strip + 60px White Header",
          noteZh: "60px 顶部导航承接模型库、定价与 API 控制台入口。",
          noteEn: "60px header linking model library, pricing, and API console.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 2.68 }
          }
        },
        {
          index: "02",
          nameZh: "无服务器 Token 价目表与专用 GPU 按小时计费矩阵",
          nameEn: "Serverless Token Pricing Table & Dedicated GPU Hourly Rates",
          layoutZh: "模型分类筛选标签 + 高密度等宽透明单价表",
          layoutEn: "Model Category Tabs + Dense Monospace Token & GPU Rate Table",
          noteZh: "透明列明各尺寸开源大模型每百万 Token 价格、微调费用与专用集群按卡时计费。",
          noteEn: "Publishes transparent per-million-token serverless rates, fine-tuning prices, and dedicated GPU hourly tiers.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 64.23 },
            mobile: { topPct: 2.68, heightPct: 62.32 }
          }
        },
        {
          index: "03",
          nameZh: "企业定制算力说明与纯黑页脚",
          nameEn: "Enterprise Dedicated Clusters & Obsidian Footer",
          layoutZh: "企业联系卡 + 纯黑多栏页脚",
          layoutEn: "Enterprise Card + Obsidian Multi-Col Footer",
          noteZh: "承接大规模预留算力咨询并收束至完整文档页脚。",
          noteEn: "Routes reserved cluster inquiries cleanly above the full documentation footer.",
          bounds: {
            desktop: { topPct: 65, heightPct: 35 },
            mobile: { topPct: 65, heightPct: 35 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "together-ai-sec-01",
      index: "01",
      nameZh: "64px 黑灰双色首屏与 3D 珊瑚靛蓝算力丝带雕塑",
      nameEn: "64px Black/Gray Hero & 3D Coral-Violet Cloud Sculpture",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/together-ai/sections/hero.jpg",
      noteZh: "#FFFFFF 纯白科研画布配锐利 0px 纯黑等宽按钮与高饱和 3D 珊瑚/靛蓝几何雕塑，兼具学术锋芒与商业活力。",
      noteEn: "#FFFFFF research-forward canvas pairing sharp 0px black mono CTAs with a vibrant coral-and-violet 3D sculptural graphic."
    },
    {
      id: "together-ai-sec-02",
      index: "02",
      nameZh: "开源模型极速推理引擎与优化栈",
      nameEn: "Optimized Open-Source Model Inference Stack",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1681px)",
      img: "/catalog/together-ai/sections/features.jpg",
      noteZh: "展示开源前沿模型目录、投机解码加速与毫秒级吞吐基准。",
      noteEn: "Showcases top open-weight models, speculative decoding acceleration, and latency benchmarks."
    },
    {
      id: "together-ai-sec-03",
      index: "03",
      nameZh: "大规模 GPU 集群与全栈微调训练平台",
      nameEn: "GPU Training Clusters & Full-Stack Fine-Tuning",
      selector: "<section>",
      bbox: "1440 × 760px (y: 3621px)",
      img: "/catalog/together-ai/sections/showcase.jpg",
      noteZh: "以清爽纯白细框与冰青 #C8F6F9 点缀呈现千卡级分布式训练与自定义部署。",
      noteEn: "Uses crisp white frames and #C8F6F9 ice-cyan highlights to showcase large-scale training and deployment."
    },
    {
      id: "together-ai-sec-04",
      index: "04",
      nameZh: "纯黑高反差科研与云平台页脚",
      nameEn: "Pure Black Research & Cloud Platform Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 5806px)",
      img: "/catalog/together-ai/sections/footer.jpg",
      noteZh: "在 #000000 绝对黑底上收束模型库、定价、研究博客与安全合规。",
      noteEn: "Organizes models, pricing, research publications, and compliance on absolute #000000."
    }
  ],
  measuredColors: [
    { roleZh: "纯净科研白主画布", roleEn: "Pure Research White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "62.0%" },
    { roleZh: "纯黑高反差区块与主钮", roleEn: "Pure Black Contrast & Primary CTA", cssVar: "--brand-ink", hex: "#000000", share: "15.5%" },
    { roleZh: "电光钴蓝品牌强调色", roleEn: "Electric Cobalt Brand Accent", cssVar: "--brand-accent", hex: "#0F6FFF", share: "6.4%" },
    { roleZh: "冰青算力高亮辅助色", roleEn: "Ice Cyan Compute Highlight", cssVar: "--brand-cyan", hex: "#C8F6F9", share: "4.8%" },
    { roleZh: "珊瑚暖橙 3D 视觉主色", roleEn: "Coral Orange 3D Graphic Accent", cssVar: "--brand-coral", hex: "#FF6B4A", share: "3.9%" },
    { roleZh: "极浅雾灰卡片底面", roleEn: "Soft Fog Card Surface", cssVar: "--brand-surface", hex: "#F7F8FA", share: "3.4%" },
    { roleZh: "中灰双色副标墨色", roleEn: "Muted Gray Secondary Ink", cssVar: "--brand-muted", hex: "#6B7280", share: "2.4%" },
    { roleZh: "细灰结构描边线", roleEn: "Hairline Structural Border", cssVar: "--brand-border", hex: "#E5E7EB", share: "1.6%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "The Future",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "500",
      lineHeight: "70px (1.09)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.09; letter-spacing: -0.025em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "The Future",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "500",
      lineHeight: "46px (1.15)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.15; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "The Future",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #4B5563;"
    },
    {
      level: "CTA & Benchmark Mono",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.06em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑 2px 锐角等宽主按钮（GET API KEY）",
      targetEn: "Pure Black 2px Sharp Mono Primary CTA",
      radius: "2px",
      border: "none",
      shadow: "none",
      extra: "background: #000000 · color: #FFFFFF · crisp research-cloud sharpness",
      cssSnippet: "padding: 11px 20px; border-radius: 2px; background: #000000; color: #FFFFFF; font-family: \"JetBrains Mono\", monospace; font-size: 12px; text-transform: uppercase;"
    },
    {
      targetZh: "纯白细框等宽次级按钮（CONTACT SALES）",
      targetEn: "White Outlined Mono Secondary CTA",
      radius: "2px",
      border: "1px solid #D1D5DB",
      shadow: "none",
      extra: "background: #FFFFFF · color: #000000",
      cssSnippet: "padding: 11px 20px; border-radius: 2px; background: #FFFFFF; border: 1px solid #D1D5DB; color: #000000; font-family: \"JetBrains Mono\", monospace;"
    },
    {
      targetZh: "1px 细线模型与吞吐单价矩阵",
      targetEn: "1px Hairline Model & Pricing Matrix",
      radius: "4px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF · tabular monospace numbers",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 4px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑锐角等宽主行动键",
      targetEn: "Pure Black Sharp Mono CTA",
      restBg: "#000000",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#0F6FFF",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".tg-btn-primary { background: #000000; color: #FFFFFF; border-radius: 2px; transition: background-color 150ms ease; }\n.tg-btn-primary:hover { background: #0F6FFF; }"
    },
    {
      targetZh: "白底细框次级按钮",
      targetEn: "White Bordered Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#D1D5DB",
      restColor: "#000000",
      hoverBg: "#F7F8FA",
      hoverBorder: "#000000",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".tg-btn-outline { background: #FFFFFF; border: 1px solid #D1D5DB; color: #000000; border-radius: 2px; transition: all 150ms ease; }\n.tg-btn-outline:hover { background: #F7F8FA; border-color: #000000; }"
    }
  ]
};
