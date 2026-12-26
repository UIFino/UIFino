import type { CatalogScrapedData } from "@/core/design-md";

export const codecraftersScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://codecrafters.io/",
      desktopImg: "/catalog/codecrafters/pages/home-desktop.webp",
      mobileImg: "/catalog/codecrafters/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "曜石折纸徽标顶栏",
          nameEn: "Obsidian Origami Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px（移动 56px），纯黑曜石底（#090A0C）左置折纸箭头标志与刊名，右侧紧凑排布 Catalog / Pricing 与白底主钮。",
          noteEn: "64px desktop (56px mobile) #090A0C bar aligning the folded chevron mark left with compact links and a crisp light CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.06 },
            mobile: { topPct: 0, heightPct: 0.56 }
          }
        },
        {
          index: "02",
          nameZh: "人文衬线硬核宣言首屏",
          nameEn: "Editorial Serif Hero Stage",
          layoutZh: "居中暗首屏",
          layoutEn: "Serif Hero",
          noteZh: "64px Source Serif 4 温润衬线配深青微光（#001015），以「从零手搓 Redis / Git / SQLite」凸显极致硬核质感。",
          noteEn: "64px Source Serif 4 headline over deep teal-obsidian (#001015), anchoring high-craft systems engineering challenges.",
          bounds: {
            desktop: { topPct: 1.06, heightPct: 12.79 },
            mobile: { topPct: 0.56, heightPct: 7.3 }
          }
        },
        {
          index: "03",
          nameZh: "极简流程与挑战目录墙",
          nameEn: "Workflow & Challenges Matrix",
          layoutZh: "三栏挑战格",
          layoutEn: "3-Col Challenges",
          noteZh: "青灰 8% 微透描边（#93E8FF）框定从零复刻底层系统的挑战卡片矩阵，标配翡翠绿（#5EE9B5）JetBrains Mono 徽标。",
          noteEn: "Hairline #93E8FF(8%) bordered challenge grid featuring Redis, Git, SQLite, and HTTP tracks tagged with #5EE9B5 JetBrains Mono badges.",
          bounds: {
            desktop: { topPct: 13.85, heightPct: 36.3 },
            mobile: { topPct: 7.86, heightPct: 39.18 }
          }
        },
        {
          index: "04",
          nameZh: "首席工程师背书与口碑",
          nameEn: "Principal Engineer Endorsements",
          layoutZh: "徽标加引语",
          layoutEn: "Logos + Quotes",
          noteZh: "单色 Google / Stripe / Cloudflare 徽标条下方以深青卡片陈列一线架构师真实赞誉。",
          noteEn: "Monochrome engineering org logos leading into deep-slate testimonial cards from principal developers.",
          bounds: {
            desktop: { topPct: 50.15, heightPct: 28.27 },
            mobile: { topPct: 47.04, heightPct: 16.85 }
          }
        },
        {
          index: "05",
          nameZh: "排行榜预览与多栏页脚",
          nameEn: "Leaderboard & Dark Footer",
          layoutZh: "列表加底脚",
          layoutEn: "List + Footer",
          noteZh: "深炭黑面板展示全球挑战排行进度，收束于四栏紧凑 Challenges / Resources / Company 页脚。",
          noteEn: "Compact leaderboard preview above a crisp 4-column dark directory footer.",
          bounds: {
            desktop: { topPct: 78.42, heightPct: 21.58 },
            mobile: { topPct: 63.89, heightPct: 36.11 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://codecrafters.io/pricing",
      desktopImg: "/catalog/codecrafters/pages/pricing-desktop.webp",
      mobileImg: "/catalog/codecrafters/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页首屏与双档方案",
          nameEn: "Pricing Hero & Tier Cards",
          layoutZh: "双档对比卡",
          layoutEn: "2-Tier Plans",
          noteZh: "Source Serif 4 居中标题配 Personal 与 Teams 双档细描边卡片，突出公司 AI 预算报销引导。",
          noteEn: "Centered serif heading framing Personal and Teams plans separated by subtle teal-tinted borders.",
          bounds: {
            desktop: { topPct: 0, heightPct: 46.03 },
            mobile: { topPct: 0, heightPct: 42.87 }
          }
        },
        {
          index: "02",
          nameZh: "企业报销与会员真实评价",
          nameEn: "Employer Budget & Reviews",
          layoutZh: "报销加引语",
          layoutEn: "Proof + Reviews",
          noteZh: "直观展示支持公司报销的大厂徽标与高级工程师订阅反馈卡片。",
          noteEn: "Highlights employer-reimbursement marks paired with seasoned member testimonials.",
          bounds: {
            desktop: { topPct: 46.03, heightPct: 42.37 },
            mobile: { topPct: 42.87, heightPct: 32.92 }
          }
        },
        {
          index: "03",
          nameZh: "深黑多栏站点页脚",
          nameEn: "Global Dark Sitemap Footer",
          layoutZh: "四栏索引脚",
          layoutEn: "4-Col Footer",
          noteZh: "与首页保持一致的深海黑极简多栏目录与版权收口。",
          noteEn: "Consistent dark directory footer aligning track links and legal metadata.",
          bounds: {
            desktop: { topPct: 88.4, heightPct: 11.6 },
            mobile: { topPct: 75.79, heightPct: 24.21 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cc-sec-01",
      index: "01",
      nameZh: "曜石衬线底层系统首屏",
      nameEn: "Obsidian Serif Hero Stage",
      selector: "<div>",
      bbox: "1440 × 833px (y: 0px)",
      img: "/catalog/codecrafters/sections/01-div.webp",
      noteZh: "64px Source Serif 4 标题配 #F4F4F5 银白高反差按钮与深青微光氛围，极富极客书卷感。",
      noteEn: "64px Source Serif 4 headline paired with crisp #F4F4F5 CTA over subtle deep-teal atmospheric glow."
    },
    {
      id: "cc-sec-02",
      index: "02",
      nameZh: "极简流程与终端测试示范",
      nameEn: "Git-Push Test Workflow",
      selector: "<section>",
      bbox: "1440 × 766px (y: 833px)",
      img: "/catalog/codecrafters/sections/02-section.webp",
      noteZh: "以暗绿（#002C22）微光终端窗口直观演示本地 git push 触发自动化测试绿灯流。",
      noteEn: "Refined dark terminal card illustrating the git-push automated test feedback loop."
    },
    {
      id: "cc-sec-03",
      index: "03",
      nameZh: "三栏底层复刻挑战网格",
      nameEn: "3-Col Systems Challenge Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1599px)",
      img: "/catalog/codecrafters/sections/03-section.webp",
      noteZh: "细线框整齐排布 Redis / Git / SQLite / Docker 挑战卡，点缀等宽亮薄荷 Popular 角标。",
      noteEn: "Uniform hairline cards cataloging Redis, Git, SQLite, and HTTP tracks with mint monospace badges."
    },
    {
      id: "cc-sec-04",
      index: "04",
      nameZh: "一线大厂工程师信任徽标",
      nameEn: "Principal Engineer Logo Bar",
      selector: "<section>",
      bbox: "1440 × 601px (y: 3017px)",
      img: "/catalog/codecrafters/sections/04-section.webp",
      noteZh: "低饱和单色企业标志矩阵铺陈于暗夜背景，保持极度克制的工程权威。",
      noteEn: "Low-opacity monochrome engineering employer logos arranged calmly across dark obsidian canvas."
    },
    {
      id: "cc-sec-05",
      index: "05",
      nameZh: "开发者真实评价卡片墙",
      nameEn: "Developer Testimonials Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3618px)",
      img: "/catalog/codecrafters/sections/05-section.webp",
      noteZh: "Geist 无衬线短评与微光 1px 冰青边框组合，兼顾高密度与阅读舒适。",
      noteEn: "Clean Geist testimonial cards bordered by 8%-opacity #93E8FF hairlines."
    },
    {
      id: "cc-sec-06",
      index: "06",
      nameZh: "挑战成就排行展示模块",
      nameEn: "Member Leaderboard Preview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4718px)",
      img: "/catalog/codecrafters/sections/06-section.webp",
      noteZh: "紧凑深色面板以等宽数字清晰呈现成员完成进度与代码提交热度。",
      noteEn: "Tabular dark leaderboard highlighting real member progress and engineering rigor."
    }
  ],
  measuredColors: [
    {
      roleZh: "曜石深炭主画布",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--cc-canvas",
      hex: "#090A0C",
      share: "59.5%"
    },
    {
      roleZh: "深海青黑背景层",
      roleEn: "Deep Teal-Black Base",
      cssVar: "--cc-teal-dark",
      hex: "#001015",
      share: "32.4%"
    },
    {
      roleZh: "冰青微光边框色",
      roleEn: "Ice-Cyan Accent Glow",
      cssVar: "--cc-cyan",
      hex: "#93E8FF",
      share: "3.6%"
    },
    {
      roleZh: "高反差银白主墨",
      roleEn: "Crisp Silver-White Ink",
      cssVar: "--cc-ink",
      hex: "#F4F4F5",
      share: "2.4%"
    },
    {
      roleZh: "翡翠等宽状态徽",
      roleEn: "Emerald Pass Badge",
      cssVar: "--cc-mint",
      hex: "#5EE9B5",
      share: "1.1%"
    },
    {
      roleZh: "暗青灰卡片表面",
      roleEn: "Teal Slate Card Surface",
      cssVar: "--cc-surface",
      hex: "#122A32",
      share: "0.5%"
    },
    {
      roleZh: "沉静灰蓝次级字",
      roleEn: "Muted Slate Secondary",
      cssVar: "--cc-muted",
      hex: "#9D9FAE",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Source Serif 4",
      freeAlternative: "Source Serif 4",
      size: "64px",
      weight: "400",
      lineHeight: "72px (1.13)",
      tracking: "-1.28px (-0.02em)",
      cssSnippet: "font-family: \"Source Serif 4\", Georgia, serif; font-size: 64px; font-weight: 400; line-height: 1.13; letter-spacing: -0.02em; color: #D3D4D9;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Source Serif 4",
      freeAlternative: "Source Serif 4",
      size: "36px",
      weight: "400",
      lineHeight: "44px (1.22)",
      tracking: "-0.54px (-0.015em)",
      cssSnippet: "font-family: \"Source Serif 4\", Georgia, serif; font-size: 36px; font-weight: 400; line-height: 1.22; letter-spacing: -0.015em; color: #D3D4D9;"
    },
    {
      level: "UI & Body",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.57; color: #9D9FAE;"
    },
    {
      level: "Badge & Terminal",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "16px (1.23)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; color: #5EE9B5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "高反差银白行动主按钮",
      targetEn: "High-Contrast Silver CTA",
      radius: "6px",
      border: "1px solid #FAFAF9",
      shadow: "none",
      extra: "height: 40px · bg: #F4F4F5 · ink: #191B24",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 6px; background: #F4F4F5; color: #191B24; font-weight: 500;"
    },
    {
      targetZh: "冰青微透挑战卡片框架",
      targetEn: "Cyan-Hairline Challenge Card",
      radius: "8px",
      border: "1px solid rgba(147, 232, 255, 0.08)",
      shadow: "none",
      extra: "bg: #001015 · 1280px container",
      cssSnippet: "background: #001015; border: 1px solid rgba(147,232,255,0.08); border-radius: 8px; padding: 24px;"
    },
    {
      targetZh: "翡翠绿终端状态提示框",
      targetEn: "Emerald Terminal Status Tag",
      radius: "6px",
      border: "1px solid #004F3B",
      shadow: "none",
      extra: "bg: #002C22 · ink: #5EE9B5",
      cssSnippet: "background: #002C22; border: 1px solid #004F3B; color: #5EE9B5; border-radius: 6px; font-family: \"JetBrains Mono\", monospace;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "银白主按钮（Try a challenge）",
      targetEn: "Primary Silver-White CTA",
      restBg: "#F4F4F5",
      restBorder: "#FAFAF9",
      restColor: "#191B24",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#090A0C",
      transition: "150ms ease",
      cssSnippet: ".cc-cta { background: #F4F4F5; color: #191B24; border-radius: 6px; transition: all 150ms ease; }\n.cc-cta:hover { background: #FFFFFF; }"
    },
    {
      targetZh: "系统复刻挑战网格卡",
      targetEn: "Challenge Track Grid Card",
      restBg: "#001015",
      restBorder: "#1E3038",
      restColor: "#F4F4F5",
      hoverBg: "#0B1D24",
      hoverBorder: "#5EE9B5",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".cc-card { background: #001015; border: 1px solid #1E3038; transition: all 180ms ease; }\n.cc-card:hover { background: #0B1D24; border-color: #5EE9B5; }"
    }
  ]
};
