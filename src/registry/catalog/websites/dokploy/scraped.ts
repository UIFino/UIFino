import type { CatalogScrapedData } from "@/core/design-md";

export const dokployScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://dokploy.com/",
      desktopImg: "/catalog/dokploy/pages/home-desktop.jpg",
      mobileImg: "/catalog/dokploy/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "毛玻璃纯黑吸顶顶栏",
          nameEn: "Frosted Obsidian Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高 57px，配 #1F1F1F 细底边、极简白色鲸鱼标与 #FAFAFA 反白 6px 圆角注册按钮。",
          noteEn: "57px frosted black header ruled by #1F1F1F, white whale mark, and crisp #FAFAFA Sign Up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.42 },
            mobile: { topPct: 0, heightPct: 0.35 }
          }
        },
        {
          index: "02",
          nameZh: "极简暗黑部署控制台首屏",
          nameEn: "Dark PaaS Hero Console",
          layoutZh: "居中暗首屏",
          layoutEn: "Centered Hero",
          noteZh: "64px 细重紧字距 Inter 标题置于纯黑 #000000 画布，下方嵌入高还原容器控制台截图。",
          noteEn: "64px light-tracked Inter headline on pure #000000 framing a crisp multi-server PaaS dashboard.",
          bounds: {
            desktop: { topPct: 0.42, heightPct: 10.43 },
            mobile: { topPct: 0.35, heightPct: 6.0 }
          }
        },
        {
          index: "03",
          nameZh: "开源伙伴徽标与推送部署",
          nameEn: "Logos & Push-to-Deploy",
          layoutZh: "暗灰细线流",
          layoutEn: "Hairline Flow",
          noteZh: "纯白单色徽标带紧接 git push 到生产运行的 #0A0A0A 线框步骤卡片。",
          noteEn: "Monochrome logo strip flowing into dark hairline push-to-deploy workflow diagrams.",
          bounds: {
            desktop: { topPct: 10.85, heightPct: 13.01 },
            mobile: { topPct: 6.35, heightPct: 13.06 }
          }
        },
        {
          index: "04",
          nameZh: "AI 代理沙箱与代码化运维",
          nameEn: "Agent Sandbox & IaC",
          layoutZh: "深底分栏屏",
          layoutEn: "Dark Feature Grid",
          noteZh: "以极克制的暗灰阶梯呈现代理自动发布、临时沙箱隔离与一键 CLI 安装。",
          noteEn: "Restrained dark-gray cards detailing agent releases, ephemeral sandboxes, and Dokploy-as-code.",
          bounds: {
            desktop: { topPct: 23.86, heightPct: 12.64 },
            mobile: { topPct: 19.41, heightPct: 14.09 }
          }
        },
        {
          index: "05",
          nameZh: "700+ 开源应用一键模板墙",
          nameEn: "700+ App Template Wall",
          layoutZh: "网格模板墙",
          layoutEn: "Template Matrix",
          noteZh: "清晰陈列开源生态模板图标矩阵与常见问题手风琴模块。",
          noteEn: "Crisp dark template grid for one-click open-source apps above a hairline FAQ accordion.",
          bounds: {
            desktop: { topPct: 36.5, heightPct: 48.5 },
            mobile: { topPct: 33.5, heightPct: 52.5 }
          }
        },
        {
          index: "06",
          nameZh: "巨幅暗纹字标纯黑页脚",
          nameEn: "Oversized Wordmark Footer",
          layoutZh: "水印暗底栏",
          layoutEn: "Wordmark Footer",
          noteZh: "深黑多栏站点导航配合低对比巨型 Dokploy 暗纹字标压场收尾。",
          noteEn: "Minimal #000000 directory anchored by a subtle oversized Dokploy watermark.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 86.0, heightPct: 14.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://dokploy.com/pricing",
      desktopImg: "/catalog/dokploy/pages/pricing-desktop.webp",
      mobileImg: "/catalog/dokploy/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "毛玻璃纯黑吸顶顶栏",
          nameEn: "Frosted Obsidian Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "57px 暗色磨砂顶部导航栏。",
          noteEn: "Consistent 57px obsidian header shared across pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.47 },
            mobile: { topPct: 0, heightPct: 1.26 }
          }
        },
        {
          index: "02",
          nameZh: "云托管档位卡片与问答",
          nameEn: "Cloud Tier Cards & FAQ",
          layoutZh: "四列暗卡片",
          layoutEn: "4-Col Pricing",
          noteZh: "清晰呈现 $19.99–$159.99 云端托管档位、开源自建说明与计费常见问题。",
          noteEn: "Minimal #0A0A0A hairline cards comparing cloud tiers plus billing FAQs.",
          bounds: {
            desktop: { topPct: 2.47, heightPct: 79.53 },
            mobile: { topPct: 1.26, heightPct: 81.74 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑多栏站点目录页脚",
          nameEn: "Obsidian Sitemap Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Dark Footer",
          noteZh: "延续极简暗黑风格的多列链接收尾。",
          noteEn: "Cohesive dark sitemap footer closing the pricing view.",
          bounds: {
            desktop: { topPct: 82.0, heightPct: 18.0 },
            mobile: { topPct: 83.0, heightPct: 17.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dokploy-sec-01",
      index: "01",
      nameZh: "纯黑磨砂吸顶导航栏",
      nameEn: "Frosted Obsidian Header",
      selector: "<header>",
      bbox: "1440 × 57px (y: 0px)",
      img: "/catalog/dokploy/sections/01-header.webp",
      noteZh: "57px 极简毛玻璃顶栏配 1px #1F1F1F 细线底边与亮白 Sign Up 按钮。",
      noteEn: "57px blurred black bar with 1px #1F1F1F rule and crisp white Sign Up action."
    },
    {
      id: "dokploy-sec-02",
      index: "02",
      nameZh: "容器与数据库部署首屏",
      nameEn: "PaaS Deployment Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 57px)",
      img: "/catalog/dokploy/sections/02-section.webp",
      noteZh: "纯黑画布承载 64px 细重紧字距标题与一键部署控制台截图。",
      noteEn: "Pure-black hero pairing 64px tight Inter typography with a real PaaS control panel."
    },
    {
      id: "dokploy-sec-03",
      index: "03",
      nameZh: "极简反白生态标识条",
      nameEn: "Monochrome Logo Strip",
      selector: "<section>",
      bbox: "1440 × 210px (y: 1479px)",
      img: "/catalog/dokploy/sections/03-section.webp",
      noteZh: "低眩光单色呈现 GitHub、Docker 等基础设施生态标志。",
      noteEn: "Subdued monochrome partner strip sitting cleanly between hairline dividers."
    },
    {
      id: "dokploy-sec-04",
      index: "04",
      nameZh: "代码推送即上线工作流",
      nameEn: "Push-to-Deploy Flow",
      selector: "<section>",
      bbox: "1440 × 826px (y: 1689px)",
      img: "/catalog/dokploy/sections/04-section.webp",
      noteZh: "以极简暗灰卡片解构代码推送、构建与零停机切换流程。",
      noteEn: "Dark #0A0A0A hairline cards illustrating push, build, and zero-downtime routing."
    },
    {
      id: "dokploy-sec-05",
      index: "05",
      nameZh: "AI 代理直发生产舞台",
      nameEn: "Agent Production Shipping",
      selector: "<section>",
      bbox: "1440 × 737px (y: 2515px)",
      img: "/catalog/dokploy/sections/05-section.webp",
      noteZh: "突出 AI 编码代理安全部署与可观测日志回溯。",
      noteEn: "Clean dark UI highlighting agent-driven deployments and log inspection."
    },
    {
      id: "dokploy-sec-06",
      index: "06",
      nameZh: "不可信代码隔离沙箱",
      nameEn: "Ephemeral Sandbox Stage",
      selector: "<section>",
      bbox: "1440 × 752px (y: 3252px)",
      img: "/catalog/dokploy/sections/06-section.webp",
      noteZh: "展现一键拉起、即用即毁的安全容器隔离环境。",
      noteEn: "Crisp dark demonstration of throwaway isolated sandbox containers."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑主画布与页脚底",
      roleEn: "Pure Black Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "54.6%"
    },
    {
      roleZh: "深炭黑面板与卡片层",
      roleEn: "Obsidian Card Surface",
      cssVar: "--brand-surface",
      hex: "#0A0A0A",
      share: "29.6%"
    },
    {
      roleZh: "微亮暗灰内衬底层色",
      roleEn: "Deep Matte Layer",
      cssVar: "--brand-matte",
      hex: "#050505",
      share: "6.7%"
    },
    {
      roleZh: "锐利 1px 暗灰分割线",
      roleEn: "Hairline Dark Border",
      cssVar: "--brand-border",
      hex: "#1F1F1F",
      share: "6.6%"
    },
    {
      roleZh: "抬升暗灰交互容器底",
      roleEn: "Elevated Dark Surface",
      cssVar: "--brand-elevated",
      hex: "#1A1A1A",
      share: "1.2%"
    },
    {
      roleZh: "亮白反色主行动按钮",
      roleEn: "Pure White Action Ink",
      cssVar: "--brand-accent",
      hex: "#FAFAFA",
      share: "0.5%"
    },
    {
      roleZh: "克制银灰次级说明文",
      roleEn: "Muted Neutral Gray",
      cssVar: "--brand-muted",
      hex: "#A1A1A1",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "64px",
      weight: "400",
      lineHeight: "67px (1.05)",
      tracking: "-0.04em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 64px; font-weight: 400; line-height: 1.05; letter-spacing: -0.04em; color: #FAFAFA;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "52px",
      weight: "500",
      lineHeight: "55px (1.05)",
      tracking: "-0.045em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 52px; font-weight: 500; line-height: 1.05; letter-spacing: -0.045em; color: #FAFAFA;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "32px (1.78)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; line-height: 1.78; color: #A1A1A1;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "400",
      lineHeight: "24px (1.71)",
      tracking: "0em",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 14px; line-height: 24px; color: #D4D4D4;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮白 6px 反色主按钮",
      targetEn: "White 6px Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · padding: 0 12px",
      cssSnippet: "height: 32px; padding: 0 12px; border-radius: 6px; background: #FAFAFA; color: #000000; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "纯黑细线控制台卡片",
      targetEn: "Hairline Obsidian Card",
      radius: "8px",
      border: "1px solid #1F1F1F",
      shadow: "none",
      extra: "background: #0A0A0A",
      cssSnippet: "background: #0A0A0A; border: 1px solid #1F1F1F; border-radius: 8px;"
    },
    {
      targetZh: "磨砂暗黑吸顶导航条",
      targetEn: "Frosted Dark Top Header",
      radius: "0px",
      border: "1px solid #1F1F1F",
      shadow: "none",
      extra: "backdrop-filter: blur(12px)",
      cssSnippet: "background: rgba(0,0,0,0.8); backdrop-filter: blur(12px); border-bottom: 1px solid #1F1F1F;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "反白主要行动按钮",
      targetEn: "Inverted White Primary CTA",
      restBg: "#FAFAFA",
      restBorder: "#FAFAFA",
      restColor: "#000000",
      hoverBg: "#D4D4D4",
      hoverBorder: "#D4D4D4",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".dk-cta { background: #FAFAFA; color: #000000; border-radius: 6px; transition: background-color 150ms ease; }\n.dk-cta:hover { background: #D4D4D4; }"
    },
    {
      targetZh: "暗灰细线次级按钮",
      targetEn: "Dark Hairline Ghost Button",
      restBg: "#0A0A0A",
      restBorder: "#1F1F1F",
      restColor: "#FAFAFA",
      hoverBg: "#1A1A1A",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".dk-ghost { background: #0A0A0A; border: 1px solid #1F1F1F; color: #FAFAFA; border-radius: 6px; transition: all 150ms ease; }\n.dk-ghost:hover { background: #1A1A1A; border-color: #333333; }"
    }
  ]
};
