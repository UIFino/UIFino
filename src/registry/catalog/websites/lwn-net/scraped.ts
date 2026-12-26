import type { CatalogScrapedData } from "@/core/design-md";

export const lwnNetScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1040px",
  pages: [
    {
      id: "home",
      titleZh: "周刊首页",
      titleEn: "Home",
      path: "/",
      url: "https://lwn.net/",
      desktopImg: "/catalog/lwn-net/pages/home-desktop.webp",
      mobileImg: "/catalog/lwn-net/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "企鹅报头与导航",
          nameEn: "Masthead & Nav",
          layoutZh: "报头导航栏",
          layoutEn: "Masthead Bar",
          noteZh: "经典读报企鹅徽标领衔，纯文本紧凑罗列栏目与订阅登录入口。",
          noteEn: "Classic reading-penguin logo anchored beside compact text edition and account links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.9 },
            mobile: { topPct: 0, heightPct: 1.2 }
          }
        },
        {
          index: "02",
          nameZh: "头条摘要与三栏",
          nameEn: "Lead Feature Grid",
          layoutZh: "非对称三栏",
          layoutEn: "3-Col Stream",
          noteZh: "左侧浅灰索引栏与右侧快讯栏夹住宽幅头条长文导语，层次分明。",
          noteEn: "Asymmetric layout pairing a gray left rail, lead essay stream, and brief news column.",
          bounds: {
            desktop: { topPct: 2.9, heightPct: 25.1 },
            mobile: { topPct: 1.2, heightPct: 22.8 }
          }
        },
        {
          index: "03",
          nameZh: "浅橘题头深度文",
          nameEn: "Peach Title Essays",
          layoutZh: "题条文章流",
          layoutEn: "Article Feed",
          noteZh: "每篇深度内核与开源文章均以 #FFCC99 横条题头清晰区隔。",
          noteEn: "Long-form kernel and open-source features segmented by signature #FFCC99 title strips.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 32.0 },
            mobile: { topPct: 24.0, heightPct: 34.0 }
          }
        },
        {
          index: "04",
          nameZh: "安全公告与快讯",
          nameEn: "Briefs & Security",
          layoutZh: "高密目录流",
          layoutEn: "News Digest",
          noteZh: "高信息密度排布社区动态、发行版更新与付费专享 [$] 提示。",
          noteEn: "High-density chronological digest uniting release alerts and [$] subscriber tags.",
          bounds: {
            desktop: { topPct: 60.0, heightPct: 28.0 },
            mobile: { topPct: 58.0, heightPct: 34.0 }
          }
        },
        {
          index: "05",
          nameZh: "版权说明与页脚",
          nameEn: "Copyright Footer",
          layoutZh: "极简文字尾",
          layoutEn: "Text Footer",
          noteZh: "简洁细线收尾版权归属、Linux 商标声明与联系链接。",
          noteEn: "Restrained text footer listing Eklektix copyright, trademarks, and contact links.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 92.0, heightPct: 8.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lwn-net-sec-01",
      index: "01",
      nameZh: "企鹅报头与头条区",
      nameEn: "Masthead & Lead Story",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/lwn-net/sections/01-div.webp",
      noteZh: "极具辨识度的 #FFCC99 题条、深藏蓝链接与灰底边栏共同定义经典技术报头。",
      noteEn: "Signature #FFCC99 header bar, #00008B links, and gray side rail define the masthead."
    },
    {
      id: "lwn-net-sec-02",
      index: "02",
      nameZh: "内核深度文章列表",
      nameEn: "Kernel Feature Articles",
      selector: "<section>",
      bbox: "1440 × 840px (y: 840px)",
      img: "/catalog/lwn-net/sections/02-articles.webp",
      noteZh: "零圆角杏橘横条分隔多篇技术长文，纯粹依靠衬线字体与留白传达权威感。",
      noteEn: "Zero-radius peach dividers organize deep technical essays with timeless serif clarity."
    },
    {
      id: "lwn-net-sec-03",
      index: "03",
      nameZh: "双栏长文与快讯流",
      nameEn: "Dual-Column Digest",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1680px)",
      img: "/catalog/lwn-net/sections/03-columns.webp",
      noteZh: "宽幅深度正文与右侧紧凑快讯并排推进，单屏信息吞吐极高。",
      noteEn: "Wide editorial summaries run beside compact right-rail news briefs for rapid scanning."
    },
    {
      id: "lwn-net-sec-04",
      index: "04",
      nameZh: "底部条目与版权尾",
      nameEn: "Closing News & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 3229px)",
      img: "/catalog/lwn-net/sections/04-footer.webp",
      noteZh: "尾屏干脆利落地收束最新简讯并附标准版权与商标声明。",
      noteEn: "Crisp concluding digest entries terminating cleanly in LWN's classic legal footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白纸面画布",
      roleEn: "Paper White Canvas",
      cssVar: "--bg-paper",
      hex: "#FFFFFF",
      share: "89.1%"
    },
    {
      roleZh: "浅杏橘标题带",
      roleEn: "Peach Header Bar",
      cssVar: "--brand-peach",
      hex: "#FFCC99",
      share: "5.9%"
    },
    {
      roleZh: "浅灰索引边栏",
      roleEn: "Sidebar Gray",
      cssVar: "--bg-rail",
      hex: "#F0F0F0",
      share: "5%"
    },
    {
      roleZh: "纯黑正文墨色",
      roleEn: "Editorial Black Ink",
      cssVar: "--text-ink",
      hex: "#000000",
      share: "text"
    },
    {
      roleZh: "经典深蓝链接",
      roleEn: "Classic Link Blue",
      cssVar: "--link-blue",
      hex: "#00008B",
      share: "text"
    },
    {
      roleZh: "暗红警示强调",
      roleEn: "Crimson Alert Accent",
      cssVar: "--text-crimson",
      hex: "#8B0000",
      share: "text"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Times New Roman",
      freeAlternative: "Newsreader",
      size: "32px",
      weight: "700",
      lineHeight: "38px",
      tracking: "0em",
      cssSnippet: "font: 700 32px/38px 'Newsreader', serif;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Times New Roman",
      freeAlternative: "Newsreader",
      size: "19.2px",
      weight: "700",
      lineHeight: "26px",
      tracking: "0em",
      cssSnippet: "font: 700 19.2px/26px 'Newsreader', serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Times New Roman",
      freeAlternative: "Newsreader",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "0em",
      cssSnippet: "font: 400 16px/24px 'Newsreader', serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "0em",
      cssSnippet: "font: 400 14px/20px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "杏橘文章题条",
      targetEn: "Peach Headline Strip",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #FFCC99; padding: 4px 8px",
      cssSnippet: "background: #FFCC99; border-radius: 0; padding: 4px 8px;"
    },
    {
      targetZh: "左侧导航边栏",
      targetEn: "Left Nav Rail",
      radius: "0px",
      border: "1px solid #CCCCCC",
      shadow: "none",
      extra: "background: #F0F0F0; padding: 10px",
      cssSnippet: "background: #F0F0F0; border: 1px solid #CCCCCC; border-radius: 0;"
    },
    {
      targetZh: "纯文字操作键",
      targetEn: "Plain Form Button",
      radius: "2px",
      border: "1px solid #767676",
      shadow: "none",
      extra: "background: #F0F0F0; padding: 3px 10px",
      cssSnippet: "background: #F0F0F0; border: 1px solid #767676; border-radius: 2px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "正文超链接",
      targetEn: "Editorial Hyperlink",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#00008B",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#8B0000",
      transition: "color 0.1s linear",
      cssSnippet: "a:hover { color: #8B0000; text-decoration: underline; }"
    },
    {
      targetZh: "边栏索引项",
      targetEn: "Sidebar Nav Item",
      restBg: "#F0F0F0",
      restBorder: "none",
      restColor: "#00008B",
      hoverBg: "#E2E2E2",
      hoverBorder: "none",
      hoverColor: "#000000",
      transition: "background-color 0.1s linear",
      cssSnippet: ".nav-rail a:hover { background: #E2E2E2; color: #000000; }"
    }
  ]
};
