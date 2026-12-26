import type { CatalogScrapedData } from "@/core/design-md";

export const crispScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://crisp.chat/",
      desktopImg: "/catalog/crisp/pages/home-desktop.jpg",
      mobileImg: "/catalog/crisp/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "蓝白双色单行顶栏",
          nameEn: "Compact Top Navigation Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 68px 单行顶栏，左侧 Crisp 品牌标，居中下拉菜单，右侧登录与亮蓝注册按钮。",
          noteEn: "68px single-row navbar anchoring the Crisp mark left, dropdown links center, and primary CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.61 },
            mobile: { topPct: 0, heightPct: 0.42 }
          }
        },
        {
          index: "02",
          nameZh: "晴空蓝首屏与产品窗口",
          nameEn: "Sky-Blue Hero & Inbox Frame",
          layoutZh: "居中叠层图",
          layoutEn: "Hero + App Mock",
          noteZh: "高明度晴空蓝（#71B9ED）托底居中大标题，下方嵌套白底多渠道客服工作台实景与客户标识带。",
          noteEn: "Airy sky-blue (#71B9ED) canvas behind a centered headline, floating omnichannel inbox preview, and customer logo bar.",
          bounds: {
            desktop: { topPct: 0.61, heightPct: 12.89 },
            mobile: { topPct: 0.42, heightPct: 12.08 }
          }
        },
        {
          index: "03",
          nameZh: "协同平台与自动化流程",
          nameEn: "Shared Platform & Workflows",
          layoutZh: "左右交错栏",
          layoutEn: "2-Col Alternating",
          noteZh: "纯白画布交替展示皇室蓝（#0D66E9）统一收件箱、AI 回复流程与可视化节点编排卡。",
          noteEn: "Alternating product bands spotlighting the cobalt (#0D66E9) unified inbox, AI triage, and visual workflow builder.",
          bounds: {
            desktop: { topPct: 13.5, heightPct: 34.0 },
            mobile: { topPct: 12.5, heightPct: 34.0 }
          }
        },
        {
          index: "04",
          nameZh: "客户关系看板与真实评价",
          nameEn: "CRM Panels & Social Proof",
          layoutZh: "卡片网格墙",
          layoutEn: "Card Grid + Proof",
          noteZh: "圆角浅灰蓝卡片汇总 CRM、帮助中心、多角色协作及万家企业真实证言卡片。",
          noteEn: "Soft border-framed cards organizing CRM insights, knowledge base tooling, and video-style customer reviews.",
          bounds: {
            desktop: { topPct: 47.5, heightPct: 35.0 },
            mobile: { topPct: 46.5, heightPct: 37.0 }
          }
        },
        {
          index: "05",
          nameZh: "深墨转化带与插画页脚",
          nameEn: "Dark Navy CTA & Footer",
          layoutZh: "暗带加五列",
          layoutEn: "CTA + 5-Col Foot",
          noteZh: "深墨海军蓝（#050C23）收束转化号召，下方连接多列链接导航与标志性天空蓝插画底栏。",
          noteEn: "Deep navy (#050C23) closing banner transitioning into a 5-column directory and signature illustrated footer.",
          bounds: {
            desktop: { topPct: 82.5, heightPct: 17.5 },
            mobile: { topPct: 83.5, heightPct: 16.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/en/pricing/",
      url: "https://crisp.chat/en/pricing/",
      desktopImg: "/catalog/crisp/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/crisp/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简蓝白导航顶栏",
          nameEn: "Clean Top Navigation Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 68px 固定顶栏结构，跨页维持一致导航入口与注册动作。",
          noteEn: "Consistent 68px header keeping primary plan actions aligned across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.75 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "四档位定价卡片矩阵",
          nameEn: "4-Tier Plan Cards",
          layoutZh: "四等列卡片",
          layoutEn: "4-Col Tier Grid",
          noteZh: "14 天免费试用标题下并列 Free、Mini、Essentials 与 Plus 四档方案，皇室蓝徽章突出推荐档。",
          noteEn: "Four side-by-side plan tiers (Free, Mini, Essentials, Plus) highlighting the recommended seat bundle in cobalt.",
          bounds: {
            desktop: { topPct: 0.75, heightPct: 20.75 },
            mobile: { topPct: 0.48, heightPct: 27.52 }
          }
        },
        {
          index: "03",
          nameZh: "企业暗色卡与功能对账表",
          nameEn: "Enterprise & Compare Table",
          layoutZh: "矩阵对账表",
          layoutEn: "Feature Matrix",
          noteZh: "深墨蓝定制方案卡衔接详尽细线对比表，涵盖 AI 配额、集成与 SLA 细项。",
          noteEn: "Dark-navy Enterprise block leading into a hairline-ruled comparison table of AI quotas, integrations, and SLAs.",
          bounds: {
            desktop: { topPct: 21.5, heightPct: 34.5 },
            mobile: { topPct: 28.0, heightPct: 34.0 }
          }
        },
        {
          index: "04",
          nameZh: "选型引导与常见问题",
          nameEn: "Plan FAQs & Reviews",
          layoutZh: "手风琴列表",
          layoutEn: "FAQ Accordion",
          noteZh: "插画引导横幅衔接折叠式计费问答与企业评分徽章。",
          noteEn: "Advisory callout paired with expandable billing FAQs and verified review badges.",
          bounds: {
            desktop: { topPct: 56.0, heightPct: 25.0 },
            mobile: { topPct: 62.0, heightPct: 23.5 }
          }
        },
        {
          index: "05",
          nameZh: "深墨转化带与插画页脚",
          nameEn: "Dark Navy CTA & Footer",
          layoutZh: "暗带加五列",
          layoutEn: "CTA + 5-Col Foot",
          noteZh: "底部与首页复用深海军蓝转化条、五列目录及蓝天齿轮插画收尾。",
          noteEn: "Shared dark navy closing CTA, structured sitemap, and illustrated blue brand footer.",
          bounds: {
            desktop: { topPct: 81.0, heightPct: 19.0 },
            mobile: { topPct: 85.5, heightPct: 14.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "crisp-sec-01",
      index: "01",
      nameZh: "晴空蓝居中首屏与主界面",
      nameEn: "Sky-Blue Hero & Inbox Frame",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/crisp/sections/01-main.webp",
      noteZh: "晴空蓝主背景结合白底高保真客服对话框，直观呈现 AI 协同工作流。",
      noteEn: "Sky-blue hero backdrop framing the live omnichannel inbox interface."
    },
    {
      id: "crisp-sec-02",
      index: "02",
      nameZh: "统一皇室蓝协作收件箱",
      nameEn: "Cobalt Unified Inbox Stage",
      selector: "<section>",
      bbox: "1440 × 1328px (y: 1494px)",
      img: "/catalog/crisp/sections/02-platform.webp",
      noteZh: "高饱和皇室蓝（#0D66E9）功能卡片串联消息收发、分派与知识库检索。",
      noteEn: "Saturated cobalt (#0D66E9) showcase anchoring shared inbox routing and AI replies."
    },
    {
      id: "crisp-sec-03",
      index: "03",
      nameZh: "可视化步骤与自动化流",
      nameEn: "Workflow Builder Showcase",
      selector: "<section>",
      bbox: "1440 × 1826px (y: 2823px)",
      img: "/catalog/crisp/sections/03-workflows.webp",
      noteZh: "纯白底面配 1px 淡紫灰描边，拆解接入、集中消息与自定义机器人节点。",
      noteEn: "Clean white stage with hairline #EAECF5 frames breaking down setup and automation nodes."
    },
    {
      id: "crisp-sec-04",
      index: "04",
      nameZh: "万家企业实拍证言卡墙",
      nameEn: "Customer Testimonial Wall",
      selector: "<section>",
      bbox: "1440 × 1162px (y: 7971px)",
      img: "/catalog/crisp/sections/04-testimonials.webp",
      noteZh: "混排真人肖像、五星评分徽章与引用卡片，强化 B2B 服务可信度。",
      noteEn: "Portrait-led customer stories combined with crisp rating badges and pull quotes."
    },
    {
      id: "crisp-sec-05",
      index: "05",
      nameZh: "站点地图与蓝天插画页脚",
      nameEn: "Sitemap & Illustrated Footer",
      selector: "<footer>",
      bbox: "1440 × 1384px (y: 9687px)",
      img: "/catalog/crisp/sections/05-footer.webp",
      noteZh: "规整五列白底站点导航与鲜明天空蓝科技插画底栏形成轻盈闭环。",
      noteEn: "Tidy 5-column white link directory anchored by vibrant sky-blue geometric footer art."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "46.4%" },
    { roleZh: "微冷白次级底", roleEn: "Cool Off-White Wash", cssVar: "--brand-surface", hex: "#FCFCFD", share: "33.0%" },
    { roleZh: "晴空蓝首屏主色", roleEn: "Sky-Blue Hero Surface", cssVar: "--brand-sky", hex: "#71B9ED", share: "7.4%" },
    { roleZh: "深灰蓝正文墨色", roleEn: "Deep Slate Ink", cssVar: "--brand-ink", hex: "#242F47", share: "3.9%" },
    { roleZh: "冰海蓝渐变辅色", roleEn: "Azure Wash Accent", cssVar: "--brand-azure", hex: "#69ABF8", share: "2.9%" },
    { roleZh: "深墨蓝暗段底板", roleEn: "Midnight Navy Canvas", cssVar: "--brand-dark", hex: "#050C23", share: "2.9%" },
    { roleZh: "淡丁香灰卡片底", roleEn: "Soft Mist Card Fill", cssVar: "--brand-mist", hex: "#F8F8FC", share: "2.1%" },
    { roleZh: "皇室蓝品牌强调", roleEn: "Brand Cobalt Accent", cssVar: "--brand-accent", hex: "#0D66E9", share: "0.9%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Crisp Inter Bold",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "66px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.38; color: #19253B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Crisp Aeonik Pro Bold",
      freeAlternative: "Plus Jakarta Sans",
      size: "38px",
      weight: "700",
      lineHeight: "46px (1.21)",
      tracking: "-0.2px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 38px; font-weight: 700; line-height: 1.21; letter-spacing: -0.2px; color: #030D26;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Crisp Aeonik Pro Bold",
      freeAlternative: "Plus Jakarta Sans",
      size: "17px",
      weight: "600",
      lineHeight: "24px (1.41)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 17px; font-weight: 600; line-height: 1.41; color: #15254C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Crisp Aeonik Pro Regular",
      freeAlternative: "Inter",
      size: "14.5px",
      weight: "400",
      lineHeight: "19px (1.31)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14.5px; font-weight: 400; line-height: 1.31; color: #667085;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇室蓝圆角主按钮",
      targetEn: "Cobalt Primary Button",
      radius: "8px",
      border: "1px solid #0D66E9",
      shadow: "none",
      extra: "height: 40px · bg: #0D66E9 · color: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 8px; background: #0D66E9; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "淡紫灰细框功能卡",
      targetEn: "Hairline Feature Card",
      radius: "12px",
      border: "1px solid #EAECF5",
      shadow: "none",
      extra: "bg: #FFFFFF / #F8F8FC",
      cssSnippet: "background: #FFFFFF; border: 1px solid #EAECF5; border-radius: 12px;"
    },
    {
      targetZh: "深墨蓝转化横幅卡",
      targetEn: "Dark Navy CTA Banner",
      radius: "16px",
      border: "1px solid #242F47",
      shadow: "none",
      extra: "bg: #050C23 · color: #FFFFFF",
      cssSnippet: "background: #050C23; border: 1px solid #242F47; border-radius: 16px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇室蓝注册主按钮",
      targetEn: "Cobalt Primary CTA",
      restBg: "#0D66E9",
      restBorder: "#0D66E9",
      restColor: "#FFFFFF",
      hoverBg: "#0A52BC",
      hoverBorder: "#0A52BC",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".crisp-btn { background: #0D66E9; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.crisp-btn:hover { background: #0A52BC; }"
    },
    {
      targetZh: "浅框功能切换卡片",
      targetEn: "Feature Outline Card",
      restBg: "#FFFFFF",
      restBorder: "#EAECF5",
      restColor: "#242F47",
      hoverBg: "#F8F8FC",
      hoverBorder: "#3D7FDE",
      hoverColor: "#030D26",
      transition: "180ms ease",
      cssSnippet: ".crisp-card { background: #FFFFFF; border: 1px solid #EAECF5; transition: all 180ms ease; }\n.crisp-card:hover { background: #F8F8FC; border-color: #3D7FDE; }"
    }
  ]
};
