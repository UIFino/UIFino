import type { StyleSpecimenUniverse } from "@/core/styles";

export const classicFolioSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "ALDINE FOLIO",
  wallSubtitle: {
    zh: "阿尔丁典籍社 · 古典精装书局与善本组件墙",
    en: "Aldine Folio · Classical Bookcraft & Facsimile Kit"
  },
  heroImgLight: "/styles/classic-folio/hero-gilt-volumes.png",
  heroImgDark: "/styles/classic-folio/hero-gilt-volumes-dark.png",
  heroCardTitle: {
    zh: "《星际信使》威尼斯铜版星图烫金函套本",
    en: "Sidereus Nuncius · Gilt-Edged Slipcase Facsimile"
  },
  heroCardMeta: {
    zh: "248 页 120g 无酸纯棉纸 · 22K 哑光烫金书口 · 锁线平摊",
    en: "248p 120gsm cotton rag · 22k matte gilt fore-edge · Smyth-sewn"
  },
  heroCardValue: { zh: "¥460", en: "$70" },
  displayHeadline: {
    zh: "纯棉书页配细金章回线，承托跨越世纪的科学善本。",
    en: "Warm ivory rag paper and burnished gilt rules crafted for enduring books."
  },
  bodySample: {
    zh: "阿尔丁典籍社专注于文艺复兴至近代科学手稿的精装重印，采用比利时天然亚麻书衣、双专色铜版插图与宽阔校勘页边距。",
    en: "Aldine Folio restores foundational scientific manuscripts in Belgian linen bindings, duotone copperplate plates, and generous scholarly margins."
  },
  quoteSample: {
    zh: "一册装帧考究的典籍从不喧哗，摊开书脊那一刻的纸香与字距已经说明一切。",
    en: "A well-made volume never clamors for notice; its flat-lying spine and unhurried measure speak in quiet authority."
  },
  kpis: [
    { label: { zh: "内文纯棉纸克重", en: "Cotton Stock" }, value: { zh: "120 克", en: "120 gsm" } },
    { label: { zh: "馆藏订户续订率", en: "Patron Renewal" }, value: { zh: "94.2%", en: "94.2%" } },
    { label: { zh: "三卷合订礼盒", en: "Trilogy Box" }, value: { zh: "¥980", en: "$148" } }
  ],
  primaryCta: { zh: "预订本季函套本", en: "Reserve Slipcase Folio" },
  secondaryCta: { zh: "翻阅对开样张", en: "Inspect Sample Spread" },
  dangerCta: { zh: "取消馆藏预留", en: "Release Reservation" },
  searchPlaceholder: {
    zh: "检索拉丁原书名、著者、底本年代或馆藏编号…",
    en: "Search treatise title, natural philosopher, or edition year…"
  },
  textareaPlaceholder: {
    zh: "填写藏书票压印署名、院校善本室寄送要求或校勘反馈…",
    en: "Enter ex-libris embossing name, rare-book room delivery instructions, or notes…"
  },
  inputLabel: { zh: "藏书家会员印记编号", en: "Patron Ex-Libris Code" },
  inputDefaultValue: "ALD-VENICE-1610",
  inputValidText: { zh: "藏书编号有效 · 享首印编号保留册", en: "Verified patron · Numbered first impression held" },
  inputInvalidText: { zh: "未识别该藏书编号（示例：ALD-VENICE-1610）", en: "Unknown patron code (e.g. ALD-VENICE-1610)" },
  selectLabel: { zh: "装帧规制与函套选择", en: "Binding & Slipcase Tier" },
  selectOptions: [
    { zh: "比利时亚麻布面精装单册 · 锁线圆脊", en: "Belgian Linen Hardcover · Smyth-Sewn" },
    { zh: "22K 三面金口典藏本 · 附防尘硬函套", en: "22k Three-Edge Gilt · Archival Slipcase" },
    { zh: "三百册限印手工半羊皮编号藏本", en: "Numbered Quarter-Vellum Collector Issue" }
  ],
  sliderLabel: { zh: "正文校勘阅读字号比例", en: "Folio Reading Type Scale" },
  sliderUnit: { zh: "%", en: "%" },
  stepperLabel: { zh: "书房与善本室配书套数", en: "Archival Sets" },
  switches: [
    { zh: "在正文外侧留白栏同步展开拉丁文原注", en: "Display original Latin marginalia in outer gutter" },
    { zh: "新卷开印前寄送一页纯棉道林纸试印样张", en: "Mail physical cotton-rag specimen leaf before press run" }
  ],
  checkboxes: [
    { zh: "随函套附赠压印姓名缩写藏书票", en: "Include custom monogrammed letterpress bookplate" },
    { zh: "加购黄铜星盘分规尺书签礼盒", en: "Include solid brass sector bookmark set" }
  ],
  radioOptions: [
    {
      title: { zh: "年度三卷函套常设订户", en: "Annual Three-Volume Standing Patron" },
      meta: { zh: "¥980 / 年 · 顺丰木纹防震箱寄送", en: "$148 / yr · Crated delivery of three gilt volumes" }
    },
    {
      title: { zh: "单卷自选亚麻精装订购", en: "Single Volume Linen Acquisition" },
      meta: { zh: "¥320 起 / 册 · 含双语校勘导读手册", en: "From $48 / vol · Includes bilingual apparatus booklet" }
    }
  ],
  tabs: [
    {
      label: { zh: "校勘凡例", en: "Editorial Apparatus" },
      summary: {
        zh: "每卷均对照欧洲至少三座天文台与大学图书馆初印善本，完整订正早期活字排印讹误。",
        en: "Collated against three seventeenth-century observatory copies to silently mend broken lead-type errata."
      }
    },
    {
      label: { zh: "纸墨装帧", en: "Paper & Gilding" },
      summary: {
        zh: "内文纸不含荧光增白剂与木质素，历经百年自然陈放仍保持温润象牙色泽而不脆化。",
        en: "Lignin-free cotton signatures buffered with calcium carbonate to resist yellowing across centuries."
      }
    },
    {
      label: { zh: "机构馆藏", en: "Library Orders" },
      summary: {
        zh: "支持高校科学史系、天文台图书室与博物馆书店按年度签署常设馆藏配书协议。",
        en: "Standing orders available for university history-of-science collections and museum bookshops."
      }
    }
  ],
  breadcrumbs: [
    { zh: "阿尔丁典籍社", en: "Aldine Folio" },
    { zh: "近代天文学原典辑", en: "Astronomical Treatises" },
    { zh: "星际信使", en: "Sidereus Nuncius" }
  ],
  commandItems: [
    { label: { zh: "切换双语对照或纯拉丁文原刻视图", en: "Toggle Parallel Latin Facsimile View" }, shortcut: "⌘L" },
    { label: { zh: "放大查看威尼斯初版月面铜版蚀刻图", en: "Inspect High-Res Lunar Copperplate" }, shortcut: "⌘I" },
    { label: { zh: "下载本卷书目编目卡（MARC / BibTeX）", en: "Export Bibliographic Citation Card" }, shortcut: "⌘B" }
  ],
  alerts: {
    info: {
      zh: "冬季重印辑《星际信使》已完成三面金口打磨，预订册将于本周五统一装入无酸防潮函套寄出。",
      en: "Winter impressions of Sidereus Nuncius have completed gilt burnishing and ship this Friday."
    },
    success: {
      zh: "已为您预留编号第 084 号半羊皮藏本，藏书票压印字样已锁定。",
      en: "Reserved copy No. 084 in quarter-vellum binding with your custom bookplate."
    },
    warning: {
      zh: "《钟摆计时论》首印函套本仅余最后 19 套，售罄后需等待明年秋季二刷开印。",
      en: "Only 19 slipcased copies of Horologium Oscillatorium remain before autumn reprinting."
    },
    error: {
      zh: "定制藏书票烫金字母仅支持拉丁字母与罗马数字，请核对输入字符。",
      en: "Monogram brass dies accept Latin capitals and Roman numerals only; please adjust input."
    }
  },
  toastTitle: { zh: "已收入个人藏书匣", en: "Reserved in Folio Crate" },
  toastDesc: {
    zh: "《星际信使》烫金函套典藏本已加入预订清单，随书附赠初版星图折页。",
    en: "Sidereus Nuncius slipcase edition added with folded Venetian star chart."
  },
  progressLabel: { zh: "冬季重印三卷装订工序进度", en: "Winter Bindery Sewn & Gilding Progress" },
  progressValue: 82,
  filterChips: [
    { zh: "天文光学", en: "Astronomy" },
    { zh: "机械计时", en: "Horology" },
    { zh: "几何公理", en: "Geometry" },
    { zh: "铜版图谱", en: "Copperplates" }
  ],
  statusTags: [
    { zh: "现书在库", en: "In Vault" },
    { zh: "三面烫金", en: "22k Gilt" },
    { zh: "限印编号", en: "Numbered" }
  ],
  avatars: ["GG", "CH", "EB", "IN"],
  tableHeaders: {
    code: { zh: "卷次", en: "Folio" },
    item: { zh: "典籍题名", en: "Treatise Title" },
    group: { zh: "底本馆藏地", en: "Source Copy" },
    status: { zh: "印本状态", en: "Binding Status" },
    metric: { zh: "印张篇幅", en: "Extent" }
  },
  tableRows: [
    {
      code: "VOL. IV",
      name: { zh: "星际信使（附木卫观测手稿）", en: "Sidereus Nuncius & Jovian Logs" },
      category: { zh: "帕多瓦大学善本室", en: "Padua Rare Book Vault" },
      status: "active",
      statusLabel: { zh: "首印现书", en: "In Print" },
      metric: { zh: "248 页", en: "248 pp" }
    },
    {
      code: "VOL. VII",
      name: { zh: "钟摆计时论与渐屈线几何", en: "Horologium Oscillatorium" },
      category: { zh: "莱顿天文台旧藏", en: "Leiden Observatory" },
      status: "warning",
      statusLabel: { zh: "余量稀少", en: "Low Vault" },
      metric: { zh: "312 页", en: "312 pp" }
    },
    {
      code: "VOL. IX",
      name: { zh: "冰洲石双折射与棱镜分光录", en: "Treatise on Light & Spar" },
      category: { zh: "哥本哈根皇家文库", en: "Royal Danish Library" },
      status: "active",
      statusLabel: { zh: "首印现书", en: "In Print" },
      metric: { zh: "280 页", en: "280 pp" }
    },
    {
      code: "VOL. XI",
      name: { zh: "论磁石、磁偏角与航海罗盘", en: "De Magnete: On the Loadstone" },
      category: { zh: "牛津博德利善本馆", en: "Bodleian Library" },
      status: "pending",
      statusLabel: { zh: "锁线装订中", en: "At Bindery" },
      metric: { zh: "336 页", en: "336 pp" }
    }
  ],
  dialogTitle: { zh: "确认预订阿尔丁冬季三卷烫金函套礼盒？", en: "Reserve the Winter Three-Volume Gilt Slipcase Set?" },
  dialogBody: {
    zh: "包含《星际信使》《钟摆计时论》《光与棱镜手稿》全套亚麻烫金本，统一配连号藏书票与防潮木纹礼盒。",
    en: "Includes matching numbered copies of all three treatises in Belgian linen with 22k gilt edges and collector slipcase."
  },
  dialogConfirm: { zh: "确认典藏预订 · ¥980", en: "Confirm Reservation · $148" },
  tooltipTrigger: { zh: "无酸纯棉纸耐久标准", en: "ISO 9706 Archival Standard" },
  tooltipContent: {
    zh: "符合博物馆级 ISO 9706 永久藏书纸标准，常温书柜保存五百年不酸化",
    en: "Meets ISO 9706 museum permanence standard for multi-century library shelf life"
  },
  calendarMonth: { zh: "2026 年冬季 · 印厂晒版与善本鉴赏沙龙", en: "Winter 2026 · Bindery Proofing & Salon Dates" },
  accordionItems: [
    {
      title: {
        zh: "精装本的锁线圆脊是否支持在书案上完全平摊阅读与临摹？",
        en: "Do your Smyth-sewn bindings lie completely flat on a reading desk?"
      },
      body: {
        zh: "全系采用传统纯麻线十六页一帖手工锁线与柔性动物胶背衬，无需镇纸即可在任意章节一百八十度自然平摊。",
        en: "Every signature is sewn with linen thread onto flexible mull tapes so any spread opens flat without cracking the spine."
      }
    },
    {
      title: {
        zh: "铜版星图与几何拉页是如何从四百年前的善本修复重制的？",
        en: "How are the historical copperplate engravings restored for print?"
      },
      body: {
        zh: "我们基于欧洲善本馆高倍率无损扫描件逐根清理纸斑，保留雕版刀锋粗细变化，并以双专色油墨独立晒版印制。",
        en: "Engravings are optically cleaned from archival scans to preserve burin line weight and printed via dedicated spot-ink plates."
      }
    },
    {
      title: {
        zh: "跨国寄送如何防止精装书八角磕碰或受潮变形？",
        en: "How are gilt hardcover volumes protected during international transit?"
      },
      body: {
        zh: "每册先以无酸雪梨纸与防潮蜡纸包裹，再悬空嵌装于加厚双瓦楞护角书盒中，确保抵达书房时八角挺括如初。",
        en: "Volumes are wrapped in acid-free tissue and suspended inside crush-proof corner-bumper mailers."
      }
    }
  ]
};
