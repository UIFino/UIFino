import type { CatalogScrapedData } from "@/core/design-md";

export const infisicalScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1440px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://infisical.com/",
      desktopImg: "/catalog/infisical/pages/home-desktop.webp",
      mobileImg: "/catalog/infisical/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白细线直角导航顶栏",
          nameEn: "Swiss Hairline Topbar",
          layoutZh: "单行直角顶栏",
          layoutEn: "0px Swiss Topbar",
          noteZh: "56px 纯白底栏配 1px 底边线，左侧无穷大符号标志，右侧 GitHub 30.9k 星标与 0px 直角黑白双按钮。",
          noteEn: "56px white navbar with 1px bottom rule, infinity mark, 30.9k GitHub stars, and 0px square black/gray CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.54 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "荧光黄高亮首屏与叠卡",
          nameEn: "Highlighter Hero & Stack",
          layoutZh: "双栏叠卡首屏",
          layoutEn: "Split + 4-Stack",
          noteZh: "左列 48px 标题以 #F7FE62 荧光黄垫底高亮 Developers 与 Agents，右列四层错位叠放 PKI、密钥、代理金库与特权会话表。",
          noteEn: "48px headline highlighting 'Developers' and 'Agents' in #F7FE62 beside a 4-layer cascaded PKI/Secrets/PAM card stack.",
          bounds: {
            desktop: { topPct: 0.54, heightPct: 10.3 },
            mobile: { topPct: 0.47, heightPct: 9.0 }
          }
        },
        {
          index: "03",
          nameZh: "密钥管理与像素黑金库",
          nameEn: "Secrets & Dark Agent Vault",
          layoutZh: "白格咬合黑带",
          layoutEn: "Grid + Dark Vault",
          noteZh: "十字网格导语与密钥同步看板下方，以像素方块阶梯切入 #111111 暗黑代理金库专区，再衔接证书与特权访问两大模块。",
          noteEn: "Swiss grid intro and Secrets bento interlocking via pixel-stepped edges into a #111111 Agent Vault band, PKI, and PAM.",
          bounds: {
            desktop: { topPct: 10.84, heightPct: 50.16 },
            mobile: { topPct: 9.47, heightPct: 48.53 }
          }
        },
        {
          index: "04",
          nameZh: "百亿密钥点阵波与口碑",
          nameEn: "10B Dither Wave & Stories",
          layoutZh: "点阵波配三卡",
          layoutEn: "Wave + 3-Col Proof",
          noteZh: "生态图标阵下接 10 billion 字符点阵波纹与四列合规底座，随后铺开 Hugging Face 等企业证言卡与开发者推文墙。",
          noteEn: "Integration matrix and ASCII wave benchmark ('10 billion every day') above customer story cards and developer social proof.",
          bounds: {
            desktop: { topPct: 61.0, heightPct: 28.59 },
            mobile: { topPct: 58.0, heightPct: 27.97 }
          }
        },
        {
          index: "05",
          nameZh: "青柠噪点转化框与页脚",
          nameEn: "Lime Dither CTA & Footer",
          layoutZh: "青柠框配六列",
          layoutEn: "Lime CTA + 6-Col",
          noteZh: "高明度黄绿颗粒肌理横幅居中托起直角黑按钮，底部为干净六列白底站点地图与版权栏。",
          noteEn: "Vibrant dithered lime-yellow CTA banner with 0px black button above a clean 6-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 89.59, heightPct: 10.41 },
            mobile: { topPct: 85.97, heightPct: 14.03 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://infisical.com/pricing",
      desktopImg: "/catalog/infisical/pages/pricing-desktop.webp",
      mobileImg: "/catalog/infisical/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白工程细线导航顶栏",
          nameEn: "White Engineering Navbar",
          layoutZh: "单行直角顶栏",
          layoutEn: "0px Swiss Topbar",
          noteZh: "56px 纯白顶栏，延续全站零圆角黑白按钮语言。",
          noteEn: "56px white topbar maintaining strict 0px rectangular CTA geometry.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.97 },
            mobile: { topPct: 0, heightPct: 0.68 }
          }
        },
        {
          index: "02",
          nameZh: "产品线切换与四档套餐",
          nameEn: "Product Tabs & 4-Tier Grid",
          layoutZh: "四切配四列卡",
          layoutEn: "4-Tab + 4-Col",
          noteZh: "十字线框住大标题，四大产品线直角标签下并列 Free $0、Pro $20（淡黄高亮顶边）、Advanced $40 与 Enterprise 四列卡片。",
          noteEn: "Crosshair-framed headline and 4 product tabs above Free/$20/$40/Custom plan columns with yellow Pro badge.",
          bounds: {
            desktop: { topPct: 0.97, heightPct: 24.03 },
            mobile: { topPct: 0.68, heightPct: 35.5 }
          }
        },
        {
          index: "03",
          nameZh: "全量密钥权限对比矩阵",
          nameEn: "Secrets Comparison Table",
          layoutZh: "五列折叠对账",
          layoutEn: "5-Col Matrix",
          noteZh: "灰白细框表格按身份配额、密钥轮换、单点登录与合规部署分组，逐行勾选四档套餐差异。",
          noteEn: "Structured 5-column comparison matrix detailing identity limits, secret rotation, SAML/SCIM, and compliance.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 40.5 },
            mobile: { topPct: 36.18, heightPct: 30.2 }
          }
        },
        {
          index: "04",
          nameZh: "计费问答手风琴与页脚",
          nameEn: "Pricing FAQ, CTA & Footer",
          layoutZh: "双栏问配青柠",
          layoutEn: "Split FAQ + CTA",
          noteZh: "左标题右六行极简折叠手风琴解答身份计费规则，下接青柠颗粒转化横幅与六列白底页脚。",
          noteEn: "2-column billing FAQ accordion followed by the dithered lime CTA banner and 6-column white footer.",
          bounds: {
            desktop: { topPct: 65.5, heightPct: 34.5 },
            mobile: { topPct: 66.38, heightPct: 33.62 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "密钥管理",
      titleEn: "Secrets Mgmt",
      path: "/platform/secrets-management",
      url: "https://infisical.com/platform/secrets-management",
      desktopImg: "/catalog/infisical/pages/features-desktop.webp",
      mobileImg: "/catalog/infisical/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白全局直角导航顶栏",
          nameEn: "Global White Topbar",
          layoutZh: "单行直角顶栏",
          layoutEn: "0px Swiss Topbar",
          noteZh: "56px 纯白顶栏，右侧直达专家预约与免费试用。",
          noteEn: "56px global white topbar with sharp 0px action buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.57 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "双栏密钥首屏与五组卡",
          nameEn: "Secrets Hero & 5-Row Split",
          layoutZh: "首屏配交错卡",
          layoutEn: "Hero + 5x 2-Col",
          noteZh: "首屏青柠画框展示多环境密钥表，下方五段左右交错绿白双栏详解细粒度权限、无停机双相轮换、多云同步与私有化部署。",
          noteEn: "Lime-framed secrets table hero above 5 alternating 2-column bands covering RBAC, dual-phase rotation, and self-hosting.",
          bounds: {
            desktop: { topPct: 0.57, heightPct: 37.35 },
            mobile: { topPct: 0.46, heightPct: 39.98 }
          }
        },
        {
          index: "03",
          nameZh: "暗黑代理带与后台总览",
          nameEn: "Dark Vault & App Tabs",
          layoutZh: "黑带配深色窗",
          layoutEn: "Dark Band + Tabs",
          noteZh: "穿插 #111111 代理隔离黑带后，通过三枚直角选项卡切换展示深色密钥导入与流水线集成工作台。",
          noteEn: "#111111 Agent Vault contrast band followed by a 3-tab dark dashboard walkthrough and 12-item production spec grid.",
          bounds: {
            desktop: { topPct: 37.92, heightPct: 31.08 },
            mobile: { topPct: 40.44, heightPct: 25.0 }
          }
        },
        {
          index: "04",
          nameZh: "黑黄双色口碑与问答底",
          nameEn: "Black/Yellow Quotes & FAQ",
          layoutZh: "撞色卡配问答",
          layoutEn: "2-Card + FAQ",
          noteZh: "纯黑与明黄高反差双列客户证言卡，下接十二条迁移问答手风琴、三步命令行青柠转化框与六列页脚。",
          noteEn: "High-contrast black & yellow customer quote pair above a 12-row migration FAQ, 3-step CLI lime CTA, and footer.",
          bounds: {
            desktop: { topPct: 69.0, heightPct: 31.0 },
            mobile: { topPct: 65.44, heightPct: 34.56 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "代理金库",
      titleEn: "Agent Vault",
      path: "/platform/agent-vault",
      url: "https://infisical.com/platform/agent-vault",
      desktopImg: "/catalog/infisical/pages/docs-desktop.webp",
      mobileImg: "/catalog/infisical/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简直角导航顶栏",
          nameEn: "Minimal White Navbar",
          layoutZh: "单行直角顶栏",
          layoutEn: "0px Swiss Topbar",
          noteZh: "56px 纯白顶栏，衔接居中预览徽章引导的代理金库首屏。",
          noteEn: "56px crisp white navbar above the centered PREVIEW badge hero.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.63 },
            mobile: { topPct: 0, heightPct: 0.59 }
          }
        },
        {
          index: "02",
          nameZh: "网格首屏与四步控制面",
          nameEn: "Grid Hero & 4-Row Control",
          layoutZh: "居中标配四行",
          layoutEn: "Hero + 4x 2-Col",
          noteZh: "方格背景居中标题下接四组银灰噪点双栏：免凭据代理转发、细粒度工具开关、限时会话令牌与全量调用日志。",
          noteEn: "Grid-backed hero followed by 4 dithered silver 2-column rows detailing credential-free proxy auth, scopes, and session logs.",
          bounds: {
            desktop: { topPct: 0.63, heightPct: 35.87 },
            mobile: { topPct: 0.59, heightPct: 36.41 }
          }
        },
        {
          index: "03",
          nameZh: "权限包控制台与黑金库",
          nameEn: "Bundle UI & Pixel Cutout",
          layoutZh: "控制台配黑带",
          layoutEn: "Console + Cutout",
          noteZh: "三标签切换暗色代理网关配置界面，下接像素阶梯黑底会话演示窗与 3×4 十二项生产级特性清单。",
          noteEn: "3-tab dark proxy console above a pixel-notched #111111 Slack-agent simulation and 3x4 production capability matrix.",
          bounds: {
            desktop: { topPct: 36.5, heightPct: 32.0 },
            mobile: { topPct: 37.0, heightPct: 22.4 }
          }
        },
        {
          index: "04",
          nameZh: "黄黑证言对卡与收尾底",
          nameEn: "Quote Pair, FAQ & Footer",
          layoutZh: "双卡配问答底",
          layoutEn: "2-Card + Footer",
          noteZh: "明黄与纯黑双张客户语录卡下方，铺开代理注入防护十问手风琴、Proxy/Token/Run 青柠转化框与六列页脚。",
          noteEn: "Yellow/black customer cards above a 10-question agent security FAQ, 3-step Proxy/Token/Run lime CTA, and 6-column footer.",
          bounds: {
            desktop: { topPct: 68.5, heightPct: 31.5 },
            mobile: { topPct: 59.4, heightPct: 40.6 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "infisical-sec-01",
      index: "01",
      nameZh: "零圆角瑞士白底导航顶栏",
      nameEn: "Zero-Radius Swiss White Navbar",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/infisical/sections/01-header.webp",
      noteZh: "56px 纯白顶栏配 1px 底边细线，右侧并列 #EEEEEE 浅灰与 #000000 纯黑直角按钮。",
      noteEn: "56px white header with 1px bottom border, GitHub star count, and crisp 0px #EEEEEE / #000000 buttons."
    },
    {
      id: "infisical-sec-02",
      index: "02",
      nameZh: "荧光黄马克标题与四层安全卡",
      nameEn: "Highlighter Headline & 4-Layer Stack",
      selector: "<section>",
      bbox: "1440 × 944px (y: 56px)",
      img: "/catalog/infisical/sections/02-section.webp",
      noteZh: "左列 #F7FE62 荧光黄词块突出核心对象，右列阶梯叠放 PKI、密钥、代理金库与 PAM 实时审计表。",
      noteEn: "#F7FE62 highlighter blocks on 'Developers' and 'Agents' paired with 4 cascaded security product tables."
    },
    {
      id: "infisical-sec-03",
      index: "03",
      nameZh: "十字标尺导语与密钥管理看板",
      nameEn: "Crosshair Grid Intro & Secrets Bento",
      selector: "<section>",
      bbox: "1440 × 1320px (y: 1120px)",
      img: "/catalog/infisical/sections/03-section.webp",
      noteZh: "1px 工程网格与虚线标尺框定导语，下方左列三栏权限说明、右列青柠衬底多环境密钥表。",
      noteEn: "1px architectural crosshair frame above a 2-column Secrets Management bento over dithered lime art."
    },
    {
      id: "infisical-sec-04",
      index: "04",
      nameZh: "像素阶梯咬合暗黑代理金库带",
      nameEn: "Pixel-Stepped #111111 Agent Vault Band",
      selector: "<section>",
      bbox: "1440 × 1071px (y: 2464px)",
      img: "/catalog/infisical/sections/04-section.webp",
      noteZh: "上下边缘以黑白像素方块错位咬合，#111111 深黑底展示值班代理对话窗与三项零泄露守则。",
      noteEn: "Pixel-notched #111111 dark contrast band showcasing an on-call agent thread and 3 zero-leakage pillars."
    },
    {
      id: "infisical-sec-05",
      index: "05",
      nameZh: "百亿密钥字符点阵波与合规格",
      nameEn: "10-Billion ASCII Wave & Compliance Row",
      selector: "<section>",
      bbox: "1440 × 960px (y: 6300px)",
      img: "/catalog/infisical/sections/05-section.webp",
      noteZh: "荧光黄高亮 10 billion 数字，下方铺开精细字符点阵山脊波纹与四格 SOC 2 / FIPS 140-3 合规承诺。",
      noteEn: "#F7FE62 '10 billion' highlight above a full-width ASCII dither wave and 4-column enterprise compliance grid."
    },
    {
      id: "infisical-sec-06",
      index: "06",
      nameZh: "青柠颗粒转化横幅与六列白底",
      nameEn: "Lime Dither CTA & 6-Column White Footer",
      selector: "<footer-cta>",
      bbox: "1440 × 1075px (y: 9254px)",
      img: "/catalog/infisical/sections/06-footer.webp",
      noteZh: "高明度青柠颗粒纹理框定居中起步口号与 0px 黑按钮，底部衔接六列清爽白底站点索引。",
      noteEn: "Textured lime-yellow CTA card with 0px solid black button above a clean 6-column #FFFFFF footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白瑞士网格画布",
      roleEn: "Pure White Swiss Canvas",
      cssVar: "--infisical-canvas",
      hex: "#FFFFFF",
      share: "61.8%"
    },
    {
      roleZh: "次级灰框与工程底面",
      roleEn: "Architectural Grid Surface",
      cssVar: "--infisical-elevated",
      hex: "#EEEEEE",
      share: "32.9%"
    },
    {
      roleZh: "代理金库深炭黑底带",
      roleEn: "Agent Vault Dark Contrast",
      cssVar: "--infisical-dark-band",
      hex: "#111111",
      share: "3.8%"
    },
    {
      roleZh: "零圆角主按钮纯黑墨",
      roleEn: "Sharp Primary Ink & CTA",
      cssVar: "--infisical-ink",
      hex: "#000000",
      share: "1.0%"
    },
    {
      roleZh: "正文说明中性深灰字",
      roleEn: "Neutral Body Secondary Ink",
      cssVar: "--infisical-muted",
      hex: "#555555",
      share: "0.3%"
    },
    {
      roleZh: "关键词荧光黄马克块",
      roleEn: "Electric Highlighter Yellow",
      cssVar: "--infisical-accent",
      hex: "#F7FE62",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Alliance No.2",
      freeAlternative: "Plus Jakarta Sans",
      size: "47.5px",
      weight: "500",
      lineHeight: "52.3px (1.10)",
      tracking: "-1.43px (-0.03em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.1; letter-spacing: -0.03em; color: #000000;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Alliance No.2",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "500",
      lineHeight: "39.6px (1.10)",
      tracking: "-0.72px (-0.02em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Alliance No.2",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "-0.18px (-0.01em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; letter-spacing: -0.01em; color: #555555;'
    },
    {
      level: "Audit Log & Tag",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "0.04em",
      cssSnippet:
        'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 1.5; letter-spacing: 0.04em; color: #14171F;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "零圆角纯黑直角主按钮（> Get started for free）",
      targetEn: "0px Sharp Black Primary CTA",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 40px · leading '>' chevron",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 0px; background: #000000; border: 1px solid #000000; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "零圆角浅灰直角次按钮（> Talk to an expert）",
      targetEn: "0px Flat Gray Secondary CTA",
      radius: "0px",
      border: "1px solid #EEEEEE",
      shadow: "none",
      extra: "height: 40px · background: #EEEEEE",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 0px; background: #EEEEEE; border: 1px solid #EEEEEE; color: #000000; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "关键词荧光黄马克笔高亮块",
      targetEn: "Fluorescent Yellow Keyword Highlight",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #F7FE62 · inline-block pad",
      cssSnippet:
        "background: #F7FE62; color: #000000; padding: 0 6px; border-radius: 0px; display: inline-block;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "零圆角纯黑主按钮（Get started for free）",
      targetEn: "0px Solid Black Primary CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#222226",
      hoverBorder: "#222226",
      hoverColor: "#F7FE62",
      transition: "background-color 160ms cubic-bezier(0.25, 0.1, 0.25, 1), color 160ms ease",
      cssSnippet:
        ".inf-btn-primary { background: #000000; color: #FFFFFF; border-radius: 0px; transition: all 160ms cubic-bezier(0.25,0.1,0.25,1); }\n.inf-btn-primary:hover { background: #222226; color: #F7FE62; }"
    },
    {
      targetZh: "零圆角浅灰次按钮（Talk to an expert）",
      targetEn: "0px Flat Gray Secondary CTA",
      restBg: "#EEEEEE",
      restBorder: "#EEEEEE",
      restColor: "#000000",
      hoverBg: "#E2E2E5",
      hoverBorder: "#D4D4D8",
      hoverColor: "#000000",
      transition: "background-color 160ms cubic-bezier(0.25, 0.1, 0.25, 1)",
      cssSnippet:
        ".inf-btn-secondary { background: #EEEEEE; border: 1px solid #EEEEEE; color: #000000; border-radius: 0px; transition: background-color 160ms ease; }\n.inf-btn-secondary:hover { background: #E2E2E5; border-color: #D4D4D8; }"
    }
  ]
};
