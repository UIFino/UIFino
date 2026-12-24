import type { CatalogScrapedData } from "@/core/design-md";
export const sympyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth:
    "Desktop exact 1440 CSS px (main article x352/w736; sidebar 304px; TOC x1136/w240). Native phone 390px: article x16/w358 and header 49px. DPR2; document widths 1440 and 390 with no global horizontal overflow.",
  pages: [
    {
      id: "calculus",
      titleZh: "微积分",
      titleEn: "Calculus",
      path: "/latest/tutorials/intro-tutorial/calculus.html",
      url: "https://docs.sympy.org/latest/tutorials/intro-tutorial/calculus.html",
      desktopImg: "/catalog/sympy/pages/calculus-desktop.jpg",
      mobileImg: "/catalog/sympy/pages/calculus-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "微积分教程头部",
          nameEn: "Calculus introduction",
          layoutZh: "教程头部",
          layoutEn: "Study introduction",
          noteZh: "真实标题、引言、首个静态符号初始化代码；桌面文档导航左置，手机原生49px顶栏。",
          noteEn:
            "Actual heading, introduction and first static setup example. Desktop navigation is lateral; phone has the native 49px top strip.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.384504
            },
            mobile: {
              topPct: 0.0,
              heightPct: 3.763978
            }
          }
        },
        {
          index: "02",
          nameZh: "导数章节",
          nameEn: "Derivatives",
          layoutZh: "代码公式",
          layoutEn: "Code and math",
          noteZh: "导数示例的解释、原生等宽输出与MathJax内联公式交错。",
          noteEn:
            "Derivative explanations alternate with the native monospaced output and inline MathJax.",
          bounds: {
            desktop: {
              topPct: 3.384504,
              heightPct: 18.675209
            },
            mobile: {
              topPct: 3.763978,
              heightPct: 18.300719
            }
          }
        },
        {
          index: "03",
          nameZh: "积分与数值积分",
          nameEn: "Integrals and numeric integration",
          layoutZh: "长文代码",
          layoutEn: "Article and code",
          noteZh: "真实定积分、不定积分与数值积分小节，白底公式及淡绿代码块。",
          noteEn:
            "Actual definite, indefinite and numeric integration sections alternate white math and pale-green code.",
          bounds: {
            desktop: {
              topPct: 22.059712,
              heightPct: 38.595431
            },
            mobile: {
              topPct: 22.064696,
              heightPct: 37.470048
            }
          }
        },
        {
          index: "04",
          nameZh: "极限与级数",
          nameEn: "Limits and series",
          layoutZh: "垂直章节",
          layoutEn: "Vertical sections",
          noteZh: "极限与Series Expansion为真实两个连续二级标题。",
          noteEn: "Limits and Series Expansion are the actual consecutive second-level headings.",
          bounds: {
            desktop: {
              topPct: 60.655143,
              heightPct: 23.401426
            },
            mobile: {
              topPct: 59.534744,
              heightPct: 23.162939
            }
          }
        },
        {
          index: "05",
          nameZh: "有限差分",
          nameEn: "Finite differences",
          layoutZh: "长文公式",
          layoutEn: "Formula article",
          noteZh: "有限差分结尾的静态示例保留自然段落间距。",
          noteEn: "The finite-difference examples retain their original paragraphs and spacing.",
          bounds: {
            desktop: {
              topPct: 84.05657,
              heightPct: 14.287441
            },
            mobile: {
              topPct: 82.697684,
              heightPct: 15.634984
            }
          }
        },
        {
          index: "06",
          nameZh: "上下篇与页脚",
          nameEn: "Related pages and footer",
          layoutZh: "链接页脚",
          layoutEn: "Related links",
          noteZh: "实际上一篇、下一篇及版权和源站框架署名。",
          noteEn: "Actual previous/next tutorial links, copyright and source theme credit.",
          bounds: {
            desktop: {
              topPct: 98.344011,
              heightPct: 1.655989
            },
            mobile: {
              topPct: 98.332668,
              heightPct: 1.667332
            }
          }
        }
      ]
    },
    {
      id: "matrices",
      titleZh: "矩阵",
      titleEn: "Matrices",
      path: "/latest/tutorials/intro-tutorial/matrices.html",
      url: "https://docs.sympy.org/latest/tutorials/intro-tutorial/matrices.html",
      desktopImg: "/catalog/sympy/pages/matrices-desktop.jpg",
      mobileImg: "/catalog/sympy/pages/matrices-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "矩阵教程头部",
          nameEn: "Matrices introduction",
          layoutZh: "教程头部",
          layoutEn: "Study introduction",
          noteZh: "原生矩阵列式与代码输出；完整桌面导航和手机自然布局。",
          noteEn:
            "Native matrix display and static code output with desktop navigation and natural phone layout.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 10.146699
            },
            mobile: {
              topPct: 0.0,
              heightPct: 10.42752
            }
          }
        },
        {
          index: "02",
          nameZh: "基本操作",
          nameEn: "Basic operations",
          layoutZh: "分层章节",
          layoutEn: "Nested sections",
          noteZh: "实际形状、读写行列的二级和三级标题。",
          noteEn: "Actual shape, accessing and deleting/inserting rows and columns headings.",
          bounds: {
            desktop: {
              topPct: 10.146699,
              heightPct: 12.194377
            },
            mobile: {
              topPct: 10.42752,
              heightPct: 11.982138
            }
          }
        },
        {
          index: "03",
          nameZh: "方法与构造",
          nameEn: "Methods and constructors",
          layoutZh: "代码分组",
          layoutEn: "Code groups",
          noteZh: "连续基本方法与矩阵构造示例保持原生绿色底板。",
          noteEn:
            "Consecutive basic methods and constructors retain their genuine pale-green panels.",
          bounds: {
            desktop: {
              topPct: 22.341076,
              heightPct: 20.364711
            },
            mobile: {
              topPct: 22.409658,
              heightPct: 17.720996
            }
          }
        },
        {
          index: "04",
          nameZh: "高级方法",
          nameEn: "Advanced methods",
          layoutZh: "代码公式",
          layoutEn: "Code and math",
          noteZh: "真实行列式、RREF、零空间、列空间和特征值子章节。",
          noteEn: "Actual determinant, RREF, nullspace, columnspace and eigenvalue sections.",
          bounds: {
            desktop: {
              topPct: 42.705786,
              heightPct: 31.713529
            },
            mobile: {
              topPct: 40.130654,
              heightPct: 31.009675
            }
          }
        },
        {
          index: "05",
          nameZh: "零检验与脚注",
          nameEn: "Zero testing and footnotes",
          layoutZh: "长文脚注",
          layoutEn: "Article footnotes",
          noteZh: "保留原作者真实提示、实验代码静态展示及文献链接，未访问外部链接。",
          noteEn:
            "Preserves actual author explanations, static example code and citation links; outside links were not visited.",
          bounds: {
            desktop: {
              topPct: 74.419315,
              heightPct: 24.195192
            },
            mobile: {
              topPct: 71.140329,
              heightPct: 27.354668
            }
          }
        },
        {
          index: "06",
          nameZh: "上下篇与页脚",
          nameEn: "Related pages and footer",
          layoutZh: "链接页脚",
          layoutEn: "Related links",
          noteZh: "退回Solvers、前往Advanced Expression Manipulation以及真实版权。",
          noteEn:
            "Actual previous Solvers and next Advanced Expression Manipulation links plus copyright.",
          bounds: {
            desktop: {
              topPct: 98.614507,
              heightPct: 1.385493
            },
            mobile: {
              topPct: 98.494997,
              heightPct: 1.505003
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "derivatives",
      index: "01",
      nameZh: "教程导数与入门",
      nameEn: "Introduction and derivatives",
      selector: "article > section; #derivatives, 0–#integrals",
      bbox: "1440 × 1825px",
      img: "/catalog/sympy/sections/01-derivatives.jpg",
      noteZh: "原始首屏、白底数学文字、淡绿代码与深绿真实左栏。",
      noteEn:
        "Actual first screen, mathematical text, pale-green code and real dark-green lateral navigation."
    },
    {
      id: "integrals",
      index: "02",
      nameZh: "积分与数值积分",
      nameEn: "Integrals and numeric integration",
      selector: "#integrals through #numeric-integration",
      bbox: "1440 × 3193px",
      img: "/catalog/sympy/sections/02-integrals.jpg",
      noteZh: "完整连续积分与数值积分段落；不重建任意公式或执行示例。",
      noteEn:
        "Complete consecutive integrals and numerical integration; no reconstructed formulas or executed examples."
    },
    {
      id: "limits-and-series",
      index: "03",
      nameZh: "极限级数及结尾",
      nameEn: "Limits, series and conclusion",
      selector: "#limits through #finite-differences + footer",
      bbox: "1440 × 3255px",
      img: "/catalog/sympy/sections/03-limits-and-series.jpg",
      noteZh: "从真实极限标题至页脚，包含级数和有限差分。",
      noteEn:
        "From the actual Limits heading to the footer, including series and finite differences."
    },
    {
      id: "matrix-intro",
      index: "04",
      nameZh: "矩阵入门与操作",
      nameEn: "Matrices and basic operations",
      selector: "article > section; #basic-operations, 0–#basic-methods",
      bbox: "1440 × 2193px",
      img: "/catalog/sympy/sections/04-matrix-intro.jpg",
      noteZh: "实测矩阵排版、shape以及行列操作；保留实际示例。",
      noteEn: "Measured matrix typography, shape, and row/column operations with actual examples."
    },
    {
      id: "matrix-constructors",
      index: "05",
      nameZh: "基本方法与构造",
      nameEn: "Methods and constructors",
      selector: "#basic-methods through #matrix-constructors",
      bbox: "1440 × 1999px",
      img: "/catalog/sympy/sections/05-matrix-constructors.jpg",
      noteZh: "真实代码板群、原始矩阵输出及分层标题。",
      noteEn: "Actual code-panel groups, original matrix outputs and nested headings."
    },
    {
      id: "advanced-matrices",
      index: "06",
      nameZh: "矩阵高级方法",
      nameEn: "Advanced matrix methods",
      selector: "#advanced-methods through #eigenvalues-eigenvectors-and-diagonalization",
      bbox: "1440 × 3113px",
      img: "/catalog/sympy/sections/06-advanced-matrices.jpg",
      noteZh: "真实行列式、RREF、零空间、列空间、特征值区间。",
      noteEn: "Real determinant, RREF, nullspace, columnspace and eigenvalue content."
    },
    {
      id: "zero-testing",
      index: "07",
      nameZh: "零检验和文献链接",
      nameEn: "Zero testing and citations",
      selector: "#possible-issues through footer",
      bbox: "1440 × 2511px",
      img: "/catalog/sympy/sections/07-zero-testing.jpg",
      noteZh: "保留原生可横滑代码布局、真实脚注和版权。",
      noteEn: "Preserves native horizontally scrollable code, the actual citations and copyright."
    }
  ],
  measuredColors: [
    {
      roleZh: "文档白底",
      roleEn: "Document canvas",
      cssVar: "computed body background",
      hex: "#FFFFFF",
      share: "53.10199%"
    },
    {
      roleZh: "淡绿代码板",
      roleEn: "Pale green code",
      cssVar: "computed .highlight background",
      hex: "#EEFFCC",
      share: "23.00019%"
    },
    {
      roleZh: "深绿文档侧栏",
      roleEn: "Green topic sidebar",
      cssVar: "computed .sidebar-drawer background",
      hex: "#3B5526",
      share: "19.19062%"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Article text",
      cssVar: "computed article color",
      hex: "#000000",
      share: "0.95247%"
    },
    {
      roleZh: "次级灰色",
      roleEn: "Muted footer text",
      cssVar: "computed .bottom-of-page color",
      hex: "#53555B",
      share: "0.01701%"
    },
    {
      roleZh: "浅灰边框",
      roleEn: "Subtle divider",
      cssVar: "computed .bottom-of-page border color",
      hex: "#EEEBEE",
      share: "0.06525%"
    },
    {
      roleZh: "链接绿色",
      roleEn: "Document link",
      cssVar: "computed article a.reference.internal color",
      hex: "#307748",
      share: "0.03189%"
    },
    {
      roleZh: "深绿选中",
      roleEn: "Current topic fill",
      cssVar: "observed selected topic background",
      hex: "#2F431E",
      share: "0.46490%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 tutorial title",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
      freeAlternative: "Inter",
      size: "40px",
      weight: "700",
      lineHeight: "50px",
      tracking: "normal",
      cssSnippet:
        'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"; font-size: 40px; font-weight: 700; line-height: 50px; letter-spacing: normal;'
    },
    {
      level: "H2 chapter title",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
      freeAlternative: "Inter",
      size: "32px",
      weight: "700",
      lineHeight: "40px",
      tracking: "normal",
      cssSnippet:
        'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"; font-size: 32px; font-weight: 700; line-height: 40px; letter-spacing: normal;'
    },
    {
      level: "H3 matrix subtopic",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "30px",
      tracking: "normal",
      cssSnippet:
        'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"; font-size: 24px; font-weight: 700; line-height: 30px; letter-spacing: normal;'
    },
    {
      level: "Body text",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet:
        'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"; font-size: 16px; font-weight: 400; line-height: 24px; letter-spacing: normal;'
    },
    {
      level: "Code output",
      detectedFamily:
        '"DejaVu Sans Mono", SFMono-Regular, Menlo, Consolas, Monaco, "Liberation Mono", "Lucida Console", monospace',
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "16.8px",
      tracking: "normal",
      cssSnippet:
        'font-family: "DejaVu Sans Mono", SFMono-Regular, Menlo, Consolas, Monaco, "Liberation Mono", "Lucida Console", monospace; font-size: 14px; font-weight: 400; line-height: 16.8px; letter-spacing: normal;'
    },
    {
      level: "Sidebar topic link",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
      freeAlternative: "Inter",
      size: "14px",
      weight: "700",
      lineHeight: "16px",
      tracking: "normal",
      cssSnippet:
        'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"; font-size: 14px; font-weight: 700; line-height: 16px; letter-spacing: normal;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "文档主题侧栏",
      targetEn: "Topic sidebar",
      radius: "0px",
      border:
        "0px 1px 0px 0px none solid none none rgb(0, 0, 0) rgb(255, 255, 255) rgb(0, 0, 0) rgb(0, 0, 0)",
      shadow: "none",
      extra: "304.00 × 8272.69 CSS px; x0.00 y0.00; padding 0px; overflow-x visible",
      cssSnippet: "border-radius: 0px; box-shadow: none; padding: 0px;"
    },
    {
      targetZh: "桌面正文容器",
      targetEn: "Desktop article",
      radius: "0px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "736.00 × 8060.80 CSS px; x352.00 y28.00; padding 0px; overflow-x visible",
      cssSnippet: "border-radius: 0px; box-shadow: none; padding: 0px;"
    },
    {
      targetZh: "手机正文容器",
      targetEn: "Phone article",
      radius: "0px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "358.00 × 9724.80 CSS px; x16.00 y77.00; padding 0px; overflow-x visible",
      cssSnippet: "border-radius: 0px; box-shadow: none; padding: 0px;"
    },
    {
      targetZh: "静态代码板",
      targetEn: "Code panel",
      radius: "3.2px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "736.00 × 70.39 CSS px; x352.00 y182.00; padding 0px; overflow-x visible",
      cssSnippet: "border-radius: 3.2px; box-shadow: none; padding: 0px;"
    },
    {
      targetZh: "矩阵注释框",
      targetEn: "Matrix note",
      radius: "3.2px",
      border: "0px 0px 0px 3px none none none solid rgb(0, 0, 0)",
      shadow: "rgba(0, 0, 0, 0.05) 0px 3.2px 8px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
      extra: "736.00 × 73.58 CSS px; x352.00 y4862.38; padding 0px 8px 8px; overflow-x hidden",
      cssSnippet:
        "border-radius: 3.2px; box-shadow: rgba(0, 0, 0, 0.05) 0px 3.2px 8px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px; padding: 0px 8px 8px;"
    },
    {
      targetZh: "手机固定顶栏",
      targetEn: "Phone top strip",
      radius: "0px",
      border: "0px 0px 1px none none solid rgb(0, 0, 0) rgb(0, 0, 0) rgb(238, 235, 238)",
      shadow: "none",
      extra: "390.00 × 49.00 CSS px; x0.00 y0.00; padding 0px; overflow-x visible",
      cssSnippet: "border-radius: 0px; box-shadow: none; padding: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "侧栏主题链接",
      targetEn: "Sidebar topic",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(255, 255, 255)",
      restColor: "rgb(255, 255, 255)",
      hoverBg: "rgb(82, 131, 58)",
      hoverBorder: "rgb(255, 255, 255)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "all",
      cssSnippet:
        "/* actual .sidebar-tree a.reference.internal hover */ background-color: rgb(82, 131, 58); color: rgb(255, 255, 255); border-color: rgb(255, 255, 255); text-decoration-line: none;"
    },
    {
      targetZh: "正文函数链接",
      targetEn: "Article function link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(48, 119, 72)",
      restColor: "rgb(48, 119, 72)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(48, 119, 72)",
      hoverColor: "rgb(48, 119, 72)",
      transition: "all",
      cssSnippet:
        "/* actual article p a.reference.internal hover */ background-color: rgba(0, 0, 0, 0); color: rgb(48, 119, 72); border-color: rgb(48, 119, 72); text-decoration-line: underline;"
    },
    {
      targetZh: "代码复制按钮",
      targetEn: "Code copy button",
      restBg: "rgb(247, 255, 230)",
      restBorder: "rgb(204, 204, 204)",
      restColor: "rgb(204, 204, 204)",
      hoverBg: "rgb(247, 255, 230)",
      hoverBorder: "rgb(49, 120, 73)",
      hoverColor: "rgb(49, 120, 73)",
      transition: "color 0.3s, opacity 0.3s",
      cssSnippet:
        "/* actual button.copybtn hover */ background-color: rgb(247, 255, 230); color: rgb(49, 120, 73); border-color: rgb(49, 120, 73); text-decoration-line: none;"
    }
  ]
};
