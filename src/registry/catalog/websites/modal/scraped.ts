import type { CatalogScrapedData } from "@/core/design-md";

export const modalScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://modal.com/",
      desktopImg: "/catalog/modal/pages/home-desktop.jpg",
      mobileImg: "/catalog/modal/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "65px 苔绿黑顶栏与浅灰胶囊操作键",
          nameEn: "65px Moss-Charcoal Header & Soft Pill Actions",
          layoutZh: "左电光绿 Modal 标识 + 居中清爽链接 + 右浅米灰全圆角 Sign Up 胶囊",
          layoutEn: "Left Electric-Green Mark + Center Nav + Right Pale-Stone Pill CTA",
          noteZh: "65px 深邃微绿炭黑 #040804 顶栏配 48px 全圆角浅石绿胶囊按钮，质感如高端工业硬件界面。",
          noteEn: "65px deep moss-black #040804 header accented with tactile 48px pale-stone pill buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.83 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "60px ABC Diatype 苔黑首屏与四枚发光体素绿晶立方阵",
          nameEn: "60px ABC Diatype Moss-Dark Hero & Four Glowing Voxel-Green Cubes",
          layoutZh: "居中 60px ABC Diatype 500 白绿双色大标 + 双 48px 胶囊键 + 四枚像素体素荧光绿 3D 立方模块 + 客户带",
          layoutEn: "Centered 60px White/Green Headline + Dual 48px Pills + 4 Glowing Voxel-Green 3D Cubes + Logos",
          noteZh: "深邃微绿炭黑 #040804 / #10120F 舞台中央用 #E3E5E1 浅灰白与 #7EE787 荧光嫩绿排出「Building blocks for production AI」，下方横排四枚极具极客辨识度的 3D 体素发光绿立方体并紧接 Linear、DoorDash、Ramp、Cognition 等客户墙。",
          noteEn: "Deep moss-black #040804/#10120F stage centering 'Building blocks for production AI' above four iconic glowing voxel-green 3D building blocks and a monochrome logo bar (Linear, DoorDash, Ramp, Cognition).",
          bounds: {
            desktop: { topPct: 0.83, heightPct: 16.17 },
            mobile: { topPct: 0.85, heightPct: 17.15 }
          }
        },
        {
          index: "03",
          nameZh: "亚秒级冷启动无服务器 GPU、Python 装饰器代码与弹性扩容",
          nameEn: "Sub-Second Serverless GPUs, Python Decorators & Elastic Scaling",
          layoutZh: "暗苔绿细框卡片 + Python 代码示例 + 算力调度指标",
          layoutEn: "Dark Moss-Bordered Panels + Python Code + Elastic Compute Telemetry",
          noteZh: "展示仅需一行 `@app.function(gpu=\"H100\")` 即可将任意 Python 代码秒级部署至数千云端 GPU 的极致开发体验。",
          noteEn: "Shows how a single `@app.function(gpu='H100')` decorator scales Python workloads across thousands of cloud GPUs in under a second.",
          bounds: {
            desktop: { topPct: 17, heightPct: 46 },
            mobile: { topPct: 18, heightPct: 46 }
          }
        },
        {
          index: "04",
          nameZh: "按秒计费透明算价、企业安全与深苔黑页脚",
          nameEn: "Per-Second Pricing, Enterprise Compliance & Moss-Black Footer",
          layoutZh: "算力计费展示 + 客户证言 + 多栏深苔黑页脚",
          layoutEn: "Per-Second Compute Rates + Proof + Multi-Column Dark Footer",
          noteZh: "收束按秒计费、文档、示例库、状态监控与企业安全合规入口。",
          noteEn: "Concludes with per-second pricing links, docs, code examples, status, and compliance.",
          bounds: {
            desktop: { topPct: 63, heightPct: 37 },
            mobile: { topPct: 64, heightPct: 36 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "modal-sec-01",
      index: "01",
      nameZh: "60px ABC Diatype 苔黑首屏与四枚体素荧光绿立方阵",
      nameEn: "60px ABC Diatype Hero & Four Glowing Voxel-Green Cubes",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/modal/sections/hero.jpg",
      noteZh: "#040804 极深苔绿炭黑底板配 #7EE787 嫩绿重点词、48px 浅石绿胶囊按钮与标志性四枚发光体素绿立方雕塑，极客美学浑然天成。",
      noteEn: "#040804 deep moss-black canvas pairing #7EE787 green emphasis, 48px pale-stone pills, and four signature voxel-green 3D cubes."
    },
    {
      id: "modal-sec-02",
      index: "02",
      nameZh: "Python 原生装饰器与亚秒级无服务器 GPU 调度",
      nameEn: "Python-Native Decorators & Sub-Second Serverless GPUs",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/modal/sections/features.jpg",
      noteZh: "以极克制的 #10120F 与 #181818 暗苔卡片突出零 YAML、纯 Python 驱动的云端容器调度体验。",
      noteEn: "Highlights zero-YAML, pure-Python cloud container scaling inside restrained #10120F and #181818 dark panels."
    },
    {
      id: "modal-sec-03",
      index: "03",
      nameZh: "大规模沙盒、批量推理与按秒弹性扩缩容展示",
      nameEn: "Code Sandboxes, Batch Inference & Per-Second Elasticity",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/modal/sections/showcase.jpg",
      noteZh: "展示 AI 代码沙盒、批量多模态推理与按秒精准计费的技术架构。",
      noteEn: "Showcases isolated AI code sandboxes, batch inference pipelines, and per-second compute billing."
    },
    {
      id: "modal-sec-04",
      index: "04",
      nameZh: "深苔黑开发者生态与文档页脚",
      nameEn: "Deep Moss-Black Developer Ecosystem Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/modal/sections/footer.jpg",
      noteZh: "延续 #10120F 深邃苔黑底色收束文档、指南、定价、开源与社区入口。",
      noteEn: "Closes on #10120F moss-charcoal indexing docs, guides, pricing, and developer community."
    }
  ],
  measuredColors: [
    { roleZh: "极深苔黑首屏主舞台", roleEn: "Deep Moss-Black Hero Canvas", cssVar: "--brand-canvas", hex: "#040804", share: "44.0%" },
    { roleZh: "暗炭苔绿正文画布", roleEn: "Charcoal Moss Main Surface", cssVar: "--brand-surface", hex: "#10120F", share: "24.5%" },
    { roleZh: "深灰炭浮层卡片底", roleEn: "Elevated Charcoal Panel", cssVar: "--brand-elevated", hex: "#181818", share: "10.8%" },
    { roleZh: "Modal 标志荧光嫩绿", roleEn: "Modal Signature Voxel Green", cssVar: "--brand-accent", hex: "#7EE787", share: "6.4%" },
    { roleZh: "浅石白高可读主字与主钮", roleEn: "Pale Stone Primary Ink & Pill", cssVar: "--brand-ink", hex: "#E3E5E1", share: "5.8%" },
    { roleZh: "冷雾绿灰辅助正文", roleEn: "Muted Sage-Gray Copy", cssVar: "--brand-muted", hex: "#A8ABA6", share: "3.9%" },
    { roleZh: "柔和淡石次级面板底", roleEn: "Soft Light Stone Contrast", cssVar: "--brand-stone", hex: "#DADED7", share: "2.4%" },
    { roleZh: "暗苔细线结构描边", roleEn: "Subtle Moss Hairline Border", cssVar: "--brand-border", hex: "#262B25", share: "2.2%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ABC Diatype",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "500",
      lineHeight: "66px (1.10)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 60px; font-weight: 500; line-height: 1.1; letter-spacing: -0.025em; color: #E3E5E1;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ABC Diatype",
      freeAlternative: "Plus Jakarta Sans",
      size: "38px",
      weight: "500",
      lineHeight: "44px (1.16)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 38px; font-weight: 500; line-height: 1.16; color: #E3E5E1;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #A8ABA6;"
    },
    {
      level: "Python Decorator & GPU Mono",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; color: #7EE787;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "48px 浅石白全圆角胶囊主钮（Get started）",
      targetEn: "48px Pale-Stone Full-Pill Primary CTA",
      radius: "48px",
      border: "none",
      shadow: "none",
      extra: "background: #E3E5E1 · color: #10120F · tactile hardware pill",
      cssSnippet: "padding: 10px 22px; border-radius: 48px; background: #E3E5E1; color: #10120F; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "48px 暗苔细框胶囊次级钮（Contact us）",
      targetEn: "48px Dark-Moss Outlined Secondary Pill",
      radius: "48px",
      border: "1px solid #262B25",
      shadow: "none",
      extra: "background: #10120F · color: #E3E5E1",
      cssSnippet: "padding: 10px 22px; border-radius: 48px; background: #10120F; border: 1px solid #262B25; color: #E3E5E1;"
    },
    {
      targetZh: "发光体素荧光绿 3D 模块立方体",
      targetEn: "Glowing Voxel-Green 3D Building Block",
      radius: "0px",
      border: "none",
      shadow: "0 0 36px rgba(126, 231, 135, 0.16)",
      extra: "bespoke pixel-voxel green isometric compute blocks on #040804",
      cssSnippet: "filter: drop-shadow(0 0 28px rgba(126, 231, 135, 0.22));"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "浅石白胶囊主行动键",
      targetEn: "Pale-Stone Pill Primary CTA",
      restBg: "#E3E5E1",
      restBorder: "transparent",
      restColor: "#10120F",
      hoverBg: "#7EE787",
      hoverBorder: "transparent",
      hoverColor: "#040804",
      transition: "160ms ease",
      cssSnippet: ".md-btn-primary { background: #E3E5E1; color: #10120F; border-radius: 48px; transition: background-color 160ms ease; }\n.md-btn-primary:hover { background: #7EE787; color: #040804; }"
    },
    {
      targetZh: "暗苔细框胶囊按钮",
      targetEn: "Dark Moss Outlined Pill",
      restBg: "#10120F",
      restBorder: "#262B25",
      restColor: "#E3E5E1",
      hoverBg: "#181C17",
      hoverBorder: "#7EE787",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".md-btn-secondary { background: #10120F; border: 1px solid #262B25; color: #E3E5E1; border-radius: 48px; transition: all 160ms ease; }\n.md-btn-secondary:hover { background: #181C17; border-color: #7EE787; }"
    }
  ]
};
