import type { StyleSpecimenUniverse } from "@/core/styles";

export const editorialSerifSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "FOLIO & FIELD",
  wallSubtitle: {
    zh: "纸间田野 · 人文长文与纸刊出版组件墙",
    en: "Folio & Field · Literary Journal & Print Kit"
  },
  heroImgLight: "/styles/editorial-serif/hero-sunlit-manuscript.png",
  heroImgDark: "/styles/editorial-serif/hero-sunlit-manuscript.png",
  heroCardTitle: {
    zh: "第十四辑秋季号 ·《石墙、海盐与橄榄林》",
    en: "Autumn Issue Vol. XIV · Stone, Salt & Olive Groves"
  },
  heroCardMeta: {
    zh: "192 页无酸棉纸锁线印制 · 收录 9 篇田野长文与博物手绘",
    en: "192p acid-free cotton paper · 9 long-form essays & field plates"
  },
  heroCardValue: { zh: "¥96", en: "$24" },
  displayHeadline: {
    zh: "把屏幕调成温润纸页，留给值得慢读的文字。",
    en: "Warm parchment and literary proportion built for unhurried thought."
  },
  bodySample: {
    zh: "《纸间田野》每季走访一处正在缓慢变迁的风物现场，以衬线大标题承载叙事呼吸，用温和砂岩细边框与陶土书签收纳页边田野批注。",
    en: "Folio & Field pairs high-contrast editorial serif headlines with warm cotton-paper neutrals, soft sandstone dividers, and terracotta reading markers."
  },
  quoteSample: {
    zh: "真正耐读的版面从不急于索取注意力，它像午后斜照在木桌上的侧光，让人安顿下来读完一整章。",
    en: "Enduring typography never shouts for attention; like afternoon sidelight across an oak desk, it invites you to linger through the chapter."
  },
  kpis: [
    { label: { zh: "平均完读时长", en: "Avg. Read Time" }, value: { zh: "22 分钟", en: "22 min" } },
    { label: { zh: "纸刊订户留存", en: "Print Renewal" }, value: { zh: "91.4%", en: "91.4%" } },
    { label: { zh: "单辑纸本定价", en: "Single Issue" }, value: { zh: "¥96", en: "$24" } }
  ],
  primaryCta: { zh: "订阅年度纸刊", en: "Subscribe in Print" },
  secondaryCta: { zh: "试读封面长文", en: "Read Cover Essay" },
  dangerCta: { zh: "暂停下季寄送", en: "Pause Delivery" },
  searchPlaceholder: {
    zh: "检索作者、田野地点、植物学名或往期辑号…",
    en: "Search essayist, region, botanical name, or volume…"
  },
  textareaPlaceholder: {
    zh: "写下您的阅读札记、田野线索补充，或给编辑部的长信…",
    en: "Share your reading marginalia, field notes, or a letter to the editors…"
  },
  inputLabel: { zh: "纸刊寄送书房暗号 / 会员编号", en: "Patron Folio Code" },
  inputDefaultValue: "FF-AUTUMN-14",
  inputValidText: { zh: "年卡会员有效 · 享秋季首印寄送", en: "Active patron · First-printing reserved" },
  inputInvalidText: { zh: "未识别该会员编号（如 FF-AUTUMN-14）", en: "Unrecognized folio code (e.g. FF-AUTUMN-14)" },
  selectLabel: { zh: "偏好的纸刊装帧与寄送版本", en: "Preferred Print Edition" },
  selectOptions: [
    { zh: "秋季号单册 · 110g 纯棉道林纸平装", en: "Autumn Single · 110gsm Cotton Softcover" },
    { zh: "全年四辑订阅 · 附亚麻藏书票与音频年卡", en: "Annual Four-Issue Print + Audio Patronage" },
    { zh: "典藏布面函套本 · 含植物标本复刻版画", en: "Clothbound Slipcase + Herbarium Print" }
  ],
  sliderLabel: { zh: "每行正文排版字数", en: "Essay Line Measure" },
  sliderUnit: { zh: " 字", en: " ch" },
  stepperLabel: { zh: "加购亲友赠阅册数", en: "Gift Copies" },
  switches: [
    { zh: "在正文右侧展开田野考据页边批注", en: "Show scholarly margin notes beside essays" },
    { zh: "周日清晨发送一篇无广告慢读长文至邮箱", en: "Receive quiet Sunday morning essay dispatch" }
  ],
  checkboxes: [
    { zh: "同步开通作者原声有声散文朗读席", en: "Include author-narrated audio editions" },
    { zh: "随刊附赠手绘植物学铜版纸书签", en: "Tuck pressed-flora bookmark into parcel" }
  ],
  radioOptions: [
    {
      title: { zh: "四季纸刊 + 数字全库年卡", en: "Print Quarterly + Digital Archive" },
      meta: { zh: "¥360 / 年 · 顺丰寄送四辑新刊", en: "$64 / yr · Four print volumes shipped" }
    },
    {
      title: { zh: "纯数字深度阅读与听读年卡", en: "Digital Essays & Audio Membership" },
      meta: { zh: "¥168 / 年 · 畅读十四辑完整档案", en: "$28 / yr · Full 14-volume online archive" }
    }
  ],
  tabs: [
    {
      label: { zh: "卷首语", en: "Editorial Letter" },
      summary: {
        zh: "第十四辑把目光投向地中海与闽南海岸的干垒石匠，记录那些不用水泥却屹立三百年的地方营造智慧。",
        en: "Volume XIV travels from Mallorca to coastal Fujian, documenting dry-stone masons whose mortarless walls outlast centuries."
      }
    },
    {
      label: { zh: "纸张与印艺", en: "Paper & Press" },
      summary: {
        zh: "内文选用微黄低眩光无酸纯棉纸，大豆油墨双色套印，书脊可一百八十度平摊于木桌阅读。",
        en: "Smyth-sewn on warm acid-free cotton stock with vegetable inks so every spread lies effortlessly flat on your desk."
      }
    },
    {
      label: { zh: "撰稿与约稿", en: "Submissions" },
      summary: {
        zh: "长期接受建筑史、民族植物学与传统手艺口述领域的非虚构长文提案，每季度截稿一次。",
        en: "We commission long-form essays in vernacular architecture, ethnobotany, and material craft each quarter."
      }
    }
  ],
  breadcrumbs: [
    { zh: "纸间田野", en: "Folio & Field" },
    { zh: "秋季号第十四辑", en: "Vol. XIV Autumn" },
    { zh: "封面长文", en: "Cover Essay" }
  ],
  commandItems: [
    { label: { zh: "切换长文舒展字号与宽行距", en: "Toggle Relaxed Serif Reading Mode" }, shortcut: "⌘R" },
    { label: { zh: "播放本篇作者原声散文朗读", en: "Play Author Audio Narration" }, shortcut: "⌘P" },
    { label: { zh: "导出个人高亮段落与读书札记", en: "Export Highlighted Marginalia" }, shortcut: "⌘E" }
  ],
  alerts: {
    info: {
      zh: "第十四辑《石墙、海盐与橄榄林》首批印量已入库，本周下单将于四十八小时内以牛皮瓦楞护封寄出。",
      en: "First printing of Vol. XIV is in stock and ships within 48 hours in protective kraft mailers."
    },
    success: {
      zh: "已将《当石灰岩记住潮汐的形状》收入您的书签匣，阅读进度已同步至第 2 节。",
      en: "Saved cover essay to your reading folio; synced to Chapter II."
    },
    warning: {
      zh: "第十二辑《高山木作与雪线林场》纸本仅余最后 26 册库存，售罄后仅保留数字档案。",
      en: "Fewer than 26 print copies of Vol. XII remain before entering the out-of-print archive."
    },
    error: {
      zh: "海外海运平邮渠道因港口天气顺延一周，急需阅读可先行开启数字排版本。",
      en: "Surface book-post abroad is delayed one week; instant digital edition remains unlocked."
    }
  },
  toastTitle: { zh: "已收入个人读书札记", en: "Added to Reading Folio" },
  toastDesc: {
    zh: "您勾选的引文与田野批注已整理至《秋季号摘录》札记。",
    en: "Selected pull quote and Field Note II saved to your Autumn commonplace book."
  },
  progressLabel: { zh: "本篇长文精读进度（第 2 章 / 共 3 章）", en: "Essay Reading Progress (Ch. 2 of 3)" },
  progressValue: 64,
  filterChips: [
    { zh: "风物建筑", en: "Architecture" },
    { zh: "植物博物", en: "Botany" },
    { zh: "器物手记", en: "Material Craft" },
    { zh: "有声朗读", en: "Audio Essay" }
  ],
  statusTags: [
    { zh: "首印在售", en: "In Print" },
    { zh: "含作者朗读", en: "Audio Included" },
    { zh: "绝版重印中", en: "Reprinting" }
  ],
  avatars: ["CL", "YZ", "ZS", "HL"],
  tableHeaders: {
    code: { zh: "辑号", en: "Volume" },
    item: { zh: "专题书名", en: "Issue Theme" },
    group: { zh: "主笔学者", en: "Lead Essayist" },
    status: { zh: "印本状态", en: "Edition" },
    metric: { zh: "篇幅", en: "Length" }
  },
  tableRows: [
    {
      code: "VOL. XIV",
      name: { zh: "石墙、海盐与地中海橄榄林", en: "Stone, Salt & Mediterranean Olives" },
      category: { zh: "林书禾 等", en: "Clara Lin et al." },
      status: "active",
      statusLabel: { zh: "首印在售", en: "In Print" },
      metric: { zh: "192 页", en: "192 pp" }
    },
    {
      code: "VOL. XIII",
      name: { zh: "不施釉的诚实：柴窑与地方陶器", en: "Unglazed Earth: Wood Kilns & Clay" },
      category: { zh: "沈知微 等", en: "Zhiwei Shen et al." },
      status: "active",
      statusLabel: { zh: "首印在售", en: "In Print" },
      metric: { zh: "176 页", en: "176 pp" }
    },
    {
      code: "VOL. XII",
      name: { zh: "高山木作、廊桥与雪线林场", en: "Alpine Timber & Covered Bridges" },
      category: { zh: "陆怀川 等", en: "Huaichuan Lu" },
      status: "warning",
      statusLabel: { zh: "余量稀少", en: "Low Stock" },
      metric: { zh: "184 页", en: "184 pp" }
    },
    {
      code: "VOL. XI",
      name: { zh: "潮汐盐田与沿海植物染谱系", en: "Tidal Salt Pans & Coastal Indigo" },
      category: { zh: "周予安 等", en: "Yu'an Zhou" },
      status: "active",
      statusLabel: { zh: "二刷在售", en: "2nd Printing" },
      metric: { zh: "168 页", en: "168 pp" }
    }
  ],
  dialogTitle: { zh: "订阅《纸间田野》全年四辑纸本季刊？", en: "Begin your annual Folio & Field print subscription?" },
  dialogBody: {
    zh: "包含春、夏、秋、冬四册无酸棉纸锁线印本寄送，并立即解锁过往十四辑数字长文与作者原声朗读。",
    en: "Includes four seasonal cotton-paper volumes delivered to your door plus immediate access to all 14 digital & audio issues."
  },
  dialogConfirm: { zh: "确认订阅 · ¥360/年", en: "Confirm · $64/yr" },
  tooltipTrigger: { zh: "纸张色温说明", en: "Paper Warmth" },
  tooltipContent: {
    zh: "模拟自然日光下无荧光增白剂的 110g 纯棉道林纸色温",
    en: "Tuned to unbleached 110gsm cotton book paper in natural daylight"
  },
  calendarMonth: { zh: "2026 年秋季 · 读书会与田野沙龙排期", en: "Autumn 2026 · Reading Salon Calendar" },
  accordionItems: [
    {
      title: {
        zh: "纸质季刊每年何时寄出？支持中途修改收件书房地址吗？",
        en: "When do seasonal print volumes ship, and can I update my address?"
      },
      body: {
        zh: "每年春分、夏至、秋分、冬至当周准时寄出；每辑发货前七天均可在读者中心自由修改收件地址。",
        en: "Issues ship on the weeks of the equinoxes and solstices; update your delivery address anytime prior to dispatch."
      }
    },
    {
      title: {
        zh: "网页阅读席是否支持无干扰长文排印与有声朗读同步？",
        en: "Does the online reader include distraction-free type controls and audio?"
      },
      body: {
        zh: "支持三档衬线与无衬线行距调节、页边田野批注展开，以及由撰稿作者本人录制的安静朗读音频。",
        en: "Adjust type scale across three comfortable measures, inspect margin field notes, and listen to author-read audio."
      }
    },
    {
      title: {
        zh: "独立书店与高校建筑院系图书馆如何批量订购？",
        en: "Do you offer standing orders for independent bookshops and university libraries?"
      },
      body: {
        zh: "我们为独立书店提供五册起配的寄售支持，并为高校院系资料室提供含过刊合订本的年度馆藏方案。",
        en: "Wholesale bundles start at five copies for indie bookshops, with archival clothbound sets for university libraries."
      }
    }
  ]
};
