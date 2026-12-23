import type { CatalogScrapedData } from "@/core/design-md";

export const storybookScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "1120px (course shell); 800px (desktop lesson article)",
  pages: [
    {
      id: "home",
      titleZh: "课程总览",
      titleEn: "Course overview",
      path: "/tutorials/intro-to-storybook/",
      url: "https://storybook.js.org/tutorials/intro-to-storybook/",
      desktopImg: "/catalog/storybook/pages/home-desktop.jpg",
      mobileImg: "/catalog/storybook/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站与课程顶栏",
          nameEn: "Global and course header",
          layoutZh: "双层顶栏",
          layoutEn: "Two-tier header",
          noteZh: "两行共 112px：第一行是站点入口，第二行回到上一级；课文另有框架和语言选择。",
          noteEn: "A 112px two-tier header separates site navigation from the parent tutorial. Lessons add framework and language selectors.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.9646
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.2913
            }
          }
        },
        {
          index: "02",
          nameZh: "紫色课程首屏",
          nameEn: "Violet course introduction",
          layoutZh: "图文并排",
          layoutEn: "Art and copy",
          noteZh: "桌面把浮动书页放在文字右边；窄屏上书页先出现，标题、语言选项及课程统计随后排列。",
          noteEn: "The book illustration sits to the right on desktop and above the title, languages and course counts on the phone.",
          bounds: {
            desktop: {
              topPct: 3.9646,
              heightPct: 25.6283
            },
            mobile: {
              topPct: 2.2913,
              heightPct: 17.3077
            }
          }
        },
        {
          index: "03",
          nameZh: "章节目录与课程样例",
          nameEn: "Syllabus and project preview",
          layoutZh: "双栏转堆叠",
          layoutEn: "Split to stack",
          noteZh: "左列按序号列出十章，右列展示 Taskbox 与课程署名；手机把样例移到完整目录下方。",
          noteEn: "Ten numbered chapters share the desktop row with the Taskbox preview and credits. Mobile places the preview after the complete syllabus.",
          bounds: {
            desktop: {
              topPct: 29.5929,
              heightPct: 51.3275
            },
            mobile: {
              topPct: 19.599,
              heightPct: 59.554
            }
          }
        },
        {
          index: "04",
          nameZh: "订阅与资源索引",
          nameEn: "Community and resources",
          layoutZh: "订阅索引",
          layoutEn: "Form and links",
          noteZh: "先给邮件订阅与社区入口，再列文档和项目链接；手机将资源组纵向排列。",
          noteEn: "The signup and community shortcuts precede grouped project links, which stack vertically on mobile.",
          bounds: {
            desktop: {
              topPct: 80.9204,
              heightPct: 19.0796
            },
            mobile: {
              topPct: 79.153,
              heightPct: 20.847
            }
          }
        }
      ]
    },
    {
      id: "setup",
      titleZh: "React 入门课",
      titleEn: "React setup lesson",
      path: "/tutorials/intro-to-storybook/react/en/get-started/",
      url: "https://storybook.js.org/tutorials/intro-to-storybook/react/en/get-started/",
      desktopImg: "/catalog/storybook/pages/setup-desktop.jpg",
      mobileImg: "/catalog/storybook/pages/setup-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站与课程顶栏",
          nameEn: "Global and course header",
          layoutZh: "双层顶栏",
          layoutEn: "Two-tier header",
          noteZh: "两行共 112px：第一行是站点入口，第二行回到上一级；课文另有框架和语言选择。",
          noteEn: "A 112px two-tier header separates site navigation from the parent tutorial. Lessons add framework and language selectors.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.1461
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.3554
            }
          }
        },
        {
          index: "02",
          nameZh: "章节索引与课前说明",
          nameEn: "Chapter index and introduction",
          layoutZh: "章节导读",
          layoutEn: "Index and intro",
          noteZh: "桌面课程链接沿左栏排列，课文先图解组件与应用；手机先显示章节索引，再显示课文标题。",
          noteEn: "On desktop the chapter index flanks a diagram of component development. On mobile the index comes before the article heading.",
          bounds: {
            desktop: {
              topPct: 3.1461,
              heightPct: 15.5337
            },
            mobile: {
              topPct: 2.3554,
              heightPct: 18.9275
            }
          }
        },
        {
          index: "03",
          nameZh: "安装与验证",
          nameEn: "Setup and verification",
          layoutZh: "图解命令",
          layoutEn: "Commands + diagram",
          noteZh: "两组命令随后接开发环境的对比图；说明在代码外，区块内部才使用等宽字。",
          noteEn: "Two command groups lead into the app and component explorer comparison; monospace stays inside the command blocks.",
          bounds: {
            desktop: {
              topPct: 18.6798,
              heightPct: 36.1798
            },
            mobile: {
              topPct: 21.2829,
              heightPct: 30.1577
            }
          }
        },
        {
          index: "04",
          nameZh: "提交步骤",
          nameEn: "Commit the setup",
          layoutZh: "分步命令",
          layoutEn: "Command sequence",
          noteZh: "每次操作都有自己的短命令区，保持四次提交准备步骤的先后关系。",
          noteEn: "Four short command blocks separate the shell actions instead of combining instructions and comments.",
          bounds: {
            desktop: {
              topPct: 54.8596,
              heightPct: 18.2022
            },
            mobile: {
              topPct: 51.4406,
              heightPct: 14.8055
            }
          }
        },
        {
          index: "05",
          nameZh: "同步与下一章",
          nameEn: "Sync and continue",
          layoutZh: "章节衔接",
          layoutEn: "Chapter handoff",
          noteZh: "代码版本链接、下一章入口和编辑原稿链接位于正文末尾。",
          noteEn: "Revision links, the next lesson and the edit-source link sit after the chapter.",
          bounds: {
            desktop: {
              topPct: 73.0618,
              heightPct: 11.7978
            },
            mobile: {
              topPct: 66.2461,
              heightPct: 12.3238
            }
          }
        },
        {
          index: "06",
          nameZh: "订阅与资源索引",
          nameEn: "Community and resources",
          layoutZh: "订阅索引",
          layoutEn: "Form and links",
          noteZh: "先给邮件订阅与社区入口，再列文档和项目链接；手机将资源组纵向排列。",
          noteEn: "The signup and community shortcuts precede grouped project links, which stack vertically on mobile.",
          bounds: {
            desktop: {
              topPct: 84.8596,
              heightPct: 15.1404
            },
            mobile: {
              topPct: 78.5699,
              heightPct: 21.4301
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "course-entry",
      index: "01",
      nameZh: "课程入口",
      nameEn: "Course introduction",
      selector: "main > div:first-child",
      bbox: "1440 × 724px (y: 112px)",
      img: "/catalog/storybook/sections/01-course-entry.jpg",
      noteZh: "书页与课程入口共享同一整块紫底。",
      noteEn: "The illustration and entry action share one uninterrupted violet surface."
    },
    {
      id: "syllabus-start",
      index: "02",
      nameZh: "目录与样例",
      nameEn: "Syllabus and example",
      selector: "main h2",
      bbox: "1440 × 807px (y: 878px)",
      img: "/catalog/storybook/sections/02-syllabus-start.jpg",
      noteZh: "两列标题下分别是编号目录与 Taskbox 的示例界面。",
      noteEn: "The paired titles introduce a numbered syllabus and the course-built Taskbox interface."
    },
    {
      id: "resources",
      index: "03",
      nameZh: "订阅与资源",
      nameEn: "Community resources",
      selector: "footer",
      bbox: "1440 × 539px (y: 2286px)",
      img: "/catalog/storybook/sections/03-resources.jpg",
      noteZh: "订阅表单和站点资源为所有课文提供统一收尾。",
      noteEn: "The signup form and grouped resources form a consistent end to each lesson."
    },
    {
      id: "relationship",
      index: "04",
      nameZh: "组件与应用",
      nameEn: "Component and app",
      selector: "main h1",
      bbox: "1440 × 491px (y: 154px)",
      img: "/catalog/storybook/sections/04-relationship.jpg",
      noteZh: "章节索引旁的标题、导语与图解以同宽课文栏呈现。",
      noteEn: "The chapter title, introduction and relationship diagram use one reading column beside the index."
    },
    {
      id: "install",
      index: "05",
      nameZh: "安装示例",
      nameEn: "Install example",
      selector: "main h2:first-of-type",
      bbox: "1440 × 415px (y: 645px)",
      img: "/catalog/storybook/sections/05-install.jpg",
      noteZh: "安装说明和命令块之间有明确的文字与代码层级。",
      noteEn: "Explanatory prose gives way to an inset monospace block."
    },
    {
      id: "commit",
      index: "06",
      nameZh: "四个提交步骤",
      nameEn: "Commit sequence",
      selector: "main h2:last-of-type",
      bbox: "1440 × 626px (y: 1932px)",
      img: "/catalog/storybook/sections/06-commit.jpg",
      noteZh: "四个短命令和穿插的提示构成逐步操作说明。",
      noteEn: "Four short shell blocks are separated by plain-language prompts."
    }
  ],
  measuredColors: [
    {
      roleZh: "课程紫底",
      roleEn: "Course violet",
      cssVar: "background-color",
      hex: "#6F2CAC",
      share: "49.5% sampled backgrounds"
    },
    {
      roleZh: "页脚底色",
      roleEn: "Footer background",
      cssVar: "background-color",
      hex: "#F6F9FC",
      share: "32.6% sampled backgrounds"
    },
    {
      roleZh: "白色页面",
      roleEn: "Article white",
      cssVar: "background-color",
      hex: "#FFFFFF",
      share: "17.5% sampled backgrounds"
    },
    {
      roleZh: "链接和动作",
      roleEn: "Action blue",
      cssVar: "color",
      hex: "#1EA7FD",
      share: "2 text nodes in the sampled course page"
    },
    {
      roleZh: "正文深灰",
      roleEn: "Body ink",
      cssVar: "color",
      hex: "#333333",
      share: "123 sampled text nodes"
    },
    {
      roleZh: "次级文字",
      roleEn: "Secondary ink",
      cssVar: "color",
      hex: "#5C6870",
      share: "17 sampled text nodes"
    },
    {
      roleZh: "命令底色",
      roleEn: "Code surface",
      cssVar: "background-color",
      hex: "#F8F8F8",
      share: "React setup, computed on all six pre elements"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Nunito Sans",
      size: "40px",
      weight: "700",
      lineHeight: "48px",
      tracking: "-0.4px",
      freeAlternative: "Inter",
      cssSnippet: "font: 700 40px/48px 'Nunito Sans';"
    },
    {
      level: "H2 Section",
      detectedFamily: "Nunito Sans",
      size: "24px",
      weight: "700",
      lineHeight: "32px",
      tracking: "normal",
      freeAlternative: "Inter",
      cssSnippet: "font: 700 24px/32px 'Nunito Sans';"
    },
    {
      level: "Body Copy",
      detectedFamily: "Nunito Sans",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      freeAlternative: "Inter",
      cssSnippet: "font: 400 16px/28px 'Nunito Sans';"
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      size: "13px",
      weight: "500",
      lineHeight: "18px",
      tracking: "normal",
      freeAlternative: "JetBrains Mono",
      cssSnippet: "font: 500 13px/18px 'monospace';"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "双层顶栏",
      targetEn: "Two-tier header",
      radius: "0px",
      border: "0px none rgb(51, 51, 51)",
      shadow: "none",
      extra: "1440 × 112 CSS px on desktop; padding 0px.",
      cssSnippet: "border-radius: 0px; padding: 0px;"
    },
    {
      targetZh: "开课按钮",
      targetEn: "Course entry button",
      radius: "42px",
      border: "0px none rgb(30, 167, 253)",
      shadow: "none",
      extra: "200 × 40 CSS px on desktop; padding 13px 20px.",
      cssSnippet: "border-radius: 42px; padding: 13px 20px;"
    },
    {
      targetZh: "编号章节",
      targetEn: "Numbered chapter",
      radius: "5px",
      border: "1px solid rgba(0, 0, 0, 0.1)",
      shadow: "none",
      extra: "498 × 82 CSS px on desktop; padding 20px 28px.",
      cssSnippet: "border-radius: 5px; padding: 20px 28px;"
    },
    {
      targetZh: "命令块",
      targetEn: "Command block",
      radius: "3px",
      border: "0px none rgb(51, 51, 51)",
      shadow: "none",
      extra: "800 × 42 CSS px on desktop; padding 11px 16px.",
      cssSnippet: "border-radius: 3px; padding: 11px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "搜索边框",
      targetEn: "Search border",
      restBg: "rgba(0, 0, 0, 0)",
      restColor: "rgb(255, 255, 255)",
      restBorder: "1px solid rgba(255, 255, 255, 0.2)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverColor: "rgb(255, 255, 255)",
      hoverBorder: "1px solid rgb(115, 130, 140)",
      transition: "all",
      cssSnippet: "button:hover { color: rgb(255, 255, 255); border: 1px solid rgb(115, 130, 140); }"
    },
    {
      targetZh: "课程入口",
      targetEn: "Course entry link",
      restBg: "rgba(0, 0, 0, 0)",
      restColor: "rgb(30, 167, 253)",
      restBorder: "0px none rgb(30, 167, 253)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverColor: "rgb(2, 151, 245)",
      hoverBorder: "0px none rgb(2, 151, 245)",
      transition: "transform 0.15s ease-out, color 0.15s ease-out",
      cssSnippet: "a[href*=\"get-started\"]:hover { color: rgb(2, 151, 245); border: 0px none rgb(2, 151, 245); }"
    },
    {
      targetZh: "章节卡片",
      targetEn: "Syllabus card",
      restBg: "rgb(255, 255, 255)",
      restColor: "rgb(51, 51, 51)",
      restBorder: "1px solid rgba(0, 0, 0, 0.1)",
      hoverBg: "rgb(255, 255, 255)",
      hoverColor: "rgb(51, 51, 51)",
      hoverBorder: "1px solid rgba(30, 167, 253, 0.5)",
      transition: "background 0.15s ease-out, border 0.15s ease-out, transform 0.15s ease-out",
      cssSnippet: "a[href*=\"simple-component\"]:hover { color: rgb(51, 51, 51); border: 1px solid rgba(30, 167, 253, 0.5); }"
    }
  ]
};
