import type { StyleSpecimenUniverse } from "@/core/styles";

export const sageWellnessSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "VERDANT STEEP",
  wallSubtitle: {
    zh: "青野草木茶研所 · 自然疗愈鼠尾草与燕麦组件墙",
    en: "Verdant Steep · Calm Botanical Sage & Oat Linen Kit"
  },
  heroImgLight: "/styles/sage-wellness/hero-sage-steep.png",
  heroImgDark: "/styles/sage-wellness/hero-sage-steep-dark.png",
  heroCardTitle: {
    zh: "晨雾银叶鼠尾草与整朵洋甘菊双罐节气礼盒",
    en: "Morning Silver Sage & Roman Chamomile Duo Tin"
  },
  heroCardMeta: {
    zh: "零咖啡因整叶原朵 · 36 泡慢饮分量 · 附手工粗陶闻香杯",
    en: "Caffeine-free whole botanicals · 36 steeps · Stoneware cup"
  },
  heroCardValue: { zh: "¥230", en: "$40" },
  displayHeadline: {
    zh: "温润鼠尾草绿配燕麦亚麻白，抚平数字屏幕的紧绷感。",
    en: "Soft botanical sage and warm oat linen crafted for low-anxiety calm."
  },
  bodySample: {
    zh: "青野草木茶研所以低饱和鼠尾草绿、未漂白燕麦奶白与舒展圆角构筑松弛呼吸空间，适合冥想睡眠、身心健康与天然生活方式品牌。",
    en: "Verdant Steep pairs muted sage greens with unbleached oat neutrals and rounded pill controls for restorative wellness experiences."
  },
  quoteSample: {
    zh: "好的健康界面不靠红字警报制造焦虑，而像一杯温热草本茶让人自然慢下呼吸。",
    en: "Restorative interfaces never nag with harsh alarms; like warm herbal tea, they invite slower breathing."
  },
  kpis: [
    { label: { zh: "整朵花叶完整度", en: "Whole-Leaf Ratio" }, value: { zh: "98.6%", en: "98.6%" } },
    { label: { zh: "推荐注水温度", en: "Ideal Water Temp" }, value: { zh: "88°C", en: "88°C" } },
    { label: { zh: "茶友月度续订率", en: "Monthly Calm Retention" }, value: { zh: "92.8%", en: "92.8%" } }
  ],
  primaryCta: { zh: "开启节气慢泡订阅", en: "Start Seasonal Ritual" },
  secondaryCta: { zh: "浏览草本风味轮", en: "Explore Flavor Wheel" },
  dangerCta: { zh: "跳过本月寄送", en: "Skip This Month" },
  searchPlaceholder: {
    zh: "检索草本植物、饮用时段、风味香气或冲泡器具…",
    en: "Search botanical herb, time of day, aroma note, or vessel…"
  },
  textareaPlaceholder: {
    zh: "记录今天的睡眠感受、偏好的花草浓淡，或礼品卡手写寄语…",
    en: "Jot down your evening wind-down notes or a handwritten gift card message…"
  },
  inputLabel: { zh: "茶席会员手记口令", en: "Tea Sanctuary Passcode" },
  inputDefaultValue: "SAGE-AUTUMN-09",
  inputValidText: { zh: "会员有效 · 本季新采洋甘菊优先配发", en: "Active member · First-harvest chamomile reserved" },
  inputInvalidText: { zh: "未识别该口令（示例：SAGE-AUTUMN-09）", en: "Unrecognized passcode (e.g. SAGE-AUTUMN-09)" },
  selectLabel: { zh: "日常饮用时段与身心需求", en: "Daily Steep Intention" },
  selectOptions: [
    { zh: "晨间清醒 · 银叶鼠尾草与柠檬马鞭草", en: "Morning Clarity · Silver Sage & Verbena" },
    { zh: "午后舒缓 · 整朵罗马洋甘菊与浅焙茶茎", en: "Afternoon Unwind · Chamomile & Roasted Stem" },
    { zh: "睡前安宁 · 阿尔卑斯椴树花与香蜂草", en: "Evening Hush · Alpine Linden & Lemon Balm" }
  ],
  sliderLabel: { zh: "单壶推荐静置浸泡时长", en: "Recommended Steep Duration" },
  sliderUnit: { zh: " 秒", en: " sec" },
  stepperLabel: { zh: "每月补充原叶铁罐数", en: "Monthly Refill Tins" },
  switches: [
    { zh: "仅展示完全零咖啡因的晚间安神配方", en: "Show strictly caffeine-free evening infusions only" },
    { zh: "随包裹附赠可降解无漂白玉米纤维茶滤袋", en: "Include unbleached compostable plant-fiber sachets" }
  ],
  checkboxes: [
    { zh: "开启冲泡完成轻柔颂钵木音提醒", en: "Play gentle singing-bowl chime when steep finishes" },
    { zh: "同步节气饮茶手记至个人睡眠日历", en: "Sync evening steep log with sleep journal" }
  ],
  radioOptions: [
    {
      title: { zh: "双月节气草木礼盒订阅", en: "Bi-Monthly Seasonal Botanical Box" },
      meta: { zh: "¥230 / 期 · 含两罐当季新采整叶草本", en: "$40 / box · Two fresh single-origin herbal tins" }
    },
    {
      title: { zh: "单罐自由尝鲜选配", en: "Single Apothecary Tin Selection" },
      meta: { zh: "¥128 起 / 罐 · 附产地风土与水温冲泡卡", en: "From $22 / tin · Includes terroir & steep card" }
    }
  ],
  tabs: [
    {
      label: { zh: "原朵采收", en: "Whole Flora" },
      summary: {
        zh: "清晨露水干后手工采摘完整花冠与嫩叶，低温阴干保留植物精油囊泡，绝不混入工业碎茶粉。",
        en: "Hand-plucked after morning dew and shade-dried whole to keep delicate essential-oil glands intact."
      }
    },
    {
      label: { zh: "水质水温", en: "Water & Temp" },
      summary: {
        zh: "花草叶脉娇嫩，忌用沸水猛冲；静置冷却至 85°C 至 90°C 缓流注水最能激发清甜花蜜感。",
        en: "Delicate petals scorch at a rolling boil; resting kettle water to 88°C coaxes sweet floral nectar."
      }
    },
    {
      label: { zh: "空罐回流", en: "Tin Refill" },
      summary: {
        zh: "集满四只遮光马口铁空罐寄回茶研所，即可免费获赠一袋当季新烘桂花乌龙茶茎补充装。",
        en: "Return four empty UV-shielded tins in our prepaid pouch to receive a complimentary refill bag."
      }
    }
  ],
  breadcrumbs: [
    { zh: "青野茶研所", en: "Verdant Steep" },
    { zh: "晚间安神系", en: "Evening Calm" },
    { zh: "晨雾鼠尾草", en: "Silver Sage" }
  ],
  commandItems: [
    { label: { zh: "启动三分钟深呼吸与热茶静置倒计时", en: "Start 3-Minute Breath & Steep Timer" }, shortcut: "⌘T" },
    { label: { zh: "筛选孕期与夜间友好的零咖啡因茶方", en: "Filter Zero-Caffeine Night Blends" }, shortcut: "⌘N" },
    { label: { zh: "查看本批次克罗地亚庄园有机农残报告", en: "View Organic Soil & Purity Certificate" }, shortcut: "⌘C" }
  ],
  alerts: {
    info: {
      zh: "秋分新采克罗地亚罗马洋甘菊已入库，花心饱满甘甜，本周订阅匣将率先配发。",
      en: "Fresh autumn-harvest Croatian chamomile blossoms have arrived for this week's boxes."
    },
    success: {
      zh: "已完成今日晚间慢泡打卡，连续七天睡前远离蓝光与咖啡因。",
      en: "Logged tonight's herbal wind-down—seven calm caffeine-free evenings in a row."
    },
    warning: {
      zh: "达尔马提亚野生银叶鼠尾草受山地霜期影响，本季手工挑拣批次仅余 45 罐。",
      en: "Mountain frost limited wild Dalmatian sage yield; 45 tins remain in this lot."
    },
    error: {
      zh: "当前水温设定超过 96°C，过高沸水易烫伤香蜂草嫩叶产生微苦味，建议降温后再注水。",
      en: "Water above 96°C bruises tender lemon balm leaves; let kettle cool two minutes."
    }
  },
  toastTitle: { zh: "慢泡计时已就绪", en: "Steep Timer Started" },
  toastDesc: {
    zh: "已开启 3 分 30 秒静置提醒，趁这段空隙离开屏幕望向窗外歇息片刻吧。",
    en: "3m 30s infusion running—step away from the screen and rest your eyes."
  },
  progressLabel: { zh: "本壶草本精油舒展萃取进度", en: "Botanical Infusion Extraction Progress" },
  progressValue: 74,
  filterChips: [
    { zh: "零咖啡因", en: "Caffeine-Free" },
    { zh: "睡前安神", en: "Sleep Calm" },
    { zh: "整朵花冠", en: "Whole Blossom" },
    { zh: "冷萃友好", en: "Cold-Steep" }
  ],
  statusTags: [
    { zh: "当季新采", en: "Fresh Lot" },
    { zh: "欧盟有机", en: "EU Organic" },
    { zh: "温和护胃", en: "Gentle" }
  ],
  avatars: ["VS", "LN", "CY", "HM"],
  tableHeaders: {
    code: { zh: "批次", en: "Lot ID" },
    item: { zh: "草木拼配名称", en: "Botanical Blend" },
    group: { zh: "核心产区", en: "Origin" },
    status: { zh: "采收状态", en: "Harvest" },
    metric: { zh: "建议水温", en: "Water Temp" }
  },
  tableRows: [
    {
      code: "LOT-08",
      name: { zh: "晨雾 · 银叶鼠尾草与马鞭草", en: "Silver Sage & Lemon Verbena" },
      category: { zh: "亚得里亚海岸", en: "Adriatic Coast" },
      status: "active",
      statusLabel: { zh: "鲜叶在库", en: "Fresh Stock" },
      metric: { zh: "88 摄氏度", en: "88°C" }
    },
    {
      code: "LOT-12",
      name: { zh: "午后 · 罗马洋甘菊与焙茶茎", en: "Roman Chamomile & Kukicha" },
      category: { zh: "克罗地亚与宇治", en: "Croatia & Uji" },
      status: "active",
      statusLabel: { zh: "鲜叶在库", en: "Fresh Stock" },
      metric: { zh: "92 摄氏度", en: "92°C" }
    },
    {
      code: "LOT-15",
      name: { zh: "晚风 · 高山椴树花与香蜂草", en: "Alpine Linden & Melissa" },
      category: { zh: "斯洛文尼亚林区", en: "Alpine Groves" },
      status: "warning",
      statusLabel: { zh: "小批尾量", en: "Small Lot" },
      metric: { zh: "85 摄氏度", en: "85°C" }
    },
    {
      code: "LOT-19",
      name: { zh: "冬藏 · 陈皮肉桂暖身红灌木", en: "Aged Citrus & Rooibos Warmth" },
      category: { zh: "南非塞德伯格", en: "Cederberg" },
      status: "pending",
      statusLabel: { zh: "慢火烘焙中", en: "Curing" },
      metric: { zh: "95 摄氏度", en: "95°C" }
    }
  ],
  dialogTitle: { zh: "开启双月节气草木慢泡礼盒订阅？", en: "Begin Your Seasonal Botanical Tea Ritual?" },
  dialogBody: {
    zh: "每逢节气更替为您寄出两罐当季手工采收整叶草本，首期随箱附赠手作鼠尾草釉粗陶闻香杯一只。",
    en: "Two fresh single-origin herbal tins delivered every season, including a complimentary sage-glaze tasting cup."
  },
  dialogConfirm: { zh: "确认订阅 · ¥230/期", en: "Confirm Ritual · $40" },
  tooltipTrigger: { zh: "整叶阴干工艺说明", en: "Shade-Drying Craft" },
  tooltipContent: {
    zh: "28°C 微风慢速脱水四十八小时，锁住天然鼠尾草绿叶素与花香",
    en: "Slow 28°C airflow drying preserves natural chlorophyll and volatile floral oils"
  },
  calendarMonth: { zh: "2026 年仲冬 · 节气茶席与冥想慢饮日历", en: "December 2026 · Seasonal Steep & Calm Log" },
  accordionItems: [
    {
      title: {
        zh: "晚间饮用银叶鼠尾草或椴树花茶会影响入睡吗？",
        en: "Are silver sage and linden blossom blends completely caffeine-free at night?"
      },
      body: {
        zh: "两款配方均不含任何茶叶咖啡碱，温热饮用有助于放松肩颈与平缓睡前思绪。",
        en: "Both infusions contain zero tea leaf or caffeine, making them ideal an hour before sleep."
      }
    },
    {
      title: {
        zh: "为什么自然人文风格适合用燕麦暖白替代纯白背景？",
        en: "Why pair sage green with warm oat-milk surfaces instead of stark white?"
      },
      body: {
        zh: "带有亚麻暖灰调的燕麦白可显著降低大面积屏幕眩光，与低饱和植物灰绿搭配时更具器物亲肤感。",
        en: "Unbleached oat neutrals cut harsh blue-white screen glare and echo natural linen and stoneware."
      }
    },
    {
      title: {
        zh: "开罐后的整朵草本花叶在潮湿季节如何防潮保存？",
        en: "How should whole-blossom herbal tins be stored in humid climates?"
      },
      body: {
        zh: "双层密封内盖可隔绝水汽与光线，置于阴凉木柜常温保存即可，无需放入冰箱以免串味。",
        en: "Keep the double-lid tin sealed in a cool cupboard away from steam; avoid refrigerator moisture."
      }
    }
  ]
};
