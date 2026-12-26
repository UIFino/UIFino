import type { CatalogScrapedData } from "@/core/design-md";

export const semgrepScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://semgrep.dev/",
      desktopImg: "/catalog/semgrep/pages/home-desktop.jpg",
      mobileImg: "/catalog/semgrep/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告横条与鼠尾草导航栏",
          nameEn: "Banner & Sage Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "深松绿通告条下方紧贴清爽白底圆角导航栏，总高 136px，左侧三环翠绿标志，右侧配深色与琥珀行动按钮。",
          noteEn: "136px combined pine-green banner and white rounded header with the emerald 3-ring mark and dual CTAs right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.42 },
            mobile: { topPct: 0, heightPct: 1.02 }
          }
        },
        {
          index: "02",
          nameZh: "柔和薄荷渐变首屏与双卡 CTA",
          nameEn: "Mint Hero & Dual Action Cards",
          layoutZh: "居中加双卡",
          layoutEn: "Hero + 2 Cards",
          noteZh: "60px 负字距 Inter 主标题置于 #DEEDE8 柔和薄荷底板上，下方左右并列扫描规则与 AI 守卫演示卡片。",
          noteEn: "60px tight-tracked Inter headline on a soft #DEEDE8 mint canvas above dual amber and emerald entry cards.",
          bounds: {
            desktop: { topPct: 1.42, heightPct: 8.86 },
            mobile: { topPct: 1.02, heightPct: 10.45 }
          }
        },
        {
          index: "03",
          nameZh: "单色客户墙与信任背书带",
          nameEn: "Monochrome Enterprise Logos",
          layoutZh: "居中标志条",
          layoutEn: "Logo Strip Row",
          noteZh: "纯白画布居中排列单色研发团队标志，简洁承接首屏并引入下一段核心安全能力。",
          noteEn: "Clean white band displaying monochrome engineering team logos separating the hero from platform capabilities.",
          bounds: {
            desktop: { topPct: 10.28, heightPct: 4.11 },
            mobile: { topPct: 11.47, heightPct: 5.7 }
          }
        },
        {
          index: "04",
          nameZh: "深灰绿代码安全工作台展示",
          nameEn: "Dark Code Security Console",
          layoutZh: "暗底左栏窗",
          layoutEn: "Dark Console UI",
          noteZh: "高反差深松绿与纯白卡片组合呈现 SAST 静态扫描、误报过滤与 Pull Request 行级修复建议。",
          noteEn: "High-contrast dark pine and white split previews showcasing SAST triage, noise filtering, and inline PR fixes.",
          bounds: {
            desktop: { topPct: 14.39, heightPct: 15.48 },
            mobile: { topPct: 17.17, heightPct: 6.08 }
          }
        },
        {
          index: "05",
          nameZh: "开源供应链投毒防护双栏区",
          nameEn: "Supply-Chain Malware Shield",
          layoutZh: "双栏图文卡",
          layoutEn: "2-Col Feature Card",
          noteZh: "以浅薄荷底与简洁图标展示依赖包风险监测、恶意代码拦截与端到端防护路径。",
          noteEn: "Soft mint feature cards detailing open-source package inspection, malware alerts, and dependency protection.",
          bounds: {
            desktop: { topPct: 29.87, heightPct: 7.47 },
            mobile: { topPct: 23.25, heightPct: 6.8 }
          }
        },
        {
          index: "06",
          nameZh: "AI 安全生命周期全栈模块流",
          nameEn: "AI AppSec Lifecycle Stack",
          layoutZh: "图文交替流",
          layoutEn: "Alternating Rows",
          noteZh: "沿着浅薄荷与纯白交错板块展开 IDE 扫描、CI/CD 集成、密钥探测与自动修复闭环演示。",
          noteEn: "Alternating white and #DEEDE8 mint modules spanning IDE checks, CI/CD gates, secrets scanning, and auto-fix.",
          bounds: {
            desktop: { topPct: 37.34, heightPct: 48.0 },
            mobile: { topPct: 30.05, heightPct: 46.5 }
          }
        },
        {
          index: "07",
          nameZh: "琥珀橙转化横幅与深松绿页脚",
          nameEn: "Amber CTA & Deep Pine Footer",
          layoutZh: "暗底多列格",
          layoutEn: "CTA + 5-Col Footer",
          noteZh: "极具记忆点的薄荷橙色圆标横幅引导开户，底部收束于 #384240 深灰松绿多栏站点地图与开源社交入口。",
          noteEn: "Distinctive amber-accented closing CTA band anchored by a grounded #384240 pine-slate multi-column footer.",
          bounds: {
            desktop: { topPct: 85.34, heightPct: 14.66 },
            mobile: { topPct: 76.55, heightPct: 23.45 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://semgrep.dev/pricing/",
      desktopImg: "/catalog/semgrep/pages/pricing-desktop.webp",
      mobileImg: "/catalog/semgrep/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告横条与鼠尾草导航栏",
          nameEn: "Banner & Sage Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "沿用首页 136px 公告条与白底主导航结构，保持跨频道设计一致性。",
          noteEn: "Consistent 136px global announcement strip and white navigation header across pricing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.66 },
            mobile: { topPct: 0, heightPct: 0.95 }
          }
        },
        {
          index: "02",
          nameZh: "定价标题与三档套餐卡片",
          nameEn: "Pricing Hero & 3-Tier Cards",
          layoutZh: "三列方案卡",
          layoutEn: "3-Col Plan Cards",
          noteZh: "纯白与浅薄荷高光卡并排呈现 Community Free、Code Pro 与 Enterprise 档位，以 #2ACFA6 翡翠绿勾标区分权益。",
          noteEn: "Crisp 3-column plan cards pairing #DEEDE8 subtle tints and #2ACFA6 emerald accents across Free, Pro, and Enterprise.",
          bounds: {
            desktop: { topPct: 1.66, heightPct: 15.96 },
            mobile: { topPct: 0.95, heightPct: 22.47 }
          }
        },
        {
          index: "03",
          nameZh: "全量安全扫描能力对账表",
          nameEn: "Full Feature Compare Matrix",
          layoutZh: "四列对账表",
          layoutEn: "4-Col Matrix",
          noteZh: "白底浅灰横线矩阵整齐列示 SAST、Supply Chain、Secrets 与 AI 辅助分诊的全部参数与支持等级。",
          noteEn: "Structured 4-column comparison matrix detailing SAST, Supply Chain, Secrets, and AI triage across tiers.",
          bounds: {
            desktop: { topPct: 17.62, heightPct: 51.95 },
            mobile: { topPct: 23.42, heightPct: 52.86 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题问答与定制咨询条",
          nameEn: "Pricing FAQs & Custom Strip",
          layoutZh: "问答加横幅",
          layoutEn: "FAQs + CTA Band",
          noteZh: "手风琴折叠常见问题解答席位与开源协议，下方承接客户徽标墙与企业定制联络卡。",
          noteEn: "Accordion pricing FAQs leading into customer marks and a clean enterprise custom-quote banner.",
          bounds: {
            desktop: { topPct: 69.57, heightPct: 13.96 },
            mobile: { topPct: 76.28, heightPct: 8.12 }
          }
        },
        {
          index: "05",
          nameZh: "深灰松绿多栏站点地图页脚",
          nameEn: "Deep Pine Sitemap Footer",
          layoutZh: "暗底多列格",
          layoutEn: "Dark Footer",
          noteZh: "统一收尾于 #384240 深松绿多栏页脚，提供文档、社区、安全合规与隐私入口。",
          noteEn: "Grounded #384240 multi-column footer linking docs, community channels, compliance, and privacy resources.",
          bounds: {
            desktop: { topPct: 83.53, heightPct: 16.47 },
            mobile: { topPct: 84.4, heightPct: 15.6 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login/",
      url: "https://semgrep.dev/login/",
      desktopImg: "/catalog/semgrep/pages/login-desktop.webp",
      mobileImg: "/catalog/semgrep/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "双栏分屏 SSO 认证入口",
          nameEn: "Split-Screen SSO Auth Panel",
          layoutZh: "左表单右暗卡",
          layoutEn: "2-Col Auth Split",
          noteZh: "左侧白底提供 GitHub / GitLab / SSO 快捷登录按钮，右侧深松绿面板展示产品核心价值与客户徽标。",
          noteEn: "Clean white SSO button stack on the left paired with a deep pine-slate value panel and customer marks on the right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "semgrep-sec-01",
      index: "01",
      nameZh: "通告条与清爽白底顶栏",
      nameEn: "Announcement & Top Header",
      selector: "<section>",
      bbox: "1440 × 136px (y: 0px)",
      img: "/catalog/semgrep/sections/01-section.webp",
      noteZh: "136px 组合式顶部结构，深松绿通告条下方衔接地标三环翠绿标志与清爽单行导航。",
      noteEn: "136px stacked banner and rounded white header anchoring the emerald 3-ring Semgrep mark."
    },
    {
      id: "semgrep-sec-02",
      index: "02",
      nameZh: "薄荷浅底首屏与双入口卡片",
      nameEn: "Mint Hero & Dual Entry Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 136px)",
      img: "/catalog/semgrep/sections/02-section.webp",
      noteZh: "60px 负字距大标题配 #DEEDE8 鼠尾草薄荷底面，以琥珀与翠绿双卡片分流开发者与企业买家。",
      noteEn: "60px tight-tracked Inter title on #DEEDE8 mint splitting developer and enterprise entry paths cleanly."
    },
    {
      id: "semgrep-sec-03",
      index: "03",
      nameZh: "单色研发团队客户标志墙",
      nameEn: "Monochrome Customer Logo Strip",
      selector: "<section>",
      bbox: "1440 × 345px (y: 984px)",
      img: "/catalog/semgrep/sections/03-section.webp",
      noteZh: "纯白底板整齐居中陈列单色品牌标志，借留白缓冲首屏与深色产品控制台的反差。",
      noteEn: "Balanced monochrome logo strip on pure white providing breathing room above the dark product preview."
    },
    {
      id: "semgrep-sec-04",
      index: "04",
      nameZh: "开发者信赖安全平台控制台",
      nameEn: "Code Security Console Showcase",
      selector: "<header>",
      bbox: "1440 × 840px (y: 1377px)",
      img: "/catalog/semgrep/sections/05-header.webp",
      noteZh: "结合简洁侧栏与代码告警详情页，突出低误报规则匹配与 AI 辅助修复说明。",
      noteEn: "Structured code security console highlighting actionable rule matches and AI-assisted remediation notes."
    },
    {
      id: "semgrep-sec-05",
      index: "05",
      nameZh: "开源组件与合规扫描特性卡",
      nameEn: "Feature Highlight Band",
      selector: "<section>",
      bbox: "1440 × 467px (y: 2392px)",
      img: "/catalog/semgrep/sections/06-section.webp",
      noteZh: "浅灰与薄荷双色圆角卡片整齐并列，强化模块化代码安全扫描扩展体验。",
      noteEn: "Crisp light and mint cards neatly presenting extensible static analysis and supply-chain checks."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白核心画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "40.9%"
    },
    {
      roleZh: "鼠尾草薄荷特色底",
      roleEn: "Sage Mint Feature Surface",
      cssVar: "--brand-surface",
      hex: "#DEEDE8",
      share: "32.2%"
    },
    {
      roleZh: "极浅灰辅助卡片面",
      roleEn: "Soft Neutral Elevated",
      cssVar: "--brand-elevated",
      hex: "#FAFAFA",
      share: "9.6%"
    },
    {
      roleZh: "深灰松绿页脚与暗块",
      roleEn: "Deep Pine-Slate Dark Surface",
      cssVar: "--brand-dark-canvas",
      hex: "#384240",
      share: "7.6%"
    },
    {
      roleZh: "松林深绿主标题字",
      roleEn: "Pine Forest Display Ink",
      cssVar: "--brand-ink",
      hex: "#314944",
      share: "3.9%"
    },
    {
      roleZh: "品牌亮翠绿强调色",
      roleEn: "Semgrep Emerald Accent",
      cssVar: "--brand-accent",
      hex: "#13BF95",
      share: "2.6%"
    },
    {
      roleZh: "灰绿辅助正文说明",
      roleEn: "Muted Sage Copy",
      cssVar: "--brand-muted",
      hex: "#587970",
      share: "2.0%"
    },
    {
      roleZh: "柔和薄荷高亮边框",
      roleEn: "Soft Mint Border",
      cssVar: "--brand-border",
      hex: "#AFEAD8",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "400",
      lineHeight: "66px (1.10)",
      tracking: "-3.6px (-0.06em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 400; line-height: 1.1; letter-spacing: -0.06em; color: #314944;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "30px",
      weight: "400",
      lineHeight: "36px (1.20)",
      tracking: "-0.6px (-0.02em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 30px; font-weight: 400; line-height: 1.2; letter-spacing: -0.02em; color: #212529;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "28.8px (1.20)",
      tracking: "-0.48px (-0.02em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 400; line-height: 1.2; letter-spacing: -0.02em; color: #232928;"
    },
    {
      level: "Rule Syntax & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.54; color: #314944;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "翠绿主行动按钮（Get Started）",
      targetEn: "Emerald Primary Action Button",
      radius: "8px",
      border: "1px solid #13BF95",
      shadow: "none",
      extra: "height: 40px · bg: #13BF95 · fg: #12231F",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 8px; background: #13BF95; color: #12231F; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "鼠尾草薄荷特色功能卡",
      targetEn: "Sage Mint Feature Card",
      radius: "12px",
      border: "1px solid #C8DDD6",
      shadow: "none",
      extra: "background: #DEEDE8",
      cssSnippet: "background: #DEEDE8; border: 1px solid #C8DDD6; border-radius: 12px;"
    },
    {
      targetZh: "白底圆角吸顶导航条",
      targetEn: "Rounded Floating Navbar",
      radius: "12px",
      border: "1px solid #E5EBE9",
      shadow: "0 4px 18px rgba(49, 73, 68, 0.06)",
      extra: "background: #FFFFFF · inside 136px top stack",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5EBE9; border-radius: 12px; box-shadow: 0 4px 18px rgba(49, 73, 68, 0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翠绿品牌主按钮（Start Free）",
      targetEn: "Primary Emerald CTA",
      restBg: "#13BF95",
      restBorder: "#13BF95",
      restColor: "#12231F",
      hoverBg: "#2ACFA6",
      hoverBorder: "#2ACFA6",
      hoverColor: "#12231F",
      transition: "160ms ease",
      cssSnippet: ".sg-btn-emerald { background: #13BF95; color: #12231F; border-radius: 8px; transition: background-color 160ms ease; }\n.sg-btn-emerald:hover { background: #2ACFA6; }"
    },
    {
      targetZh: "深松绿次级实心按钮（Book Demo）",
      targetEn: "Deep Pine Secondary CTA",
      restBg: "#314944",
      restBorder: "#314944",
      restColor: "#FFFFFF",
      hoverBg: "#233531",
      hoverBorder: "#233531",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".sg-btn-pine { background: #314944; color: #FFFFFF; border-radius: 8px; transition: background-color 160ms ease; }\n.sg-btn-pine:hover { background: #233531; }"
    },
    {
      targetZh: "鼠尾草薄荷特性卡片",
      targetEn: "Sage Mint Feature Card",
      restBg: "#DEEDE8",
      restBorder: "#C8DDD6",
      restColor: "#212529",
      hoverBg: "#D4E7E0",
      hoverBorder: "#2ACFA6",
      hoverColor: "#212529",
      transition: "180ms ease",
      cssSnippet: ".sg-mint-card { background: #DEEDE8; border: 1px solid #C8DDD6; border-radius: 12px; transition: all 180ms ease; }\n.sg-mint-card:hover { background: #D4E7E0; border-color: #2ACFA6; }"
    }
  ]
};
