import type { CatalogScrapedData } from "@/core/design-md";

export const transitAppScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "1440px",
  pages: [
    {
      id: "home",
      titleZh: "公共交通应用首页",
      titleEn: "Public transit app",
      path: "/",
      url: "https://transitapp.com/",
      desktopImg: "/catalog/transit-app/pages/home-desktop.jpg",
      mobileImg: "/catalog/transit-app/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告与导航",
          nameEn: "Announcement and navigation",
          layoutZh: "双层横栏",
          layoutEn: "Banner and nav",
          noteZh: "年度行程公告置于顶部，桌面分列标志、栏目和语言选择，手机用菜单收起栏目。",
          noteEn:
            "The annual trip recap sits above the brand bar. Desktop separates the mark, links and language control; mobile collapses the links.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.0363
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.9093
            }
          }
        },
        {
          index: "02",
          nameZh: "无车城市街景",
          nameEn: "The car-free city",
          layoutZh: "场景首屏",
          layoutEn: "City scene",
          noteZh: "标题下是行动按钮，街景拼贴让地铁、公交和骑行围绕同一个目的地。",
          noteEn:
            "The download action sits under the headline, framed by subway, bus and bicycle imagery.",
          bounds: {
            desktop: {
              topPct: 1.0363,
              heightPct: 8.1307
            },
            mobile: {
              topPct: 0.9093,
              heightPct: 4.3761
            }
          }
        },
        {
          index: "03",
          nameZh: "路线与乘客功能",
          nameEn: "Routes and rider tools",
          layoutZh: "色块长卡",
          layoutEn: "Feature panels",
          noteZh:
            "绿色路线界面、金黄社区反馈和橙色上报依次出现。手机把桌面的多个功能标签改为逐块讲解。",
          noteEn:
            "Green service information gives way to yellow community feedback and orange reporting. Desktop tabs become successive mobile explanations.",
          bounds: {
            desktop: {
              topPct: 9.167,
              heightPct: 28.1786
            },
            mobile: {
              topPct: 5.2854,
              heightPct: 35.4388
            }
          }
        },
        {
          index: "04",
          nameZh: "新增功能",
          nameEn: "New features",
          layoutZh: "横滑卡组",
          layoutEn: "Feature shelf",
          noteZh: "三张白卡分别指向行程分享、行程历史和自定义时段，窄屏展示横向的下一项。",
          noteEn:
            "White cards link to trip sharing, trip history and custom hours. On narrow screens, the next card peeks into view.",
          bounds: {
            desktop: {
              topPct: 37.3456,
              heightPct: 5.8589
            },
            mobile: {
              topPct: 40.7242,
              heightPct: 3.7672
            }
          }
        },
        {
          index: "05",
          nameZh: "城市与乘客短评",
          nameEn: "Cities and rider reviews",
          layoutZh: "图文跑马",
          layoutEn: "City and reviews",
          noteZh: "城市示例把当地街景与线路信息合成一张图，下接按城市标注的乘客评价。",
          noteEn:
            "A city collage pairs a streetscape with transit lines above a strip of attributed rider reviews.",
          bounds: {
            desktop: {
              topPct: 43.2045,
              heightPct: 10.2431
            },
            mobile: {
              topPct: 44.4914,
              heightPct: 9.15
            }
          }
        },
        {
          index: "06",
          nameZh: "经费与隐私",
          nameEn: "Funding and privacy",
          layoutZh: "图文对照",
          layoutEn: "Image and copy",
          noteZh: "由谁付费和为什么不追踪广告分别说明；手机把拼贴和说明纵向排列。",
          noteEn:
            "An illustration and short text entries explain funding and the choice not to track riders for advertising.",
          bounds: {
            desktop: {
              topPct: 53.4476,
              heightPct: 9.1271
            },
            mobile: {
              topPct: 53.6413,
              heightPct: 9.1094
            }
          }
        },
        {
          index: "07",
          nameZh: "交通机构合作",
          nameEn: "Agency partnerships",
          layoutZh: "三栏色卡",
          layoutEn: "Partner panels",
          noteZh: "用蓝色卡片说明本地化、触达乘客和反馈，再用运营机构标识印证合作。",
          noteEn:
            "Blue panels explain customization, rider reach and feedback, followed by partner agency marks.",
          bounds: {
            desktop: {
              topPct: 62.5747,
              heightPct: 11.6979
            },
            mobile: {
              topPct: 62.7507,
              heightPct: 13.9076
            }
          }
        },
        {
          index: "08",
          nameZh: "团队愿景",
          nameEn: "Team vision",
          layoutZh: "图文分栏",
          layoutEn: "Mission spread",
          noteZh: "用段落和城市生活拼贴说明团队为什么选择公共交通，保留阅读全文入口。",
          noteEn:
            "A short statement and a city-life collage introduce the team’s vision and link to the full manifesto.",
          bounds: {
            desktop: {
              topPct: 74.2726,
              heightPct: 8.051
            },
            mobile: {
              topPct: 76.6583,
              heightPct: 8.127
            }
          }
        },
        {
          index: "09",
          nameZh: "报道与更新",
          nameEn: "Transit stories",
          layoutZh: "文章卡列",
          layoutEn: "Story shelf",
          noteZh: "带日期和标题的横向文章卡，进入交通机构合作与产品记录。",
          noteEn: "Dated, illustrated articles link to agency partnerships and product stories.",
          bounds: {
            desktop: {
              topPct: 82.3236,
              heightPct: 7.6126
            },
            mobile: {
              topPct: 84.7853,
              heightPct: 5.8131
            }
          }
        },
        {
          index: "10",
          nameZh: "应用下载",
          nameEn: "Download callout",
          layoutZh: "居中操作",
          layoutEn: "Store actions",
          noteZh: "引述之后只摆商店入口；没有注册表单。",
          noteEn: "A quotation leads to app store actions without a registration form.",
          bounds: {
            desktop: {
              topPct: 89.9362,
              heightPct: 3.7266
            },
            mobile: {
              topPct: 90.5984,
              heightPct: 2.7929
            }
          }
        },
        {
          index: "11",
          nameZh: "订阅与站点目录",
          nameEn: "Newsletter and links",
          layoutZh: "分组页尾",
          layoutEn: "Grouped footer",
          noteZh: "桃色底部把邮件订阅和帮助、合作、政策等站点链接分组。",
          noteEn:
            "The peach footer separates the newsletter form from help, partnerships and policy links.",
          bounds: {
            desktop: {
              topPct: 93.6628,
              heightPct: 6.3372
            },
            mobile: {
              topPct: 93.3912,
              heightPct: 6.6088
            }
          }
        }
      ]
    },
    {
      id: "nyc",
      titleZh: "纽约交通目录",
      titleEn: "NYC transit directory",
      path: "/en/region/nyc",
      url: "https://transitapp.com/en/region/nyc",
      desktopImg: "/catalog/transit-app/pages/nyc-desktop.jpg",
      mobileImg: "/catalog/transit-app/pages/nyc-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "地区导航栏",
          nameEn: "Region navigation",
          layoutZh: "单行导航",
          layoutEn: "Single-row nav",
          noteZh: "标志与一级链接位于同一行，手机只保留标志和菜单；下面留白归入城市介绍。",
          noteEn:
            "The wordmark and primary links form one row. Mobile keeps the mark and menu; the space below belongs to the city introduction.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.664
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.4986
            }
          }
        },
        {
          index: "02",
          nameZh: "纽约地区介绍",
          nameEn: "Introducing New York",
          layoutZh: "地区首屏",
          layoutEn: "Region hero",
          noteZh: "国家返回链接、Hello, NYC 标题、说明和当地视觉内容介绍服务范围。",
          noteEn:
            "A country link, Hello, NYC heading, description and local imagery introduce the region.",
          bounds: {
            desktop: {
              topPct: 3.664,
              heightPct: 23.7124
            },
            mobile: {
              topPct: 2.4986,
              heightPct: 23.7365
            }
          }
        },
        {
          index: "03",
          nameZh: "交通运营方",
          nameEn: "Transit operators",
          layoutZh: "运营目录",
          layoutEn: "Agency directory",
          noteZh: "从机场线到渡轮、铁路和公交，用可点选的运营方名称索引本地服务。",
          noteEn: "Linked agency names cover airport connections, ferries, rail and buses.",
          bounds: {
            desktop: {
              topPct: 27.3764,
              heightPct: 31.9046
            },
            mobile: {
              topPct: 26.2351,
              heightPct: 40.6587
            }
          }
        },
        {
          index: "04",
          nameZh: "当地产品说明",
          nameEn: "About the local app",
          layoutZh: "窄栏正文",
          layoutEn: "Reading column",
          noteZh: "目录之后另起小节解释应用如何服务纽约乘客，不打断目录查找。",
          noteEn:
            "A separate reading block describes the app for New Yorkers without interrupting the directory.",
          bounds: {
            desktop: {
              topPct: 59.281,
              heightPct: 8.1576
            },
            mobile: {
              topPct: 66.8938,
              heightPct: 9.4265
            }
          }
        },
        {
          index: "05",
          nameZh: "规划与下载",
          nameEn: "Plan or download",
          layoutZh: "下载模块",
          layoutEn: "Download panel",
          noteZh: "大号下载文案之后给出设备或行程规划入口；手机改为紧凑下载按钮。",
          noteEn:
            "The desktop download prompt includes device and trip-planning options; mobile uses a compact download action.",
          bounds: {
            desktop: {
              topPct: 67.4386,
              heightPct: 21.7076
            },
            mobile: {
              topPct: 76.3203,
              heightPct: 10.335
            }
          }
        },
        {
          index: "06",
          nameZh: "地区页脚",
          nameEn: "Regional footer",
          layoutZh: "链接分组",
          layoutEn: "Link groups",
          noteZh: "页末按站点、团队、合作等类别组织导航，不混入线路清单。",
          noteEn:
            "Footer groups organize site, team and partner links separately from transport operators.",
          bounds: {
            desktop: {
              topPct: 89.1462,
              heightPct: 10.8538
            },
            mobile: {
              topPct: 86.6553,
              heightPct: 13.3447
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nav",
      index: "01",
      nameZh: "公告与导航",
      nameEn: "Announcement and brand bar",
      selector: 'nav[data-framer-name="Desktop"]',
      bbox: "1440 × 104px (y: 0px)",
      img: "/catalog/transit-app/sections/01-nav.jpg",
      noteZh: "年度公告与水平字标、栏目和语言切换。",
      noteEn: "The yearly recap sits above the wordmark, site links and language switch."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "无车出行首屏",
      nameEn: "The car-free opening",
      selector: 'header[data-framer-name="Header"]',
      bbox: "1440 × 816px (y: 104px)",
      img: "/catalog/transit-app/sections/02-hero.jpg",
      noteZh: "公交、地铁、自行车和线路拼贴把标题、按钮围在中央。",
      noteEn: "Bus, subway, bicycle and route collages frame the centered headline and action."
    },
    {
      id: "features",
      index: "03",
      nameZh: "新增功能横架",
      nameEn: "Latest features",
      selector: '[data-framer-name="New features"]',
      bbox: "1440 × 460px (y: 3748px)",
      img: "/catalog/transit-app/sections/03-features.jpg",
      noteZh: "分享、历史和自定义时段各配一幅小图。",
      noteEn: "Sharing, history and custom hours each have an illustration."
    },
    {
      id: "partners",
      index: "04",
      nameZh: "合作方支柱",
      nameEn: "Partner capabilities",
      selector: '[data-framer-name^="Partners: pillar"]',
      bbox: "1440 × 448px (y: 6584px)",
      img: "/catalog/transit-app/sections/04-partners.jpg",
      noteZh: "三张蓝色卡片分开解释定制、用户触达和反馈。",
      noteEn: "Three blue cards separately explain customization, audience reach and feedback."
    },
    {
      id: "footer",
      index: "05",
      nameZh: "订阅与页脚",
      nameEn: "Newsletter and footer",
      selector: "footer",
      bbox: "1440 × 636px (y: 9400px)",
      img: "/catalog/transit-app/sections/05-footer.jpg",
      noteZh: "桃色区域先邀请订阅，再列网站导航和社交信息。",
      noteEn: "A peach newsletter invitation leads into site and social links."
    }
  ],
  measuredColors: [
    {
      roleZh: "天空页标题",
      roleEn: "Opening headline",
      cssVar: "header h1",
      hex: "#12452B",
      share: "hero title and introductory copy"
    },
    {
      roleZh: "明绿操作",
      roleEn: "Download green",
      cssVar: 'a[data-framer-name="Large - no icon"]',
      hex: "#27A559",
      share: "home download button"
    },
    {
      roleZh: "白色卡面",
      roleEn: "White feature card",
      cssVar: '[data-framer-name="Feature card"]',
      hex: "#FFFFFF",
      share: "new feature shelf"
    },
    {
      roleZh: "杏色评语",
      roleEn: "Peach review card",
      cssVar: '[data-framer-name="Review block"]',
      hex: "#FFEEE6",
      share: "review ticker"
    },
    {
      roleZh: "机构蓝色",
      roleEn: "Agency blue",
      cssVar: '[data-framer-name="Partners: pillar 1"]',
      hex: "#024A99",
      share: "agency pillars"
    },
    {
      roleZh: "页底桃色",
      roleEn: "Footer peach",
      cssVar: "footer",
      hex: "#FFDECC",
      share: "footer backdrop"
    },
    {
      roleZh: "底部浅粉",
      roleEn: "Footer blush",
      cssVar: '[data-framer-name="Top background"]',
      hex: "#FDF5F2",
      share: "footer surface"
    }
  ],
  measuredTypography: [
    {
      level: "Opening heading",
      detectedFamily: "Puffin Transit ExtraBold",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "800",
      lineHeight: "72px",
      tracking: "normal",
      cssSnippet: 'font: 800 72px/72px "Puffin Transit ExtraBold";'
    },
    {
      level: "Section heading",
      detectedFamily: "Puffin Transit ExtraBold",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "800",
      lineHeight: "60px",
      tracking: "normal",
      cssSnippet: 'font: 800 60px/60px "Puffin Transit ExtraBold";'
    },
    {
      level: "Opening description",
      detectedFamily: "Puffin Transit Regular",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "400",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: 'font: 400 24px/32px "Puffin Transit Regular";'
    },
    {
      level: "Navigation label",
      detectedFamily: "Puffin Transit Bold",
      freeAlternative: "Plus Jakarta Sans",
      size: "16px",
      weight: "700",
      lineHeight: "16px",
      tracking: "normal",
      cssSnippet: 'font: 700 16px/16px "Puffin Transit Bold";'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "导航栏目",
      targetEn: "Navigation pill",
      radius: "32px",
      border: "0px none rgb(0, 0, 238)",
      shadow: "none",
      extra: "89 × 40px at 1440px desktop",
      cssSnippet: "padding: 12px 20px; border-radius: 32px;"
    },
    {
      targetZh: "下载按钮",
      targetEn: "Download button",
      radius: "32px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "202 × 56px at 1440px desktop",
      cssSnippet: "padding: 16px 24px; border-radius: 32px;"
    },
    {
      targetZh: "新功能卡",
      targetEn: "Feature card",
      radius: "32px",
      border: "0px none rgb(0, 0, 238)",
      shadow: "none",
      extra: "344 × 300px at 1440px desktop",
      cssSnippet: "padding: 32px; border-radius: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "导航入口",
      targetEn: "Navigation item",
      restBg: "rgba(255, 255, 255, 0)",
      restBorder: "0px none rgb(0, 0, 238)",
      restColor: "rgb(18, 69, 43)",
      hoverBg: "rgba(255, 255, 255, 0.32)",
      hoverBorder: "0px none rgb(0, 0, 238)",
      hoverColor: "rgb(18, 69, 43)",
      transition: "all",
      cssSnippet: "background-color: rgba(255,255,255,.32);"
    },
    {
      targetZh: "下载按钮",
      targetEn: "Download button",
      restBg: "rgb(39, 165, 89)",
      restBorder: "0px none rgb(0, 0, 0)",
      restColor: "rgb(255, 255, 255)",
      hoverBg: "rgb(37, 141, 80)",
      hoverBorder: "0px none rgb(0, 0, 0)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "all",
      cssSnippet: "background-color: #258D50;"
    },
    {
      targetZh: "新功能卡",
      targetEn: "New feature card",
      restBg: "rgb(255, 255, 255)",
      restBorder: "0px none rgb(0, 0, 238)",
      restColor: "rgb(0, 0, 238)",
      hoverBg: "rgb(255, 255, 255)",
      hoverBorder: "0px none rgb(0, 0, 238)",
      hoverColor: "rgb(0, 0, 238)",
      transition: "all",
      cssSnippet: "transform: scale(1.03);"
    }
  ]
};
