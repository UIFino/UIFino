import type { CatalogScrapedData } from "@/core/design-md";

export const checklyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.checklyhq.com/",
      desktopImg: "/catalog/checkly/pages/home-desktop.jpg",
      mobileImg: "/catalog/checkly/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "78px 深海午夜蓝工程顶栏",
          nameEn: "78px Midnight Navy Engineering Navbar",
          layoutZh: "78px 深蓝底顶栏 + 8px 反白主行动键",
          layoutEn: "78px Navy Header + 8px Crisp White CTA",
          noteZh: "实测高 78px，#041734 深海蓝底板上左置蓝尾亮标的 Checkly 字标，右侧以纯白 #FFFFFF 配深蓝字的 8px Start for free 按钮形成高反差焦点。",
          noteEn: "78px #041734 midnight-navy navbar pairing the blue-accented Checkly wordmark with a high-contrast #FFFFFF 8px Start for free CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1
            },
            mobile: {
              topPct: 0,
              heightPct: 1
            }
          }
        },
        {
          index: "02",
          nameZh: "电光蓝关键动词首屏与智能体终端演示",
          nameEn: "Electric-Blue Keyword Hero & Agent Terminal Mockup",
          layoutZh: "左 48px 紧字距主标 + CLI 命令框 + 右暗黑终端对话卡",
          layoutEn: "Left 48px Tight Hero + CLI Box + Right Agent Terminal",
          noteZh: "深蓝底板上以 #1976FF 电光蓝点亮 active 关键词，搭配白底/蓝框双按钮与可一键复制的 npx checkly init 终端条，右侧直观展示 Claude Code 一句部署全球四区 Playwright 拨测脚本。",
          noteEn: "Highlights active in #1976FF electric blue beside a copyable npx checkly init box and a dark terminal window deploying Playwright checks across four regions.",
          bounds: {
            desktop: {
              topPct: 1,
              heightPct: 13.05
            },
            mobile: {
              topPct: 1,
              heightPct: 14
            }
          }
        },
        {
          index: "03",
          nameZh: "环境状态徽章条与代码即监控重塑段",
          nameEn: "Environment Status Badges & Monitoring-as-Code Band",
          layoutZh: "test/staging/prod 状态条 + 全球拨测矩阵",
          layoutEn: "Environment Pill Bar + Global Probe Matrix",
          noteZh: "底部紧接 test / staging / prod 连续可用绿点状态带，引出用 Playwright 代码统一测试与合成监控的核心理念。",
          noteEn: "Bridges from the test/staging/prod Available status bar into unified Playwright synthetic monitoring and alerting.",
          bounds: {
            desktop: {
              topPct: 14.05,
              heightPct: 21.78
            },
            mobile: {
              topPct: 15,
              heightPct: 21
            }
          }
        },
        {
          index: "04",
          nameZh: "开发速率同步与客户工程实证段",
          nameEn: "Deployment Velocity Sync & Engineering Proof",
          layoutZh: "CI/CD 集成演示 + 多列客户案例卡片",
          layoutEn: "CI/CD Workflow Demos + Customer Case Grid",
          noteZh: "展示每次 Git 提交自动触发全球拨测、即时报错录屏与研发团队口碑证言。",
          noteEn: "Showcases Git-triggered check deployments, trace replays, and real engineering testimonials.",
          bounds: {
            desktop: {
              topPct: 35.83,
              heightPct: 28.4
            },
            mobile: {
              topPct: 36,
              heightPct: 28
            }
          }
        },
        {
          index: "05",
          nameZh: "全链路可靠性工具箱与深蓝页脚",
          nameEn: "Full Reliability Toolkit & Midnight Footer",
          layoutZh: "特性矩阵 + 底部转化带 + 多栏深蓝页脚",
          layoutEn: "Feature Matrix + Closing CTA + Navy Footer",
          noteZh: "完整覆盖 API 拨测、浏览器端到端监控、心跳告警与状态页，收束至标准深蓝开发者页脚。",
          noteEn: "Covers API checks, browser checks, heartbeats, and status pages ending in the midnight-navy footer.",
          bounds: {
            desktop: {
              topPct: 64.23,
              heightPct: 35.77
            },
            mobile: {
              topPct: 64,
              heightPct: 36
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.checklyhq.com/pricing/",
      desktopImg: "/catalog/checkly/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/checkly/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "品牌标识 + 主导航链接 + 核心行动按钮",
          layoutEn: "Brand Mark + Primary Links + Action CTA",
          noteZh: "固定于页面顶部的导航条（约 76px），承接核心文档、定价与登录注册入口。",
          noteEn: "Top navigation bar (~76px) anchoring brand mark, navigation links, and primary sign-up CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.97
            },
            mobile: {
              topPct: 0,
              heightPct: 0.87
            }
          }
        },
        {
          index: "02",
          nameZh: "按拨测次数透明定价卡",
          nameEn: "Check-Run Pricing Tier Cards",
          layoutZh: "78px 顶栏 + 四档深蓝卡片",
          layoutEn: "78px Header + 4 Navy Tier Cards",
          noteZh: "清晰列出 Hobby、Starter、Team 与 Enterprise 档位的 API/浏览器拨测运行配额与告警渠道。",
          noteEn: "Contrasts Hobby, Starter, Team, and Enterprise check-run quotas and alerting integrations.",
          bounds: {
            desktop: {
              topPct: 0.97,
              heightPct: 37.03
            },
            mobile: {
              topPct: 0.87,
              heightPct: 39.13
            }
          }
        },
        {
          index: "03",
          nameZh: "全量监控规格对比表与页脚",
          nameEn: "Full Capability Comparison Matrix & Footer",
          layoutZh: "对比矩阵 + 常见问答 + 页脚",
          layoutEn: "Comparison Table + FAQ + Footer",
          noteZh: "详细列出私有拨测节点、OpenTelemetry 集成、Terraform Provider 与合规 SLA。",
          noteEn: "Details private locations, OpenTelemetry traces, Terraform provider support, and enterprise SLAs.",
          bounds: {
            desktop: {
              topPct: 38,
              heightPct: 62
            },
            mobile: {
              topPct: 40,
              heightPct: 60
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "checkly-sec-01",
      index: "01",
      nameZh: "深海蓝电光动词首屏与 CLI / 智能体终端",
      nameEn: "Midnight-Navy Hero, CLI Strip & Agent Terminal",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/checkly/sections/hero.jpg",
      noteZh: "#041734 深海午夜蓝画布上以 #1976FF 电光蓝强调 active，左配 8px 反白主按钮与 npx checkly init 命令盒，右置暗黑终端窗口。",
      noteEn: "#041734 midnight-navy hero spotlighting active in #1976FF with an 8px white CTA, npx checkly init box, and dark agent terminal."
    },
    {
      id: "checkly-sec-02",
      index: "02",
      nameZh: "代码驱动合成监控能力模块",
      nameEn: "Monitoring-as-Code Capability Section",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/checkly/sections/features.jpg",
      noteZh: "以 #0F2340 海洋暗蓝卡片与全球绿点状态地图直观展现多区域 Playwright 合成监控。",
      noteEn: "Uses #0F2340 deep-ocean cards and global green status nodes to showcase multi-region Playwright monitoring."
    },
    {
      id: "checkly-sec-03",
      index: "03",
      nameZh: "工程团队可靠性实践与集成生态",
      nameEn: "Engineering Reliability Proof & Integrations",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/checkly/sections/showcase.jpg",
      noteZh: "结合 CI/CD 流水线卡片、告警路由与真实研发团队数据展示故障前置拦截价值。",
      noteEn: "Demonstrates pre-production failure detection with CI/CD pipelines, alert routing, and engineering proof."
    },
    {
      id: "checkly-sec-04",
      index: "04",
      nameZh: "深海蓝开发者导航页脚",
      nameEn: "Midnight-Navy Developer Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/checkly/sections/footer.jpg",
      noteZh: "收束文档、CLI 工具、Playwright 教程、状态页与企业合规链接。",
      noteEn: "Anchors documentation, CLI guides, Playwright tutorials, status pages, and security links."
    }
  ],
  measuredColors: [
    {
      roleZh: "深海午夜蓝主画布",
      roleEn: "Midnight Navy Canvas",
      cssVar: "--brand-canvas",
      hex: "#041734",
      share: "56.0%"
    },
    {
      roleZh: "深海蓝灰抬升面板",
      roleEn: "Deep Ocean Card Surface",
      cssVar: "--brand-surface",
      hex: "#0F2340",
      share: "16.8%"
    },
    {
      roleZh: "暗夜蓝次级区块底",
      roleEn: "Abyssal Navy Block",
      cssVar: "--brand-elevated",
      hex: "#0A1929",
      share: "10.4%"
    },
    {
      roleZh: "纯白高反差主标与按钮",
      roleEn: "Crisp White Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "6.2%"
    },
    {
      roleZh: "电光蓝品牌强调色",
      roleEn: "Electric Blue Accent",
      cssVar: "--brand-accent",
      hex: "#1976FF",
      share: "4.5%"
    },
    {
      roleZh: "在线可用翠绿状态色",
      roleEn: "Available Status Emerald",
      cssVar: "--brand-emerald",
      hex: "#22C55E",
      share: "2.1%"
    },
    {
      roleZh: "冷冰灰辅助正文墨",
      roleEn: "Cool Slate Muted Ink",
      cssVar: "--brand-muted",
      hex: "#A7BABE",
      share: "2.4%"
    },
    {
      roleZh: "钢海蓝 1px 结构描边",
      roleEn: "Steel Navy Hairline Border",
      cssVar: "--brand-border",
      hex: "#1E3A5F",
      share: "1.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "500",
      lineHeight: "54px (1.13)",
      tracking: "-0.04em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.13; letter-spacing: -1.92px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "36px",
      weight: "500",
      lineHeight: "44px (1.22)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.22; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #A7BABE;"
    },
    {
      level: "CLI & Environment Tags",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 400; color: #E2E8F0;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "8px 反白高对比主行动键（Start for free）",
      targetEn: "8px Crisp White Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "background: #FFFFFF · color: #041734 · font-size: 16px",
      cssSnippet: "padding: 10px 20px; border-radius: 8px; background: #FFFFFF; color: #041734; font-weight: 500;"
    },
    {
      targetZh: "8px 细白描边次级按钮（Book a demo）",
      targetEn: "8px White-Bordered Secondary CTA",
      radius: "8px",
      border: "1px solid rgba(255,255,255,0.45)",
      shadow: "none",
      extra: "background: transparent · color: #FFFFFF",
      cssSnippet: "padding: 10px 20px; border-radius: 8px; background: transparent; border: 1px solid rgba(255,255,255,0.45); color: #FFFFFF;"
    },
    {
      targetZh: "暗黑 CLI 复制盒与 78px 顶栏",
      targetEn: "CLI Copy Box & 78px Navy Header",
      radius: "8px",
      border: "1px solid #1E3A5F",
      shadow: "none",
      extra: "background: #061220 · monospace command with copy icon",
      cssSnippet: "background: #061220; border: 1px solid #1E3A5F; border-radius: 8px; padding: 10px 14px; font-family: \"JetBrains Mono\", monospace;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "反白 8px 主行动按钮",
      targetEn: "8px White Primary CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#041734",
      hoverBg: "#E2E8F0",
      hoverBorder: "transparent",
      hoverColor: "#041734",
      transition: "160ms ease",
      cssSnippet: ".ck-btn-primary { background: #FFFFFF; color: #041734; border-radius: 8px; transition: background-color 160ms ease; }\n.ck-btn-primary:hover { background: #E2E8F0; }"
    },
    {
      targetZh: "白描边次级按钮（Book a demo）",
      targetEn: "White-Outlined Secondary CTA",
      restBg: "transparent",
      restBorder: "rgba(255,255,255,0.45)",
      restColor: "#FFFFFF",
      hoverBg: "rgba(255,255,255,0.08)",
      hoverBorder: "#FFFFFF",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".ck-btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.45); color: #FFFFFF; border-radius: 8px; transition: all 160ms ease; }\n.ck-btn-outline:hover { background: rgba(255,255,255,0.08); border-color: #FFFFFF; }"
    }
  ]
};
