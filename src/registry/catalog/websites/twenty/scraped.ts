import type { CatalogScrapedData } from "@/core/design-md";

export const twentyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://twenty.com/",
      desktopImg: "/catalog/twenty/pages/home-desktop.webp",
      mobileImg: "/catalog/twenty/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "等宽工程风单行顶栏",
          nameEn: "Monospace Utility Topbar",
          layoutZh: "单行三段顶栏",
          layoutEn: "3-Zone Topbar",
          noteZh: "64px 高 #F4F4F4 浅灰顶栏，左侧 20 方标与 Azeret Mono 大写导航，右侧 GitHub 61.2K 星标与斜切角黑按钮。",
          noteEn: "64px #F4F4F4 top bar pairing the 20 monogram and uppercase Azeret Mono nav links with GitHub star telemetry and chamfered CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.72 },
            mobile: { topPct: 0, heightPct: 0.5 }
          }
        },
        {
          index: "02",
          nameZh: "高密客户表与代理首屏",
          nameEn: "CRM Table & Agent Hero",
          layoutZh: "居中表格首屏",
          layoutEn: "CRM Table Hero",
          noteZh: "60px Aleo 细衬线混搭 Host Grotesk 标题，下方在蓝色半调点阵背景上悬浮完整 Companies 数据表与 AI Chat 脚手架小窗。",
          noteEn: "60px Aleo light serif mixed with Host Grotesk above a high-density Companies data table and floating AI Chat scaffold card.",
          bounds: {
            desktop: { topPct: 0.72, heightPct: 12.48 },
            mobile: { topPct: 0.5, heightPct: 12.02 }
          }
        },
        {
          index: "03",
          nameZh: "半调大楼与三列折角卡",
          nameEn: "Halftone & Folder Cards",
          layoutZh: "双栏配折角卡",
          layoutEn: "Split + 3 Folders",
          noteZh: "十字准星客户墙下方以半调摩天楼对照传统封闭套件痛点，再以三列文件夹斜切顶边白卡呈现蓝色半调像素徽标。",
          noteEn: "Crosshair logo strip followed by a halftone monolith split section and 3 folder-tabbed customer proof cards with blue ASCII art.",
          bounds: {
            desktop: { topPct: 13.2, heightPct: 20.44 },
            mobile: { topPct: 12.52, heightPct: 23.16 }
          }
        },
        {
          index: "04",
          nameZh: "数据模型积木与销售三卡",
          nameEn: "Data Blocks & GTM Trio",
          layoutZh: "左文右暗画布",
          layoutEn: "Split + 3-Col GTM",
          noteZh: "左文右 #1C1C1C 暗色斜切槽拆解自定义对象与字段积木，紧接三列销售团队实时视图、快捷键与命令面板卡片。",
          noteEn: "2-column split showcasing dark #1C1C1C data-model building blocks, followed by a 3-column GTM workflow showcase.",
          bounds: {
            desktop: { topPct: 33.64, heightPct: 23.46 },
            mobile: { topPct: 35.68, heightPct: 31.14 }
          }
        },
        {
          index: "05",
          nameZh: "证言轮播与暗黑手风琴",
          nameEn: "Quotes, Dark FAQ & Footer",
          layoutZh: "证言配暗问答",
          layoutEn: "Quote + Dark FAQ",
          noteZh: "大字号客户证言下方切入 #171717 纯黑手风琴问答仓，底部以折线切口落回白底四栏十字准星页脚。",
          noteEn: "Editorial 1/3 customer quote slider transitioning into a #171717 dark FAQ accordion and notched white 4-column crosshair footer.",
          bounds: {
            desktop: { topPct: 57.1, heightPct: 42.9 },
            mobile: { topPct: 66.82, heightPct: 33.18 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://twenty.com/pricing",
      desktopImg: "/catalog/twenty/pages/pricing-desktop.webp",
      mobileImg: "/catalog/twenty/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅灰工程顶栏",
          nameEn: "Light Utility Topbar",
          layoutZh: "单行三段顶栏",
          layoutEn: "3-Zone Topbar",
          noteZh: "64px 高度固定节奏顶栏，右侧保留斜切右下角的登录与起步双按钮。",
          noteEn: "64px utility header preserving chamfered bottom-right corner buttons for Log In and Get Started.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.01 },
            mobile: { topPct: 0, heightPct: 0.68 }
          }
        },
        {
          index: "02",
          nameZh: "三档蓝插画斜角套餐卡",
          nameEn: "3-Tier Chamfered Plans",
          layoutZh: "三列套餐卡片",
          layoutEn: "3-Col Plan Cards",
          noteZh: "Pro $9 / Organization $39 / Enterprise $50k 三列白卡（中间主推档配 #3E63DD 蓝描边与实心黑钮），下方附合作伙伴定制横条。",
          noteEn: "3-column Pro, Organization (#3E63DD highlighted border), and Enterprise cards with Cobalt halftone stamps and partner banner.",
          bounds: {
            desktop: { topPct: 1.01, heightPct: 18.8 },
            mobile: { topPct: 0.68, heightPct: 27.06 }
          }
        },
        {
          index: "03",
          nameZh: "暗黑全量权限对账矩阵",
          nameEn: "Dark Feature Matrix",
          layoutZh: "四列暗色矩阵",
          layoutEn: "4-Col Dark Matrix",
          noteZh: "整段切入 #171717 炭黑底座，按核心配额与工作空间分组对比三档无限对象、字段与颗粒度权限。",
          noteEn: "Full-bleed #171717 dark comparison table detailing AI tasks, workflow credits, SAML/SSO, and unlimited custom objects.",
          bounds: {
            desktop: { topPct: 19.81, heightPct: 19.82 },
            mobile: { topPct: 27.74, heightPct: 18.61 }
          }
        },
        {
          index: "04",
          nameZh: "复古弹窗算账与暗色页脚",
          nameEn: "Retro Cost Window & FAQ",
          layoutZh: "弹窗对比问答",
          layoutEn: "Retro Window + FAQ",
          noteZh: "右侧用经典桌面灰窗反讽传统套件隐形加价项，下方衔接蓝色半调地球背景的暗黑问答与白底页脚。",
          noteEn: "Win95-inspired 'Salesfarce Pro' hidden-cost breakdown window above the halftone-globe dark FAQ and notched white footer.",
          bounds: {
            desktop: { topPct: 39.63, heightPct: 60.37 },
            mobile: { topPct: 46.35, heightPct: 53.65 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/releases",
      url: "https://twenty.com/releases",
      desktopImg: "/catalog/twenty/pages/changelog-desktop.webp",
      mobileImg: "/catalog/twenty/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅灰极简工程顶栏",
          nameEn: "Compact Utility Navbar",
          layoutZh: "单行三段顶栏",
          layoutEn: "3-Zone Topbar",
          noteZh: "64px 顶栏延续全站统一等宽导航与斜切双按钮。",
          noteEn: "64px top navigation bar maintaining monospace links and chamfered action buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.91 },
            mobile: { topPct: 0, heightPct: 1.62 }
          }
        },
        {
          index: "02",
          nameZh: "半调横幅与双栏版本流",
          nameEn: "Halftone Banner & Feed",
          layoutZh: "横幅配时间轴",
          layoutEn: "Banner + Feed",
          noteZh: "Latest Releases 居中衬线标题下铺满宽黑白半调建筑图，左列固定语义化版本号与日期，右列清晰罗列功能迭代说明。",
          noteEn: "Centered Aleo title and full-width monochrome halftone banner above a 2-column semantic version and release notes feed.",
          bounds: {
            desktop: { topPct: 1.91, heightPct: 65.81 },
            mobile: { topPct: 1.62, heightPct: 67.38 }
          }
        },
        {
          index: "03",
          nameZh: "暗黑底衬与折口白页脚",
          nameEn: "Dark Band & Notched Footer",
          layoutZh: "暗底嵌白页脚",
          layoutEn: "Dark Well Footer",
          noteZh: "版本流结束后切入 #171717 深黑收口带，内嵌顶部梯形折口的纯白四栏站点地图页脚。",
          noteEn: "#171717 dark base framing the signature notched-top white 4-column footer with crosshair grid intersections.",
          bounds: {
            desktop: { topPct: 67.72, heightPct: 32.28 },
            mobile: { topPct: 69, heightPct: 31 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/product",
      url: "https://twenty.com/product",
      desktopImg: "/catalog/twenty/pages/features-desktop.webp",
      mobileImg: "/catalog/twenty/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "单行工程风导航顶栏",
          nameEn: "Monospace Product Navbar",
          layoutZh: "单行三段顶栏",
          layoutEn: "3-Zone Topbar",
          noteZh: "64px 标准高度顶栏，当前 PRODUCT 菜单项底部带 #3E63DD 钴蓝短划线指示。",
          noteEn: "64px header highlighting the active PRODUCT item with a crisp #3E63DD cobalt underline.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.7 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "多维视图首屏与准星栏",
          nameEn: "Fast CRM Hero & Logos",
          layoutZh: "居中应用首屏",
          layoutEn: "App Stage Hero",
          noteZh: "植物蓝调点阵背景托起完整多字段客户主表，移动端额外展开深色 AI 工作流对话指令卡，下方接十字准星客户条。",
          noteEn: "Botanical blue halftone backdrop framing the live CRM workspace table, followed by the crosshair-pinned customer logo bar.",
          bounds: {
            desktop: { topPct: 0.7, heightPct: 12.82 },
            mobile: { topPct: 0.48, heightPct: 19.89 }
          }
        },
        {
          index: "03",
          nameZh: "开箱即用双栏模块网格",
          nameEn: "Out-of-Box Feature Bento",
          layoutZh: "双栏功能便当",
          layoutEn: "2-Col CRM Bento",
          noteZh: "顶部全宽销售业绩漏斗仪表盘配下方 3×2 双栏灰框白底微缩界面，完整覆盖任务、邮件线程、看板流转与 CSV 导入。",
          noteEn: "Full-width sales metrics dashboard card above a 3x2 grid of live micro-UIs for tasks, email threads, kanban deals, and CSV import.",
          bounds: {
            desktop: { topPct: 13.52, heightPct: 31.6 },
            mobile: { topPct: 20.37, heightPct: 34.6 }
          }
        },
        {
          index: "04",
          nameZh: "无代码建模与暗黑收口",
          nameEn: "No-Code Model & Dark FAQ",
          layoutZh: "三卡配暗问答",
          layoutEn: "3-Col + Dark FAQ",
          noteZh: "三列极速响应特性卡、左文右图无代码对象建模器，收尾为居中起步号召、暗黑问答手风琴与折口白页脚。",
          noteEn: "3-column speed cards and no-code object schema builder leading into centered CTA, dark FAQ accordion, and notched white footer.",
          bounds: {
            desktop: { topPct: 45.12, heightPct: 54.88 },
            mobile: { topPct: 54.97, heightPct: 45.03 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "twenty-sec-01",
      index: "01",
      nameZh: "等宽大写工程顶栏与斜角双钮",
      nameEn: "Monospace Topbar & Chamfered CTAs",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/twenty/sections/01-header.webp",
      noteZh: "#F4F4F4 工程浅灰底条承载 20 方标、Azeret Mono 大写导航、星标计数与右下斜切角按钮。",
      noteEn: "#F4F4F4 bar pairing the 20 monogram, uppercase Azeret Mono links, GitHub stars, and chamfered CTAs."
    },
    {
      id: "twenty-sec-02",
      index: "02",
      nameZh: "混排衬线标题与高密客户主表",
      nameEn: "Mixed-Serif Hero & Live CRM Table",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/twenty/sections/02-section.webp",
      noteZh: "60px 细衬线混排无衬线大标，下方在钴蓝半调点阵上展示完整多列客户数据表。",
      noteEn: "60px mixed slab-serif and sans headline above a live multi-column CRM Companies table over blue halftone art."
    },
    {
      id: "twenty-sec-03",
      index: "03",
      nameZh: "钴蓝十字准星客户背书横条",
      nameEn: "Crosshair-Pinned Customer Strip",
      selector: "<section>",
      bbox: "1440 × 201px (y: 1173px)",
      img: "/catalog/twenty/sections/03-section.webp",
      noteZh: "四角锚定 #3E63DD 十字准星符号，1px 细线分格陈列单色企业标志与 +10K 计数。",
      noteEn: "1px hairline grid pinned at all four corners by #3E63DD crosshairs displaying monochrome logos."
    },
    {
      id: "twenty-sec-04",
      index: "04",
      nameZh: "黑白半调摩天楼痛点对照区",
      nameEn: "Halftone Monolith Tradeoff Split",
      selector: "<section>",
      bbox: "1440 × 724px (y: 1374px)",
      img: "/catalog/twenty/sections/04-section.webp",
      noteZh: "左列高反差水平扫描线摩天楼插画，右列虚线分割剖析封闭套件与自研负担。",
      noteEn: "Left dithered scanline skyscraper paired with dashed-rule analysis of legacy monoliths vs custom builds."
    },
    {
      id: "twenty-sec-05",
      index: "05",
      nameZh: "文件夹顶边斜切三列案例卡",
      nameEn: "Folder-Tab Chamfered Case Trio",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2098px)",
      img: "/catalog/twenty/sections/05-section.webp",
      noteZh: "三张顶部文件夹折角白卡内嵌 #3E63DD 钴蓝半调钻石图形与企业迁移实证。",
      noteEn: "Three folder-tabbed white cards featuring #3E63DD halftone ASCII motifs and migration case studies."
    },
    {
      id: "twenty-sec-06",
      index: "06",
      nameZh: "暗黑斜切数据模型积木画布",
      nameEn: "Dark Chamfered Data-Model Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2989px)",
      img: "/catalog/twenty/sections/06-section.webp",
      noteZh: "左侧带 01 编号导轨，右侧切入暗炭黑积木仓拆解自定义对象、字段与命令。",
      noteEn: "Indexed 01 rail on the left paired with a notched dark stage exposing custom objects, fields, and views."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白工作台面",
      roleEn: "Pure White Workspace",
      cssVar: "--twenty-surface",
      hex: "#FFFFFF",
      share: "74.8%"
    },
    {
      roleZh: "工程浅灰主画布",
      roleEn: "Light Architectural Canvas",
      cssVar: "--twenty-canvas",
      hex: "#F4F4F4",
      share: "23.7%"
    },
    {
      roleZh: "高反差炭黑主字",
      roleEn: "Primary Carbon Ink",
      cssVar: "--twenty-ink",
      hex: "#1C1C1C",
      share: "1.0%"
    },
    {
      roleZh: "次级中性深灰字",
      roleEn: "Muted Neutral Copy",
      cssVar: "--twenty-muted",
      hex: "#575757",
      share: "0.8%"
    },
    {
      roleZh: "单像素机械细框",
      roleEn: "Hairline Grid Border",
      cssVar: "--twenty-border",
      hex: "#D6D6D6",
      share: "0.5%"
    },
    {
      roleZh: "半调电光钴蓝点",
      roleEn: "Halftone Cobalt Accent",
      cssVar: "--twenty-accent",
      hex: "#3E63DD",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Aleo + Host Grotesk",
      freeAlternative: "Newsreader",
      size: "60px",
      weight: "300",
      lineHeight: "66px (1.10)",
      tracking: "-1.2px (-0.02em)",
      cssSnippet:
        'font-family: "Newsreader", Georgia, serif; font-size: 60px; font-weight: 300; line-height: 1.1; letter-spacing: -0.02em; color: #1C1C1C;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Aleo + Host Grotesk",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "300",
      lineHeight: "56px (1.17)",
      tracking: "-0.96px (-0.02em)",
      cssSnippet:
        'font-family: "Newsreader", Georgia, serif; font-size: 48px; font-weight: 300; line-height: 1.17; letter-spacing: -0.02em; color: #1C1C1C;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Host Grotesk",
      freeAlternative: "Space Grotesk",
      size: "16px",
      weight: "400",
      lineHeight: "24.8px (1.55)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.55; color: #575757;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Azeret Mono",
      freeAlternative: "Space Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "0.04em",
      cssSnippet:
        'font-family: "Space Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.04em;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "右下斜切角工程主按钮（GET STARTED）",
      targetEn: "Chamfered Corner Primary CTA",
      radius: "4px (bottom-right 45deg cut)",
      border: "1px solid #1C1C1C",
      shadow: "none",
      extra: "height: 40px · clip-path chamfer",
      cssSnippet:
        "height: 40px; padding: 0 18px; background: #1C1C1C; color: #FFFFFF; border-radius: 4px; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%);"
    },
    {
      targetZh: "文件夹顶边斜切案例卡",
      targetEn: "Folder-Tab Chamfered Proof Card",
      radius: "6px",
      border: "1px solid #E2E2E2",
      shadow: "none",
      extra: "background: #FFFFFF · top-tab chamfer",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E2E2E2; border-radius: 6px; padding: 24px;"
    },
    {
      targetZh: "内嵌高密度客户表格窗体",
      targetEn: "Embedded High-Density CRM Window",
      radius: "10px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "0 24px 60px rgba(0, 0, 0, 0.10)",
      extra: "row-height: 32px · 4px cell pills",
      cssSnippet:
        "background: #FFFFFF; border-radius: 10px; border: 1px solid rgba(0, 0, 0, 0.08); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.10);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "斜切角实心黑主按钮（GET STARTED）",
      targetEn: "Chamfered Charcoal CTA",
      restBg: "#1C1C1C",
      restBorder: "#1C1C1C",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "background-color 140ms ease",
      cssSnippet:
        ".twenty-cta { background: #1C1C1C; color: #FFFFFF; transition: background-color 140ms ease; }\n.twenty-cta:hover { background: #333333; }"
    },
    {
      targetZh: "斜切角线框次按钮（TALK TO US / LOG IN）",
      targetEn: "Chamfered Outline Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#1C1C1C",
      restColor: "#1C1C1C",
      hoverBg: "#F4F4F4",
      hoverBorder: "#1C1C1C",
      hoverColor: "#1C1C1C",
      transition: "background-color 140ms ease",
      cssSnippet:
        ".twenty-ghost { background: #FFFFFF; color: #1C1C1C; border: 1px solid #1C1C1C; transition: background-color 140ms ease; }\n.twenty-ghost:hover { background: #F4F4F4; }"
    },
    {
      targetZh: "工作台侧栏导航项（Companies / People）",
      targetEn: "CRM Sidebar Navigation Row",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#333333",
      hoverBg: "rgba(0, 0, 0, 0.04)",
      hoverBorder: "transparent",
      hoverColor: "#1C1C1C",
      transition: "background-color 140ms ease",
      cssSnippet:
        ".twenty-nav-row { height: 28px; border-radius: 4px; color: #333333; transition: background-color 140ms ease; }\n.twenty-nav-row:hover { background: rgba(0, 0, 0, 0.04); color: #1C1C1C; }"
    }
  ]
};
