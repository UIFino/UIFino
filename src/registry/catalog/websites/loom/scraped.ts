import type { CatalogScrapedData } from "@/core/design-md";

export const loomScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1368px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.loom.com/",
      desktopImg: "/catalog/loom/pages/home-desktop.jpg",
      mobileImg: "/catalog/loom/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告横幅与吸顶顶栏",
          nameEn: "Banner & Sticky Navbar",
          layoutZh: "横幅加三段",
          layoutEn: "Banner + 3-Zone",
          noteZh: "桌面端总高度 150px（含 60px 皇室蓝数据公告条与 90px 纯白顶栏），移动端顶栏独立 90px 配右侧菜单图标。",
          noteEn: "150px height on desktop combining a 60px royal-blue announcement strip with a 90px white navbar; 90px compact bar on mobile.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.2 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与实景播控台",
          nameEn: "Centered Hero & Video Stage",
          layoutZh: "居中叠视频",
          layoutEn: "Centered + Video",
          noteZh: "63px Charlie Display 粗体居中标题、#1868DB 全圆角胶囊主按钮，下方满幅嵌套带人像浮窗的真实录屏播放器。",
          noteEn: "63px bold Charlie Display headline and #1868DB pill CTA centered above a framed screen-recording player with circular cam bubble.",
          bounds: {
            desktop: { topPct: 1.2, heightPct: 10.18 },
            mobile: { topPct: 0.61, heightPct: 5.95 }
          }
        },
        {
          index: "03",
          nameZh: "福布斯企业背书与徽标矩阵",
          nameEn: "Enterprise Proof & Logo Wall",
          layoutZh: "标题加双行",
          layoutEn: "Heading + Logos",
          noteZh: "突出 64% Forbes AI 50 客户覆盖数据与免费按钮，下方双行平铺单色深灰知名科技企业徽标。",
          noteEn: "Highlights the 64% Forbes AI 50 enterprise adoption stat above a clean two-row monochrome customer logo grid.",
          bounds: {
            desktop: { topPct: 11.38, heightPct: 6.5 },
            mobile: { topPct: 6.56, heightPct: 4.48 }
          }
        },
        {
          index: "04",
          nameZh: "皇室蓝 AI 代理协作主题大卡",
          nameEn: "Royal-Blue AI Agent Spotlight",
          layoutZh: "蓝底双栏卡",
          layoutEn: "Blue 2-Col Card",
          noteZh: "大圆角饱和皇室蓝（#1868DB）通栏容器，左嵌暖橙工作流产品卡片、右置白色高反差标题与深黑胶囊按钮。",
          noteEn: "Oversized rounded #1868DB container pairing a warm-accent workflow preview on the left with crisp white copy and dark CTA.",
          bounds: {
            desktop: { topPct: 17.88, heightPct: 7.25 },
            mobile: { topPct: 11.04, heightPct: 6.61 }
          }
        },
        {
          index: "05",
          nameZh: "录屏剪辑与异步互动交替展区",
          nameEn: "Recording & Editing Splits",
          layoutZh: "左右交替流",
          layoutEn: "Alternating 2-Col",
          noteZh: "四组左右交替双栏展示极速录屏、AI 剪辑、链接嵌入与表情回复，媒体框配浅紫（#EED7FC）与淡蓝（#E9F2FE）大圆角柔底。",
          noteEn: "4 alternating 2-column feature rows using soft lavender (#EED7FC) and ice-blue (#E9F2FE) rounded media containers.",
          bounds: {
            desktop: { topPct: 25.13, heightPct: 29.87 },
            mobile: { topPct: 17.65, heightPct: 22.95 }
          }
        },
        {
          index: "06",
          nameZh: "深炭安全带、场景卡与功能表",
          nameEn: "Security Band & Use-Case Grid",
          layoutZh: "黑带加三列",
          layoutEn: "Dark Band + 3-Col",
          noteZh: "深炭黑（#101214）隐私安全横带转场，紧接 3 列柔彩场景卡（产品/工程/客服）与 6 项自定义录制特性网格。",
          noteEn: "Full-width #101214 security banner transitioning into 3 pastel team use-case cards and a 6-item capabilities grid.",
          bounds: {
            desktop: { topPct: 55.0, heightPct: 14.5 },
            mobile: { topPct: 40.6, heightPct: 16.4 }
          }
        },
        {
          index: "07",
          nameZh: "异步视频指南与企业版深色台",
          nameEn: "Async Guide & Enterprise Stage",
          layoutZh: "蓝黑双大卡",
          layoutEn: "Stacked Feature",
          noteZh: "先以皇室蓝大圆角指南卡梳理团队异步工作法，再以深黑微光企业版视频大屏展示规模化管控能力。",
          noteEn: "Pairs a royal-blue async playbook card with a dark charcoal Loom for Enterprise media showcase.",
          bounds: {
            desktop: { topPct: 69.5, heightPct: 16.0 },
            mobile: { topPct: 57.0, heightPct: 22.0 }
          }
        },
        {
          index: "08",
          nameZh: "客户引语、收尾转化与多栏页脚",
          nameEn: "Testimonial, CTA & Footer",
          layoutZh: "卡片加五列",
          layoutEn: "Quote + 5-Col",
          noteZh: "冰蓝圆角客户引语卡片过渡至底部转化横幅，收尾于五列清晰浅灰底 Atlassian Loom 站点地图与版权栏。",
          noteEn: "Soft-blue customer testimonial card and closing CTA banner anchored by a 5-column light-gray sitemap footer.",
          bounds: {
            desktop: { topPct: 85.5, heightPct: 14.5 },
            mobile: { topPct: 79.0, heightPct: 21.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.loom.com/pricing",
      desktopImg: "/catalog/loom/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/loom/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白吸顶全局导航栏",
          nameEn: "White Sticky Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 90px，纯白底面上排布 Atlassian Loom 标志、5 项导航与皇室蓝全圆角免费注册胶囊按钮。",
          noteEn: "90px height pure-white global header with the Loom mark, 5 navigation links, and royal-blue pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.73 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "年付切换与四档冰蓝定价卡",
          nameEn: "Billing Toggle & 4-Tier Cards",
          layoutZh: "四列卡片格",
          layoutEn: "4-Col Plan Grid",
          noteZh: "主标题与省 20% 开关下并列 Starter / Business / Business + AI / Enterprise 四列，推荐档采用 #E9F2FE 冰蓝底衬托。",
          noteEn: "4 pricing columns (Starter, Business, Business + AI, Enterprise) with #E9F2FE ice-blue surface tint highlighting the AI tier.",
          bounds: {
            desktop: { topPct: 0.73, heightPct: 9.42 },
            mobile: { topPct: 0.87, heightPct: 31.01 }
          }
        },
        {
          index: "03",
          nameZh: "Loom AI+ 增配卡与功能矩阵",
          nameEn: "Loom AI+ Card & Feature Matrix",
          layoutZh: "蓝卡加全表",
          layoutEn: "Banner + Matrix",
          noteZh: "深海蓝（#123263）大圆角卡片介绍 AI 自动剪辑与标题增配，桌面端下方展开五列全量功能核对表。",
          noteEn: "Deep navy (#123263) AI+ spotlight banner; desktop expands a comprehensive 5-column feature comparison matrix below.",
          bounds: {
            desktop: { topPct: 10.15, heightPct: 56.24 },
            mobile: { topPct: 31.88, heightPct: 12.76 }
          }
        },
        {
          index: "04",
          nameZh: "冰蓝圆角计费折叠问答区",
          nameEn: "Ice-Blue Pricing FAQ Accordion",
          layoutZh: "单列折叠卡",
          layoutEn: "Pill Accordion",
          noteZh: "居中 FAQs 标题下方以独立 #E9F2FE 冰蓝圆角条列出 10 项计费、席位与免费版时长常见问题。",
          noteEn: "10 stacked #E9F2FE ice-blue rounded accordion rows answering billing, seat, and free-tier recording questions.",
          bounds: {
            desktop: { topPct: 66.39, heightPct: 17.61 },
            mobile: { topPct: 44.64, heightPct: 19.86 }
          }
        },
        {
          index: "05",
          nameZh: "企业统计背书与五栏页脚",
          nameEn: "Customer Stats & 5-Col Footer",
          layoutZh: "居中加五列",
          layoutEn: "Stats + 5-Col",
          noteZh: "展示 2500 万用户里程碑、客户标志横条与双按钮转化区，收尾于全站统一的五栏浅灰页脚。",
          noteEn: "Showcases 25M+ user proof, customer logos, and a closing CTA band above the consistent 5-column light-gray footer.",
          bounds: {
            desktop: { topPct: 84.0, heightPct: 16.0 },
            mobile: { topPct: 64.5, heightPct: 35.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "loom-sec-01",
      index: "01",
      nameZh: "皇室蓝公告条与吸顶顶栏",
      nameEn: "Royal-Blue Banner & Sticky Header",
      selector: "<header>",
      bbox: "1440 × 150px (y: 0px)",
      img: "/catalog/loom/sections/01-header.webp",
      noteZh: "顶部 60px #1868DB 皇室蓝数据公告横幅衔接 90px 纯白导航栏，右侧 9999px 全圆角免费按钮醒目聚焦。",
      noteEn: "60px #1868DB top metric announcement strip above a 90px pure-white navbar anchored by a full-pill primary button."
    },
    {
      id: "loom-sec-02",
      index: "02",
      nameZh: "居中大字首屏与录屏播控台",
      nameEn: "Centered Display Hero & Player",
      selector: "<section>",
      bbox: "1440 × 840px (y: 261px)",
      img: "/catalog/loom/sections/03-header.webp",
      noteZh: "63px Charlie Display 粗体居中标语配 #1868DB 蓝色胶囊按钮，下方大圆角嵌入真实会议录屏与左下圆形主播头像。",
      noteEn: "63px bold Charlie Display headline and royal-blue pill button framing a crisp video player with circular webcam overlay."
    },
    {
      id: "loom-sec-03",
      index: "03",
      nameZh: "福布斯企业客户标志墙",
      nameEn: "Forbes AI 50 Customer Logo Wall",
      selector: "<section>",
      bbox: "1440 × 813px (y: 1425px)",
      img: "/catalog/loom/sections/04-section.webp",
      noteZh: "纯白大留白背景上以 44px 粗体数据标题引导双行单色企业徽标，零边框干扰，突出 B2B 可信度。",
      noteEn: "Generous white canvas pairing a 44px bold adoption headline with two monochrome enterprise customer logo rows."
    },
    {
      id: "loom-sec-04",
      index: "04",
      nameZh: "皇室蓝 AI 代理双栏焦点卡",
      nameEn: "Royal-Blue AI Agent Feature Card",
      selector: "<section>",
      bbox: "1440 × 796px (y: 2349px)",
      img: "/catalog/loom/sections/06-header.webp",
      noteZh: "高纯度 #1868DB 蓝底大圆角容器内嵌暖色产品界面卡片，右侧以纯白标题与高反差深黑胶囊按钮平衡色块重量。",
      noteEn: "Saturated #1868DB rounded feature container contrasting a warm product UI preview against white text and a dark pill CTA."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯白画布底色",
      roleEn: "Pure White Global Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "47.7%"
    },
    {
      roleZh: "品牌皇室蓝焦点色",
      roleEn: "Brand Royal Blue Accent",
      cssVar: "--brand-accent",
      hex: "#1868DB",
      share: "18.3%"
    },
    {
      roleZh: "深石板正文墨色",
      roleEn: "Dark Slate Body Ink",
      cssVar: "--brand-body-ink",
      hex: "#292A2E",
      share: "10.2%"
    },
    {
      roleZh: "冰蓝浅tint卡片底",
      roleEn: "Ice Blue Surface Tint",
      cssVar: "--brand-surface",
      hex: "#E9F2FE",
      share: "8.1%"
    },
    {
      roleZh: "深炭安全与企业底",
      roleEn: "Charcoal Enterprise Band",
      cssVar: "--brand-ink",
      hex: "#101214",
      share: "4.6%"
    },
    {
      roleZh: "深海蓝增配模块底",
      roleEn: "Deep Navy Feature Fill",
      cssVar: "--brand-navy",
      hex: "#123263",
      share: "2.9%"
    },
    {
      roleZh: "皇室蓝悬停加深色",
      roleEn: "Royal Blue Hover Shade",
      cssVar: "--brand-accent-hover",
      hex: "#1558BC",
      share: "2.9%"
    },
    {
      roleZh: "柔雾薰衣草辅助底",
      roleEn: "Soft Lavender Media Tint",
      cssVar: "--brand-lavender",
      hex: "#EED7FC",
      share: "2.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Charlie Display",
      freeAlternative: "Plus Jakarta Sans",
      size: "63px",
      weight: "700",
      lineHeight: "65px (1.03)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 63px; font-weight: 700; line-height: 1.03; letter-spacing: -0.02em; color: #101214;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Charlie Display",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "700",
      lineHeight: "50px (1.14)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 700; line-height: 1.14; letter-spacing: -0.015em; color: #101214;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Charlie Display",
      freeAlternative: "Plus Jakarta Sans",
      size: "32.5px",
      weight: "700",
      lineHeight: "41.4px (1.27)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32.5px; font-weight: 700; line-height: 1.27; color: #101214;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Charlie Text",
      freeAlternative: "Plus Jakarta Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #292A2E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇室蓝全圆角主胶囊按钮（Get Loom for free）",
      targetEn: "Royal-Blue Full-Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · padding: 0 20px",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 9999px; background: #1868DB; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "大圆角色块焦点容器与媒体框",
      targetEn: "Oversized Color-Block Showcase Frame",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "background: #1868DB / #E9F2FE / #EED7FC",
      cssSnippet: "border-radius: 32px; background: #E9F2FE; overflow: hidden;"
    },
    {
      targetZh: "冰蓝定价卡与问答折叠条",
      targetEn: "Ice-Blue Pricing Card & FAQ Pill",
      radius: "16px",
      border: "1px solid #D8E2F0",
      shadow: "none",
      extra: "background: #E9F2FE",
      cssSnippet: "background: #E9F2FE; border: 1px solid #D8E2F0; border-radius: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇室蓝胶囊主按钮（Get Loom for free）",
      targetEn: "Royal-Blue Pill Primary CTA",
      restBg: "#1868DB",
      restBorder: "#1868DB",
      restColor: "#FFFFFF",
      hoverBg: "#1558BC",
      hoverBorder: "#1558BC",
      hoverColor: "#FFFFFF",
      transition: "100ms ease-in-out",
      cssSnippet: ".loom-pill-cta { background: #1868DB; color: #FFFFFF; border-radius: 9999px; transition: background-color 100ms ease-in-out, transform 100ms ease-in-out; }\n.loom-pill-cta:hover { background: #1558BC; }"
    },
    {
      targetZh: "浅冰蓝次级按钮（Sign in / Contact Sales）",
      targetEn: "Ice-Blue Secondary Pill Action",
      restBg: "#E9F2FE",
      restBorder: "#D8E2F0",
      restColor: "#1868DB",
      hoverBg: "#D4E6FC",
      hoverBorder: "#B6D2FA",
      hoverColor: "#1558BC",
      transition: "120ms ease-in-out",
      cssSnippet: ".loom-pill-secondary { background: #E9F2FE; color: #1868DB; border-radius: 9999px; transition: background-color 120ms ease-in-out; }\n.loom-pill-secondary:hover { background: #D4E6FC; color: #1558BC; }"
    },
    {
      targetZh: "蓝底反差深炭胶囊按钮",
      targetEn: "Dark Pill Action on Blue Surface",
      restBg: "#101214",
      restBorder: "#101214",
      restColor: "#FFFFFF",
      hoverBg: "#292A2E",
      hoverBorder: "#292A2E",
      hoverColor: "#FFFFFF",
      transition: "120ms ease-in-out",
      cssSnippet: ".loom-dark-pill { background: #101214; color: #FFFFFF; border-radius: 9999px; transition: background-color 120ms ease-in-out; }\n.loom-dark-pill:hover { background: #292A2E; }"
    }
  ]
};
