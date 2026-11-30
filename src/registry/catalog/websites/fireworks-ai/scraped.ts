import type { CatalogScrapedData } from "@/core/design-md";

export const fireworksAiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://fireworks.ai/",
      desktopImg: "/catalog/fireworks-ai/pages/home-desktop.jpg",
      mobileImg: "/catalog/fireworks-ai/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深梅红通告带与 68px 暖象牙编辑顶栏",
          nameEn: "Deep Plum Announcement Strip & 68px Warm Ivory Header",
          layoutZh: "深梅红 #280016 通告带 + 暖象牙 #F9F7F5 顶栏 + 深梅胶囊 Sign up",
          layoutEn: "Deep Plum #280016 Strip + Ivory #F9F7F5 Header + Plum Pill CTA",
          noteZh: "顶部深梅红 #280016 公告条与暖象牙白 #F9F7F5 导航栏形成极其雅致的撞色反差。",
          noteEn: "Deep plum #280016 top strip contrasting crisply against the #F9F7F5 warm ivory editorial header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.97 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "56px SharpSerifText 人文衬线首屏与暖珊瑚玫瑰霞光客户带",
          nameEn: "56px SharpSerifText Editorial Hero & Rose-Coral Gradient Logo Band",
          layoutZh: "等宽大写眉标 + 居中 56px 衬线主标 + 深梅红全圆角胶囊键 + 暖珊瑚桃粉霞光客户带",
          layoutEn: "Mono Eyebrow + Centered 56px Serif Headline + Deep Plum Pill + Warm Rose Gradient Band",
          noteZh: "暖象牙纸白 #F9F7F5 画布中央排布 56px SharpSerifText 衬线宣言（Intelligence is power. Own yours with Fireworks.），搭配深梅紫红 #280016 全圆角胶囊按钮与一抹极为独特的暖杏桃→玫红霞光条托起 MongoDB、Notion、DoorDash、Vercel 等客户标识。",
          noteEn: "Warm ivory #F9F7F5 hero pairing a centered 56px SharpSerifText headline and #280016 deep plum pill CTA above a luminous peach-to-rose customer band (MongoDB, Notion, DoorDash, Vercel).",
          bounds: {
            desktop: { topPct: 0.97, heightPct: 16.03 },
            mobile: { topPct: 0.87, heightPct: 17.13 }
          }
        },
        {
          index: "03",
          nameZh: "专有极速推理引擎、强化学习微调与模型多样化编排",
          nameEn: "Ultra-Fast Inference Engine, RL Fine-Tuning & Model Diversity",
          layoutZh: "暖米细框分栏 + 性能延迟曲线与代码演示",
          layoutEn: "Warm-Ivory Hairline Splits + Latency Benchmarks & Code",
          noteZh: "阐述生产级超低延迟推理引擎、低成本专属模型微调以及多模型统一路由能力。",
          noteEn: "Details low-latency production inference, custom model fine-tuning, and multi-model orchestration.",
          bounds: {
            desktop: { topPct: 17, heightPct: 47 },
            mobile: { topPct: 18, heightPct: 47 }
          }
        },
        {
          index: "04",
          nameZh: "企业级安全合规、转化收束与深梅红页脚",
          nameEn: "Enterprise Compliance, Closing CTA & Deep Plum Footer",
          layoutZh: "安全认证区 + 行动横幅 + #280016 深梅红多栏页脚",
          layoutEn: "Compliance Strip + CTA Band + #280016 Deep Plum Footer",
          noteZh: "在标志性 #280016 深梅红底板上收束模型库、定价、研究博客与企业安全资料。",
          noteEn: "Closes on signature #280016 deep plum indexing models, pricing, research, and security posture.",
          bounds: {
            desktop: { topPct: 64, heightPct: 36 },
            mobile: { topPct: 65, heightPct: 35 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fireworks-ai-sec-01",
      index: "01",
      nameZh: "56px 衬线宣言首屏与桃粉霞光客户带",
      nameEn: "56px Serif Manifesto Hero & Peach-Rose Customer Band",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/fireworks-ai/sections/hero.jpg",
      noteZh: "#F9F7F5 暖象牙底配 56px SharpSerifText 衬线、#280016 深梅紫红胶囊键与柔和暖桃玫红渐变客户条，优雅而极具识别度。",
      noteEn: "Warm ivory #F9F7F5 canvas pairing 56px SharpSerifText, a #280016 deep plum pill CTA, and a luminous peach-rose customer logo band."
    },
    {
      id: "fireworks-ai-sec-02",
      index: "02",
      nameZh: "高性能开源模型推理与微调能力模块",
      nameEn: "High-Speed Inference & Fine-Tuning Capabilities",
      selector: "<section>",
      bbox: "1440 × 760px (y: 3200px)",
      img: "/catalog/fireworks-ai/sections/features.jpg",
      noteZh: "以 #F4F0EC 暖米灰卡片与 #E2DDD8 细描边展现生产级吞吐、延迟与成本优势。",
      noteEn: "Frames throughput, latency, and cost metrics inside #F4F0EC warm sand cards with #E2DDD8 hairlines."
    },
    {
      id: "fireworks-ai-sec-03",
      index: "03",
      nameZh: "多模型编排与企业定制化展示",
      nameEn: "Model Diversity & Enterprise Customization",
      selector: "<section>",
      bbox: "1440 × 760px (y: 3929px)",
      img: "/catalog/fireworks-ai/sections/showcase.jpg",
      noteZh: "以杂志式留白与 #A71E7E 紫红点缀阐述模型所有权与专属集群部署。",
      noteEn: "Explains model ownership and dedicated cluster deployment with editorial whitespace and #A71E7E magenta accents."
    },
    {
      id: "fireworks-ai-sec-04",
      index: "04",
      nameZh: "深梅紫红高质感多栏页脚",
      nameEn: "Deep Plum Multi-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 6356px)",
      img: "/catalog/fireworks-ai/sections/footer.jpg",
      noteZh: "在 #280016 深梅红底色上收束模型目录、文档、定价与企业合规资源。",
      noteEn: "Concludes on #280016 deep plum linking model catalog, docs, pricing, and enterprise security."
    }
  ],
  measuredColors: [
    { roleZh: "暖象牙纸白主画布", roleEn: "Warm Ivory Paper Canvas", cssVar: "--brand-canvas", hex: "#F9F7F5", share: "56.0%" },
    { roleZh: "暖米沙次级容器底", roleEn: "Warm Sand Card Surface", cssVar: "--brand-surface", hex: "#F4F0EC", share: "15.2%" },
    { roleZh: "深梅紫红品牌锚点色", roleEn: "Deep Plum Brand Anchor", cssVar: "--brand-ink", hex: "#280016", share: "12.4%" },
    { roleZh: "洋玫红霞光主强调色", roleEn: "Radiant Berry-Magenta Accent", cssVar: "--brand-accent", hex: "#A71E7E", share: "5.8%" },
    { roleZh: "暖杏桃渐染光带色", roleEn: "Warm Apricot Gradient Wash", cssVar: "--brand-peach", hex: "#F4C2B2", share: "3.9%" },
    { roleZh: "纯白高对比卡片面", roleEn: "Pure White Panel Surface", cssVar: "--brand-elevated", hex: "#FFFFFF", share: "2.8%" },
    { roleZh: "暖灰辅助阅读正文", roleEn: "Warm Taupe Body Copy", cssVar: "--brand-muted", hex: "#6E5D66", share: "2.1%" },
    { roleZh: "暖沙细线结构边框", roleEn: "Warm Sand Hairline Border", cssVar: "--brand-border", hex: "#E2DDD8", share: "1.8%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "sharpSerifText",
      freeAlternative: "Newsreader",
      size: "56px",
      weight: "400",
      lineHeight: "62px (1.11)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 56px; font-weight: 400; line-height: 1.11; letter-spacing: -0.02em; color: #280016;"
    },
    {
      level: "H2 Section",
      detectedFamily: "sharpSerifText",
      freeAlternative: "Newsreader",
      size: "38px",
      weight: "400",
      lineHeight: "44px (1.16)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 38px; font-weight: 400; line-height: 1.16; color: #280016;"
    },
    {
      level: "Body Copy",
      detectedFamily: "monumentGrotesk",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #6E5D66;"
    },
    {
      level: "Eyebrow & Model Metrics",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.08em",
      cssSnippet: "font-family: \"IBM Plex Mono\", monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #6E5D66;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深梅紫红全圆角胶囊主钮（Get started →）",
      targetEn: "Deep Plum Full-Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "background: #280016 · color: #F9F7F5 · aristocratic editorial weight",
      cssSnippet: "padding: 11px 22px; border-radius: 9999px; background: #280016; color: #F9F7F5; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暖桃玫红水平霞光客户带",
      targetEn: "Warm Peach-to-Rose Luminous Logo Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "soft linear wash from warm ivory through peach (#F4C2B2) to rose (#E897B4)",
      cssSnippet: "background: linear-gradient(180deg, #F9F7F5 0%, #F4C2B2 55%, #F2B5A7 100%); padding: 36px 24px;"
    },
    {
      targetZh: "暖沙细框能力展示卡",
      targetEn: "Warm-Sand Hairline Feature Card",
      radius: "12px",
      border: "1px solid #E2DDD8",
      shadow: "none",
      extra: "background: #F4F0EC · flat calm editorial surfaces",
      cssSnippet: "background: #F4F0EC; border: 1px solid #E2DDD8; border-radius: 12px; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深梅紫红胶囊主按钮",
      targetEn: "Deep Plum Pill Primary CTA",
      restBg: "#280016",
      restBorder: "transparent",
      restColor: "#F9F7F5",
      hoverBg: "#A71E7E",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".fw-btn-primary { background: #280016; color: #F9F7F5; border-radius: 9999px; transition: background-color 180ms ease; }\n.fw-btn-primary:hover { background: #A71E7E; }"
    },
    {
      targetZh: "暖象牙文字箭头次级按钮",
      targetEn: "Warm Ivory Text Arrow CTA",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#280016",
      hoverBg: "#F4F0EC",
      hoverBorder: "#E2DDD8",
      hoverColor: "#A71E7E",
      transition: "150ms ease",
      cssSnippet: ".fw-btn-ghost { color: #280016; border-radius: 9999px; transition: all 150ms ease; }\n.fw-btn-ghost:hover { background: #F4F0EC; color: #A71E7E; }"
    }
  ]
};
