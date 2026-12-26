import type { CatalogScrapedData } from "@/core/design-md";

export const poolsideScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1120px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://poolside.ai/",
      desktopImg: "/catalog/poolside/pages/home-desktop.webp",
      mobileImg: "/catalog/poolside/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简透明顶部导航栏",
          nameEn: "Minimal Warm Top Navbar",
          layoutZh: "单行两端式",
          layoutEn: "Split Header",
          noteZh: "透明暖纸底上极简排布品牌旋涡标与轻量导航链接，无背景色块遮挡。",
          noteEn: "Whisper-light transparent top bar displaying the indigo emblem and minimal route links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.79 },
            mobile: { topPct: 0, heightPct: 1.05 }
          }
        },
        {
          index: "02",
          nameZh: "智能体编程首屏与终端演示",
          nameEn: "Agentic Coding Terminal Hero",
          layoutZh: "图文加终端",
          layoutEn: "Copy + Terminal",
          noteZh: "32px 克制标题内嵌靛蓝与品红 Laguna 模型高亮标，下方展开 pool v1.0.6 命令行实时窗口。",
          noteEn: "Modest 32px headline with inline indigo/magenta model chips above the live pool v1.0.6 terminal frame.",
          bounds: {
            desktop: { topPct: 1.79, heightPct: 25.21 },
            mobile: { topPct: 1.05, heightPct: 17.95 }
          }
        },
        {
          index: "03",
          nameZh: "开源权重双模型卡片区",
          nameEn: "Open-Weight Laguna Models",
          layoutZh: "双列模型卡",
          layoutEn: "2-Col Models",
          noteZh: "米黄卡片对比 Laguna xs 与 m 参数规格，附等宽数字性能指标与 Hugging Face 直链。",
          noteEn: "Dual archival-paper cards comparing Laguna xs and m specs with tabular mono metrics.",
          bounds: {
            desktop: { topPct: 27, heightPct: 20 },
            mobile: { topPct: 19, heightPct: 17 }
          }
        },
        {
          index: "04",
          nameZh: "开放研究与技术博客网格",
          nameEn: "Open Research Article Feed",
          layoutZh: "三列文章格",
          layoutEn: "3-Col Journal",
          noteZh: "以细腻插画与简洁日期索引 Model Factory 系列技术报告与推理优化文章。",
          noteEn: "Three-column journal showcasing Model Factory engineering reports and inference deep dives.",
          bounds: {
            desktop: { topPct: 47, heightPct: 22 },
            mobile: { topPct: 36, heightPct: 28 }
          }
        },
        {
          index: "05",
          nameZh: "使命愿景与加入我们三栏",
          nameEn: "Mission & Careers Triptych",
          layoutZh: "三列插画卡",
          layoutEn: "3-Col Mission",
          noteZh: "温暖极简线条插画搭配招聘、愿景与产品动态入口。",
          noteEn: "Delicate archival line illustrations introducing careers, AGI mission, and frontier teams.",
          bounds: {
            desktop: { topPct: 69, heightPct: 23.98 },
            mobile: { topPct: 64, heightPct: 31 }
          }
        },
        {
          index: "06",
          nameZh: "浅灰巨型水印页脚",
          nameEn: "Watermark Wordmark Footer",
          layoutZh: "极简水印底",
          layoutEn: "Watermark Foot",
          noteZh: "全幅超浅暖灰 poolside 巨型字标沉淀页面底部，克制而富出版美感。",
          noteEn: "Full-width pale-stone poolside watermark wordmark closing the single-page research site.",
          bounds: {
            desktop: { topPct: 92.98, heightPct: 7.02 },
            mobile: { topPct: 95, heightPct: 5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "poolside-sec-01",
      index: "01",
      nameZh: "智能体编程首屏与终端",
      nameEn: "Agentic Coding Terminal Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/poolside/sections/01-div.webp",
      noteZh: "#FBFAF6 暖纸米白上陈列双色模型标签标题与锋利直角命令行窗口。",
      noteEn: "Warm #FBFAF6 cream hero displaying twin-accent model chips above the crisp CLI window."
    },
    {
      id: "poolside-sec-02",
      index: "02",
      nameZh: "开源权重双模型卡片区",
      nameEn: "Laguna Open-Weight Models",
      selector: "<section>",
      bbox: "1440 × 740px (y: 950px)",
      img: "/catalog/poolside/sections/03-models.webp",
      noteZh: "双列细线卡片并排介绍 Laguna xs 与 m 模型参数和等宽吞吐指标。",
      noteEn: "Dual hairline cards detailing Laguna xs and m specs with crisp monospace indicators."
    },
    {
      id: "poolside-sec-03",
      index: "03",
      nameZh: "开放研究技术博客网格",
      nameEn: "Open Research Article Grid",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1760px)",
      img: "/catalog/poolside/sections/04-research.webp",
      noteZh: "极简卡片整齐排列系统工程、推理内核与开源权重深度文章。",
      noteEn: "Editorial journal grid documenting inference systems, benchmarks, and model training."
    },
    {
      id: "poolside-sec-04",
      index: "04",
      nameZh: "使命愿景与招聘三栏区",
      nameEn: "Mission & Careers Triptych",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2600px)",
      img: "/catalog/poolside/sections/05-mission.webp",
      noteZh: "极细线插画配克制文案，邀请工程师共建通用人工智能。",
      noteEn: "Airy fine-line illustrations inviting researchers and engineers to join the mission."
    },
    {
      id: "poolside-sec-05",
      index: "05",
      nameZh: "巨型浅灰水印页脚",
      nameEn: "Watermark Wordmark Footer",
      selector: "<footer>",
      bbox: "1440 × 266px (y: 3524px)",
      img: "/catalog/poolside/sections/02-footer.webp",
      noteZh: "实测 266px 高，超淡暖灰 poolside 巨型字标收尾全站。",
      noteEn: "266px minimal footer anchored by a subtle full-width poolside watermark wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "档案纸米白主画布",
      roleEn: "Archival Cream Canvas",
      cssVar: "--pool-canvas",
      hex: "#FBFAF6",
      share: "74.8%"
    },
    {
      roleZh: "暖燕麦卡片底色",
      roleEn: "Oat Paper Surface",
      cssVar: "--pool-surface",
      hex: "#F7F6EF",
      share: "24.4%"
    },
    {
      roleZh: "电光靛蓝主强调",
      roleEn: "Electric Indigo Accent",
      cssVar: "--pool-indigo",
      hex: "#4337FF",
      share: "0.6%"
    },
    {
      roleZh: "品红模型标签色",
      roleEn: "Magenta Model Tag",
      cssVar: "--pool-magenta",
      hex: "#B900FD",
      share: "0.5%"
    },
    {
      roleZh: "纯黑正文高对比",
      roleEn: "Pure Black Primary Ink",
      cssVar: "--pool-ink",
      hex: "#000000",
      share: "1.2%"
    },
    {
      roleZh: "暖褐灰次级文字",
      roleEn: "Warm Stone Muted",
      cssVar: "--pool-muted",
      hex: "#6F6D69",
      share: "0.8%"
    },
    {
      roleZh: "亚麻细框边框色",
      roleEn: "Soft Linen Border",
      cssVar: "--pool-border",
      hex: "#EEEDE6",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Untitled Sans",
      freeAlternative: "Inter",
      size: "32px",
      weight: "400",
      lineHeight: "41.6px (1.30)",
      tracking: "-1.28px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 32px; font-weight: 400; line-height: 1.3; letter-spacing: -0.04em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Untitled Sans",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "36px (1.50)",
      tracking: "-0.72px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 400; line-height: 1.5; letter-spacing: -0.03em; color: #6F6D69;"
    },
    {
      level: "Body Copy",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 400; line-height: 1.5; color: #000000;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "直角电光蓝主按钮（Get weights）",
      targetEn: "Sharp 0px Indigo Primary CTA",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 36px · padding: 0 12px · bg: #4337FF",
      cssSnippet:
        "height: 36px; padding: 0 12px; border-radius: 0px; background: #4337FF; color: #FBFAF6; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "双色模型标识描边标签",
      targetEn: "Twin-Accent Model Badge",
      radius: "0px",
      border: "1px solid rgba(68,56,255,0.25)",
      shadow: "none",
      extra: "color: #4337FF · font: JetBrains Mono",
      cssSnippet:
        "font-family: \"JetBrains Mono\", monospace; border: 1px solid rgba(68,56,255,0.25); color: #4337FF; border-radius: 0px; padding: 2px 6px;"
    },
    {
      targetZh: "档案纸细框研究卡片",
      targetEn: "Archival Hairline Research Card",
      radius: "0px",
      border: "1px solid rgba(59,44,0,0.08)",
      shadow: "none",
      extra: "background: #F7F6EF",
      cssSnippet:
        "background: #F7F6EF; border: 1px solid rgba(59,44,0,0.08); border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "直角电光蓝主按钮",
      targetEn: "Sharp Electric-Indigo CTA",
      restBg: "#4337FF",
      restBorder: "transparent",
      restColor: "#FBFAF6",
      hoverBg: "#2E22D9",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".pool-cta { background: #4337FF; color: #FBFAF6; border-radius: 0px; transition: background-color 150ms ease; }\n.pool-cta:hover { background: #2E22D9; }"
    },
    {
      targetZh: "暖墨细框次级链接按钮",
      targetEn: "Hairline Warm-Ink Ghost Link",
      restBg: "transparent",
      restBorder: "rgba(59,44,0,0.16)",
      restColor: "#121110",
      hoverBg: "#F7F6EF",
      hoverBorder: "#4337FF",
      hoverColor: "#4337FF",
      transition: "150ms ease",
      cssSnippet:
        ".pool-ghost { border: 1px solid rgba(59,44,0,0.16); color: #121110; border-radius: 0px; }\n.pool-ghost:hover { background: #F7F6EF; border-color: #4337FF; color: #4337FF; }"
    }
  ]
};
