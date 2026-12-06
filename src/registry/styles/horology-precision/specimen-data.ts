import type { StyleSpecimenUniverse } from "@/core/styles";

export const horologyPrecisionSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "ATELIER VALJOUX",
  wallSubtitle: {
    zh: "瓦尔茹制表工坊 · 午夜蓝与香槟金高奢机械组件墙",
    en: "Atelier Valjoux · Midnight Sapphire & 18k Gold Horology Kit"
  },
  heroImgLight: "/styles/horology-precision/hero-calibre-bridges.png",
  heroImgDark: "/styles/horology-precision/hero-calibre-bridges.png",
  heroCardTitle: {
    zh: "Nocturne Céleste · 18K 香槟金偏心飞行陀飞轮腕表",
    en: "Nocturne Céleste · 18k Champagne-Gold Flying Tourbillon"
  },
  heroCardMeta: {
    zh: "自产 Calibre VJ-09 机芯 · 手工玫瑰车床午夜蓝玑镂盘",
    en: "In-house Calibre VJ-09 · Hand-guilloché midnight dial"
  },
  heroCardValue: { zh: "¥428,000", en: "CHF 52,000" },
  displayHeadline: {
    zh: "午夜蓝表盘配 1px 香槟金细线，呈现瑞士高奢时计秩序。",
    en: "Midnight sapphire dials and brushed champagne-gold hairlines in quiet luxury."
  },
  bodySample: {
    zh: "瓦尔茹工坊以深海夜蓝底色衬托高挑衬线标题、宽字距大写铭文与精细等宽机芯公差参数，兼具典藏沙龙尊贵感与光学仪器精度。",
    en: "Atelier Valjoux unites deep nocturnal sapphire surfaces, refined serif titles, wide-tracked inscriptions, and tabular chronometer specs."
  },
  quoteSample: {
    zh: "真正的高级制表连永远藏在表背下的夹板内角，也坚持用龙胆木棒手工打磨如镜。",
    en: "True haute horlogerie polishes even the hidden interior bridge angles with gentian wood until they catch light like a mirror."
  },
  kpis: [
    { label: { zh: "五方位平均日差", en: "Mean Daily Rate" }, value: { zh: "+0.2 秒/日", en: "+0.2 s/d" } },
    { label: { zh: "双发条盒动储", en: "Power Reserve" }, value: { zh: "78 小时", en: "78 hours" } },
    { label: { zh: "工坊年度产量", en: "Annual Allocation" }, value: { zh: "48 枚", en: "48 pcs" } }
  ],
  primaryCta: { zh: "预约日内瓦沙龙鉴赏", en: "Reserve Private Salon" },
  secondaryCta: { zh: "索取机芯蓝图册", en: "Request Calibre Folio" },
  dangerCta: { zh: "取消配额预留", en: "Release Allocation" },
  searchPlaceholder: {
    zh: "检索机芯型号、复杂功能、表壳贵金属或表盘玑镂纹样…",
    en: "Search calibre reference, complication, precious metal, or dial…"
  },
  textareaPlaceholder: {
    zh: "填写表底蓝宝石外圈手工镌刻铭文，或偏好的沙龙私享接待时段…",
    en: "Specify caseback hand-engraving inscription or preferred Geneva salon date…"
  },
  inputLabel: { zh: "藏家机芯证书编号核验", en: "Collector Movement Serial" },
  inputDefaultValue: "VJ09-GENEVE-018",
  inputValidText: { zh: "编号核验通过 · 匹配汝拉工坊原始调校档案", en: "Authentic serial · Matched to Vallée de Joux archive" },
  inputInvalidText: { zh: "未检索到该机芯编号（示例：VJ09-GENEVE-018）", en: "Unrecognized movement serial (e.g. VJ09-GENEVE-018)" },
  selectLabel: { zh: "表壳材质与手工表带配搭", en: "Case Alloy & Hand-Sewn Strap" },
  selectOptions: [
    { zh: "18K 香槟玫瑰金 · 密西西比深蓝圆纹鳄皮带", en: "18k Champagne Gold · Midnight Alligator Strap" },
    { zh: "950 缎面拉丝铂金 · 炭灰巴雷尼亚小牛皮带", en: "950 Brushed Platinum · Slate Barenia Calfskin" },
    { zh: "5 级抛光钛金属 · 手工编织米兰尼斯金扣链", en: "Grade-5 Polished Titanium · Milanese Bracelet" }
  ],
  sliderLabel: { zh: "宝玑双层游丝摆轮振频设定", en: "Balance Wheel Beat Frequency" },
  sliderUnit: { zh: " Hz", en: " Hz" },
  stepperLabel: { zh: "随表定制替换表带条数", en: "Bespoke Companion Straps" },
  switches: [
    { zh: "开启蓝宝石透底机芯夹板放大显微视图", en: "Enable sapphire caseback anglage loupe view" },
    { zh: "订制左撇子九点位表冠人体工学布局", en: "Configure left-hand 9 o'clock crown orientation" }
  ],
  checkboxes: [
    { zh: "随胡桃木表盒附赠五方位天文台原始走时纸带", en: "Include signed observatory timing tape in walnut box" },
    { zh: "镌刻藏家姓名缩写于陀飞轮黄金摆陀夹板", en: "Hand-engrave collector initials on gold bridge" }
  ],
  radioOptions: [
    {
      title: { zh: "日内瓦总店制表师亲手交表礼遇", en: "Geneva Manufacture Personal Handover" },
      meta: { zh: "含汝拉山谷机芯工坊私享参访", en: "Includes private tour of our Vallée de Joux benches" }
    },
    {
      title: { zh: "苏黎世 / 上海 / 东京沙龙装甲押运交付", en: "Insured Boutique Salon Delivery" },
      meta: { zh: "全额劳合社保险 · 驻店制表师现场调节表扣", en: "Full Lloyd's transit cover & clasp sizing" }
    }
  ],
  tabs: [
    {
      label: { zh: "手工倒角", en: "Hand Anglage" },
      summary: {
        zh: "每枚 18K 实金夹板均经制表师手工锉削出 45° 弧面并以内角交汇，绝不用数控机床留下的生硬铣痕。",
        en: "Every 18k gold bridge features hand-filed 45° rounded bevels with sharp interior corners machines cannot cut."
      }
    },
    {
      label: { zh: "明火蓝钢", en: "Flame Bluing" },
      summary: {
        zh: "精钢螺钉置于黄铜碎屑盘上加热至 290°C 瞬间呈现矢车菊深蓝氧化膜，兼具防锈与冷暖对比美感。",
        en: "Polished steel screws are heated over brass shavings to 290°C until they bloom into cornflower blue."
      }
    },
    {
      label: { zh: "终身养护", en: "Atelier Care" },
      summary: {
        zh: "每枚时计均建立独立机械族谱档案，即使历经百年传承仍可由工坊按原始图纸车削零件修复。",
        en: "Every movement is archived in perpetuity so future generations can restore any wheel from original drawings."
      }
    }
  ],
  breadcrumbs: [
    { zh: "瓦尔茹工坊", en: "Atelier Valjoux" },
    { zh: "高级复杂功能", en: "Grandes Complications" },
    { zh: "飞行陀飞轮", en: "Calibre VJ-09" }
  ],
  commandItems: [
    { label: { zh: "查看当前机芯五方位摆幅与偏振实测曲线", en: "Inspect 5-Position Amplitude & Rate Sheet" }, shortcut: "⌘R" },
    { label: { zh: "预约日内瓦罗纳街沙龙一对一独立鉴赏室", en: "Book Rue du Rhône Private Viewing Salon" }, shortcut: "⌘B" },
    { label: { zh: "核验区块链与纸质双联机芯原产地印鉴", en: "Verify Geneva Provenance Seal" }, shortcut: "⌘V" }
  ],
  alerts: {
    info: {
      zh: "2026 年度 Calibre VJ-09 飞行陀飞轮开放最后 3 席藏家定制配额，可自选表盘玑镂纹样。",
      en: "Final 3 bespoke allocations for Calibre VJ-09 remain open for 2026 commission."
    },
    success: {
      zh: "您的日内瓦沙龙私享鉴赏时段已锁定，首席制表师将携三枚机芯样表静候。",
      en: "Private Geneva salon appointment confirmed with our master watchmaker."
    },
    warning: {
      zh: "密西西比鳄鱼皮表带跨国寄送需办理 CITES 公约证书，通关时间约增加五个工作日。",
      en: "Exotic alligator straps require CITES export certification, adding five business days."
    },
    error: {
      zh: "万年历快调按钮严禁在晚间 21:00 至次日 02:00 换历啮合窗口期按压，以免损伤星轮齿尖。",
      en: "Do not actuate calendar correctors between 21:00 and 02:00 while date jumpers engage."
    }
  },
  toastTitle: { zh: "沙龙鉴赏邀请函已发送", en: "Private Salon Invitation Sent" },
  toastDesc: {
    zh: "专属礼宾顾问已将日内瓦沙龙门禁密码与机芯手册发送至您的加密邮箱。",
    en: "Concierge dispatch with salon access details and calibre monograph sent."
  },
  progressLabel: { zh: "第 018 号定制陀飞轮手工组装与调校进度", en: "Commission No. 018 Hand-Assembly & Regulation" },
  progressValue: 88,
  filterChips: [
    { zh: "飞行陀飞轮", en: "Tourbillon" },
    { zh: "双追针计时", en: "Rattrapante" },
    { zh: "手工玑镂盘", en: "Hand Guilloché" },
    { zh: "铂金孤品", en: "Platinum" }
  ],
  statusTags: [
    { zh: "接受定制", en: "Open Commission" },
    { zh: "日内瓦印记", en: "Poinçon de Genève" },
    { zh: "五方位调校", en: "5-Pos Adjusted" }
  ],
  avatars: ["AV", "HL", "CD", "MP"],
  tableHeaders: {
    code: { zh: "机芯号", en: "Calibre" },
    item: { zh: "时计系列与复杂功能", en: "Complication" },
    group: { zh: "振频 / 宝石", en: "Freq / Jewels" },
    status: { zh: "配额状态", en: "Allocation" },
    metric: { zh: "机芯厚度", en: "Thickness" }
  },
  tableRows: [
    {
      code: "VJ-09",
      name: { zh: "汝拉星空 · 偏心月相飞行陀飞轮", en: "Nocturne Flying Tourbillon" },
      category: { zh: "3 Hz · 33 石", en: "3 Hz · 33J" },
      status: "warning",
      statusLabel: { zh: "余 3 席配额", en: "3 Slots Left" },
      metric: { zh: "4.20 毫米", en: "4.20 mm" }
    },
    {
      code: "VJ-14",
      name: { zh: "山谷回响 · 双追针导柱轮计时", en: "Vallée Split-Seconds Chrono" },
      category: { zh: "4 Hz · 41 石", en: "4 Hz · 41J" },
      status: "active",
      statusLabel: { zh: "开放定制", en: "Available" },
      metric: { zh: "5.65 毫米", en: "5.65 mm" }
    },
    {
      code: "VJ-21",
      name: { zh: "极夜玑镂 · 铂金微型陀超薄款", en: "Guilloché Minuit Micro-Rotor" },
      category: { zh: "3.5 Hz · 29 石", en: "3.5 Hz · 29J" },
      status: "active",
      statusLabel: { zh: "开放定制", en: "Available" },
      metric: { zh: "2.95 毫米", en: "2.95 mm" }
    },
    {
      code: "VJ-30",
      name: { zh: "教堂音簧 · 三问报时孤品怀表", en: "Cathedral Gong Minute Repeater" },
      category: { zh: "2.5 Hz · 38 石", en: "2.5 Hz · 38J" },
      status: "pending",
      statusLabel: { zh: "调音定检中", en: "Acoustic Tuning" },
      metric: { zh: "6.10 毫米", en: "6.10 mm" }
    }
  ],
  dialogTitle: { zh: "确认提交日内瓦制表沙龙私享鉴赏申请？", en: "Confirm Private Viewing at Our Geneva Salon?" },
  dialogBody: {
    zh: "我们将为您预留独立自然光鉴表室，并提供目镜与拆解机芯供您近距离检视手工内角倒角工艺。",
    en: "Includes a private daylight viewing room, watchmaker loupes, and uncased movements for close inspection."
  },
  dialogConfirm: { zh: "确认预约私享沙龙", en: "Confirm Salon Request" },
  tooltipTrigger: { zh: "内角手工倒角说明", en: "Interior Anglage" },
  tooltipContent: {
    zh: "两个抛光斜面交汇处的锐利内角无法由数控铣刀完成，是纯手工打磨铁证",
    en: "Sharp inward-meeting bevels cannot be cut by rotary CNC mills—the hallmark of hand craft"
  },
  calendarMonth: { zh: "2026 年 12 月 · 日内瓦与苏黎世藏家私享鉴表排期", en: "December 2026 · Geneva & Zurich Salon Calendar" },
  accordionItems: [
    {
      title: {
        zh: "为什么高级制表界面首选深邃午夜蓝搭配微面积香槟暗金？",
        en: "Why pair midnight sapphire blue with restrained 18k champagne gold?"
      },
      body: {
        zh: "深午夜蓝比死黑更具烤蓝指针与砂金石表盘的深邃层次，配合 1px 香槟金细描边既显矜贵又绝不浮夸暴发。",
        en: "Midnight sapphire echoes blued steel and aventurine dials, letting 1px champagne-gold rules read with quiet authority."
      }
    },
    {
      title: {
        zh: "定制一枚手工作品的完整交付周期包含哪些关键节点？",
        en: "What milestones occur during the five-month bespoke commission?"
      },
      body: {
        zh: "依次经历表盘玫瑰车床镌刻、夹板手工倒角、游丝配重平衡、六周五方位温差走时测试及防水复检。",
        en: "Commissions progress through rose-engine dial turning, bridge anglage, hairspring poise, and six-week timing trials."
      }
    },
    {
      title: {
        zh: "海外藏家后续如何安排机芯定期洗油与防水垫圈保养？",
        en: "How is periodic movement servicing handled for international collectors?"
      },
      body: {
        zh: "每五年我们提供含全额保险的贵重品双向专差取送服务，直接返送汝拉山谷原装制表师工位养护。",
        en: "Every five years our insured courier returns your timepiece directly to its original bench in the Vallée de Joux."
      }
    }
  ]
};
