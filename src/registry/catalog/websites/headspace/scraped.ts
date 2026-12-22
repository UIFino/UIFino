import type { CatalogScrapedData } from "@/core/design-md";

export const headspaceScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "1380px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.headspace.com/",
      desktopImg: "/catalog/headspace/pages/home-desktop.jpg",
      mobileImg: "/catalog/headspace/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告与导航栏",
          nameEn: "Announcement and nav",
          layoutZh: "双层横栏",
          layoutEn: "Two-tier bar",
          noteZh: "黄色礼品公告独占一行；下方是白底品牌栏，手机保留橙色图标、试用按钮和菜单。",
          noteEn:
            "The yellow gift strip has its own row. The white header below keeps the orange mark, trial button and menu on mobile.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.5837
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.4025
            }
          }
        },
        {
          index: "02",
          nameZh: "两种服务入口",
          nameEn: "Two routes into care",
          layoutZh: "双卡分流",
          layoutEn: "Choice panels",
          noteZh:
            "同一条轮播标题下，用不等宽的卡片区分冥想应用和在线治疗：前者展示手机与练习，后者展示视频通话。手机纵向排列。",
          noteEn:
            "One rotating headline introduces unequal panels for the app and for therapy. A practice screen and a video call distinguish the two; the panels stack on mobile.",
          bounds: {
            desktop: {
              topPct: 1.5837,
              heightPct: 8.1249
            },
            mobile: {
              topPct: 1.4025,
              heightPct: 10.8633
            }
          }
        },
        {
          index: "03",
          nameZh: "按需求浏览",
          nameEn: "Choose a goal",
          layoutZh: "图标清单",
          layoutEn: "Goal links",
          noteZh:
            "把减压、睡眠等六种需求写成短动词，每行右侧用小插画和箭头指路；桌面三列，手机单列。",
          noteEn:
            "Six short goal labels pair a small illustration with a right arrow. Three desktop columns become one list on a phone.",
          bounds: {
            desktop: {
              topPct: 9.7085,
              heightPct: 5.428
            },
            mobile: {
              topPct: 12.2658,
              heightPct: 8.4722
            }
          }
        },
        {
          index: "04",
          nameZh: "应用内容演示",
          nameEn: "Inside the app",
          layoutZh: "标签轮播",
          layoutEn: "Tabbed carousel",
          noteZh: "先选引导冥想、睡眠等栏目，再看当前栏目的一块大色板；手机把说明放在设备图上方。",
          noteEn:
            "A row of tabs selects one large color panel for a practice area. On mobile the description sits above the device image.",
          bounds: {
            desktop: {
              topPct: 15.1366,
              heightPct: 10.9709
            },
            mobile: {
              topPct: 20.738,
              heightPct: 11.0702
            }
          }
        },
        {
          index: "05",
          nameZh: "会员故事与企业入口",
          nameEn: "Members and employers",
          layoutZh: "证言图卡",
          layoutEn: "Quotes and panel",
          noteZh:
            "表情插画引出会员引言，下一块蓝色面板切到面向企业的服务。用照片与品牌标识隔开两类受众。",
          noteEn:
            "Faces introduce member quotes. A blue employer panel follows, using photographs and partner marks to signal the change of audience.",
          bounds: {
            desktop: {
              topPct: 26.1074,
              heightPct: 24.65
            },
            mobile: {
              topPct: 31.8083,
              heightPct: 22.8417
            }
          }
        },
        {
          index: "06",
          nameZh: "内容库与使用规模",
          nameEn: "Library and membership",
          layoutZh: "卡片横轨",
          layoutEn: "Card rail",
          noteZh: "插画封面组成可横向浏览的内容库，蓝色会员面板把试用按钮和使用规模放在同一区域。",
          noteEn:
            "Illustrated covers form a horizontally browsable library, followed by a blue membership panel with a trial action and usage figures.",
          bounds: {
            desktop: {
              topPct: 50.7574,
              heightPct: 18.5908
            },
            mobile: {
              topPct: 54.65,
              heightPct: 15.8524
            }
          }
        },
        {
          index: "07",
          nameZh: "常见问题与试用",
          nameEn: "Questions and trial",
          layoutZh: "折叠问答",
          layoutEn: "FAQ and action",
          noteZh: "每条问题以细线和加号收尾；下方黄色弧形区用单个蓝色按钮结束主内容。",
          noteEn:
            "Hairlines and plus signs organize the questions. A yellow, curved closing section answers with one blue action.",
          bounds: {
            desktop: {
              topPct: 69.3482,
              heightPct: 20.14
            },
            mobile: {
              topPct: 70.5024,
              heightPct: 15.9099
            }
          }
        },
        {
          index: "08",
          nameZh: "订阅邮件与站点索引",
          nameEn: "Newsletter and directory",
          layoutZh: "分组索引",
          layoutEn: "Grouped directory",
          noteZh:
            "浅米底先放邮件订阅，再列产品、服务和下载入口；手机将链接组收成手风琴。最下方深色细条收纳法律与语言链接。",
          noteEn:
            "A pale newsletter block precedes product links and app badges. Link groups fold on mobile; the dark bottom rail holds utilities.",
          bounds: {
            desktop: {
              topPct: 89.4882,
              heightPct: 10.5118
            },
            mobile: {
              topPct: 86.4122,
              heightPct: 13.5878
            }
          }
        }
      ]
    },
    {
      id: "meditation",
      titleZh: "冥想练习与入门",
      titleEn: "Meditation",
      path: "/meditation",
      url: "https://www.headspace.com/meditation",
      desktopImg: "/catalog/headspace/pages/meditation-desktop.jpg",
      mobileImg: "/catalog/headspace/pages/meditation-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告与导航栏",
          nameEn: "Announcement and nav",
          layoutZh: "双层横栏",
          layoutEn: "Two-tier bar",
          noteZh: "黄色礼品公告独占一行；下方是白底品牌栏，手机保留橙色图标、试用按钮和菜单。",
          noteEn:
            "The yellow gift strip has its own row. The white header below keeps the orange mark, trial button and menu on mobile.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.3732
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.5633
            }
          }
        },
        {
          index: "02",
          nameZh: "入门音频与应用实景",
          nameEn: "Introduction and audio",
          layoutZh: "图文分栏",
          layoutEn: "Audio and devices",
          noteZh:
            "黄色首屏把短文、试听控件和试用按钮排在一侧，用两张手机界面说明练习如何播放；手机上下排列。",
          noteEn:
            "A yellow introduction pairs copy, an audio sample and a trial action with two app screens. The same pieces stack vertically on mobile.",
          bounds: {
            desktop: {
              topPct: 2.3732,
              heightPct: 14.9097
            },
            mobile: {
              topPct: 1.5633,
              heightPct: 14.9795
            }
          }
        },
        {
          index: "03",
          nameZh: "入门文章与知识索引",
          nameEn: "Beginner guides and index",
          layoutZh: "学习导航",
          layoutEn: "Learning index",
          noteZh: "带表情插图的短文解释不同练习方法，后接按目的编排的文章链接组，并保留分页入口。",
          noteEn:
            "Expressive thumbnails introduce practice concepts before grouped article links and pagination invite a deeper read.",
          bounds: {
            desktop: {
              topPct: 17.2829,
              heightPct: 31.1436
            },
            mobile: {
              topPct: 16.5428,
              heightPct: 35.9047
            }
          }
        },
        {
          index: "04",
          nameZh: "练习内容轮播",
          nameEn: "Practice library",
          layoutZh: "练习卡片",
          layoutEn: "Practice cards",
          noteZh: "用不同底色的方形插画区分感恩、身体扫描等练习；手机把封面缩成标题左侧的小图。",
          noteEn:
            "Square art separates everyday gratitude, body scan and other practices. Mobile turns the covers into thumbnails beside the labels.",
          bounds: {
            desktop: {
              topPct: 48.4265,
              heightPct: 8.8564
            },
            mobile: {
              topPct: 52.4475,
              heightPct: 9.3798
            }
          }
        },
        {
          index: "05",
          nameZh: "订阅选择与延伸阅读",
          nameEn: "Plans and further reading",
          layoutZh: "方案推荐",
          layoutEn: "Plans and reading",
          noteZh: "黄色场景将年付与月付选项嵌在应用介绍里，随后用独立缩略图把读者带回文章分类。",
          noteEn:
            "A yellow panel pairs app imagery with annual and monthly choices. Separate illustrated topic links then take readers back to articles.",
          bounds: {
            desktop: {
              topPct: 57.2829,
              heightPct: 26.9647
            },
            mobile: {
              topPct: 61.8273,
              heightPct: 23.0267
            }
          }
        },
        {
          index: "06",
          nameZh: "订阅邮件与站点索引",
          nameEn: "Newsletter and directory",
          layoutZh: "分组索引",
          layoutEn: "Grouped directory",
          noteZh:
            "浅米底先放邮件订阅，再列产品、服务和下载入口；手机将链接组收成手风琴。最下方深色细条收纳法律与语言链接。",
          noteEn:
            "A pale newsletter block precedes product links and app badges. Link groups fold on mobile; the dark bottom rail holds utilities.",
          bounds: {
            desktop: {
              topPct: 84.2476,
              heightPct: 15.7524
            },
            mobile: {
              topPct: 84.8539,
              heightPct: 15.1461
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "公告与导航",
      nameEn: "Offer and navigation",
      selector: ".banner-image, header",
      bbox: "1440 × 138px @ y=0px",
      img: "/catalog/headspace/sections/01-header.jpg",
      noteZh: "礼品公告、橙色品牌标志、文字导航与蓝色试用按钮。",
      noteEn: "The gift strip, orange mark, text navigation and blue trial button."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "双服务首屏",
      nameEn: "App and therapy",
      selector: '[data-testid="hero-v3"]',
      bbox: "1440 × 708px @ y=138px",
      img: "/catalog/headspace/sections/02-hero.jpg",
      noteZh: "不等宽双卡分别展示冥想播放器与视频治疗。",
      noteEn: "Unequal panels distinguish the practice player from a video call."
    },
    {
      id: "goals",
      index: "03",
      nameZh: "按需求选择",
      nameEn: "Browse by goal",
      selector: ".css-wc2mcx",
      bbox: "1440 × 473px @ y=846px",
      img: "/catalog/headspace/sections/03-goals.jpg",
      noteZh: "以用户目标为单位，六个短入口带小插画和箭头。",
      noteEn: "Six short illustrated routes lead with what the visitor wants to do."
    },
    {
      id: "practice",
      index: "04",
      nameZh: "引导练习演示",
      nameEn: "Guided practice",
      selector: ".css-fvg637",
      bbox: "1440 × 900px @ y=1319px",
      img: "/catalog/headspace/sections/04-practice.jpg",
      noteZh: "标签控件、粉色功能面板与真实应用截图。",
      noteEn: "Tabs introduce a pink guided-practice panel and an app screen."
    },
    {
      id: "partners",
      index: "05",
      nameZh: "企业服务卡",
      nameEn: "Employer panel",
      selector: ".css-wmbgey",
      bbox: "1440 × 802px @ y=3358px",
      img: "/catalog/headspace/sections/05-partners.jpg",
      noteZh: "蓝色色面将合作标识、员工照片与企业入口放在一起。",
      noteEn: "A blue surface groups partner marks, staff portraits and employer actions."
    },
    {
      id: "footer",
      index: "06",
      nameZh: "资源与下载",
      nameEn: "Footer directory",
      selector: "footer",
      bbox: "1440 × 634px @ y=8080px",
      img: "/catalog/headspace/sections/06-footer.jpg",
      noteZh: "从分栏资源索引到深色语言与法律细栏。",
      noteEn: "The full resource directory and dark utility rail."
    }
  ],
  measuredColors: [
    {
      roleZh: "白色画布",
      roleEn: "White canvas",
      cssVar: "html",
      hex: "#FFFFFF",
      share: "root canvas"
    },
    {
      roleZh: "服务卡片",
      roleEn: "Service panels",
      cssVar: ".css-37k3ha",
      hex: "#F9F4F2",
      share: "23.9% of sampled background area"
    },
    {
      roleZh: "试用主操作",
      roleEn: "Trial action",
      cssVar: ".css-11fbkag",
      hex: "#0061EF",
      share: "also used by employer panel"
    },
    {
      roleZh: "冥想演示",
      roleEn: "Meditation demo",
      cssVar: "guided practice panel",
      hex: "#FFA1CC",
      share: "12.1% of sampled background area"
    },
    {
      roleZh: "黄色横幅",
      roleEn: "Sunny strip",
      cssVar: "closing CTA panel",
      hex: "#FFCE00",
      share: "4.1% of sampled background area"
    },
    {
      roleZh: "标题与按钮",
      roleEn: "Headings and buttons",
      cssVar: ".css-mm7nkn, .css-8nz8fv",
      hex: "#2D2C2B",
      share: "heading foreground and panel action"
    },
    {
      roleZh: "结构细线",
      roleEn: "Hairline border",
      cssVar: "goal link border",
      hex: "#E2DED9",
      share: "6 sampled borders"
    },
    {
      roleZh: "品牌橙",
      roleEn: "Brand mark",
      cssVar: "header logo SVG .st1",
      hex: "#FF7E1D",
      share: "official SVG path fill"
    }
  ],
  measuredTypography: [
    {
      level: "Hero line",
      detectedFamily: "Headspace Apercu",
      freeAlternative: "DM Sans",
      size: "52px",
      weight: "700",
      lineHeight: "57.2px",
      tracking: "-1.56px",
      cssSnippet: 'font: 700 52px/57.2px "Headspace Apercu", sans-serif; letter-spacing: -1.56px;'
    },
    {
      level: "Feature heading",
      detectedFamily: "Headspace Apercu",
      freeAlternative: "DM Sans",
      size: "48px",
      weight: "700",
      lineHeight: "48px",
      tracking: "-1.44px",
      cssSnippet: 'font: 700 48px/48px "Headspace Apercu", sans-serif; letter-spacing: -1.44px;'
    },
    {
      level: "Goal label",
      detectedFamily: "Headspace Apercu",
      freeAlternative: "DM Sans",
      size: "24px",
      weight: "400",
      lineHeight: "28.8px",
      tracking: "-0.72px",
      cssSnippet: 'font: 400 24px/28.8px "Headspace Apercu", sans-serif; letter-spacing: -0.72px;'
    },
    {
      level: "Offer strip",
      detectedFamily: "Headspace Apercu",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "500",
      lineHeight: "26px",
      tracking: "-0.18px",
      cssSnippet: 'font: 500 18px/26px "Headspace Apercu", sans-serif; letter-spacing: -0.18px;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "品牌导航",
      targetEn: "Marketing header",
      radius: "0px",
      border: "0",
      shadow: "none",
      extra: "80px desktop; 64px mobile, excluding the separate offer strip",
      cssSnippet: "height: 80px; padding: 0 48px;"
    },
    {
      targetZh: "导航试用按钮",
      targetEn: "Header trial button",
      radius: "32px",
      border: "2px solid transparent",
      shadow: "rgba(65, 61, 69, 0.2) 0px 2px 0px 0px",
      extra: "48px high; measured 124px wide",
      cssSnippet: "height: 48px; border-radius: 32px; padding: 14.3px 24px;"
    },
    {
      targetZh: "首屏应用面板",
      targetEn: "App choice panel",
      radius: "24px",
      border: "0",
      shadow: "none",
      extra: "914px × 497px at the 1440px breakpoint",
      cssSnippet: "border-radius: 24px; padding: 30px 25px 0; background: #F9F4F2;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "导航试用",
      targetEn: "Header trial",
      restBg: "#0061EF",
      restColor: "#FFFFFF",
      restBorder: "2px solid rgba(0, 0, 0, 0)",
      hoverBg: "#0040EA",
      hoverColor: "#FFFFFF",
      hoverBorder: "2px solid rgba(0, 0, 0, 0)",
      transition: "150ms cubic-bezier(0.32, 0.94, 0.6, 1)",
      cssSnippet: "background-color: #0040EA; color: #FFFFFF;"
    },
    {
      targetZh: "应用试用",
      targetEn: "App trial",
      restBg: "#2D2C2B",
      restColor: "#FFFFFF",
      restBorder: "2px solid rgba(0, 0, 0, 0)",
      hoverBg: "#141313",
      hoverColor: "#FFFFFF",
      hoverBorder: "2px solid rgba(0, 0, 0, 0)",
      transition: "150ms cubic-bezier(0.32, 0.94, 0.6, 1)",
      cssSnippet: "background-color: #141313; color: #FFFFFF;"
    },
    {
      targetZh: "登录链接",
      targetEn: "Login link",
      restBg: "transparent",
      restColor: "#2D2C2B",
      restBorder: "2px solid rgba(0, 0, 0, 0)",
      hoverBg: "transparent",
      hoverColor: "#44423F",
      hoverBorder: "2px solid rgba(0, 0, 0, 0)",
      transition: "150ms cubic-bezier(0.32, 0.94, 0.6, 1)",
      cssSnippet: "background-color: transparent; color: #44423F;"
    }
  ]
};
