import type { CatalogScrapedData } from "@/core/design-md";

export const devinScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://devin.ai/",
      desktopImg: "/catalog/devin/pages/home-desktop.jpg",
      mobileImg: "/catalog/devin/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "52px 极净白底顶栏与全圆角胶囊导航",
          nameEn: "52px Minimal White Header & Pill Navigation",
          layoutZh: "左 Devin 标志 + 居中超轻胶囊链接（Product / Solutions / Resources）+ 右极简登录入口",
          layoutEn: "Left Devin Mark + Centered Soft-Pill Links + Right Minimal Auth CTA",
          noteZh: "仅 52px 高的超克制纯白顶栏采用 200px 柔和胶囊悬停与极细边线，让视觉重心瞬间下沉至真实工作台界面。",
          noteEn: "Ultra-restrained 52px pure white header using soft pill nav items so visual attention drops straight into the live workspace below.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.67 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "36px 克制左对齐首屏宣言与实景浅色 Devin 智能体工作台",
          nameEn: "36px Restrained Left-Aligned Hero & Live Light Devin Workspace",
          layoutZh: "左对齐 36px skandia 400 常规体标题（Meet Devin, your team's autonomous software engineer）+ 纯黑/细白框全胶囊双按钮 + 下方三栏实景浅色 Devin 任务/PR/Slack 工作台预览",
          layoutEn: "Left-Aligned 36px skandia 400 Title + Black/Outlined Full-Pill CTAs + Full-Width Live Light Devin Workspace (Tasks, PR Diff & Video Card)",
          noteZh: "极具硅谷新锐工程品味的反浮夸构图：不靠 80px 巨字喧哗，仅以 36px 常规字重左对齐标题配纯黑 #000000 胶囊主钮，将首屏超过三分之二的黄金面积毫无保留地交给清爽白底三栏 Devin 自主编码实景界面。",
          noteEn: "Anti-hype Silicon Valley restraint: skips oversized display copy for a calm 36px regular-weight left-aligned title and pure #000000 pill CTA, dedicating over two-thirds of the viewport to the live light-mode Devin workspace.",
          bounds: {
            desktop: { topPct: 0.67, heightPct: 16.33 },
            mobile: { topPct: 0.85, heightPct: 17.15 }
          }
        },
        {
          index: "03",
          nameZh: "端到端自主提 PR、Slack 协作流与企业级代码库迁移段",
          nameEn: "Autonomous PR Execution, Slack Collaboration & Codebase Migrations",
          layoutZh: "纯白与 #FCFCFC 极浅灰细框分栏 + 实机任务流卡片与客户工程团队实证",
          layoutEn: "Pure White & #FCFCFC Bordered Splits + Live Session Cards & Engineering Team Proof",
          noteZh: "以实景界面切片展现 Devin 从接收 Slack 指派、编写测试、修复 CI 到提交完整 Pull Request 的全链路自主工程能力。",
          noteEn: "Demonstrates Devin handling Slack tickets, running tests, fixing CI, and opening production PRs through real UI slices.",
          bounds: {
            desktop: { topPct: 17, heightPct: 47 },
            mobile: { topPct: 18, heightPct: 46 }
          }
        },
        {
          index: "04",
          nameZh: "安全沙盒保障、企业客户背书与极简黑白页脚",
          nameEn: "Sandboxed Security, Enterprise Trust & Minimal Monochrome Footer",
          layoutZh: "企业安全认证说明 + 极简胶囊转化带 + 洁净白底多栏页脚",
          layoutEn: "Security & SOC2 Grid + Minimal Pill CTA Band + Clean White Footer",
          noteZh: "以高度克制的黑白细线页脚收束 Cognition 公司动态、安全中心、文档与定价入口。",
          noteEn: "Concludes in a crisp monochrome footer indexing Cognition updates, security, docs, and enterprise plans.",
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
      id: "devin-sec-01",
      index: "01",
      nameZh: "36px 反浮夸克制首屏与实景浅色 Devin 自主工程工作台",
      nameEn: "36px Anti-Hype Hero & Live Light-Mode Devin Workspace",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/devin/sections/hero.jpg",
      noteZh: "#FFFFFF 纯白极简画布配 36px 常规字重左对齐标题、纯黑 #000000 胶囊键，直接以三栏实景浅色任务/代码/PR 界面作为绝对视觉主角。",
      noteEn: "#FFFFFF pure minimalist canvas pairing a restrained 36px regular left-aligned title and #000000 pill CTA with the live three-pane light Devin workspace."
    },
    {
      id: "devin-sec-02",
      index: "02",
      nameZh: "Slack 指派、沙盒终端与自动 Pull Request 工作流",
      nameEn: "Slack Assignment, Sandboxed Shell & Autonomous PR Flow",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/devin/sections/features.jpg",
      noteZh: "在 #FCFCFC 与 #FFFFFF 极净卡片内呈现零装饰干扰的工程协作实录与真实代码差异视图。",
      noteEn: "Presents distraction-free engineering session cards and real code diffs across #FCFCFC and #FFFFFF bordered surfaces."
    },
    {
      id: "devin-sec-03",
      index: "03",
      nameZh: "大规模代码迁移、遗留重构与工程团队效率实证",
      nameEn: "Codebase Migrations, Refactoring & Team Velocity Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/devin/sections/showcase.jpg",
      noteZh: "用克制黑白排版与少量 #317CFF 工具蓝状态点展示真实研发组织并入 Devin 后的交付提速。",
      noteEn: "Uses poised monochrome typography and restrained #317CFF utility-blue accents to prove real-world engineering velocity."
    },
    {
      id: "devin-sec-04",
      index: "04",
      nameZh: "极简黑白细线产品与 Cognition 品牌页脚",
      nameEn: "Minimal Monochrome Product & Cognition Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/devin/sections/footer.jpg",
      noteZh: "延续纯净白底与 1px #E5E7EB 极细线收束文档、定价、企业安全与招聘入口。",
      noteEn: "Closes on pure white with 1px #E5E7EB dividers indexing docs, pricing, security, and Cognition careers."
    }
  ],
  measuredColors: [
    { roleZh: "纯净极简白主画布", roleEn: "Pure Minimalist White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "58.5%" },
    { roleZh: "微暖纸白次级面板底", roleEn: "Off-White Workspace Surface", cssVar: "--brand-surface", hex: "#FCFCFC", share: "18.0%" },
    { roleZh: "纯黑全胶囊主按钮色", roleEn: "Pure Black Primary Pill Accent", cssVar: "--brand-accent", hex: "#000000", share: "8.2%" },
    { roleZh: "深墨炭正文主字色", roleEn: "Charcoal Primary Text Ink", cssVar: "--brand-ink", hex: "#191919", share: "5.4%" },
    { roleZh: "中性石墨次级说明文字", roleEn: "Neutral Graphite Secondary Text", cssVar: "--brand-muted", hex: "#363636", share: "3.8%" },
    { roleZh: "交互状态电光蓝点缀", roleEn: "Utility Status Blue Accent", cssVar: "--brand-blue", hex: "#317CFF", share: "2.4%" },
    { roleZh: "柔灰次级控件底色", roleEn: "Soft Neutral Control Surface", cssVar: "--brand-elevated", hex: "#F4F4F5", share: "2.0%" },
    { roleZh: "1px 极细工作台分隔边线", roleEn: "1px Workspace Hairline Border", cssVar: "--brand-border", hex: "#E5E7EB", share: "1.7%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "skandia",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "400",
      lineHeight: "43px (1.19)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 400; line-height: 1.19; letter-spacing: -0.02em; color: #191919;"
    },
    {
      level: "H2 Section",
      detectedFamily: "skandia",
      freeAlternative: "Plus Jakarta Sans",
      size: "28px",
      weight: "400",
      lineHeight: "34px (1.21)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 28px; font-weight: 400; line-height: 1.21; color: #191919;"
    },
    {
      level: "Body Copy",
      detectedFamily: "skandia",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #363636;"
    },
    {
      level: "PR Diff & Terminal Mono",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; color: #191919;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角主胶囊按钮（Get started）",
      targetEn: "Pure Black Full-Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "background: #000000 · color: #FFFFFF · quiet monochrome focus",
      cssSnippet: "padding: 9px 20px; border-radius: 9999px; background: #000000; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "纯白细框次级胶囊按钮（Book a demo）",
      targetEn: "White Hairline Outlined Pill CTA",
      radius: "9999px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF · color: #191919",
      cssSnippet: "padding: 9px 20px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #E5E7EB; color: #191919;"
    },
    {
      targetZh: "12px 浅色三栏实景智能体工作台画框",
      targetEn: "12px Light Three-Pane Agent Workspace Frame",
      radius: "12px",
      border: "1px solid #E5E7EB",
      shadow: "0 12px 32px rgba(0, 0, 0, 0.05)",
      extra: "background: #FCFCFC · real tasks, PR diffs, and embedded demo card",
      cssSnippet: "background: #FCFCFC; border: 1px solid #E5E7EB; border-radius: 12px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.05);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全胶囊主按钮",
      targetEn: "Pure Black Full-Pill CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".dv-btn-primary { background: #000000; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.dv-btn-primary:hover { background: #262626; }"
    },
    {
      targetZh: "纯白细框胶囊次级按钮",
      targetEn: "White Outlined Pill CTA",
      restBg: "#FFFFFF",
      restBorder: "#E5E7EB",
      restColor: "#191919",
      hoverBg: "#F4F4F5",
      hoverBorder: "#D4D4D8",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".dv-btn-secondary { background: #FFFFFF; border: 1px solid #E5E7EB; color: #191919; border-radius: 9999px; transition: all 150ms ease; }\n.dv-btn-secondary:hover { background: #F4F4F5; border-color: #D4D4D8; }"
    }
  ]
};
