import type { CatalogScrapedData } from "@/core/design-md";

export const planetscaleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1080px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://planetscale.com/",
      desktopImg: "/catalog/planetscale/pages/home-desktop.jpg",
      mobileImg: "/catalog/planetscale/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "亮黄公告横条与等宽锐角导航栏",
          nameEn: "Yellow Announcement Strip & Sharp Navbar",
          layoutZh: "双层通栏锐角顶栏",
          layoutEn: "2-Tier Sharp Header",
          noteZh: "组合高度 96px，顶部 #FBCA00 亮黄条配纯黑 Learn more，下方纯等宽字体导航以竖线分隔，右侧并列 0px 直角橙框 View sandbox 与 #F35815 橙底主钮。",
          noteEn: "96px combined chrome: #FBCA00 announcement banner over a monospace pipe-divided nav bar anchored by 0px-radius orange-outlined and #F35815 solid CTAs.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.29
            },
            mobile: {
              topPct: 0,
              heightPct: 4
            }
          }
        },
        {
          index: "02",
          nameZh: "纯等宽技术宣言与 5 列客户徽标网格",
          nameEn: "Monospace Technical Manifesto & 5-Col Logo Table",
          layoutZh: "单栏长文 + 1px 网格表",
          layoutEn: "Prose + Hairline Grid",
          noteZh: "全站摒弃巨型营销字号，以左侧橙色竖标领衔 16px 等宽宣言与 #0B6EC5 经典蓝超链，紧接 1px #414141 严格对齐的 5 列企业徽标方格。",
          noteEn: "Rejects giant marketing headlines in favor of an orange-ticked 16px monospace manifesto, #0B6EC5 hyperlinks, and a 5-column 1px-bordered customer logo table.",
          bounds: {
            desktop: {
              topPct: 2.29,
              heightPct: 21.55
            },
            mobile: {
              topPct: 4,
              heightPct: 22.89
            }
          }
        },
        {
          index: "03",
          nameZh: "三引擎锐角切换卡与 ASCII 架构图",
          nameEn: "Vitess / Neki / Postgres Tabs & ASCII Diagram",
          layoutZh: "3 等分直角签 + 字符图",
          layoutEn: "3-Tab Sharp + ASCII",
          noteZh: "Vitess、Neki 与 Postgres 三等分 0px 直角标签栏（激活态纯黑 #111111 反白），内置真实等宽字符绘制的 VTGate 分片架构图。",
          noteEn: "Sharp 3-way engine switcher (solid #111111 active tab) framing technical prose and a genuine ASCII box-drawing architecture schematic.",
          bounds: {
            desktop: {
              topPct: 23.84,
              heightPct: 27.26
            },
            mobile: {
              topPct: 26.89,
              heightPct: 23.42
            }
          }
        },
        {
          index: "04",
          nameZh: "可靠性、成本对比与裸金属性能实证",
          nameEn: "Reliability, Cost & Metal Benchmarks",
          layoutZh: "Markdown 式技术白皮书",
          layoutEn: "Whitepaper Prose Flow",
          noteZh: "以星号列表、左竖线客户引文与点阵水平分割线铺陈在线 Schema 变更与 PlanetScale Metal 成本对比，纯正工程师文档风格。",
          noteEn: "Markdown-inspired asterisk bullets, left-bordered founder quotes, and dotted dividers detailing zero-downtime schema changes and Metal cost wins.",
          bounds: {
            desktop: {
              topPct: 51.1,
              heightPct: 36.04
            },
            mobile: {
              topPct: 50.31,
              heightPct: 29.69
            }
          }
        },
        {
          index: "05",
          nameZh: "ASCII 虚线框五列站点地图页脚",
          nameEn: "ASCII Dashed-Box 5-Column Footer",
          layoutZh: "字符虚线框 5 列目录",
          layoutEn: "ASCII Grid 5-Col Footer",
          noteZh: "极具辨识度的 1px 虚线字符框划出 Company、Product、Resources、Courses 与 Open source 五列，底部直排版权与纯文本社媒链接。",
          noteEn: "Signature dashed ASCII-grid box framing 5 underlined directory columns above pipe-delimited legal and social links.",
          bounds: {
            desktop: {
              topPct: 87.14,
              heightPct: 12.86
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://planetscale.com/pricing",
      desktopImg: "/catalog/planetscale/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/planetscale/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "亮黄公告条与等宽导航栏",
          nameEn: "Announcement Strip & Sharp Navbar",
          layoutZh: "双层通栏锐角顶栏",
          layoutEn: "2-Tier Sharp Header",
          noteZh: "高度 96px，沿用首页零圆角工业顶栏与国际橙主行动钮。",
          noteEn: "Consistent 96px 0px-radius header with bright yellow ribbon and #F35815 primary CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 3
            },
            mobile: {
              topPct: 0,
              heightPct: 4
            }
          }
        },
        {
          index: "02",
          nameZh: "SQL 可查价目提示与双栏引擎配置器",
          nameEn: "SQL Pricing Callout & Engine Configurator",
          layoutZh: "蓝框提示 + 左选右释",
          layoutEn: "Callout + 2-Col Picker",
          noteZh: "顶部蓝线细框直接提供 pricing.md 与 SQL 查价连接，下方左侧选择云区与 Vitess/Neki/Postgres 引擎，右侧同步展示架构说明。",
          noteEn: "Hairline blue callout exposing pricing.md and direct SQL querying above a sharp 2-column region and database engine selector.",
          bounds: {
            desktop: {
              topPct: 3,
              heightPct: 35.3
            },
            mobile: {
              topPct: 4,
              heightPct: 34.91
            }
          }
        },
        {
          index: "03",
          nameZh: "数据库专家支持与基础套餐细表",
          nameEn: "Database Expertise & Base Plan Matrix",
          layoutZh: "纯等宽规格对照表",
          layoutEn: "Monospace Spec Table",
          noteZh: "以无圆角 1px 细线表格明确列示集群规格、存储 IOPS、备份保留期与企业托管选项。",
          noteEn: "Sharp 1px-ruled specification tables laying out cluster sizing, NVMe IOPS, backups, and managed enterprise tiers.",
          bounds: {
            desktop: {
              topPct: 38.3,
              heightPct: 44.82
            },
            mobile: {
              topPct: 38.91,
              heightPct: 41.09
            }
          }
        },
        {
          index: "04",
          nameZh: "ASCII 虚线框五列页脚",
          nameEn: "ASCII Dashed-Box Footer",
          layoutZh: "字符虚线框 5 列",
          layoutEn: "ASCII 5-Col Footer",
          noteZh: "统一回归标志性 ASCII 虚线框五列全站目录。",
          noteEn: "Standard 5-column dashed ASCII directory footer.",
          bounds: {
            desktop: {
              topPct: 83.12,
              heightPct: 16.88
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://planetscale.com/changelog",
      desktopImg: "/catalog/planetscale/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/planetscale/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "亮黄公告条与等宽导航栏",
          nameEn: "Announcement Strip & Sharp Navbar",
          layoutZh: "双层通栏锐角顶栏",
          layoutEn: "2-Tier Sharp Header",
          noteZh: "高度 96px，与主站保持完全一致的粗犷主义等宽导航 chrome。",
          noteEn: "96px 2-tier sharp monospace header matching the core marketing shell.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 7.2
            },
            mobile: {
              topPct: 0,
              heightPct: 4
            }
          }
        },
        {
          index: "02",
          nameZh: "纯等宽发布日志时间列表",
          nameEn: "Monospace Release Notes Feed",
          layoutZh: "单栏纯文本日期流",
          layoutEn: "Single-Col Dated Log",
          noteZh: "零多余装饰卡片，以日期前缀与等宽技术摘要直出数据库内核与平台变更记录。",
          noteEn: "Zero-fluff chronological release stream rendered in crisp monospace prose with blue inline links.",
          bounds: {
            desktop: {
              topPct: 7.2,
              heightPct: 72.8
            },
            mobile: {
              topPct: 4,
              heightPct: 76
            }
          }
        },
        {
          index: "03",
          nameZh: "ASCII 虚线框五列页脚",
          nameEn: "ASCII Dashed-Box Footer",
          layoutZh: "字符虚线框 5 列",
          layoutEn: "ASCII 5-Col Footer",
          noteZh: "以标志性字符虚线表收束整页。",
          noteEn: "Closes with the signature dashed ASCII directory table.",
          bounds: {
            desktop: {
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://planetscale.com/docs",
      desktopImg: "/catalog/planetscale/pages/docs-desktop.jpg",
      mobileImg: "/catalog/planetscale/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档双层导航顶栏",
          nameEn: "Docs 2-Tier Topbar",
          layoutZh: "品牌 + 引擎标签 + 搜索",
          layoutEn: "Docs Top Chrome",
          noteZh: "高度 96px，整合文档全局搜索框、产品引擎切换签与控制台跳转入口。",
          noteEn: "96px documentation header combining global search, engine navigation tabs, and dashboard actions.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 5.21
            },
            mobile: {
              topPct: 0,
              heightPct: 4
            }
          }
        },
        {
          index: "02",
          nameZh: "三栏 Vitess / Postgres 文档工作区",
          nameEn: "3-Column Vitess & Postgres Docs Hub",
          layoutZh: "左树 + 正文卡 + 右大纲",
          layoutEn: "Sidebar + Body + ToC",
          noteZh: "左侧常驻分组目录树，中央呈现 Vitess、Neki 与 Postgres 入门卡片，右侧固定 On this page 锚点导航。",
          noteEn: "Persistent left directory tree, central engine quickstart cards, and sticky right On This Page outline.",
          bounds: {
            desktop: {
              topPct: 5.21,
              heightPct: 74.79
            },
            mobile: {
              topPct: 4,
              heightPct: 76
            }
          }
        },
        {
          index: "03",
          nameZh: "精简文档底部栏",
          nameEn: "Compact Docs Footer",
          layoutZh: "单行版权与社区链接",
          layoutEn: "Compact Footer Strip",
          noteZh: "保持极低视觉干扰的紧凑版权与社区链接条。",
          noteEn: "Compact utility footer keeping focus on technical reference content.",
          bounds: {
            desktop: {
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80,
              heightPct: 20
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "planetscale-sec-01",
      index: "01",
      nameZh: "亮黄公告条与直角等宽顶栏",
      nameEn: "Yellow Ribbon & Sharp Monospace Header",
      selector: "<header>",
      bbox: "1440 × 104px (y: 0px)",
      img: "/catalog/planetscale/sections/01-header.jpg",
      noteZh: "实测总高 104px，顶部 #FBCA00 公告条配纯黑 Learn more 标签，下方全等宽导航与 0px 直角国际橙 #F35815 按钮形成极强工业辨识度。",
      noteEn: "Measured 104px two-tier header pairing a #FBCA00 announcement strip with sharp 0px-radius #F35815 CTAs."
    },
    {
      id: "planetscale-sec-02",
      index: "02",
      nameZh: "等宽技术宣言与 5 列客户矩阵",
      nameEn: "Monospace Manifesto & 5-Col Logo Grid",
      selector: "<section>",
      bbox: "1440 × 820px (y: 104px)",
      img: "/catalog/planetscale/sections/02-hero.jpg",
      noteZh: "放弃传统 SaaS 大字口号，以 16px 等宽工程宣言配合左侧橙色竖线与 1px 细线 5 列客户网格直接建立硬核技术权威。",
      noteEn: "Subverts SaaS hero tropes with a 16px monospace statement, orange accent rule, and 1px hairline 5-column logo grid."
    },
    {
      id: "planetscale-sec-03",
      index: "03",
      nameZh: "三引擎直角切换签与 ASCII 架构图",
      nameEn: "Sharp 3-Engine Tabs & ASCII Schematic",
      selector: "<section>",
      bbox: "1440 × 780px (y: 2025px)",
      img: "/catalog/planetscale/sections/03-section.jpg",
      noteZh: "0px 圆角三等分切换栏（Vitess / Neki / Postgres）以纯黑 #111111 标识当前选中态，下方展示等宽字符绘制的 VTGate 拓扑图。",
      noteEn: "Zero-radius 3-way tab bar with solid #111111 active state leading into a real ASCII VTGate architecture diagram."
    },
    {
      id: "planetscale-sec-04",
      index: "04",
      nameZh: "白皮书式架构清单与客户引文",
      nameEn: "Whitepaper Checklist & Founder Quote",
      selector: "<section>",
      bbox: "1440 × 780px (y: 4456px)",
      img: "/catalog/planetscale/sections/04-section.jpg",
      noteZh: "用星号列表、经典 #0B6EC5 蓝字超链、左竖线引用块与整行等宽点线分割章节，阅读节奏酷似 RFC 技术文档。",
      noteEn: "RFC-like technical reading flow using asterisk bullets, #0B6EC5 links, left-ruled founder quotes, and dotted section dividers."
    },
    {
      id: "planetscale-sec-05",
      index: "05",
      nameZh: "SQL 可查价目框与双栏配置器",
      nameEn: "SQL Pricing Callout & Engine Selector",
      selector: "<section>",
      bbox: "1440 × 820px (/pricing y: 32px)",
      img: "/catalog/planetscale/sections/05-pricing-tiers.jpg",
      noteZh: "面向开发者与 AI Agent 直接开放 pricing.md 与 SQL 查价，左右双栏采用纯 1px 直角细框与原生复选控件。",
      noteEn: "Agent-friendly SQL pricing notice above a sharp 1px-bordered region and database engine configurator."
    },
    {
      id: "planetscale-sec-06",
      index: "06",
      nameZh: "ASCII 虚线表五列页脚",
      nameEn: "ASCII Dashed-Table 5-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 384px (y: 7669px)",
      img: "/catalog/planetscale/sections/06-footer.jpg",
      noteZh: "整块页脚以等宽虚线框划分五列带下划线目录与底部版权行，将终端美学贯彻到底部最后一像素。",
      noteEn: "Full-width dashed ASCII grid enclosing 5 underlined sitemap columns and pipe-separated legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸白等宽主画布",
      roleEn: "Paper-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAFAFA",
      share: "99.3%"
    },
    {
      roleZh: "顶部发布亮黄条",
      roleEn: "Signal Yellow Ribbon",
      cssVar: "--brand-ribbon",
      hex: "#FBCA00",
      share: "0.5%"
    },
    {
      roleZh: "激活标签纯黑底",
      roleEn: "Solid Black Active Fill",
      cssVar: "--brand-black",
      hex: "#111111",
      share: "0.1%"
    },
    {
      roleZh: "主行动国际橙色",
      roleEn: "International Orange CTA",
      cssVar: "--brand-accent",
      hex: "#F35815",
      share: "0.03%"
    },
    {
      roleZh: "正文炭灰等宽墨色",
      roleEn: "Charcoal Monospace Ink",
      cssVar: "--brand-ink",
      hex: "#414141",
      share: "0.03%"
    },
    {
      roleZh: "经典技术蓝超链",
      roleEn: "Technical Hyperlink Blue",
      cssVar: "--brand-link",
      hex: "#0B6EC5",
      share: "0.02%"
    },
    {
      roleZh: "次级元信息中性灰",
      roleEn: "Secondary Muted Gray",
      cssVar: "--brand-muted",
      hex: "#737373",
      share: "0.01%"
    },
    {
      roleZh: "标题纯黑强调字",
      roleEn: "Pure Black Heading Ink",
      cssVar: "--brand-heading",
      hex: "#000000",
      share: "0.01%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ui-monospace",
      freeAlternative: "IBM Plex Mono",
      size: "16px",
      weight: "700",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 16px; font-weight: 700; line-height: 1.5; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ui-monospace",
      freeAlternative: "IBM Plex Mono",
      size: "16px",
      weight: "700",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 16px; font-weight: 700; line-height: 1.5; text-decoration: underline; color: #414141;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ui-monospace",
      freeAlternative: "IBM Plex Mono",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 16px; font-weight: 400; line-height: 1.5; color: #414141;"
    },
    {
      level: "ASCII & Code",
      detectedFamily: "ui-monospace",
      freeAlternative: "IBM Plex Mono",
      size: "16px",
      weight: "500",
      lineHeight: "20px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 16px; font-weight: 500; line-height: 1.25; color: #000000;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "零圆角国际橙主按钮（Get in touch）",
      targetEn: "0px International Orange CTA",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · padding: 0 8px · bg: #F35815",
      cssSnippet: "height: 32px; padding: 0 8px; border-radius: 0px; background: #F35815; color: #FFFFFF; font-family: ui-monospace, monospace;"
    },
    {
      targetZh: "零圆角 2px 橙框次按钮（View sandbox）",
      targetEn: "0px 2px Orange-Outlined CTA",
      radius: "0px",
      border: "2px solid #F35815",
      shadow: "none",
      extra: "height: 32px · padding: 0 8px · color: #414141",
      cssSnippet: "height: 32px; padding: 0 8px; border-radius: 0px; background: transparent; color: #414141; border: 2px solid #F35815;"
    },
    {
      targetZh: "双层亮黄公告 + 等宽锐角顶栏",
      targetEn: "2-Tier Yellow & Monospace Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 104px · container: 1080px",
      cssSnippet: "background: #FAFAFA; border-radius: 0px; font-family: ui-monospace, monospace;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶栏等宽文字导航（Sign in / Pricing / Blog）",
      targetEn: "Monospace Nav Link",
      restBg: "#FAFAFA",
      restBorder: "#414141",
      restColor: "#414141",
      hoverBg: "#FAFAFA",
      hoverBorder: "#F35815",
      hoverColor: "#F35815",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ps-nav-link { color: #414141; transition: color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.ps-nav-link:hover { color: #F35815; }"
    },
    {
      targetZh: "零圆角国际橙主按钮（Get in touch）",
      targetEn: "Sharp Orange Primary CTA",
      restBg: "#F35815",
      restBorder: "#F35815",
      restColor: "#FFFFFF",
      hoverBg: "#D9490C",
      hoverBorder: "#D9490C",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ps-btn-primary { background: #F35815; color: #FFFFFF; border-radius: 0; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.ps-btn-primary:hover { background: #D9490C; }"
    },
    {
      targetZh: "2px 橙框次按钮（View sandbox）",
      targetEn: "Orange-Outlined Secondary Button",
      restBg: "#FAFAFA",
      restBorder: "#F35815",
      restColor: "#414141",
      hoverBg: "#FFF3ED",
      hoverBorder: "#F35815",
      hoverColor: "#000000",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ps-btn-outline { background: transparent; color: #414141; border: 2px solid #F35815; border-radius: 0; transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.ps-btn-outline:hover { background: #FFF3ED; color: #000000; }"
    }
  ]
};
