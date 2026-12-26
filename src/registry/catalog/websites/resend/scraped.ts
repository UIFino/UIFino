import type { CatalogScrapedData } from "@/core/design-md";

export const resendScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://resend.com/",
      desktopImg: "/catalog/resend/pages/home-desktop.jpg",
      mobileImg: "/catalog/resend/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑透明吸顶导航栏",
          nameEn: "Obsidian Translucent Navbar",
          layoutZh: "三段暗黑栏",
          layoutEn: "3-Zone Dark Header",
          noteZh: "高度 58px，左侧 Resend 极简字标，中间 7 项 #A1A4A5 银灰导航，右侧为文字 Log in 与 16px 圆角暗玻璃 Get started 主钮。",
          noteEn: "58px height featuring the Resend wordmark left, 7 muted #A1A4A5 links center, and Log in + dark-glass Get started right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.47 },
            mobile: { topPct: 0, heightPct: 0.41 }
          }
        },
        {
          index: "02",
          nameZh: "衬线首屏宣言与哑光黑魔方",
          nameEn: "Editorial Serif Hero & Obsidian Cube",
          layoutZh: "左衬线右魔方",
          layoutEn: "Serif + 3D Cube",
          noteZh: "左侧 96px domaine 衬线大标题配 18px 灰字导语及双操作入口，右侧斜置低反光纯黑魔方雕塑强化暗黑质感。",
          noteEn: "Left 96px domaine serif headline over 18px muted copy and dual actions; right matte-black sculpted cube on pitch #000000.",
          bounds: {
            desktop: { topPct: 0.47, heightPct: 7.53 },
            mobile: { topPct: 0.41, heightPct: 6.59 }
          }
        },
        {
          index: "03",
          nameZh: "客户信任墙与多语言 SDK 代码窗",
          nameEn: "Trusted Logos & Multi-SDK Code Window",
          layoutZh: "标阵加代码窗",
          layoutEn: "Logos + Tabbed SDK",
          noteZh: "单色客户徽标带下方紧接 Integrate this weekend，以 56px 标题引领多语言 SDK 切换标签与 Commit Mono 14px 代码块。",
          noteEn: "Monochrome customer grid leading into Integrate this weekend with a multi-language SDK switcher and 14px Commit Mono code block.",
          bounds: {
            desktop: { topPct: 8, heightPct: 14 },
            mobile: { topPct: 7, heightPct: 12.5 }
          }
        },
        {
          index: "04",
          nameZh: "开发者体验、群发编辑器与扩展能力",
          nameEn: "Developer DX & Broadcast Editor",
          layoutZh: "便当加编辑器",
          layoutEn: "Bento + Editor",
          noteZh: "围绕 First-class developer experience 与可视化邮件编辑器展开，采用 rgba(214,235,253,0.12) 极细冰蓝微光描边界定卡片。",
          noteEn: "Showcases test mode, webhooks, and the visual email editor framed by ultra-subtle rgba(214,235,253,0.12) hairline glass borders.",
          bounds: {
            desktop: { topPct: 22, heightPct: 23 },
            mobile: { topPct: 19.5, heightPct: 26 }
          }
        },
        {
          index: "05",
          nameZh: "React Email 代码预览与送达率架构",
          nameEn: "React Email Live Split & Deliverability",
          layoutZh: "双栏预览指标",
          layoutEn: "Split + Telemetry",
          noteZh: "以 React 组件实时渲染邮件预览，随后用高对比图标网格阐述 SPF/DKIM、专属 IP 与防进垃圾箱能力。",
          noteEn: "Side-by-side React Email source and live render followed by deliverability telemetry covering DKIM, dedicated IPs, and suppression.",
          bounds: {
            desktop: { topPct: 45, heightPct: 21 },
            mobile: { topPct: 45.5, heightPct: 22 }
          }
        },
        {
          index: "06",
          nameZh: "全链路控制台、客户背书与收尾转化",
          nameEn: "Control Console, Testimonials & CTA",
          layoutZh: "控制台加背书",
          layoutEn: "Console + CTA",
          noteZh: "展示事件日志与实时分析面板，穿插开发者证言卡片，底部以大衬线标题 Email reimagined 收束转化。",
          noteEn: "Event logs and analytics preview leading through developer quotes into a centered editorial closing CTA.",
          bounds: {
            desktop: { topPct: 66, heightPct: 28.8 },
            mobile: { topPct: 67.5, heightPct: 24.5 }
          }
        },
        {
          index: "07",
          nameZh: "五列暗黑目录与绿点状态页脚",
          nameEn: "5-Column Obsidian Directory Footer",
          layoutZh: "状态加五列",
          layoutEn: "Status + 5 Cols",
          noteZh: "左侧陈列旧金山地址、圆框社媒图标与 #43FEA4 绿点 All systems operational 状态胶囊，右侧五列清晰分域。",
          noteEn: "Left office address, circular social icons, and #43FEA4 operational status pill paired with 5 clean navigation columns.",
          bounds: {
            desktop: { topPct: 94.8, heightPct: 5.2 },
            mobile: { topPct: 92, heightPct: 8 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://resend.com/pricing",
      desktopImg: "/catalog/resend/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/resend/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶导航栏",
          nameEn: "Sticky Navbar",
          layoutZh: "三段暗黑栏",
          layoutEn: "3-Zone Header",
          noteZh: "高度 58px，与首页共用统一纯黑顶栏与暗玻璃主按钮。",
          noteEn: "58px height consistent across all marketing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.62 },
            mobile: { topPct: 0, heightPct: 0.44 }
          }
        },
        {
          index: "02",
          nameZh: "产品线切换与四档暗黑定价卡",
          nameEn: "Product Switcher & 4-Tier Plan Cards",
          layoutZh: "四等列细框卡",
          layoutEn: "4-Column Tiers",
          noteZh: "支持 Transactional 与 Marketing 切换，四档卡片以冰蓝微光细框分割，清晰标注每日/每月发送额度。",
          noteEn: "Transactional/Marketing toggle over 4 hairline dark cards detailing monthly email quotas and recommended tiers.",
          bounds: {
            desktop: { topPct: 0.62, heightPct: 12.38 },
            mobile: { topPct: 0.44, heightPct: 22.56 }
          }
        },
        {
          index: "03",
          nameZh: "按量增配与全量功能对账矩阵",
          nameEn: "Pay-As-You-Go & Feature Comparison",
          layoutZh: "分组对账矩阵",
          layoutEn: "Grouped Matrix",
          noteZh: "纵向细表按发送配额、域名、Webhook、安全合规与 SLA 逐行对照，以极淡横线保持高密度可读性。",
          noteEn: "Exhaustive dark-surface comparison matrix covering quotas, domains, webhooks, security, and enterprise SLAs.",
          bounds: {
            desktop: { topPct: 13, heightPct: 73 },
            mobile: { topPct: 23, heightPct: 62 }
          }
        },
        {
          index: "04",
          nameZh: "收尾转化与五列暗黑页脚",
          nameEn: "Closing CTA & 5-Column Footer",
          layoutZh: "转化条加页脚",
          layoutEn: "CTA + 5-Col Footer",
          noteZh: "以 Start sending this weekend 收口转化，底部无缝衔接 5 列目录与系统状态胶囊。",
          noteEn: "Start sending this weekend closing banner transitioning directly into the 5-column directory footer.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://resend.com/changelog",
      desktopImg: "/catalog/resend/pages/changelog-desktop.webp",
      mobileImg: "/catalog/resend/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶导航栏",
          nameEn: "Sticky Navbar",
          layoutZh: "三段暗黑栏",
          layoutEn: "3-Zone Header",
          noteZh: "高度 58px，保持与官网一致的纯黑无边界顶栏。",
          noteEn: "58px height borderless dark header across editorial changelog routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.72 },
            mobile: { topPct: 0, heightPct: 1.57 }
          }
        },
        {
          index: "02",
          nameZh: "单栏图文版本演进时间线",
          nameEn: "Editorial Release Timeline Stream",
          layoutZh: "左轴右图文流",
          layoutEn: "Date Rail + Stream",
          noteZh: "左侧日期细轴配合 4 张高对比暗黑 3D 微距海报（TruffleHog、MCP Server、Image Editor、Laravel Cloud）详列更新。",
          noteEn: "Chronological date rail paired with 4 sculpted dark 3D feature banners and concise release notes.",
          bounds: {
            desktop: { topPct: 1.72, heightPct: 83.28 },
            mobile: { topPct: 1.57, heightPct: 80.43 }
          }
        },
        {
          index: "03",
          nameZh: "五列暗黑目录页脚",
          nameEn: "5-Column Obsidian Footer",
          layoutZh: "状态加五列",
          layoutEn: "Status + 5 Cols",
          noteZh: "标准五列暗黑站点地图配左下角地址与状态胶囊。",
          noteEn: "Standard 5-column dark directory footer with San Francisco address and status indicator.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 82, heightPct: 18 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://resend.com/docs/introduction",
      desktopImg: "/catalog/resend/pages/docs-desktop.webp",
      mobileImg: "/catalog/resend/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档浅色顶栏与频道切换",
          nameEn: "Light Docs Topbar & Channel Tabs",
          layoutZh: "三频道白顶栏",
          layoutEn: "Docs Top Chrome",
          noteZh: "高度 58px，文档区主动切换为高可读纯白底，顶栏提供 Documentation、Guides、API Reference 切换与纯黑 Get Started 按钮。",
          noteEn: "58px height light-surface docs header featuring Documentation, Guides, and API Reference tabs with black CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.67 },
            mobile: { topPct: 0, heightPct: 1.6 }
          }
        },
        {
          index: "02",
          nameZh: "三栏 API 导览与 14 语言快速起步网格",
          nameEn: "3-Column Docs & 14-SDK Quickstart Grid",
          layoutZh: "三栏加卡片阵",
          layoutEn: "3-Col + SDK Cards",
          noteZh: "左侧集成 Ctrl K 搜索与目录树，中央完整展开 Node.js、Next.js、Python、Rust 等 14 枚运行时起步卡与 Explore 模块。",
          noteEn: "Left Ctrl-K tree menu, center prose with all 14 framework Quickstart cards and Explore cards, right On This Page rail.",
          bounds: {
            desktop: { topPct: 2.67, heightPct: 84.33 },
            mobile: { topPct: 1.6, heightPct: 88.4 }
          }
        },
        {
          index: "03",
          nameZh: "文档反馈、下一篇卡片与社媒页脚",
          nameEn: "Feedback Prompt, Next Card & Footer",
          layoutZh: "反馈加翻页脚",
          layoutEn: "Feedback + Next",
          noteZh: "底部提供 Was this page helpful 投票、Create an API key 下一章卡片与极简社媒图标收口。",
          noteEn: "Concludes with helpfulness voting, Create an API key next-step card, and monochrome social links.",
          bounds: {
            desktop: { topPct: 87, heightPct: 13 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "resend-sec-01",
      index: "01",
      nameZh: "纯黑极简吸顶顶栏",
      nameEn: "Obsidian Minimal Header",
      selector: "<header>",
      bbox: "1440 × 58px (y: 0px)",
      img: "/catalog/resend/sections/01-header.webp",
      noteZh: "实测高度 58px，纯黑透明背景无底框线，右侧 Get started 按钮以 16px 圆角半透明玻璃框与 #FFFFFF 白字建立克制焦点。",
      noteEn: "Measured 58px borderless dark header anchored by a 16px-radius translucent glass Get started button."
    },
    {
      id: "resend-sec-02",
      index: "02",
      nameZh: "96px 衬线首屏与黑魔方雕塑",
      nameEn: "96px Serif Hero & Matte Cube",
      selector: "<section>",
      bbox: "1440 × 836px (y: 58px)",
      img: "/catalog/resend/sections/02-hero.webp",
      noteZh: "96px domaine 400 字重衬线大标题与 18px #A1A4A5 正文居左，右侧黑魔方仅靠微弱斜向高光从 #000000 背景中浮现。",
      noteEn: "96px 400-weight domaine serif headline paired with a low-key matte obsidian 3D cube catching soft diagonal light."
    },
    {
      id: "resend-sec-03",
      index: "03",
      nameZh: "极简单色客户徽标矩阵",
      nameEn: "Monochrome Enterprise Logo Grid",
      selector: "<section>",
      bbox: "1440 × 620px (y: 1040px)",
      img: "/catalog/resend/sections/03-section.webp",
      noteZh: "纯黑画布上以低饱和银灰单色徽标矩阵建立开发者信任，绝不引入高饱和原色破坏暗黑舞台。",
      noteEn: "Desaturated monochrome customer logo matrix preserving pure obsidian visual discipline."
    },
    {
      id: "resend-sec-04",
      index: "04",
      nameZh: "送达率指标与冰蓝细框网格",
      nameEn: "Deliverability & Hairline Grid",
      selector: "<section>",
      bbox: "1440 × 820px (y: 7480px)",
      img: "/catalog/resend/sections/04-section.webp",
      noteZh: "56px aBCFavorit 紧字距标题引领三列能力网格，卡片使用 1px 冰蓝半透明描边与柔和顶部高光界定层级。",
      noteEn: "56px tight-tracked section headline above capability modules defined by hairline ice-blue translucent borders."
    },
    {
      id: "resend-sec-05",
      index: "05",
      nameZh: "四档暗黑定价卡片矩阵",
      nameEn: "4-Tier Obsidian Pricing Cards",
      selector: "<section>",
      bbox: "1440 × 830px (/pricing y: 58px)",
      img: "/catalog/resend/sections/05-pricing-tiers.webp",
      noteZh: "深黑背景上以 1px 冰蓝微光边框勾勒四档套餐，推荐档位辅以微弱顶部光晕与高对比白字价格。",
      noteEn: "Four dark glass pricing cards framed by subtle rgba(214,235,253,0.12) borders and crisp tabular pricing."
    },
    {
      id: "resend-sec-06",
      index: "06",
      nameZh: "五列目录与绿点状态页脚",
      nameEn: "5-Column Directory & Status Footer",
      selector: "<footer>",
      bbox: "1440 × 640px (y: 11650px)",
      img: "/catalog/resend/sections/06-footer.webp",
      noteZh: "纯黑底板上分排左侧地址与 #43FEA4 状态胶囊，右侧五列清晰罗列 Features、Resources、Company、Help 与 Community。",
      noteEn: "Clean 5-column dark directory anchored by a circular social cluster and #43FEA4 operational status pill."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑舞台画布底",
      roleEn: "Pitch Obsidian Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "92.6%"
    },
    {
      roleZh: "文档纯白对比底",
      roleEn: "Light Contrast Surface",
      cssVar: "--brand-light",
      hex: "#FFFFFF",
      share: "5.7%"
    },
    {
      roleZh: "冰蓝玻璃微光描边基色",
      roleEn: "Ice-Blue Glass Tint",
      cssVar: "--brand-glass",
      hex: "#D6EBFD",
      share: "1.5%"
    },
    {
      roleZh: "主标题柔白墨色",
      roleEn: "Primary Display Ink",
      cssVar: "--brand-ink",
      hex: "#F0F0F0",
      share: "0.08%"
    },
    {
      roleZh: "正文银灰说明字",
      roleEn: "Muted Silver Copy",
      cssVar: "--brand-muted",
      hex: "#A1A4A5",
      share: "0.06%"
    },
    {
      roleZh: "卡片深炭分割线",
      roleEn: "Carbon Hairline Border",
      cssVar: "--brand-border",
      hex: "#212629",
      share: "0.03%"
    },
    {
      roleZh: "交互高亮电光蓝",
      roleEn: "Interactive Signal Blue",
      cssVar: "--brand-accent",
      hex: "#00A3FF",
      share: "0.02%"
    },
    {
      roleZh: "系统正常翡翠绿点",
      roleEn: "Operational Status Green",
      cssVar: "--brand-ok",
      hex: "#43FEA4",
      share: "0.01%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "domaine",
      freeAlternative: "Newsreader",
      size: "96px",
      weight: "400",
      lineHeight: "96px (1.00)",
      tracking: "-0.96px (-0.01em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 96px; font-weight: 400; line-height: 1; letter-spacing: -0.01em; color: #F0F0F0;"
    },
    {
      level: "H2 Section",
      detectedFamily: "aBCFavorit",
      freeAlternative: "Inter",
      size: "56px",
      weight: "400",
      lineHeight: "67.2px (1.20)",
      tracking: "-2.8px (-0.05em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 56px; font-weight: 400; line-height: 1.2; letter-spacing: -0.05em; color: #F0F0F0;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Website",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #A1A4A5;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Commit Mono Website",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.43; color: #EBECED;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暗玻璃主胶囊按钮（Get started）",
      targetEn: "Dark Glass Primary CTA",
      radius: "16px",
      border: "1px solid rgba(214,235,253,0.16)",
      shadow: "0 1px 3px rgba(0,0,0,0.1)",
      extra: "height: 40px · padding: 0 16px · bg: rgba(255,255,255,0.08)",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 16px; background: rgba(255,255,255,0.08); color: #FFFFFF; border: 1px solid rgba(214,235,253,0.16);"
    },
    {
      targetZh: "透明文字次按钮（Documentation / Log in）",
      targetEn: "Ghost Secondary Action",
      radius: "16px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px · color: #A1A4A5",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 16px; background: transparent; color: #A1A4A5; border: 1px solid transparent;"
    },
    {
      targetZh: "纯黑无边界吸顶顶栏",
      targetEn: "Obsidian Borderless Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 58px · container: 1200px",
      cssSnippet: "height: 58px; background: rgba(0,0,0,0.72); backdrop-filter: blur(12px);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暗玻璃主按钮（Get started）",
      targetEn: "Dark Glass Primary CTA",
      restBg: "#141618",
      restBorder: "#262B30",
      restColor: "#FFFFFF",
      hoverBg: "#212629",
      hoverBorder: "#3A434D",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".resend-btn-primary { background: rgba(255,255,255,0.08); border: 1px solid rgba(214,235,253,0.16); color: #FFFFFF; transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1); }\n.resend-btn-primary:hover { background: rgba(255,255,255,0.14); border-color: rgba(214,235,253,0.28); }"
    },
    {
      targetZh: "顶栏与正文次级链接（Log in / Documentation）",
      targetEn: "Muted Silver Action Link",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#A1A4A5",
      hoverBg: "#0D0F11",
      hoverBorder: "#212629",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".resend-link { color: #A1A4A5; transition: color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.resend-link:hover { color: #FFFFFF; }"
    },
    {
      targetZh: "冰蓝微光描边暗黑卡片",
      targetEn: "Ice-Hairline Feature Card",
      restBg: "#080A0C",
      restBorder: "#212629",
      restColor: "#F0F0F0",
      hoverBg: "#0E1216",
      hoverBorder: "#33414E",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".resend-card { background: #080A0C; border: 1px solid rgba(214,235,253,0.12); transition: border-color 200ms cubic-bezier(0.4, 0, 0.2, 1); }\n.resend-card:hover { border-color: rgba(214,235,253,0.24); }"
    }
  ]
};
