import type { CatalogScrapedData } from "@/core/design-md";

export const puddingCoolScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "视觉故事索引",
      titleEn: "Visual essay index",
      path: "/",
      url: "https://pudding.cool/",
      desktopImg: "/catalog/pudding-cool/pages/home-desktop.jpg",
      mobileImg: "/catalog/pudding-cool/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "刊物头部",
          nameEn: "Publication masthead",
          layoutZh: "刊头排版",
          layoutEn: "Masthead",
          noteZh: "手写字标是报头；桌面旁边并列办刊宣言与贴纸式入口，手机把入口收拢为菜单。",
          noteEn: "The hand-lettered name anchors the masthead. A mission line and sticker-like links flank it on desktop; mobile keeps the menu in the top row.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.7683
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.6878
            }
          }
        },
        {
          index: "02",
          nameZh: "筛选与搜索",
          nameEn: "Search and filters",
          layoutZh: "工具栏",
          layoutEn: "Filter controls",
          noteZh: "搜索框和题材、媒介等筛选在桌面并列；窄屏留出刊物简介，改用收拢的筛选入口。",
          noteEn: "Search sits beside topic and format filters on desktop. The narrow layout leaves space for the publication blurb and consolidates the filter controls.",
          bounds: {
            desktop: {
              topPct: 1.7683,
              heightPct: 1.7683
            },
            mobile: {
              topPct: 0.6878,
              heightPct: 1.1865
            }
          }
        },
        {
          index: "03",
          nameZh: "按期号浏览",
          nameEn: "Numbered story shelf",
          layoutZh: "故事网格",
          layoutEn: "Story grid",
          noteZh: "每篇以期号和月份开头，彩色方框包住原作图像，下接短标题、摘要；列表末端可以继续加载。",
          noteEn: "Each entry opens with issue number and month, then a square artwork, a short title and a summary. Readers can load more at the foot of the list.",
          bounds: {
            desktop: {
              topPct: 3.5367,
              heightPct: 88.211
            },
            mobile: {
              topPct: 1.8742,
              heightPct: 92.652
            }
          }
        },
        {
          index: "04",
          nameZh: "读者支持与订阅",
          nameEn: "Reader support and subscriptions",
          layoutZh: "分组链接",
          layoutEn: "Support and links",
          noteZh: "配插画的读者赞助、邮件订阅与站点链接为刊物收尾，窄屏链接组移到下一行。",
          noteEn: "Illustrated support, subscription and site-link groups close the publication; the link group drops to a new row on mobile.",
          bounds: {
            desktop: {
              topPct: 91.7477,
              heightPct: 8.2523
            },
            mobile: {
              topPct: 94.5263,
              heightPct: 5.4737
            }
          }
        }
      ]
    },
    {
      id: "about",
      titleZh: "编辑部与获奖记录",
      titleEn: "Newsroom and awards",
      path: "/about",
      url: "https://pudding.cool/about",
      desktopImg: "/catalog/pudding-cool/pages/about-desktop.jpg",
      mobileImg: "/catalog/pudding-cool/pages/about-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "刊物头部",
          nameEn: "Publication masthead",
          layoutZh: "刊头排版",
          layoutEn: "Masthead",
          noteZh: "手写字标是报头；桌面旁边并列办刊宣言与贴纸式入口，手机把入口收拢为菜单。",
          noteEn: "The hand-lettered name anchors the masthead. A mission line and sticker-like links flank it on desktop; mobile keeps the menu in the top row.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.265
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.6713
            }
          }
        },
        {
          index: "02",
          nameZh: "办刊缘起",
          nameEn: "Editorial mission",
          layoutZh: "标题导语",
          layoutEn: "Intro and FAQs",
          noteZh: "大号 About Us 和办刊介绍之后，用可展开的问题说明视觉报道及刊名来历。",
          noteEn: "A large About Us heading and mission statement lead to disclosure rows about visual essays and the publication’s name.",
          bounds: {
            desktop: {
              topPct: 2.265,
              heightPct: 11.6082
            },
            mobile: {
              topPct: 1.6713,
              heightPct: 10.4875
            }
          }
        },
        {
          index: "03",
          nameZh: "编辑部成员",
          nameEn: "Meet the team",
          layoutZh: "肖像阵列",
          layoutEn: "Team portraits",
          noteZh: "成员姓名和肖像组成编辑部名册，随后是合作、答疑和演讲的折叠入口。",
          noteEn: "Names and portraits form the newsroom roster, followed by disclosures about collaborators, office hours and talks.",
          bounds: {
            desktop: {
              topPct: 13.8732,
              heightPct: 17.4028
            },
            mobile: {
              topPct: 12.1588,
              heightPct: 19.0111
            }
          }
        },
        {
          index: "04",
          nameZh: "获奖档案",
          nameEn: "Awards archive",
          layoutZh: "三列表格",
          layoutEn: "Awards table",
          noteZh: "用 Award、Story 和 Year 三列对照奖项、作品和年份，窄屏内文字自然折行。",
          noteEn: "Three columns pair each award with its story and year; entries wrap within the mobile table.",
          bounds: {
            desktop: {
              topPct: 31.276,
              heightPct: 45.017
            },
            mobile: {
              topPct: 31.1699,
              heightPct: 43.7047
            }
          }
        },
        {
          index: "05",
          nameZh: "联系与合作",
          nameEn: "Contact and commissions",
          layoutZh: "竖排段落",
          layoutEn: "Text sections",
          noteZh: "招聘、联系及内容工作室邀请按顺序排列，读者不需退出本页找邮箱。",
          noteEn: "Open positions, contact details and the content studio are arranged in sequence before the shared footer.",
          bounds: {
            desktop: {
              topPct: 76.2929,
              heightPct: 13.137
            },
            mobile: {
              topPct: 74.8747,
              heightPct: 11.8384
            }
          }
        },
        {
          index: "06",
          nameZh: "读者支持与订阅",
          nameEn: "Reader support and subscriptions",
          layoutZh: "分组链接",
          layoutEn: "Support and links",
          noteZh: "配插画的读者赞助、邮件订阅与站点链接为刊物收尾，窄屏链接组移到下一行。",
          noteEn: "Illustrated support, subscription and site-link groups close the publication; the link group drops to a new row on mobile.",
          bounds: {
            desktop: {
              topPct: 89.43,
              heightPct: 10.57
            },
            mobile: {
              topPct: 86.7131,
              heightPct: 13.2869
            }
          }
        }
      ]
    },
    {
      id: "menu-story",
      titleZh: "历史菜单：开场",
      titleEn: "Menu history: opening scene",
      path: "/2026/06/menu-story/",
      url: "https://pudding.cool/2026/06/menu-story/",
      desktopImg: "/catalog/pudding-cool/pages/menu-story-desktop.jpg",
      mobileImg: "/catalog/pudding-cool/pages/menu-story-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "互动专题首屏",
          nameEn: "Interactive opening spread",
          layoutZh: "全屏翻页",
          layoutEn: "Fullscreen slide",
          noteZh: "用历史菜单作视觉线索，叠印开场提问及向右翻页提示。这是横向故事的第一幕，而非整篇的纵向拼图。",
          noteEn: "An opening question and rightward navigation cue sit over historical menu imagery. This is the first spread of a sideways story, not a vertical composite of every slide.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 100.0
            },
            mobile: {
              topPct: 0.0,
              heightPct: 100.0
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "masthead",
      index: "01",
      nameZh: "刊物报头",
      nameEn: "Publication masthead",
      selector: "header",
      bbox: "1440 × 120px (y: 0px)",
      img: "/catalog/pudding-cool/sections/01-masthead.jpg",
      noteZh: "手写报头字标居中，简介和导航分别落在左右。",
      noteEn: "The lettered wordmark is centered between the publication blurb and navigation."
    },
    {
      id: "filters",
      index: "02",
      nameZh: "浏览工具",
      nameEn: "Browsing tools",
      selector: ".ui.column-wide",
      bbox: "1440 × 80px (y: 144px)",
      img: "/catalog/pudding-cool/sections/02-filters.jpg",
      noteZh: "文字搜索和图标筛选留在独立的白色横行，无需遮挡作品。",
      noteEn: "The search field and illustrated filters share a white row independent of the stories."
    },
    {
      id: "first-issue-row",
      index: "03",
      nameZh: "首排专题",
      nameEn: "First issue row",
      selector: ".stories section > ul > li",
      bbox: "1440 × 593px (y: 240px)",
      img: "/catalog/pudding-cool/sections/03-first-issue-row.jpg",
      noteZh: "在并排的三个题材之间保持同一信息顺序，不同封面色使读者快速辨别各篇。",
      noteEn: "The three opening topics share an information order, while separate cover colours distinguish their stories."
    },
    {
      id: "reader-footer",
      index: "04",
      nameZh: "读者页脚",
      nameEn: "Reader footer",
      selector: "footer",
      bbox: "1440 × 460px (y: 6226px)",
      img: "/catalog/pudding-cool/sections/04-reader-footer.jpg",
      noteZh: "读者支持、邮件和资源链接采用插画分组，而非纯色链接墙。",
      noteEn: "Support, newsletter and resources use illustrations rather than a plain link wall."
    }
  ],
  measuredColors: [
    {
      roleZh: "白纸画布",
      roleEn: "Paper canvas",
      cssVar: "body",
      hex: "#FFFFFF",
      share: "page background"
    },
    {
      roleZh: "刊物墨色",
      roleEn: "Publication ink",
      cssVar: "h3.short",
      hex: "#262626",
      share: "story title"
    },
    {
      roleZh: "摘要灰色",
      roleEn: "Summary grey",
      cssVar: "p.tease",
      hex: "#6D6D6D",
      share: "story text and footer link hover"
    },
    {
      roleZh: "圣诞故事封面",
      roleEn: "Santa essay sleeve",
      cssVar: ".screenshot (dear santa)",
      hex: "#93C469",
      share: "issue #230 artwork"
    },
    {
      roleZh: "篮球专题封面",
      roleEn: "Basketball essay sleeve",
      cssVar: ".screenshot (wnba politics)",
      hex: "#B91C1C",
      share: "issue #229 artwork"
    },
    {
      roleZh: "圆周率封面",
      roleEn: "Pi essay sleeve",
      cssVar: ".screenshot (afterlife of pi)",
      hex: "#4045F3",
      share: "issue #228 artwork"
    }
  ],
  measuredTypography: [
    {
      level: "Issue title",
      detectedFamily: "Gooper SemiCondensed",
      freeAlternative: "Fraunces",
      size: "32px",
      weight: "500",
      lineHeight: "32px",
      tracking: "-0.8px",
      cssSnippet: "font: 500 32px/32px \"Gooper SemiCondensed\"; letter-spacing: -0.8px;"
    },
    {
      level: "Issue description",
      detectedFamily: "Atlas Grotesk",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/22.4px \"Atlas Grotesk\"; letter-spacing: normal;"
    },
    {
      level: "Issue number",
      detectedFamily: "Atlas Typewriter",
      freeAlternative: "IBM Plex Mono",
      size: "14px",
      weight: "400",
      lineHeight: "19.6px",
      tracking: "normal",
      cssSnippet: "font: 400 14px/19.6px \"Atlas Typewriter\"; letter-spacing: normal;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "刊头容器",
      targetEn: "Masthead container",
      radius: "0px",
      border: "0px none rgb(38, 38, 38)",
      shadow: "none",
      extra: "1280 × 120px on 1440px desktop",
      cssSnippet: "max-width: 1280px; padding: 32px 16px 16px;"
    },
    {
      targetZh: "编号胶囊",
      targetEn: "Issue chip",
      radius: "28px",
      border: "1px solid rgb(38, 38, 38)",
      shadow: "none",
      extra: "56 × 30px in both captured layouts",
      cssSnippet: "padding: 4px; border: 1px solid #262626; border-radius: 28px;"
    },
    {
      targetZh: "专题图框",
      targetEn: "Story sleeve",
      radius: "0px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "394 × 394px desktop; 358 × 358px mobile",
      cssSnippet: "aspect-ratio: 1; border-radius: 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "故事缩略图",
      targetEn: "Story artwork",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px none rgb(0, 0, 0)",
      restColor: "rgb(0, 0, 0)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px none rgb(0, 0, 0)",
      hoverColor: "rgb(0, 0, 0)",
      transition: "transform 0.25s, -webkit-transform 0.25s",
      cssSnippet: "transform: translateX(-50%) scale(1.05); transition: transform 0.25s;"
    },
    {
      targetZh: "页脚文字链接",
      targetEn: "Footer text link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px none rgb(38, 38, 38)",
      restColor: "rgb(38, 38, 38)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px none rgb(109, 109, 109)",
      hoverColor: "rgb(109, 109, 109)",
      transition: "all",
      cssSnippet: "color: #6D6D6D; text-decoration: underline 2px;"
    }
  ]
};
