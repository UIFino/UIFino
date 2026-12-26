import type { CatalogScrapedData } from "@/core/design-md";

export const workosScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://workos.com/",
      desktopImg: "/catalog/workos/pages/home-desktop.webp",
      mobileImg: "/catalog/workos/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全透胶囊按钮顶栏",
          nameEn: "Transparent Pill Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 83px，左置蓝紫双环几何标，中排 5 项产品与文档菜单，右置描边全圆角 Sign in 胶囊按钮。",
          noteEn: "83px height, geometric interlock logo left, 5 clean nav items center, outlined pill Sign in button right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.98 },
            mobile: { topPct: 0, heightPct: 0.74 }
          }
        },
        {
          index: "02",
          nameZh: "开关矩阵首屏与客户墙",
          nameEn: "Toggle Hero & Logo Grid",
          layoutZh: "双栏首屏开关",
          layoutEn: "2-Col + Logo Grid",
          noteZh: "左列 80px Untitled Sans 紧凑大标题与 #6363F1 靛紫胶囊主按钮，右列竖排蓝图条纹衬底的企业特性拨动开关卡，下方接 3×8 浅灰格客户墙。",
          noteEn: "80px Untitled Sans (-5.6px tracking) headline + #6363F1 pill CTA on left, blueprint-striped SSO/SCIM/RBAC toggle stack on right, 3x8 logo grid below.",
          bounds: {
            desktop: { topPct: 0.98, heightPct: 12.78 },
            mobile: { topPct: 0.74, heightPct: 11.12 }
          }
        },
        {
          index: "03",
          nameZh: "单点登录卡片与六宫格",
          nameEn: "Enterprise SSO & 6-Grid",
          layoutZh: "双栏配六宫格",
          layoutEn: "2-Col + 6-Grid",
          noteZh: "淡冷灰 #F9F9FB 背景上左文右等轴测叠层登录卡片，底部以两列六宫格精致微缩图标展示 MFA、AuthKit 与通行密钥能力。",
          noteEn: "Soft #F9F9FB surface with copy left, isometric layered login card right, and a 2x3 skeuomorphic-icon capability grid.",
          bounds: {
            desktop: { topPct: 13.76, heightPct: 12.65 },
            mobile: { topPct: 11.86, heightPct: 15.65 }
          }
        },
        {
          index: "04",
          nameZh: "深海蓝接口与多语言舞台",
          nameEn: "Dark API & SDK Stage",
          layoutZh: "深色双栏代码",
          layoutEn: "Dark 2-Col Code",
          noteZh: "骤切至 #030527 深海蓝暗调画布，薄荷绿眉标配亮青胶囊按钮，右侧嵌 Node.js / Python / Go 八语言标签切换器与 IBM Plex Mono 代码窗。",
          noteEn: "High-contrast #030527 dark stage accented with mint-green eyebrow/CTA and an 8-language SDK tabbed code window (#181B39).",
          bounds: {
            desktop: { topPct: 26.41, heightPct: 20.38 },
            mobile: { topPct: 27.51, heightPct: 24.87 }
          }
        },
        {
          index: "05",
          nameZh: "目录同步连线与管理门户",
          nameEn: "Directory Sync & Portal",
          layoutZh: "节点连线双区",
          layoutEn: "Node Flow + Split",
          noteZh: "上半部用细灰圆角折线串联用户生命周期图标与 SCIM/HRIS 硬件拟物卡，下半部居中标题配自服务身份提供商配置窗口预览。",
          noteEn: "Curved connector path linking SCIM & HRIS hardware-style badges, followed by a centered Admin Portal IdP selector showcase.",
          bounds: {
            desktop: { topPct: 46.79, heightPct: 26.43 },
            mobile: { topPct: 52.38, heightPct: 20.77 }
          }
        },
        {
          index: "06",
          nameZh: "客户证言叠卡与五栏页脚",
          nameEn: "Customer Quote & Footer",
          layoutZh: "证言卡配五列",
          layoutEn: "Quote + 5-Col",
          noteZh: "双栏视频访谈后接带品牌顶边与切换指示器的高留白证言叠卡，收尾为左单色双环标 + 右四组纯文字链接的清爽页脚。",
          noteEn: "Founder video band and stacked customer quote card with logo tabs, anchored by a monochrome mark and 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 73.22, heightPct: 26.78 },
            mobile: { topPct: 73.15, heightPct: 26.85 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://workos.com/pricing",
      desktopImg: "/catalog/workos/pages/pricing-desktop.webp",
      mobileImg: "/catalog/workos/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局透明导航顶栏",
          nameEn: "Global Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页保持一致的纯净白底顶栏，无分割线干扰。",
          noteEn: "Clean borderless top navigation bar consistent with the home page.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "按量与年付明暗双卡",
          nameEn: "Dual-Mode Plan Hero",
          layoutZh: "明暗双卡对比",
          layoutEn: "Light/Dark 2-Card",
          noteZh: "居中大标题下方并排陈列纯白 Pay as you go 卡片与深海黑纹理 Annual Credits 卡片，一眼区分自助按量与企业年框。",
          noteEn: "Centered pricing headline above contrasting white Pay-as-you-go and dark textured Annual Credits cards.",
          bounds: {
            desktop: { topPct: 1, heightPct: 9.79 },
            mobile: { topPct: 0.61, heightPct: 11.27 }
          }
        },
        {
          index: "03",
          nameZh: "六模块交互滑块算价台",
          nameEn: "Modular Cost Sliders",
          layoutZh: "单列滑块算价",
          layoutEn: "Stacked Sliders",
          noteZh: "AuthKit、SSO、Directory Sync、Audit Logs、Radar 等独立白卡纵向堆叠，左拉连接数滑块实时计算月费，右侧直接列出阶梯单价与绿底折扣签。",
          noteEn: "Vertically stacked white calculator cards with interactive volume sliders left and tiered volume discount tables right.",
          bounds: {
            desktop: { topPct: 10.79, heightPct: 34.57 },
            mobile: { topPct: 11.88, heightPct: 34.02 }
          }
        },
        {
          index: "04",
          nameZh: "企业支持与全标配清单",
          nameEn: "Support SLA & Batteries",
          layoutZh: "深色横幅双列",
          layoutEn: "Banner + 2-Col",
          noteZh: "深色定制方案横幅配三列支持等级说明、客户灰标矩阵与十项开箱即用认证特性双列图标清单。",
          noteEn: "Dark custom-plan banner followed by 3-tier SLA columns, customer logo grid, and a 2-column included-features list.",
          bounds: {
            desktop: { topPct: 45.36, heightPct: 23.65 },
            mobile: { topPct: 45.9, heightPct: 27.42 }
          }
        },
        {
          index: "05",
          nameZh: "折叠问答与五栏页脚",
          nameEn: "Pricing FAQ & Footer",
          layoutZh: "折叠问答页脚",
          layoutEn: "FAQ + 5-Col",
          noteZh: "圆角白卡手风琴问答配浅紫加号徽标、预约顾问转化卡及标准页脚。",
          noteEn: "Clean white accordion FAQ cards with indigo plus badges, consultation CTA card, and standard footer.",
          bounds: {
            desktop: { topPct: 69.01, heightPct: 30.99 },
            mobile: { topPct: 73.32, heightPct: 26.68 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://workos.com/docs",
      desktopImg: "/catalog/workos/pages/docs-desktop.webp",
      mobileImg: "/catalog/workos/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档搜索与工具顶栏",
          nameEn: "Docs Search Topbar",
          layoutZh: "搜索工具顶栏",
          layoutEn: "Search Topbar",
          noteZh: "高度 56px，居中快捷键搜索框，右侧直达 API Reference 与 Dashboard。",
          noteEn: "56px compact docs header featuring centered Cmd+K search input and direct API Reference links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.41 },
            mobile: { topPct: 0, heightPct: 0.59 }
          }
        },
        {
          index: "02",
          nameZh: "智能问答条与快启宫格",
          nameEn: "Ask AI Strip & AuthKit",
          layoutZh: "左导右六宫格",
          layoutEn: "Rail + 6-Card",
          noteZh: "淡薰衣草紫 Ask WorkOS 横幅下方，左置 npx 一键复制命令与主按钮，右配 3×2 细描边认证能力卡片。",
          noteEn: "Soft lavender Ask WorkOS banner above a left CLI quickstart rail (`npx workos@latest`) and 3x2 feature card grid.",
          bounds: {
            desktop: { topPct: 1.41, heightPct: 18.19 },
            mobile: { topPct: 0.59, heightPct: 19.91 }
          }
        },
        {
          index: "03",
          nameZh: "全产品与工具三列目录",
          nameEn: "Product & SDK Cards",
          layoutZh: "三列图标卡片",
          layoutEn: "3-Col Card Grid",
          noteZh: "按扩展产品、事件回调、SDK 与 MCP 工具分组陈列三列等宽 1px 描边白卡，左上角统一嵌精绘图标。",
          noteEn: "Grouped 3-column 1px-bordered white directory cards for SSO, Vault, Webhooks, SDKs, and MCP Server.",
          bounds: {
            desktop: { topPct: 19.6, heightPct: 56.9 },
            mobile: { topPct: 20.5, heightPct: 57.3 }
          }
        },
        {
          index: "04",
          nameZh: "架构导读与文档页脚",
          nameEn: "Overview & Docs Footer",
          layoutZh: "双列导读页脚",
          layoutEn: "2-Col + Footer",
          noteZh: "底部双列四段面向人类开发者与 AI Agent（llms.txt / OpenAPI）的技术索引说明，收尾接精简四栏页脚。",
          noteEn: "2x2 technical prose summary highlighting OpenAPI and llms.txt agent readiness above a compact 4-column footer.",
          bounds: {
            desktop: { topPct: 76.5, heightPct: 23.5 },
            mobile: { topPct: 77.8, heightPct: 22.2 }
          }
        }
      ]
    },
    {
      id: "customers",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://workos.com/customers",
      desktopImg: "/catalog/workos/pages/customers-desktop.webp",
      mobileImg: "/catalog/workos/pages/customers-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局透明导航顶栏",
          nameEn: "Global Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "延续全站统一的 83px 轻盈白底导航栏。",
          noteEn: "Consistent 83px light navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.15 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "居中大标题与行业筛选",
          nameEn: "Title & Filter Pills",
          layoutZh: "居中标题筛选",
          layoutEn: "Title + Filter Bar",
          noteZh: "Powered by WorkOS 居中标题下方悬浮带微阴影的全圆角胶囊筛选栏（Frontier AI / DevTools / Fintech 等）。",
          noteEn: "Centered display title paired with a floating pill filter bar for AI, DevTools, Security, and Fintech.",
          bounds: {
            desktop: { topPct: 1.15, heightPct: 5.21 },
            mobile: { topPct: 0.55, heightPct: 2.45 }
          }
        },
        {
          index: "03",
          nameZh: "五列高对比品牌色卡墙",
          nameEn: "5-Col Brand Tile Wall",
          layoutZh: "五列色块徽墙",
          layoutEn: "5-Col Brand Tiles",
          noteZh: "OpenAI、Anthropic、Cursor、Perplexity 等百余家标杆客户按白卡与高饱和品牌专色卡交替排布成 5 列（移动端 2 列）规整矩阵。",
          noteEn: "5-column (2-column mobile) customer wall alternating crisp white tiles with vibrant brand-colored tiles.",
          bounds: {
            desktop: { topPct: 6.36, heightPct: 77.44 },
            mobile: { topPct: 3, heightPct: 83.8 }
          }
        },
        {
          index: "04",
          nameZh: "底部转化行动与页脚",
          nameEn: "Bottom CTA & Footer",
          layoutZh: "居中行动页脚",
          layoutEn: "CTA + 5-Col",
          noteZh: "收尾大标题配 #6363F1 主胶囊按钮与五栏站点地图。",
          noteEn: "Closing conversion callout with #6363F1 pill CTA and 5-column architectural footer.",
          bounds: {
            desktop: { topPct: 83.8, heightPct: 16.2 },
            mobile: { topPct: 86.8, heightPct: 13.2 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "workos-sec-01",
      index: "01",
      nameZh: "纯净白底胶囊顶栏",
      nameEn: "Clean Light Pill Header",
      selector: "<header>",
      bbox: "1440 × 83px (y: 0px)",
      img: "/catalog/workos/sections/01-header.webp",
      noteZh: "无底边分割线，左侧 #6363F1 几何双环标 + #29363D 字标，右侧细描边圆角胶囊登录钮。",
      noteEn: "Borderless 83px light header with #6363F1 geometric mark and outlined pill Sign in button."
    },
    {
      id: "workos-sec-02",
      index: "02",
      nameZh: "工程条纹开关首屏与客户阵",
      nameEn: "Blueprint Toggle Hero",
      selector: "<section>",
      bbox: "1440 × 817px (y: 83px)",
      img: "/catalog/workos/sections/02-section.webp",
      noteZh: "80px 负字距大标题配紫蓝微渐变副标题，右侧纵向蓝紫细竖线衬托可拨动的企业级功能开关卡。",
      noteEn: "80px tight-tracked Untitled Sans headline beside vertical blueprint stripes and interactive-style SSO/SCIM/RBAC toggle cards."
    },
    {
      id: "workos-sec-03",
      index: "03",
      nameZh: "深海蓝多语言接口舞台",
      nameEn: "Dark Multi-SDK API Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2231px)",
      img: "/catalog/workos/sections/03-section.webp",
      noteZh: "在浅色长页中段嵌入 #030527 高反差暗色技术仓，使用薄荷绿胶囊主按钮与 #181B39 多语言代码块建立极客节奏。",
      noteEn: "Mid-page #030527 dark developer section pairing a glowing mint-green CTA with an #181B39 8-language SDK code viewer."
    },
    {
      id: "workos-sec-04",
      index: "04",
      nameZh: "目录同步圆角连线图解",
      nameEn: "Directory Sync Flow Diagram",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3952px)",
      img: "/catalog/workos/sections/04-section.webp",
      noteZh: "克制的浅灰单像素圆角路径串联紫色/天蓝节点徽标与精密硬件质感卡片。",
      noteEn: "Clean light-gray orthogonal connector tracks linking purple/cyan user-event badges to tactile SCIM/HRIS modules."
    },
    {
      id: "workos-sec-05",
      index: "05",
      nameZh: "自服务管理门户叠窗预览",
      nameEn: "Admin Portal Window Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4919px)",
      img: "/catalog/workos/sections/05-section.webp",
      noteZh: "居中标题下方左置真实浏览器框包裹的 Okta / SAML / Entra ID 配置面板，右配双列轻量线性图标要点。",
      noteEn: "Centered heading above overlapping browser-framed IdP configuration UI and a 2x3 pastel-icon benefit list."
    },
    {
      id: "workos-sec-06",
      index: "06",
      nameZh: "五栏高留白建筑页脚",
      nameEn: "5-Column Light Footer",
      selector: "<footer>",
      bbox: "1440 × 562px (y: 7884px)",
      img: "/catalog/workos/sections/06-section.webp",
      noteZh: "极简灰紫双环图标居左，右侧按 Products / Developers / Resources / Company 四列对齐，无冗杂表单。",
      noteEn: "Minimal muted logomark on the left balanced by four clean sitemap columns in #656B8A slate."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净主画布白",
      roleEn: "Primary Light Canvas",
      cssVar: "--workos-canvas",
      hex: "#FFFFFF",
      share: "50%"
    },
    {
      roleZh: "交替区块淡冷灰",
      roleEn: "Cool Section Surface",
      cssVar: "--workos-surface",
      hex: "#F9F9FB",
      share: "25%"
    },
    {
      roleZh: "开发者深海蓝舞台",
      roleEn: "Developer Dark Stage",
      cssVar: "--workos-dark-stage",
      hex: "#030527",
      share: "19%"
    },
    {
      roleZh: "暗色代码窗底板",
      roleEn: "Code Window Surface",
      cssVar: "--workos-code-bg",
      hex: "#181B39",
      share: "3%"
    },
    {
      roleZh: "主标题深岩灰",
      roleEn: "Primary Slate Ink",
      cssVar: "--workos-ink",
      hex: "#29363D",
      share: "1.5%"
    },
    {
      roleZh: "正文蓝灰说明字",
      roleEn: "Secondary Blue-Slate",
      cssVar: "--workos-muted",
      hex: "#656B8A",
      share: "1%"
    },
    {
      roleZh: "品牌电光靛紫",
      roleEn: "Brand Indigo Accent",
      cssVar: "--workos-accent",
      hex: "#6363F1",
      share: "0.5%"
    },
    {
      roleZh: "状态与代码薄荷绿",
      roleEn: "Enabled Mint Signal",
      cssVar: "--workos-mint",
      hex: "#29A383",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Untitled Sans",
      freeAlternative: "Inter",
      size: "80px",
      weight: "500",
      lineHeight: "84px (1.05)",
      tracking: "-5.6px (-0.07em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 80px; font-weight: 500; line-height: 1.05; letter-spacing: -0.07em; color: #29363D;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Untitled Sans",
      freeAlternative: "Inter",
      size: "52px",
      weight: "500",
      lineHeight: "55.6px (1.07)",
      tracking: "-2.6px (-0.05em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 52px; font-weight: 500; line-height: 1.07; letter-spacing: -0.05em; color: #29363D;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Untitled Sans",
      freeAlternative: "Inter",
      size: "19px",
      weight: "400",
      lineHeight: "30.4px (1.60)",
      tracking: "-0.19px (-0.01em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 19px; font-weight: 400; line-height: 1.6; letter-spacing: -0.01em; color: #656B8A;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.5; font-variant-numeric: tabular-nums;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "品牌靛紫主胶囊按钮（Get started）",
      targetEn: "Primary Indigo Pill CTA",
      radius: "100px",
      border: "none",
      shadow: "0 24px 22px rgba(23, 6, 100, 0.04), 0 4.8px 3.9px rgba(23, 6, 100, 0.07), 0 1.2px 0.8px rgba(23, 6, 100, 0.12)",
      extra: "height: 43px · padding: 0 24px",
      cssSnippet:
        "height: 43px; padding: 0 24px; border-radius: 100px; background: #6363F1; color: #FFFFFF; box-shadow: 0 8px 16px rgba(23, 6, 100, 0.12);"
    },
    {
      targetZh: "首屏开关条与定价滑块白卡",
      targetEn: "Toggle Pill & Pricing Calculator Card",
      radius: "16px",
      border: "1px solid rgba(0, 0, 48, 0.10)",
      shadow: "0 12px 32px rgba(15, 23, 42, 0.05)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(0, 0, 48, 0.10); border-radius: 16px; box-shadow: 0 12px 32px rgba(15, 23, 42, 0.05);"
    },
    {
      targetZh: "深海蓝多语言代码演示窗",
      targetEn: "Dark Multi-Language Code Frame",
      radius: "12px",
      border: "1px solid #2B335A",
      shadow: "0 24px 64px rgba(3, 5, 39, 0.55)",
      extra: "background: #181B39",
      cssSnippet:
        "background: #181B39; border: 1px solid #2B335A; border-radius: 12px; box-shadow: 0 24px 64px rgba(3, 5, 39, 0.55);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "靛紫全圆角主行动按钮（Get started）",
      targetEn: "Primary Indigo Pill CTA",
      restBg: "#6363F1",
      restBorder: "#6363F1",
      restColor: "#FFFFFF",
      hoverBg: "#5151E0",
      hoverBorder: "#5151E0",
      hoverColor: "#FFFFFF",
      transition: "background-color 200ms ease, transform 200ms ease",
      cssSnippet:
        ".workos-cta { background: #6363F1; color: #FFFFFF; border-radius: 100px; transition: background-color 200ms ease; }\n.workos-cta:hover { background: #5151E0; }"
    },
    {
      targetZh: "顶栏描边胶囊登录钮（Sign in）",
      targetEn: "Header Outlined Sign-In Pill",
      restBg: "#FFFFFF",
      restBorder: "#E5E7EB",
      restColor: "#6363F1",
      hoverBg: "#F5F5FF",
      hoverBorder: "#C7C8FA",
      hoverColor: "#4F4FD9",
      transition: "background-color 180ms ease, border-color 180ms ease",
      cssSnippet:
        ".workos-signin { background: #FFFFFF; border: 1px solid #E5E7EB; color: #6363F1; border-radius: 100px; transition: all 180ms ease; }\n.workos-signin:hover { background: #F5F5FF; border-color: #C7C8FA; }"
    },
    {
      targetZh: "文档目录 1px 描边特性卡",
      targetEn: "Docs Product Directory Card",
      restBg: "#FFFFFF",
      restBorder: "#E8EAED",
      restColor: "#29363D",
      hoverBg: "#F9F9FB",
      hoverBorder: "#C7C8FA",
      hoverColor: "#29363D",
      transition: "border-color 180ms ease, box-shadow 180ms ease",
      cssSnippet:
        ".workos-doc-card { background: #FFFFFF; border: 1px solid #E8EAED; border-radius: 12px; transition: border-color 180ms ease; }\n.workos-doc-card:hover { border-color: #C7C8FA; }"
    }
  ]
};
