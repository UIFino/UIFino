import type { CatalogScrapedData } from "@/core/design-md";

export const shiftnudgeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1366px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://shiftnudge.com/",
      desktopImg: "/catalog/shiftnudge/pages/home-desktop.webp",
      mobileImg: "/catalog/shiftnudge/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极暗几何单行顶栏",
          nameEn: "Dark Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 49px（移动 58px），#0E0E0E 暗底左置双斜角几何徽标，右配极简导航与微透亮粉（#FF629D）AIAdvisor 按钮。",
          noteEn: "49px desktop (58px mobile) #0E0E0E bar pairing the dual-triangle Shift Nudge mark left with quiet links and a subtle pink AIAdvisor trigger.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.63 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "瑞士排印首屏与几何主视觉",
          nameEn: "Editorial Hero & Bauhaus Art",
          layoutZh: "左文加拼贴",
          layoutEn: "Hero + Color Grid",
          noteZh: "大面积深炭留白托起 36px Söhne 轻盈标题与申请按钮，下方炸裂式展开红黄青绿包豪斯几何图形构成的主视觉横幅。",
          noteEn: "Expansive #0E0E0E negative space framing a restrained 36px Söhne headline above an iconic bold red/yellow/teal/green Bauhaus poster graphic.",
          bounds: {
            desktop: { topPct: 0.63, heightPct: 17.87 },
            mobile: { topPct: 0.65, heightPct: 16.02 }
          }
        },
        {
          index: "03",
          nameZh: "团队徽标与学员评价长廊",
          nameEn: "Team Logos & Reviews Grid",
          layoutZh: "徽标加多栏",
          layoutEn: "Logos + Reviews",
          noteZh: "单色极简排布 Anthropic / Figma 等设计团队标志，下方以 1px #1A1A1A 细线分隔高密度真实设计师评价。",
          noteEn: "Monochrome Anthropic and Figma team marks leading into a hairline-divided wall of practicing designer testimonials.",
          bounds: {
            desktop: { topPct: 18.5, heightPct: 24.5 },
            mobile: { topPct: 16.67, heightPct: 28.33 }
          }
        },
        {
          index: "04",
          nameZh: "课程视频预告与会员方案",
          nameEn: "Video Intro & Membership Tiers",
          layoutZh: "视频加列表",
          layoutEn: "Video + Pricing",
          noteZh: "居中宽银幕讲师录制视频帧下接紧凑单栏课程大纲、双档核心会员定价与精细细线对比列表。",
          noteEn: "Centered studio video player introducing the course framework above a crisp typographic syllabus and dual membership pricing table.",
          bounds: {
            desktop: { topPct: 43.0, heightPct: 33.5 },
            mobile: { topPct: 45.0, heightPct: 33.0 }
          }
        },
        {
          index: "05",
          nameZh: "常见问答手风琴与极简页脚",
          nameEn: "FAQ Accordion & Dark Footer",
          layoutZh: "问答加黑脚",
          layoutEn: "FAQ + Dark Footer",
          noteZh: "以极细 1px 暗灰线排布 24px 紧凑 Söhne 折叠问答，尾部收束于四列纯文字站点目录页脚。",
          noteEn: "Minimal hairline-ruled FAQ rows in 24px Söhne leading into a quiet 4-column dark directory footer.",
          bounds: {
            desktop: { topPct: 76.5, heightPct: 23.5 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "shiftnudge-sec-01",
      index: "01",
      nameZh: "暗底克制首屏与包豪斯图形",
      nameEn: "Dark Hero & Geometric Poster",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/shiftnudge/sections/01-div.webp",
      noteZh: "36px 极克制中灰标题悬于大面积 #0E0E0E 暗场，底部撞色几何模块瞬间建立顶级界面设计课辨识度。",
      noteEn: "Restrained 36px silver headline set in expansive #0E0E0E void over a vibrant modular Bauhaus geometric banner."
    },
    {
      id: "shiftnudge-sec-02",
      index: "02",
      nameZh: "设计名企徽标与评价首排",
      nameEn: "Team Proof & Review Row",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1449px)",
      img: "/catalog/shiftnudge/sections/02-div.webp",
      noteZh: "单色 Anthropic 与 Figma 团队标配合极细暗线，彰显面向职业设计师的克制高级感。",
      noteEn: "Subtle monochrome team logos divided by crisp #1A1A1A hairlines reinforcing working-designer authority."
    },
    {
      id: "shiftnudge-sec-03",
      index: "03",
      nameZh: "暗曜石极简目录页脚",
      nameEn: "Obsidian Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 381px (y: 7453px)",
      img: "/catalog/shiftnudge/sections/03-footer.webp",
      noteZh: "纯暗灰底板整齐对齐多列导航链接，零冗余卡片与装饰图标。",
      noteEn: "Ultra-restrained dark sitemap footer aligning crisp muted columns with zero ornamental clutter."
    }
  ],
  measuredColors: [
    {
      roleZh: "曜石深炭主画布",
      roleEn: "Obsidian Carbon Canvas",
      cssVar: "--sn-canvas",
      hex: "#0E0E0E",
      share: "99.4%"
    },
    {
      roleZh: "银灰正文主墨色",
      roleEn: "Silver Body Ink",
      cssVar: "--sn-ink",
      hex: "#C9C9C9",
      share: "0.6%"
    },
    {
      roleZh: "暗雾灰次级说明",
      roleEn: "Muted Slate Text",
      cssVar: "--sn-muted",
      hex: "#7C7C7C",
      share: "0.4%"
    },
    {
      roleZh: "极细暗灰分割线",
      roleEn: "1px Dark Hairline",
      cssVar: "--sn-border",
      hex: "#1A1A1A",
      share: "0.3%"
    },
    {
      roleZh: "顾问胶囊亮粉点缀",
      roleEn: "Coral Pink Accent",
      cssVar: "--sn-pink",
      hex: "#F766A0",
      share: "0.2%"
    },
    {
      roleZh: "高亮操作粉底色",
      roleEn: "Interactive Pink Fill",
      cssVar: "--sn-pink-bg",
      hex: "#FF629D",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "soehne",
      freeAlternative: "Inter",
      size: "36px",
      weight: "400",
      lineHeight: "41.04px (1.14)",
      tracking: "-0.72px (-0.02em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 400; line-height: 1.14; letter-spacing: -0.02em; color: #C9C9C9;"
    },
    {
      level: "H3 Accordion & Lead",
      detectedFamily: "soehne",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "27.36px (1.14)",
      tracking: "-0.48px (-0.02em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 400; line-height: 1.14; letter-spacing: -0.02em; color: #C9C9C9;"
    },
    {
      level: "Section Kicker",
      detectedFamily: "soehne",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "17.14px (1.43)",
      tracking: "-0.24px (-0.02em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; letter-spacing: -0.02em; color: #7C7C7C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮粉顾问微圆角按钮",
      targetEn: "Pink AI Advisor Trigger",
      radius: "4px",
      border: "1px solid rgba(247, 102, 160, 0.25)",
      shadow: "none",
      extra: "height: 31px · padding: 0 14px",
      cssSnippet: "height: 31px; padding: 0 14px; border-radius: 4px; background: rgba(255, 98, 157, 0.12); color: #F766A0; border: 1px solid rgba(247, 102, 160, 0.25);"
    },
    {
      targetZh: "极细暗灰横向分隔框",
      targetEn: "Minimal Dark Hairline Divider",
      radius: "0px",
      border: "1px solid #1A1A1A",
      shadow: "none",
      extra: "1366px wide Swiss editorial grid",
      cssSnippet: "border-top: 1px solid #1A1A1A; max-width: 1366px; border-radius: 0px;"
    },
    {
      targetZh: "居中宽银幕教学视频框",
      targetEn: "Studio Preview Video Frame",
      radius: "8px",
      border: "1px solid #1A1A1A",
      shadow: "none",
      extra: "zero glow · crisp edge crop",
      cssSnippet: "border-radius: 8px; border: 1px solid #1A1A1A; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "亮粉微透主交互标签（AI Advisor）",
      targetEn: "Subtle Pink Advisor Button",
      restBg: "#1A0F14",
      restBorder: "#4A1E31",
      restColor: "#F766A0",
      hoverBg: "#F766A0",
      hoverBorder: "#F766A0",
      hoverColor: "#0E0E0E",
      transition: "150ms ease",
      cssSnippet: ".sn-btn { background: rgba(255,98,157,0.12); color: #F766A0; border: 1px solid rgba(247,102,160,0.25); transition: all 150ms ease; }\n.sn-btn:hover { background: #F766A0; color: #0E0E0E; }"
    },
    {
      targetZh: "折叠常见问题触发行",
      targetEn: "Editorial FAQ Row",
      restBg: "#0E0E0E",
      restBorder: "#1A1A1A",
      restColor: "#C9C9C9",
      hoverBg: "#151515",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".sn-faq { color: #C9C9C9; border-bottom: 1px solid #1A1A1A; transition: color 160ms ease; }\n.sn-faq:hover { color: #FFFFFF; }"
    }
  ]
};
