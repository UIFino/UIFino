import type { CatalogScrapedData } from "@/core/design-md";

export const basementStudioScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "900px",
  pages: [
    {
      id: "home",
      titleZh: "实验目录",
      titleEn: "Experiment index",
      path: "/",
      url: "https://lab.basement.studio/",
      desktopImg: "/catalog/basement-studio/pages/home-desktop.jpg",
      mobileImg: "/catalog/basement-studio/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "首屏导语",
          nameEn: "Studio introduction",
          layoutZh: "标识说明",
          layoutEn: "Mark and intro",
          noteZh: "实心 b. 方标与两段欢迎说明先后排列，顶部留白属于导语。",
          noteEn: "A square b. and two short paragraphs introduce the lab; its top inset stays in this section.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 5.2158
            },
            mobile: {
              topPct: 0.0,
              heightPct: 4.8995
            }
          }
        },
        {
          index: "02",
          nameZh: "参考链接",
          nameEn: "Useful links",
          layoutZh: "纵向列表",
          layoutEn: "Link list",
          noteZh: "七行外部参考保留相同的链节图标；手机上说明自然折行。",
          noteEn: "Seven resource links reuse one chain glyph; their labels wrap on the phone.",
          bounds: {
            desktop: {
              topPct: 5.2158,
              heightPct: 8.798
            },
            mobile: {
              topPct: 4.8995,
              heightPct: 8.1554
            }
          }
        },
        {
          index: "03",
          nameZh: "实验 77–52",
          nameEn: "Experiments 77–52",
          layoutZh: "编号索引",
          layoutEn: "Numbered index",
          noteZh: "目录由 77 倒数，首段从草地实例到计算机视觉；图中只列实验标题。",
          noteEn: "The directory starts at 77 and counts down; compact titles identify each experiment.",
          bounds: {
            desktop: {
              topPct: 14.0138,
              heightPct: 29.1067
            },
            mobile: {
              topPct: 13.0549,
              heightPct: 33.3961
            }
          }
        },
        {
          index: "04",
          nameZh: "实验 51–26",
          nameEn: "Experiments 51–26",
          layoutZh: "编号索引",
          layoutEn: "Numbered index",
          noteZh: "从第 51 项 Rapid image layers animation 开始，数字与标题同列，不额外加分类图。",
          noteEn: "The middle run starts at 51, Rapid image layers animation. It keeps the same number/title treatment.",
          bounds: {
            desktop: {
              topPct: 43.1205,
              heightPct: 28.4472
            },
            mobile: {
              topPct: 46.451,
              heightPct: 27.9104
            }
          }
        },
        {
          index: "05",
          nameZh: "实验 25–1",
          nameEn: "Experiments 25–1",
          layoutZh: "编号索引",
          layoutEn: "Numbered index",
          noteZh: "第 25 项 Ring 起到最早实验，结束后只留原站底部边距。",
          noteEn: "The final run starts at 25, Ring, and ends with the original bottom inset.",
          bounds: {
            desktop: {
              topPct: 71.5677,
              heightPct: 28.4323
            },
            mobile: {
              topPct: 74.3614,
              heightPct: 25.6386
            }
          }
        }
      ]
    },
    {
      id: "canvas",
      titleZh: "线框画布",
      titleEn: "Wireframe canvas",
      path: "/experiments/68.3d-on-2d-canvas-renderer.tsx",
      url: "https://lab.basement.studio/experiments/68.3d-on-2d-canvas-renderer.tsx",
      desktopImg: "/catalog/basement-studio/pages/canvas-desktop.jpg",
      mobileImg: "/catalog/basement-studio/pages/canvas-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全屏线框实验",
          nameEn: "Full-viewport wireframe",
          layoutZh: "画布叠层",
          layoutEn: "Canvas overlay",
          noteZh: "三色坐标轴和运动线框绘于同一张画布；左上角返回与标题、左下角源码入口覆盖其上。",
          noteEn: "A moving wireframe and three colored axes share one native canvas; the return/title and source affordances overlay it.",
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
      id: "intro",
      index: "01",
      nameZh: "标识与导语",
      nameEn: "Mark and welcome",
      selector: "main [class*=\"logo\"]",
      bbox: "1440 × 348px (y: 0px)",
      img: "/catalog/basement-studio/sections/01-intro.jpg",
      noteZh: "实心 b. 方标与两段欢迎说明先后排列，顶部留白属于导语。",
      noteEn: "A square b. and two short paragraphs introduce the lab; its top inset stays in this section."
    },
    {
      id: "resources",
      index: "02",
      nameZh: "参考资料列",
      nameEn: "Resource rows",
      selector: "main ul",
      bbox: "1440 × 587px (y: 348px)",
      img: "/catalog/basement-studio/sections/02-links.jpg",
      noteZh: "七行外部参考保留相同的链节图标；手机上说明自然折行。",
      noteEn: "Seven resource links reuse one chain glyph; their labels wrap on the phone."
    },
    {
      id: "newest",
      index: "03",
      nameZh: "目录开篇",
      nameEn: "Index opening",
      selector: "main ol > li",
      bbox: "1440 × 555px (y: 935px)",
      img: "/catalog/basement-studio/sections/03-index.jpg",
      noteZh: "保留栏目题头和起首七个完整编号行。",
      noteEn: "The section heading and first seven full numbered rows."
    }
  ],
  measuredColors: [
    {
      roleZh: "页面黑底",
      roleEn: "Canvas black",
      hex: "#000000",
      cssVar: "computed CSS",
      share: "home wrapper and experiment canvas; corroborated on the lossless capture"
    },
    {
      roleZh: "资源面板",
      roleEn: "Panel fill",
      hex: "#0F0F0F",
      cssVar: "computed CSS",
      share: "directory cards; corroborated on the lossless capture"
    },
    {
      roleZh: "行线与圆标",
      roleEn: "Rules and counters",
      hex: "#262626",
      cssVar: "computed CSS",
      share: "directory separators and number chips; corroborated on the lossless capture"
    },
    {
      roleZh: "正文及线框",
      roleEn: "Type and wireframe",
      hex: "#FFFFFF",
      cssVar: "computed CSS",
      share: "home text and canvas edges; corroborated on the lossless capture"
    },
    {
      roleZh: "横轴红",
      roleEn: "X axis",
      hex: "#FF0000",
      cssVar: "2D canvas strokeStyle",
      share: "first-party 2D canvas axes; corroborated on the lossless capture"
    },
    {
      roleZh: "纵轴绿",
      roleEn: "Y axis",
      hex: "#00FF00",
      cssVar: "2D canvas strokeStyle",
      share: "first-party 2D canvas axes; corroborated on the lossless capture"
    },
    {
      roleZh: "深度轴蓝",
      roleEn: "Z axis",
      hex: "#0000FF",
      cssVar: "2D canvas strokeStyle",
      share: "first-party 2D canvas axes; corroborated on the lossless capture"
    }
  ],
  measuredTypography: [
    {
      level: "Experiment title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "36px",
      tracking: "normal",
      cssSnippet: "font: 400 24px/36px Inter;"
    },
    {
      level: "Index heading",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "600",
      lineHeight: "27px",
      tracking: "normal",
      cssSnippet: "font: 600 18px/27px Inter;"
    },
    {
      level: "Introductory body",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/24px Inter;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "内容容器",
      targetEn: "Index container",
      radius: "0px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "Desktop 900 × 6528px; padding 0px 28px.",
      cssSnippet: "border-radius: 0px; padding: 0px 28px;"
    },
    {
      targetZh: "导语面板",
      targetEn: "Welcome panel",
      radius: "8px",
      border: "1px solid rgb(38, 38, 38)",
      shadow: "none",
      extra: "Desktop 844 × 122px; padding 20px.",
      cssSnippet: "border-radius: 8px; padding: 20px;"
    },
    {
      targetZh: "编号圆标",
      targetEn: "Number chip",
      radius: "50%",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "Desktop 32 × 32px; padding 0px.",
      cssSnippet: "border-radius: 50%; padding: 0px;"
    },
    {
      targetZh: "实验行",
      targetEn: "Experiment row",
      radius: "0px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "Desktop 842 × 73px; padding 0px.",
      cssSnippet: "border-radius: 0px; padding: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "导语链接（悬停不变）",
      targetEn: "Inline link (no change)",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(229, 231, 235)",
      restColor: "rgb(255, 255, 255)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "No visual CSS change observed after 350 ms; cursor: pointer.",
      cssSnippet: "main p a:hover { color: rgb(255, 255, 255); background-color: rgba(0, 0, 0, 0); text-decoration: underline; }"
    },
    {
      targetZh: "画布返回（悬停不变）",
      targetEn: "Back link (no change)",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(229, 231, 235)",
      restColor: "rgb(255, 255, 255)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "No visual CSS change observed after 350 ms; cursor: pointer.",
      cssSnippet: "a:hover { color: rgb(255, 255, 255); background-color: rgba(0, 0, 0, 0); text-decoration: none; }"
    }
  ]
};
