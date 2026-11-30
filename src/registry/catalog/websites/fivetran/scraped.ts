import type { CatalogScrapedData } from "@/core/design-md";

export const fivetranScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.fivetran.com/",
      desktopImg: "/catalog/fivetran/pages/home-desktop.jpg",
      mobileImg: "/catalog/fivetran/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深蓝公告带与纯白企业级顶栏",
          nameEn: "Deep Navy Banner & Crisp Enterprise White Header",
          layoutZh: "深海蓝 Gartner 通告条 + 纯白导航栏 + 宝蓝主行动按钮",
          layoutEn: "Navy Gartner Strip + White Header + Cobalt CTA",
          noteZh: "顶部深蓝 #001525 公告带背书行业领导者地位，下方纯白导航配清晰三斜杠 Fivetran 徽标与 #306BEA 宝蓝按钮。",
          noteEn: "Deep #001525 navy Gartner announcement above a clean white header pairing the triple-slash Fivetran mark with a #306BEA cobalt CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.5 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "60px Inter 居中主标与双侧悬浮数据源节点星阵",
          nameEn: "60px Inter Centered Hero & Floating Data-Connector Constellation",
          layoutZh: "居中 60px Inter 600 主标 + 宝蓝 Get started for free + 左右对称悬浮数据源圆卡",
          layoutEn: "Centered 60px Inter 600 Hero + Cobalt CTA + Flanking Floating Source Nodes",
          noteZh: "极净 #FFFFFF 纯白首屏中央突出「Connect ChatGPT to your data」与宝蓝 #306BEA 按钮，左右两侧以轻盈白色圆角图标卡与淡蓝节点微粒环绕展示 700+ 数据源与 AI 连接能力。",
          noteEn: "Pure #FFFFFF hero centering 'Connect ChatGPT to your data' and a #306BEA CTA flanked by floating white source-connector tiles and subtle cobalt dots.",
          bounds: {
            desktop: { topPct: 1.5, heightPct: 16.5 },
            mobile: { topPct: 0.9, heightPct: 18.1 }
          }
        },
        {
          index: "03",
          nameZh: "自动化 ELT 同步管道、零维护连接器与企业安全治理",
          nameEn: "Automated ELT Pipelines, 700+ Connectors & Security Governance",
          layoutZh: "浅灰与深海蓝交替模块化展示 + 架构图解",
          layoutEn: "Light/Navy Modular Sections + Pipeline Architecture",
          noteZh: "系统阐释全托管增量同步、自动 Schema 漂移适配与金融级隐私合规保障。",
          noteEn: "Explains automated incremental sync, schema drift handling, and enterprise-grade security certifications.",
          bounds: {
            desktop: { topPct: 18, heightPct: 46 },
            mobile: { topPct: 19, heightPct: 46 }
          }
        },
        {
          index: "04",
          nameZh: "全球客户证言、免费试用转化区与深蓝页脚",
          nameEn: "Global Customer Proof, Trial CTA & Deep Navy Footer",
          layoutZh: "客户案例网格 + 宝蓝转化横幅 + 深蓝多栏页脚",
          layoutEn: "Customer Stories + Cobalt CTA + Deep Navy Footer",
          noteZh: "以 #001525 深海蓝企业级多栏页脚收束连接器目录、定价、安全中心与文档入口。",
          noteEn: "Closes in an authoritative #001525 navy footer indexing connectors, pricing, security center, and docs.",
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
      id: "fivetran-sec-01",
      index: "01",
      nameZh: "60px Inter 居中主标与双侧悬浮数据源节点星阵",
      nameEn: "60px Inter Hero & Flanking Floating Connector Nodes",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/fivetran/sections/hero.jpg",
      noteZh: "#FFFFFF 纯白首屏配 #306BEA 标志性宝蓝行动键与对称悬浮连接器图标群，精准传达全自动数据流动感。",
      noteEn: "#FFFFFF crisp hero pairing a #306BEA cobalt CTA with symmetrical floating connector tiles evoking automated data movement."
    },
    {
      id: "fivetran-sec-02",
      index: "02",
      nameZh: "自动化数据集成管道与连接器矩阵",
      nameEn: "Automated Data Movement & Connector Ecosystem",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1864px)",
      img: "/catalog/fivetran/sections/features.jpg",
      noteZh: "拆解跨 SaaS、数据库与数据湖仓的零维护实时同步管线。",
      noteEn: "Details zero-maintenance sync pipelines bridging SaaS apps, operational databases, and cloud lakehouses."
    },
    {
      id: "fivetran-sec-03",
      index: "03",
      nameZh: "企业级治理、安全合规与高可用监控",
      nameEn: "Enterprise Governance, Compliance & Reliability",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4015px)",
      img: "/catalog/fivetran/sections/showcase.jpg",
      noteZh: "以深蓝 #001525 与宝蓝 #306BEA 组合强化金融与大型企业级信任背书。",
      noteEn: "Combines #001525 deep navy and #306BEA cobalt accents to reinforce enterprise reliability and compliance."
    },
    {
      id: "fivetran-sec-04",
      index: "04",
      nameZh: "深海蓝企业级多栏页脚",
      nameEn: "Deep Navy Enterprise Multi-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 6509px)",
      img: "/catalog/fivetran/sections/footer.jpg",
      noteZh: "在 #001525 稳重深蓝底色上系统索引全部产品、连接器、行业方案与合规认证。",
      noteEn: "Organizes products, connectors, industry solutions, and compliance certifications on #001525 navy."
    }
  ],
  measuredColors: [
    { roleZh: "纯净亮白主画布", roleEn: "Pure Enterprise White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "58.0%" },
    { roleZh: "深海午夜蓝对比底", roleEn: "Deep Navy Contrast Surface", cssVar: "--brand-navy", hex: "#001525", share: "18.5%" },
    { roleZh: "Fivetran 标志宝蓝", roleEn: "Fivetran Signature Cobalt", cssVar: "--brand-accent", hex: "#306BEA", share: "8.4%" },
    { roleZh: "极浅蓝灰次级底面", roleEn: "Soft Ice-Gray Surface", cssVar: "--brand-surface", hex: "#F6F8FC", share: "5.8%" },
    { roleZh: "深炭黑高可读主字", roleEn: "Deep Charcoal Headline Ink", cssVar: "--brand-ink", hex: "#222222", share: "3.9%" },
    { roleZh: "中灰辅助说明文字", roleEn: "Muted Slate Body Copy", cssVar: "--brand-muted", hex: "#5A6577", share: "2.8%" },
    { roleZh: "淡灰卡片结构细框", roleEn: "Subtle Card Border", cssVar: "--brand-border", hex: "#E2E8F0", share: "1.6%" },
    { roleZh: "冰蓝节点点缀微色", roleEn: "Ice-Blue Node Accent", cssVar: "--brand-ice", hex: "#DCE7FD", share: "1.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "66px (1.10)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1.1; letter-spacing: -0.025em; color: #222222;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "38px",
      weight: "600",
      lineHeight: "46px (1.21)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 38px; font-weight: 600; line-height: 1.21; color: #222222;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5A6577;"
    },
    {
      level: "Connector & Schema Labels",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500; color: #306BEA;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "宝蓝 6px 企业主行动键（Get started for free）",
      targetEn: "Cobalt 6px Primary Enterprise CTA",
      radius: "6px",
      border: "none",
      shadow: "0 2px 8px rgba(48, 107, 234, 0.24)",
      extra: "background: #306BEA · color: #FFFFFF · reliable corporate precision",
      cssSnippet: "padding: 12px 24px; border-radius: 6px; background: #306BEA; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "悬浮数据源白卡图标节点",
      targetEn: "Floating White Connector Tile",
      radius: "12px",
      border: "1px solid #E2E8F0",
      shadow: "0 10px 28px rgba(0, 21, 37, 0.08)",
      extra: "background: #FFFFFF · crisp icon centering with subtle cobalt particles",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; box-shadow: 0 10px 28px rgba(0,21,37,0.08);"
    },
    {
      targetZh: "模拟 AI 查询白底输入浮框",
      targetEn: "Simulated AI Prompt Input Preview",
      radius: "10px",
      border: "1px solid #E2E8F0",
      shadow: "0 8px 24px rgba(0, 21, 37, 0.06)",
      extra: "background: #FFFFFF · gentle enterprise prompt box",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px 18px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "Fivetran 宝蓝主行动键",
      targetEn: "Fivetran Cobalt Primary CTA",
      restBg: "#306BEA",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#2157D1",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ft-btn-primary { background: #306BEA; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.ft-btn-primary:hover { background: #2157D1; }"
    },
    {
      targetZh: "浅底宝蓝描边按钮",
      targetEn: "Cobalt Outlined Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#306BEA",
      restColor: "#306BEA",
      hoverBg: "#F0F5FF",
      hoverBorder: "#2157D1",
      hoverColor: "#2157D1",
      transition: "150ms ease",
      cssSnippet: ".ft-btn-outline { background: #FFFFFF; border: 1px solid #306BEA; color: #306BEA; border-radius: 6px; transition: all 150ms ease; }\n.ft-btn-outline:hover { background: #F0F5FF; border-color: #2157D1; color: #2157D1; }"
    }
  ]
};
