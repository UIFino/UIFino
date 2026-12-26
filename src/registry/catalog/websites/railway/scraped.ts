import type { CatalogScrapedData } from "@/core/design-md";

export const railwayScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-28",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://railway.com/",
      desktopImg: "/catalog/railway/pages/home-desktop.webp",
      mobileImg: "/catalog/railway/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暮夜紫黑通栏顶栏",
          nameEn: "Twilight Obsidian Top Navbar",
          layoutZh: "左圆标中下拉右操作",
          layoutEn: "3-Zone Cloud Header",
          noteZh: "高度 68px，左侧 Railway 圆形列车标，中部 5 项精简下拉菜单，右侧提供纯文字 Sign in 与 Book a demo 入口。",
          noteEn: "68px height pairing the Railway roundel left, 5 dropdown links center, and clean Sign in / Book a demo controls right.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 4.12
            },
            mobile: {
              topPct: 0,
              heightPct: 13.06
            }
          }
        },
        {
          index: "02",
          nameZh: "星空云层首屏与架构控制台",
          nameEn: "Starry Sky Hero & Project Canvas",
          layoutZh: "居中衬线 + 下沉控制台",
          layoutEn: "Illustrated Hero + App",
          noteZh: "手绘星空云海插画衬托居中 54px IBM Plex Serif 标题与 #553F83 暮紫 Deploy 按钮，下方嵌入深黑 New Project 控制台。",
          noteEn: "Hand-illustrated starry night backdrop framing a 54px IBM Plex Serif headline, #553F83 Deploy button, and embedded dark dashboard.",
          bounds: {
            desktop: {
              topPct: 4.12,
              heightPct: 9.84
            },
            mobile: {
              topPct: 13.06,
              heightPct: 4.91
            }
          }
        },
        {
          index: "03",
          nameZh: "左侧铁轨叙事轴：构建、组网与扩缩",
          nameEn: "Vertical Rail Track: Build, Network & Scale",
          layoutZh: "左铁轨轴 + 全宽画布",
          layoutEn: "Rail Spine + Canvas",
          noteZh: "以贯穿左侧的铁轨细线与列车图标串联 Build and deploy、Instant networking 与 Grow big 三段深蓝/墨绿氛围卡片。",
          noteEn: "Signature vertical rail spine with an illustrated train connecting Build, Networking, and Auto-Scaling sections across moody tinted dark cards.",
          bounds: {
            desktop: {
              topPct: 13.96,
              heightPct: 22.59
            },
            mobile: {
              topPct: 17.97,
              heightPct: 21.99
            }
          }
        },
        {
          index: "04",
          nameZh: "代理可读日志监控与迭代闭环",
          nameEn: "Agent-Readable Observability & Loops",
          layoutZh: "左铁轨轴 + 指标曲线",
          layoutEn: "Rail Spine + Telemetry",
          noteZh: "墨青暗底（#1F2B2E）内嵌 CPU / Memory / Hit-Error 实时监控面板，随后切入从创意到生产的完整部署闭环。",
          noteEn: "Deep slate-teal (#1F2B2E) panel showcasing live CPU/Memory/Error telemetry charts and continuous deploy-verify loops.",
          bounds: {
            desktop: {
              topPct: 36.55,
              heightPct: 20.59
            },
            mobile: {
              topPct: 39.96,
              heightPct: 15.39
            }
          }
        },
        {
          index: "05",
          nameZh: "标杆客户墙与月均 2.5 亿部署规模",
          nameEn: "Enterprise Logos & 250M+ Monthly Deploys",
          layoutZh: "客户背书 + 全球节点图",
          layoutEn: "Proof + Scale Stats",
          noteZh: "集中呈现头部工程团队案例与全球 250.8M+ 月度部署遥测数字，强化高可用云基础设施背书。",
          noteEn: "Customer testimonials and live global scale telemetry highlighting 250.8M+ monthly deployments.",
          bounds: {
            desktop: {
              topPct: 57.14,
              heightPct: 22.85
            },
            mobile: {
              topPct: 55.35,
              heightPct: 24.66
            }
          }
        },
        {
          index: "06",
          nameZh: "双推广卡、六列目录与状态页脚",
          nameEn: "Promo Strip, 6-Column Sitemap & Status",
          layoutZh: "2 推广卡 + 6 列目录",
          layoutEn: "2 Promos + 6 Cols",
          noteZh: "顶部并列品牌短片与移动客户端两枚细框横卡，下方六列目录配 HIPAA/SOC2 徽章与居中系统状态胶囊。",
          noteEn: "Two hairline promo cards (Film & Mobile App) above 6 sitemap columns, compliance badges, and a centered operational status pill.",
          bounds: {
            desktop: {
              topPct: 79.99,
              heightPct: 20.01
            },
            mobile: {
              topPct: 80.01,
              heightPct: 19.99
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
      url: "https://railway.com/pricing",
      desktopImg: "/catalog/railway/pages/pricing-desktop.webp",
      mobileImg: "/catalog/railway/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏",
          nameEn: "Top Navbar",
          layoutZh: "左圆标中下拉右操作",
          layoutEn: "3-Zone Header",
          noteZh: "高度 68px，延续首页暮夜紫黑导航栏与清晰下拉结构。",
          noteEn: "Consistent 68px twilight obsidian header shared with the main landing route.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.72
            },
            mobile: {
              topPct: 0,
              heightPct: 13.06
            }
          }
        },
        {
          index: "02",
          nameZh: "按秒计费折线图与套餐卡片组",
          nameEn: "Per-Second Usage Chart & Plan Tiers",
          layoutZh: "左标题右阶梯图 + 套餐",
          layoutEn: "Split Chart + Tiers",
          noteZh: "左侧 IBM Plex Serif 大标题阐释按秒计费，右侧紫线阶梯图直观展示活跃 CPU/内存计费，下方衔接 Free/Hobby/Pro 卡片。",
          noteEn: "IBM Plex Serif billing manifesto beside a violet step-line usage graph, leading into Free, Hobby, and Pro plan cards.",
          bounds: {
            desktop: {
              topPct: 2.72,
              heightPct: 21.05
            },
            mobile: {
              topPct: 13.06,
              heightPct: 23.35
            }
          }
        },
        {
          index: "03",
          nameZh: "全量云能力细线对照矩阵",
          nameEn: "Full Platform Capability Matrix",
          layoutZh: "多列暗黑细线对比表",
          layoutEn: "Multi-Col Feature Grid",
          noteZh: "按计算资源、构建并发、网络带宽、团队协作与安全合规逐项列出四档限额。",
          noteEn: "Detailed comparison table spanning compute limits, build concurrency, networking, team seats, and security compliance.",
          bounds: {
            desktop: {
              topPct: 23.77,
              heightPct: 56.23
            },
            mobile: {
              topPct: 36.41,
              heightPct: 43.59
            }
          }
        },
        {
          index: "04",
          nameZh: "进阶增配、常见问题与六列页脚",
          nameEn: "Growth Add-ons, FAQ & 6-Column Footer",
          layoutZh: "卡片 + 问答 + 页脚",
          layoutEn: "Add-ons + FAQ + Footer",
          noteZh: "汇总企业级扩展选项与折叠计费问答，收口至全站统一六列目录页脚。",
          noteEn: "Enterprise scaling options and billing FAQ flowing cleanly into the standard 6-column directory footer.",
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
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://railway.com/changelog",
      desktopImg: "/catalog/railway/pages/changelog-desktop.webp",
      mobileImg: "/catalog/railway/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏",
          nameEn: "Top Navbar",
          layoutZh: "左圆标中下拉右操作",
          layoutEn: "3-Zone Header",
          noteZh: "高度 68px，保持与主站一致的暮夜紫黑导航视觉。",
          noteEn: "68px twilight obsidian header keeping consistent global navigation across editorial routes.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.72
            },
            mobile: {
              topPct: 0,
              heightPct: 13.06
            }
          }
        },
        {
          index: "02",
          nameZh: "自 2021 年每周更新双列卡片流",
          nameEn: "Weekly Updates 2-Column Card Stream",
          layoutZh: "频道头 + 2 列图文卡",
          layoutEn: "Header + 2-Col Cards",
          noteZh: "每周一期产品演进按双列细框卡片规整排布，集中呈现 Cloud Agents、Postgres 高可用与 CLI 升级。",
          noteEn: "Two-column bordered card grid chronicling weekly product launches across Cloud Agents, HA databases, and CLI.",
          bounds: {
            desktop: {
              topPct: 2.72,
              heightPct: 77.28
            },
            mobile: {
              topPct: 13.06,
              heightPct: 66.94
            }
          }
        },
        {
          index: "03",
          nameZh: "六列目录与状态页脚",
          nameEn: "6-Column Directory Footer",
          layoutZh: "2 推广卡 + 6 列目录",
          layoutEn: "Promos + 6-Col Footer",
          noteZh: "延续官网标准双推广条、六列站点地图与合规徽章。",
          noteEn: "Standard Railway footer with promo strip, 6 columns, and compliance seals.",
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
      titleZh: "平台特性",
      titleEn: "Platform Features",
      path: "/features",
      url: "https://railway.com/features",
      desktopImg: "/catalog/railway/pages/docs-desktop.jpg",
      mobileImg: "/catalog/railway/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏顶栏",
          nameEn: "Top Navbar",
          layoutZh: "左圆标中下拉右操作",
          layoutEn: "3-Zone Header",
          noteZh: "高度 68px，深邃暮夜顶栏提供直达各产品线的导航入口。",
          noteEn: "68px global navigation bar anchoring the platform capabilities directory.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 2.72
            },
            mobile: {
              topPct: 0,
              heightPct: 3.39
            }
          }
        },
        {
          index: "02",
          nameZh: "平台能力总览与分域特性矩阵",
          nameEn: "Platform Overview & Feature Matrix",
          layoutZh: "首屏头 + 分域特性格",
          layoutEn: "Hero + Grouped Grid",
          noteZh: "按 Build、Deploy、Network、Scale、Monitor 与 Evolve 分域拆解平台全栈能力，统一细线暗卡结构。",
          noteEn: "Structured dark hairline grids indexing Railway capabilities across Build, Deploy, Network, Scale, Monitor, and Evolve.",
          bounds: {
            desktop: {
              topPct: 2.72,
              heightPct: 77.28
            },
            mobile: {
              topPct: 3.39,
              heightPct: 77.11
            }
          }
        },
        {
          index: "03",
          nameZh: "企业背书、收尾行动与六列页脚",
          nameEn: "Enterprise Trust, CTA & 6-Column Footer",
          layoutZh: "客户墙 + 转化 + 页脚",
          layoutEn: "Logos + CTA + Footer",
          noteZh: "汇聚企业客户徽标与部署转化横幅，最终落于六列站点地图页脚。",
          noteEn: "Enterprise social proof and deployment CTA transitioning into the standard 6-column footer.",
          bounds: {
            desktop: {
              topPct: 80,
              heightPct: 20
            },
            mobile: {
              topPct: 80.5,
              heightPct: 19.5
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "railway-sec-01",
      index: "01",
      nameZh: "暮夜紫黑通栏顶栏",
      nameEn: "Twilight Obsidian Top Header",
      selector: "<header>",
      bbox: "1440 × 68px (y: 0px)",
      img: "/catalog/railway/sections/01-header.jpg",
      noteZh: "实测高度 88px，深紫黑 #13111C 底板无杂乱边框，白色 Railway 圆标配极简下拉导航与双文字入口。",
      noteEn: "Measured 88px #13111C header featuring the white Railway roundel, 5 clean nav triggers, and minimal text actions."
    },
    {
      id: "railway-sec-02",
      index: "02",
      nameZh: "星空云海首屏与暮紫双钮",
      nameEn: "Starry Sky Hero & Violet CTAs",
      selector: "<section>",
      bbox: "1440 × 836px (y: 88px)",
      img: "/catalog/railway/sections/02-hero.jpg",
      noteZh: "54px IBM Plex Serif 居中衬线主标题凌驾手绘夜空云海之上，搭配 58px 高 #553F83 暮紫主钮与黑透次钮。",
      noteEn: "54px IBM Plex Serif centered headline over an illustrated night sky, paired with 58px-tall #553F83 and translucent dark CTAs."
    },
    {
      id: "railway-sec-03",
      index: "03",
      nameZh: "铁轨叙事轴与服务拓扑画布",
      nameEn: "Rail Spine & Architecture Canvas",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1650px)",
      img: "/catalog/railway/sections/03-section.jpg",
      noteZh: "标志性左侧竖直铁轨与俯视列车插图贯穿章节，右侧以 #1B2132 靛蓝暗底承托点阵架构画布。",
      noteEn: "Signature left vertical rail timeline with a top-down train sprite flanking a #1B2132 tinted card and dot-grid architecture canvas."
    },
    {
      id: "railway-sec-04",
      index: "04",
      nameZh: "代理可读监控遥测模块",
      nameEn: "Agent-Readable Observability Panel",
      selector: "<section>",
      bbox: "1440 × 820px (y: 5235px)",
      img: "/catalog/railway/sections/04-section.jpg",
      noteZh: "墨青暗底（#1F2B2E）内嵌三列实时指标折线卡（CPU / Memory / Error），以细线刻度保持高工程密度。",
      noteEn: "Slate-teal (#1F2B2E) section housing a 3-column observability dashboard for CPU, Memory, and error-rate sparklines."
    },
    {
      id: "railway-sec-05",
      index: "05",
      nameZh: "按秒计费折线与紫色主推卡",
      nameEn: "Per-Second Usage Graph & Plan Tier",
      selector: "<section>",
      bbox: "1440 × 830px (/pricing y: 110px)",
      img: "/catalog/railway/sections/05-pricing-tiers.jpg",
      noteZh: "左衬线说明配右紫色阶梯计费曲线，下方宽幅暗卡以高饱和电光紫主按钮引导即刻创建项目。",
      noteEn: "Editorial serif billing pitch paired with a purple step-chart and high-contrast violet Deploy a new project button."
    },
    {
      id: "railway-sec-06",
      index: "06",
      nameZh: "双推广横卡与六列目录页脚",
      nameEn: "Dual Promo Strip & 6-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 652px (y: 12128px)",
      img: "/catalog/railway/sections/06-footer.webp",
      noteZh: "上方两枚圆角细框推广卡引导品牌影片与 App，下方六列站点地图配 HIPAA/SOC2 徽章与居中状态胶囊。",
      noteEn: "Dual hairline promo cards over a 6-column directory, HIPAA/SOC2 badges, and centered operational status capsule."
    }
  ],
  measuredColors: [
    {
      roleZh: "暮夜紫黑主画布",
      roleEn: "Twilight Obsidian Canvas",
      cssVar: "--brand-canvas",
      hex: "#13111C",
      share: "55.4%"
    },
    {
      roleZh: "构建区深靛暗面",
      roleEn: "Build Indigo Surface",
      cssVar: "--brand-indigo",
      hex: "#1B2132",
      share: "8.4%"
    },
    {
      roleZh: "监控区深墨青暗面",
      roleEn: "Monitor Teal Surface",
      cssVar: "--brand-teal",
      hex: "#1F2B2E",
      share: "8.4%"
    },
    {
      roleZh: "扩缩区深梅紫暗面",
      roleEn: "Scale Plum Surface",
      cssVar: "--brand-plum",
      hex: "#251823",
      share: "8.1%"
    },
    {
      roleZh: "内嵌控制台深黑底",
      roleEn: "Console Deep Black",
      cssVar: "--brand-deep",
      hex: "#0D0C14",
      share: "5.7%"
    },
    {
      roleZh: "主行动钮暮光紫",
      roleEn: "Primary Dusk Violet",
      cssVar: "--brand-accent",
      hex: "#553F83",
      share: "2.4%"
    },
    {
      roleZh: "主标题纯白墨色",
      roleEn: "Primary White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "6.8%"
    },
    {
      roleZh: "说明文字灰紫中性色",
      roleEn: "Muted Slate-Violet Ink",
      cssVar: "--brand-muted",
      hex: "#878593",
      share: "4.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "IBM Plex Serif",
      freeAlternative: "Newsreader",
      size: "54px",
      weight: "500",
      lineHeight: "60.48px (1.12)",
      tracking: "-1.96px (-0.036em)",
      cssSnippet: "font-family: \"IBM Plex Serif\", \"Newsreader\", Georgia, serif; font-size: 54px; font-weight: 500; line-height: 1.12; letter-spacing: -0.036em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "IBM Plex Serif",
      freeAlternative: "Newsreader",
      size: "36px",
      weight: "400",
      lineHeight: "48px (1.33)",
      tracking: "-0.72px (-0.02em)",
      cssSnippet: "font-family: \"IBM Plex Serif\", \"Newsreader\", Georgia, serif; font-size: 36px; font-weight: 400; line-height: 1.33; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #DCDCE0;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.54; color: #BF93EC;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏暮光紫主按钮（Deploy →）",
      targetEn: "Primary Dusk-Violet CTA",
      radius: "8px",
      border: "1px solid rgba(255,255,255,0.15)",
      shadow: "none",
      extra: "height: 58px · padding: 12px 24px · bg: #553F83",
      cssSnippet: "height: 58px; padding: 12px 24px; border-radius: 8px; background: #553F83; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.15);"
    },
    {
      targetZh: "首屏暗透描边次按钮（Agents）",
      targetEn: "Translucent Dark Secondary CTA",
      radius: "8px",
      border: "1px solid rgba(255,255,255,0.25)",
      shadow: "none",
      extra: "height: 58px · padding: 12px 24px · bg: rgba(0,0,0,0.35)",
      cssSnippet: "height: 58px; padding: 12px 24px; border-radius: 8px; background: rgba(0,0,0,0.35); color: #FFFFFF; border: 1px solid rgba(255,255,255,0.25);"
    },
    {
      targetZh: "暮夜紫黑通栏顶栏",
      targetEn: "Twilight Top Header Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 88px · container: 1280px",
      cssSnippet: "height: 88px; background: rgba(19,17,28,0.86); backdrop-filter: blur(12px);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暮光紫主按钮（Deploy →）",
      targetEn: "Dusk-Violet Primary CTA",
      restBg: "#553F83",
      restBorder: "#6C569A",
      restColor: "#FFFFFF",
      hoverBg: "#644C98",
      hoverBorder: "#836BB6",
      hoverColor: "#FFFFFF",
      transition: "filter 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".railway-btn-primary { background: #553F83; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.15); transition: filter 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.railway-btn-primary:hover { filter: brightness(1.1); }"
    },
    {
      targetZh: "顶栏透明文字入口（Sign in / Book a demo）",
      targetEn: "Header Ghost Action Button",
      restBg: "#13111C",
      restBorder: "#33323E",
      restColor: "#F7F7F8",
      hoverBg: "#211E2D",
      hoverBorder: "#454354",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".railway-nav-btn { background: transparent; color: #F7F7F8; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.railway-nav-btn:hover { background: rgba(255,255,255,0.05); }"
    },
    {
      targetZh: "导航与次级链接文字（Agents / Product）",
      targetEn: "Secondary Navigation Link",
      restBg: "#13111C",
      restBorder: "#33323E",
      restColor: "#CFCED6",
      hoverBg: "#1C1A29",
      hoverBorder: "#454354",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".railway-link { color: rgba(255,255,255,0.8); transition: color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.railway-link:hover { color: #FFFFFF; }"
    }
  ]
};
