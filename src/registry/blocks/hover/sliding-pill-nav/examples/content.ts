export const editorialDesk = {
  en: {
    issue: "Alder Review · Autumn Issue 19",
    heading: "Editorial desk",
    navLabel: "Editorial stage",
    wordsUnit: "words",
    editorPrefix: "Editor:",
    openAction: "Open proof",
    showingFooter: (shown: number, total: number, stageLabel: string) =>
      `Showing ${shown} of ${total} manuscripts in ${stageLabel}`,
    openedNote: (title: string) => `Opened "${title}" in reader`,
    stages: [
      { id: "inbox", label: "Inbox", count: 14 },
      { id: "review", label: "Review", count: 6 },
      { id: "copyedit", label: "Copyedit", count: 4 },
      { id: "typeset", label: "Typeset", count: 9 }
    ],
    manuscripts: {
      inbox: [
        {
          id: "ms-104",
          title: "Timber Joinery in Postwar Kyoto Rowhouses",
          author: "Haruka Sato",
          editor: "M. Lindqvist",
          words: "4,820",
          due: "Due Oct 18"
        },
        {
          id: "ms-109",
          title: "Wood-Fired Salt Kilns of Seto Inland",
          author: "Kenji Watanabe",
          editor: "C. Moreau",
          words: "3,450",
          due: "Due Oct 21"
        },
        {
          id: "ms-112",
          title: "Raised Stone Granaries of Rural Galicia",
          author: "Elena Vazquez",
          editor: "M. Lindqvist",
          words: "5,190",
          due: "Due Oct 24"
        }
      ],
      review: [
        {
          id: "ms-091",
          title: "Daylight Ratios in Nordic Public Libraries",
          author: "Soren Halvorsen",
          editor: "A. Patel",
          words: "6,120",
          due: "2 referee reports in"
        },
        {
          id: "ms-096",
          title: "Cast Iron Storefronts of Lower Manhattan",
          author: "Miriam Rosen",
          editor: "C. Moreau",
          words: "4,310",
          due: "Awaiting second reader"
        }
      ],
      copyedit: [
        {
          id: "ms-083",
          title: "Acoustic Plaster Ceilings in Chamber Halls",
          author: "Lukas Steiner",
          editor: "H. Cho",
          words: "3,980",
          due: "Author queries sent"
        },
        {
          id: "ms-087",
          title: "Hand-Set Metal Type Foundries of Antwerp",
          author: "Pieter Vermeer",
          editor: "H. Cho",
          words: "4,640",
          due: "Line edit complete"
        }
      ],
      typeset: [
        {
          id: "ms-074",
          title: "Canal Lock Gate Mechanics in Eighteenth-Century France",
          author: "Claire Beaumont",
          editor: "M. Lindqvist",
          words: "5,540",
          due: "Folio pp. 14–29 locked"
        },
        {
          id: "ms-079",
          title: "Linen Bookcloth Dyeing with Natural Indigo",
          author: "Naomi Takahashi",
          editor: "A. Patel",
          words: "3,220",
          due: "Plate proofs approved"
        }
      ]
    }
  },
  zh: {
    issue: "《桤木建筑季刊》· 秋季刊第 19 期",
    heading: "稿件编审台",
    navLabel: "审稿阶段",
    wordsUnit: "字",
    editorPrefix: "责编：",
    openAction: "审阅校样",
    showingFooter: (shown: number, total: number, stageLabel: string) =>
      `当前展示「${stageLabel}」阶段 ${total} 篇稿件中的前 ${shown} 篇`,
    openedNote: (title: string) => `已在校样器打开《${title}》`,
    stages: [
      { id: "inbox", label: "初审", count: 14 },
      { id: "review", label: "外审", count: 6 },
      { id: "copyedit", label: "校对", count: 4 },
      { id: "typeset", label: "清样", count: 9 }
    ],
    manuscripts: {
      inbox: [
        {
          id: "ms-104",
          title: "战后京都町家木作榫卯的修缮记录",
          author: "佐藤遥",
          editor: "林德奎斯特",
          words: "8,640",
          due: "10 月 18 日截止"
        },
        {
          id: "ms-109",
          title: "濑户内海沿岸柴烧盐釉窑调查",
          author: "渡边健司",
          editor: "莫罗",
          words: "6,200",
          due: "10 月 21 日截止"
        },
        {
          id: "ms-112",
          title: "加利西亚乡土石砌粮仓的通风构造",
          author: "埃琳娜·巴斯克斯",
          editor: "林德奎斯特",
          words: "9,150",
          due: "10 月 24 日截止"
        }
      ],
      review: [
        {
          id: "ms-091",
          title: "北欧公共图书馆高侧窗采光比实测",
          author: "索伦·哈尔沃森",
          editor: "帕特尔",
          words: "11,200",
          due: "已收回 2 份外审意见"
        },
        {
          id: "ms-096",
          title: "曼哈顿下城十九世纪铸铁商业立面测绘",
          author: "米里亚姆·罗森",
          editor: "莫罗",
          words: "7,850",
          due: "等待第二审稿人"
        }
      ],
      copyedit: [
        {
          id: "ms-083",
          title: "室内乐厅吸声灰泥吊顶的曲面施工",
          author: "卢卡斯·施泰纳",
          editor: "赵海琳",
          words: "7,100",
          due: "已发送作者核对单"
        },
        {
          id: "ms-087",
          title: "安特卫普手工铅活字铸字工坊考",
          author: "彼得·维米尔",
          editor: "赵海琳",
          words: "8,320",
          due: "通读校对已完成"
        }
      ],
      typeset: [
        {
          id: "ms-074",
          title: "十八世纪法国运河船闸启闭机械图考",
          author: "克莱尔·博蒙特",
          editor: "林德奎斯特",
          words: "9,880",
          due: "第 14–29 页版心已锁"
        },
        {
          id: "ms-079",
          title: "天然蓼蓝染色亚麻精装书布工艺",
          author: "高桥直美",
          editor: "帕特尔",
          words: "5,960",
          due: "插图打样已签字"
        }
      ]
    }
  }
} as const;

export const drawingToolbar = {
  en: {
    sheetCode: "Sheet A-204 · Courtyard House",
    navLabel: "Drawing projection",
    shortcutHint: "Keys 1–4",
    disabledItem: { id: "detail", label: "Detail" },
    modes: [
      { id: "plan", label: "Plan", key: "1", scale: "1:50", datum: "+0.00 m FFL", span: "6.4 m larch glulam", area: "184.5 m² net", axisNote: "Grid A–D × 1–5 · Courtyard 4.2 × 5.8 m" },
      { id: "section", label: "Section", key: "2", scale: "1:50", datum: "+3.85 m ridge", span: "240 mm rafter depth", area: "4.2 m courtyard well", axisNote: "Cut A–A · North clerestory 28° pitch" },
      { id: "elevation", label: "Facade", key: "3", scale: "1:100", datum: "South garden face", span: "38% cedar louver ratio", area: "2.7 m eaves overhang", axisNote: "6 structural bays · 1,200 mm module" },
      { id: "schedule", label: "Glazing", key: "4", scale: "14 openings", datum: "Triple-glazed oak", span: "U-value 0.82 W/m²K", area: "Acoustic Rw 41 dB", axisNote: "Types W1–W4 · Low-iron argon fill" }
    ],
    labels: {
      scale: "Drawing scale",
      datum: "Reference datum",
      structure: "Primary spec",
      coverage: "Measured scope"
    }
  },
  zh: {
    sheetCode: "图号 A-204 · 内院木构住宅",
    navLabel: "图纸投影视图",
    shortcutHint: "数字键 1–4",
    disabledItem: { id: "detail", label: "节点" },
    modes: [
      { id: "plan", label: "平面", key: "1", scale: "1:50", datum: "±0.00 m 室内完成面", span: "6.4 m 落叶松胶合梁", area: "套内净面积 184.5 m²", axisNote: "轴网 A–D × 1–5 · 采光内院 4.2 × 5.8 m" },
      { id: "section", label: "剖面", key: "2", scale: "1:50", datum: "+3.85 m 屋脊标高", span: "240 mm 椽条截面高", area: "4.2 m 采光内院进深", axisNote: "1–1 剖面 · 北向高侧窗 28° 坡屋面" },
      { id: "elevation", label: "立面", key: "3", scale: "1:100", datum: "南向庭院主立面", span: "38% 红雪松格栅占比", area: "2.7 m 挑檐出挑深度", axisNote: "六开间木构排架 · 1,200 mm 模数" },
      { id: "schedule", label: "门窗", key: "4", scale: "共 14 樘洞口", datum: "三玻两腔白橡木框", span: "传热系数 0.82 W/m²K", area: "计权隔声量 41 dB", axisNote: "编号 W1–W4 · 超白玻充氩气中空层" }
    ],
    labels: {
      scale: "出图比例",
      datum: "基准标高",
      structure: "核心构造",
      coverage: "核定范围"
    }
  }
} as const;
