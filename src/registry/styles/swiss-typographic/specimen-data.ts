import type { StyleSpecimenUniverse } from "@/core/styles";

export const swissTypographicSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "WERKHAUS",
  wallSubtitle: {
    zh: "巴塞尔现代造物馆 · 策展与出版组件墙",
    en: "Werkhaus Basel · Curatorial & Editorial Kit"
  },
  heroImgLight: "/styles/swiss-typographic/hero-concrete-atrium.png",
  heroImgDark: "/styles/swiss-typographic/hero-concrete-atrium.png",
  heroCardTitle: {
    zh: "形式与尺度 · 现代构造百年特展",
    en: "Form & Measure · Constructive Centenary"
  },
  heroCardMeta: {
    zh: "巴塞尔主馆北翼 · 420 件工业手稿与建筑模型",
    en: "Basel Main Wing · 420 Industrial & Architectural Originals"
  },
  heroCardValue: { zh: "CHF 24", en: "CHF 24" },
  displayHeadline: {
    zh: "网格赋予信息自由，留白让器物自己说话。",
    en: "Order liberates form; proportion speaks without ornament."
  },
  bodySample: {
    zh: "遵循瑞士国际主义排印传统，全馆导览、藏品卡片与建筑出版物均建立在不对称左对齐栏宽与清晰的字号跨度之上，仅以一抹朱砂红标示关键展讯。",
    en: "Rooted in the Basel and Zürich typographic tradition, exhibition catalogs and archival indexes rely on flush-left asymmetric columns, stark rules, and functional vermilion signals."
  },
  quoteSample: {
    zh: "网格并非束缚灵感的牢笼，它是让复杂历史档案瞬间建立秩序的精密比例尺。",
    en: "The modular grid is never a cage—it is an optical proportional scale that brings instant clarity to dense cultural archives."
  },
  kpis: [
    { label: { zh: "展出原件", en: "Exhibited Works" }, value: { zh: "420 件", en: "420 pcs" } },
    { label: { zh: "常设展厅", en: "Gallery Halls" }, value: { zh: "12 厅", en: "12 halls" } },
    { label: { zh: "标准通票", en: "General Entry" }, value: { zh: "CHF 24", en: "CHF 24" } }
  ],
  primaryCta: { zh: "预约观展门票", en: "Book Timed Entry" },
  secondaryCta: { zh: "检索馆藏档案", en: "Browse Archive" },
  dangerCta: { zh: "取消预约场次", en: "Cancel Booking" },
  searchPlaceholder: {
    zh: "检索馆藏登记号、建筑师、年代或展厅…",
    en: "Search accession code, architect, decade, or hall…"
  },
  textareaPlaceholder: {
    zh: "填写高校院系团体导览人数、研究方向或无障碍通道预约说明…",
    en: "Enter university group size, research focus, or accessibility requests…"
  },
  inputLabel: { zh: "馆藏档案调阅编号", en: "Archive Accession Number" },
  inputDefaultValue: "WB-1958-14",
  inputValidText: { zh: "馆藏原件在库 · 可预约阅览", en: "Original in vault · Ready" },
  inputInvalidText: { zh: "请输入有效馆藏号（如 WB-1958-14）", en: "Enter valid code (e.g. WB-1958-14)" },
  selectLabel: { zh: "预约入馆时段", en: "Timed Admission Slot" },
  selectOptions: [
    { zh: "10:00 – 12:30 · 上午天光导览场", en: "10:00 – 12:30 · Morning Daylight Slot" },
    { zh: "13:30 – 16:00 · 下午常规观展场", en: "13:30 – 16:00 · Afternoon General Slot" },
    { zh: "16:30 – 19:30 · 周四策展人夜场", en: "16:30 – 19:30 · Thursday Curator Late" }
  ],
  sliderLabel: { zh: "同名精装画册预订册数", en: "Monograph Print Copies" },
  sliderUnit: { zh: " 册", en: " copies" },
  stepperLabel: { zh: "同行观展人数", en: "Visitors" },
  switches: [
    { zh: "同步租借德英双语声学导览耳机", en: "Include bilingual acoustic audio guide" },
    { zh: "订阅巴塞尔建筑季刊纸质特辑", en: "Subscribe to Basel Quarterly print issue" }
  ],
  checkboxes: [
    { zh: "凭学生证或瑞士博物馆通票免票核验", en: "Redeem Swiss Museum Pass or student ID" },
    { zh: "加购北翼铸字车间活字印刷工坊体验", en: "Add historic letterpress workshop pass" }
  ],
  radioOptions: [
    {
      title: { zh: "全馆联票（特展 + 常设馆藏）", en: "Full Museum Pass" },
      meta: { zh: "CHF 24 · 当日不限次进出", en: "CHF 24 · All-day re-entry" }
    },
    {
      title: { zh: "精装展览图录联票套装", en: "Ticket + Hardcover Monograph" },
      meta: { zh: "CHF 78 · 含 416 页锁线画册", en: "CHF 78 · Includes 416p catalog" }
    }
  ],
  tabs: [
    {
      label: { zh: "策展前言", en: "Curatorial Note" },
      summary: {
        zh: "梳理 1926 至 2026 年间瑞士建筑模数、公共铁路标识与精密声学工业设计同源共生的百年脉络。",
        en: "Traces a century of shared DNA across Swiss modular architecture, railway signage, and precision audio."
      }
    },
    {
      label: { zh: "参观须知", en: "Visitor Info" },
      summary: {
        zh: "周二至周日 10:00–18:00 开放（周四延至 20:00）；巴塞尔中央车站乘 2 路有轨电车直达。",
        en: "Open Tue–Sun 10:00–18:00 (Thu until 20:00); direct Tram 2 access from Basel SBB station."
      }
    },
    {
      label: { zh: "文献借阅", en: "Reading Room" },
      summary: {
        zh: "三层建筑图纸与海报原件阅览室每周三、周五向研究人员开放预约调阅，提供无酸白手套。",
        en: "Third-floor poster and blueprint study room open Wed & Fri by appointment for archival scholars."
      }
    }
  ],
  breadcrumbs: [
    { zh: "巴塞尔造物馆", en: "Werkhaus" },
    { zh: "当季展览", en: "Exhibitions" },
    { zh: "百年构造特展", en: "Form & Measure" }
  ],
  commandItems: [
    { label: { zh: "预约当季百年特展分时门票", en: "Book Centenary Timed Ticket" }, shortcut: "⌘B" },
    { label: { zh: "按年代检索常设馆藏原件", en: "Filter Permanent Archive by Decade" }, shortcut: "⌘F" },
    { label: { zh: "下载展厅平面导览图 PDF", en: "Download Floorplan Map PDF" }, shortcut: "⌘M" }
  ],
  alerts: {
    info: {
      zh: "本周四晚 18:30 主策展人将在北翼二层声学馆举行免费公教导览。",
      en: "Free curatorial walkthrough this Thursday at 18:30 in North Wing Hall B2."
    },
    success: {
      zh: "已为您锁定 12 月 6 日上午场电子门票（凭证号 WB-8492）。",
      en: "Timed entry confirmed for Dec 6 morning slot (Pass #WB-8492)."
    },
    warning: {
      zh: "周末下午时段余票不足 15 张，建议提前在线选定入场时间。",
      en: "Fewer than 15 weekend afternoon tickets left—advance booking advised."
    },
    error: {
      zh: "东翼地下恒温库房正在年度盘点，暂停纸本建筑手稿现场调阅。",
      en: "East vault closed for annual conservation audit—drawing requests paused."
    }
  },
  toastTitle: { zh: "观展通行证已生成", en: "Museum Pass Issued" },
  toastDesc: {
    zh: "二维码电子票与巴塞尔有轨电车乘车指引已发送至您的邮箱。",
    en: "QR admission pass and Basel Tram 2 directions sent to your inbox."
  },
  progressLabel: { zh: "百年馆藏数字化高清扫描进度", en: "Archival Digitization Progress" },
  progressValue: 78,
  filterChips: [
    { zh: "1950–1970 黄金年代", en: "1950–1970 Era" },
    { zh: "建筑模型", en: "Architecture" },
    { zh: "声学仪器", en: "Acoustics" },
    { zh: "巴塞尔北翼", en: "North Wing" }
  ],
  statusTags: [
    { zh: "正在展出", en: "On View" },
    { zh: "馆藏孤品", en: "Archival Original" },
    { zh: "巡展外借中", en: "On Loan" }
  ],
  avatars: ["WB", "ZH", "BS", "LM"],
  tableHeaders: {
    code: { zh: "馆藏号", en: "Accession" },
    item: { zh: "藏品与年代", en: "Object & Year" },
    group: { zh: "设计者", en: "Designer" },
    status: { zh: "展陈状态", en: "Status" },
    metric: { zh: "所在展厅", en: "Gallery" }
  },
  tableRows: [
    {
      code: "WB-1958-14",
      name: { zh: "TP-60 拉丝铝直臂黑胶唱机 (1958)", en: "TP-60 Aluminum Turntable (1958)" },
      category: { zh: "Hans Gugelot", en: "Hans Gugelot" },
      status: "active",
      statusLabel: { zh: "正在展出", en: "On View" },
      metric: { zh: "北翼 B2 厅", en: "Hall B2" }
    },
    {
      code: "WB-1964-08",
      name: { zh: "莱茵河悬挑展览亭木构模型 (1964)", en: "Rhine Pavilion 1:50 Model (1964)" },
      category: { zh: "Fritz Haller", en: "Fritz Haller" },
      status: "active",
      statusLabel: { zh: "正在展出", en: "On View" },
      metric: { zh: "东翼 A1 厅", en: "Hall A1" }
    },
    {
      code: "WB-1953-22",
      name: { zh: "联邦铁路母钟跳秒同步机芯 (1953)", en: "SBB Master Pulse Clock (1953)" },
      category: { zh: "Hans Hilfiker", en: "Hans Hilfiker" },
      status: "active",
      statusLabel: { zh: "正在展出", en: "On View" },
      metric: { zh: "西翼 C2 厅", en: "Hall C2" }
    },
    {
      code: "WB-1971-05",
      name: { zh: "苏黎世音乐厅原版铅字网格海报 (1971)", en: "Tonhalle Letterpress Poster (1971)" },
      category: { zh: "J. M.-Brockmann", en: "J. M.-Brockmann" },
      status: "warning",
      statusLabel: { zh: "避光轮换", en: "Light Rest" },
      metric: { zh: "三层阅览室", en: "Vault R3" }
    }
  ],
  dialogTitle: { zh: "确认预约巴塞尔主馆分时门票？", en: "Confirm timed museum admission?" },
  dialogBody: {
    zh: "入场前 24 小时可随时免费改期；26 周岁以下青年与瑞士博物馆通票持有者现场核验免票。",
    en: "Reschedule free up to 24 hours prior; visitors under 26 and Museum Pass holders enter free."
  },
  dialogConfirm: { zh: "确认出票 · CHF 24", en: "Confirm Pass · CHF 24" },
  tooltipTrigger: { zh: "模数网格说明", en: "Modular Grid" },
  tooltipContent: {
    zh: "全展陈与图录统一采用 12 栏非对称瑞士印刷网格排版",
    en: "Set on an asymmetric 12-column Swiss editorial grid"
  },
  calendarMonth: { zh: "2026 年 12 月 · 开放与导览日历", en: "Dec 2026 · Museum Calendar" },
  accordionItems: [
    {
      title: {
        zh: "展厅内允许对建筑模型与工业藏品拍照吗？",
        en: "Is photography permitted inside the exhibition halls?"
      },
      body: {
        zh: "欢迎关闭闪光灯进行个人手持拍摄；三脚架与商业测绘需提前向馆方学术部申请许可。",
        en: "Handheld non-flash photography is welcome; tripods require prior curatorial press clearance."
      }
    },
    {
      title: {
        zh: "同名精装画册《形式与尺度》支持国际邮寄吗？",
        en: "Does the museum bookshop ship monographs internationally?"
      },
      body: {
        zh: "一楼艺术书店与线上商城同步发售德英、中英双语锁线精装版，瑞士邮政直发全球。",
        en: "Both German/English and Chinese/English clothbound editions ship worldwide via Swiss Post."
      }
    },
    {
      title: {
        zh: "大件行李与雨具如何寄存？",
        en: "Are cloakroom lockers available for luggage?"
      },
      body: {
        zh: "主入口门厅提供免费自助金属寄存柜与婴儿车借用，全馆电梯贯通无障碍通行。",
        en: "Complimentary steel lockers and step-free elevator access are available across all wings."
      }
    }
  ]
};
