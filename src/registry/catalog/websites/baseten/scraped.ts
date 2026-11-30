import type { CatalogScrapedData } from "@/core/design-md";

export const basetenScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.baseten.co/",
      desktopImg: "/catalog/baseten/pages/home-desktop.jpg",
      mobileImg: "/catalog/baseten/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "72px 极净白底顶栏与电光薄荷徽标",
          nameEn: "72px Crisp White Header & Electric Mint Brand Mark",
          layoutZh: "左电光绿 #19E76E 标志 + 居中产品导航 + 右纯黑 Get started 钮",
          layoutEn: "Left Electric Mint Mark + Center Nav + Right Black Get Started CTA",
          noteZh: "72px 极净纯白顶栏零装饰，与下方超巨幅 104px Beausite 标题无缝衔接。",
          noteEn: "Borderless 72px pure white header leading directly into the monumental 104px Beausite display title.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.23 },
            mobile: { topPct: 0, heightPct: 0.98 }
          }
        },
        {
          index: "02",
          nameZh: "104px Beausite 超大字阶首屏与等距等高线薄荷蓝粉算力矩阵",
          nameEn: "104px Beausite Monumental Hero & Isometric Pastel Compute Matrix",
          layoutZh: "左对齐 104px Beausite 400 巨幅标题 + 极简纯黑/浅灰按钮 + 右侧全幅斜轴薄荷/薰衣草/浅蓝算力网格",
          layoutEn: "Left 104px Beausite 400 Giant Headline + Black CTA + Full-Bleed Isometric Mint/Lavender Compute Grid",
          noteZh: "在纯白 #FFFFFF 画布上方以极具建筑海报张力的 104px 常规字重 Beausite 排布「The open frontier is / built on Baseten」，右侧铺展清新柔和的等距等高线薄荷绿 #D7FACE、淡薰衣草与冰蓝算力地块图及 Abridge、Canva、Cognition 客户卡。",
          noteEn: "Monumental 104px Beausite 400 headline on pure #FFFFFF white above an architectural isometric compute grid rendered in soft mint (#D7FACE), lavender, and sky tones.",
          bounds: {
            desktop: { topPct: 1.23, heightPct: 18.77 },
            mobile: { topPct: 0.98, heightPct: 19.02 }
          }
        },
        {
          index: "03",
          nameZh: "专属高性能推理引擎、多云 GPU 编排与训练管线",
          nameEn: "Dedicated Inference Engine, Multi-Cloud GPUs & Training Pipelines",
          layoutZh: "浅薄荷灰 #F1F5F0 与纯黑高反差工程分栏 + 吞吐延迟实测",
          layoutEn: "Soft Mint-Gray #F1F5F0 & Pure Black Engineering Splits + Benchmarks",
          noteZh: "拆解 Truss 模型打包、毫秒级冷启动自动扩容与跨云高可用推理集群。",
          noteEn: "Details Truss model packaging, millisecond cold-start autoscaling, and multi-cloud dedicated GPU fleets.",
          bounds: {
            desktop: { topPct: 20, heightPct: 46 },
            mobile: { topPct: 20, heightPct: 46 }
          }
        },
        {
          index: "04",
          nameZh: "前沿客户案例、研究发布与深黑工业页脚",
          nameEn: "Frontier Customer Proof, Research & Obsidian Industrial Footer",
          layoutZh: "案例卡片 + 行动带 + 纯黑 #000000 多栏页脚",
          layoutEn: "Customer Stories + CTA Band + Pure Black #000000 Footer",
          noteZh: "在 #000000 纯黑与 #19E76E 亮绿点缀页脚中收束文档、模型库、基准研究与企业安全合规。",
          noteEn: "Closes in a crisp #000000 footer accented with #19E76E mint linking docs, models, research, and security.",
          bounds: {
            desktop: { topPct: 66, heightPct: 34 },
            mobile: { topPct: 66, heightPct: 34 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "baseten-sec-01",
      index: "01",
      nameZh: "104px 巨幅海报主标与等距薄荷薰衣草算力矩阵",
      nameEn: "104px Monumental Headline & Isometric Mint-Lavender Compute Grid",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/baseten/sections/hero.jpg",
      noteZh: "#FFFFFF 纯白大画布配罕见的 104px 常规字重巨标与充满设计感的斜轴柔和薄荷/薰衣草几何网格，视觉冲击力极强。",
      noteEn: "#FFFFFF bright canvas pairing an extraordinary 104px regular-weight headline with an isometric mint, sky, and lavender compute topology."
    },
    {
      id: "baseten-sec-02",
      index: "02",
      nameZh: "推理加速栈、自动扩容与多云算力调度",
      nameEn: "Inference Acceleration, Autoscaling & Multi-Cloud GPUs",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1523px)",
      img: "/catalog/baseten/sections/features.jpg",
      noteZh: "以 #F1F5F0 浅薄荷雾灰与 #E3EAE1 表面层区分模型推理、微调和集群编排能力。",
      noteEn: "Uses #F1F5F0 sage-white and #E3EAE1 cool mint panels to break down inference, training, and orchestration."
    },
    {
      id: "baseten-sec-03",
      index: "03",
      nameZh: "前沿 AI 团队落地案例与实时性能对比",
      nameEn: "Frontier AI Customer Deployments & Performance Proof",
      selector: "<section>",
      bbox: "1440 × 760px (y: 3281px)",
      img: "/catalog/baseten/sections/showcase.jpg",
      noteZh: "展示 Canva、Cognition、Abridge 等头部团队如何依托 Baseten 承载生产级高并发推理。",
      noteEn: "Showcases how Canva, Cognition, and Abridge run mission-critical production inference on Baseten."
    },
    {
      id: "baseten-sec-04",
      index: "04",
      nameZh: "纯黑与电光薄荷绿开发者页脚",
      nameEn: "Obsidian & Electric-Mint Developer Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 5199px)",
      img: "/catalog/baseten/sections/footer.jpg",
      noteZh: "以强反差 #000000 暗底收束模型库、Truss 开源工具、研究文章与安全中心。",
      noteEn: "Wraps up on high-contrast #000000 linking model library, Truss open source, research, and trust center."
    }
  ],
  measuredColors: [
    { roleZh: "纯净亮白主画布", roleEn: "Pure Bright White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "54.0%" },
    { roleZh: "纯黑对比区块与主钮", roleEn: "Pure Black Primary CTA & Footer", cssVar: "--brand-ink", hex: "#000000", share: "14.5%" },
    { roleZh: "浅薄荷雾灰次级底", roleEn: "Soft Sage-White Surface", cssVar: "--brand-surface", hex: "#F1F5F0", share: "10.2%" },
    { roleZh: "清新薄荷绿算力面", roleEn: "Pastel Mint Compute Surface", cssVar: "--brand-mint-soft", hex: "#D7FACE", share: "7.8%" },
    { roleZh: "Baseten 电光薄荷绿", roleEn: "Baseten Electric Mint Accent", cssVar: "--brand-accent", hex: "#19E76E", share: "4.8%" },
    { roleZh: "浅灰绿结构容器底", roleEn: "Muted Sage Panel Surface", cssVar: "--brand-elevated", hex: "#E3EAE1", share: "3.9%" },
    { roleZh: "深灰绿辅助正文色", roleEn: "Muted Olive-Slate Copy", cssVar: "--brand-muted", hex: "#575D56", share: "2.8%" },
    { roleZh: "冷炭细线描边色", roleEn: "Crisp Dark Slate Border", cssVar: "--brand-border", hex: "#D2DBD0", share: "2.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "beausite",
      freeAlternative: "Plus Jakarta Sans",
      size: "104px",
      weight: "400",
      lineHeight: "104px (1.00)",
      tracking: "-0.035em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 104px; font-weight: 400; line-height: 1.0; letter-spacing: -0.035em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "beausite",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "400",
      lineHeight: "50px (1.14)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 400; line-height: 1.14; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "beausite",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #575D56;"
    },
    {
      level: "Inference & GPU Telemetry",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; color: #323432;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑 4px 锐利主按钮（Start building）",
      targetEn: "Pure Black 4px Crisp Primary CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "background: #000000 · color: #FFFFFF · crisp arrow affordance",
      cssSnippet: "padding: 10px 18px; border-radius: 4px; background: #000000; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "等距多色薄荷蓝粉算力地块网格",
      targetEn: "Isometric Pastel Mint/Sky/Lavender Compute Grid",
      radius: "0px",
      border: "1px solid #E3EAE1",
      shadow: "none",
      extra: "architectural isometric tile mosaic symbolizing modular GPU clusters",
      cssSnippet: "background: #F1F5F0; border: 1px solid #E3EAE1;"
    },
    {
      targetZh: "8px 圆角浅薄荷灰指标展示卡",
      targetEn: "8px Soft Sage-Gray Metric Card",
      radius: "8px",
      border: "1px solid #D2DBD0",
      shadow: "none",
      extra: "background: #F1F5F0 · paired with #19E76E mint telemetry highlights",
      cssSnippet: "background: #F1F5F0; border: 1px solid #D2DBD0; border-radius: 8px; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑 4px 主行动键",
      targetEn: "Pure Black 4px Primary CTA",
      restBg: "#000000",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#19E76E",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".bt-btn-primary { background: #000000; color: #FFFFFF; border-radius: 4px; transition: all 150ms ease; }\n.bt-btn-primary:hover { background: #19E76E; color: #000000; }"
    },
    {
      targetZh: "浅灰绿次级按钮（Talk to an engineer）",
      targetEn: "Soft Sage Secondary CTA",
      restBg: "#F1F5F0",
      restBorder: "#D2DBD0",
      restColor: "#000000",
      hoverBg: "#D7FACE",
      hoverBorder: "#19E76E",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".bt-btn-secondary { background: #F1F5F0; border: 1px solid #D2DBD0; color: #000000; border-radius: 4px; transition: all 150ms ease; }\n.bt-btn-secondary:hover { background: #D7FACE; border-color: #19E76E; }"
    }
  ]
};
