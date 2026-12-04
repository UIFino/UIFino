import type { StyleSpecimenUniverse } from "@/core/styles";

export const gamifiedDuoSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "POLYBEAT",
  wallSubtitle: {
    zh: "波利节拍学院 · 闯关厚边可按压立体组件墙",
    en: "Polybeat Academy · Tactile 4px-Lip Gamified UI Kit"
  },
  heroImgLight: "/styles/gamified-duo/hero-rhythm-island.png",
  heroImgDark: "/styles/gamified-duo/hero-rhythm-island.png",
  heroCardTitle: {
    zh: "第三单元 · 波萨诺瓦切分音与爵士七和弦闯关包",
    en: "Unit 3 · Bossa Clave & Jazz Seventh-Chord Island"
  },
  heroCardMeta: {
    zh: "含 18 节五分钟互动听音关卡 · 通关解锁双倍连胜护盾",
    en: "18 bite-sized interactive ear quests · Unlocks Streak Freeze shield"
  },
  heroCardValue: { zh: "+250 经验", en: "+250 XP" },
  displayHeadline: {
    zh: "饱满圆角配 4px 可按压厚底边，让每一次点击都自带通关多巴胺。",
    en: "Chunky 16px curves and 4px pressable button lips built for joyful mastery."
  },
  bodySample: {
    zh: "波利节拍学院将严肃乐理拆解为五分钟一局的节奏积木游戏，用高饱和翡翠绿厚边主按钮、阳光黄连胜徽章与清晰进度条激发每日练习动力。",
    en: "Polybeat turns music theory into tactile five-minute rhythm quests with pressable emerald buttons, sunny streak badges, and buoyant progress bars."
  },
  quoteSample: {
    zh: "好习惯从不靠枯燥说教养成，清脆的按键回弹与点亮的连胜火苗就是最好的节拍器。",
    en: "Lasting habits grow from instant tactile feedback—a crisp button press and a glowing streak flame beat dry lectures every time."
  },
  kpis: [
    { label: { zh: "当前连续打卡", en: "Active Streak" }, value: { zh: "19 天", en: "19 days" } },
    { label: { zh: "本周联赛积分", en: "Weekly XP" }, value: { zh: "1,420 分", en: "1,420 XP" } },
    { label: { zh: "听音辨弦准确率", en: "Ear Accuracy" }, value: { zh: "96.5%", en: "96.5%" } }
  ],
  primaryCta: { zh: "继续闯关 (+25 XP)", en: "Continue Quest (+25 XP)" },
  secondaryCta: { zh: "装备连胜护盾", en: "Equip Streak Freeze" },
  dangerCta: { zh: "退出本局挑战", en: "Quit Lesson" },
  searchPlaceholder: {
    zh: "搜索节奏流派、和弦听辨关卡、合成器音色或好友昵称…",
    en: "Search groove style, chord quest, synth patch, or friend…"
  },
  textareaPlaceholder: {
    zh: "给同组乐友留言加油，或记录今天听音闯关的小窍门…",
    en: "Cheer on your league squad or jot down an ear-training tip…"
  },
  inputLabel: { zh: "乐队好友组队邀请码", en: "Band Squad Invite Code" },
  inputDefaultValue: "BEAT-SQUAD-88",
  inputValidText: { zh: "组队码有效 · 已匹配 3 位合奏伙伴", en: "Squad active · Matched with 3 rhythm buddies" },
  inputInvalidText: { zh: "未找到该组队码（格式如 BEAT-SQUAD-88）", en: "Squad code not found (e.g. BEAT-SQUAD-88)" },
  selectLabel: { zh: "选择主修乐器听音音色", en: "Primary Instrument Timbre" },
  selectOptions: [
    { zh: "温暖电钢琴 · 罗兹爵士和弦音色", en: "Warm Rhodes Electric Piano" },
    { zh: "模拟合成器 · 聚氨酯锯齿波主音", en: "Analog Poly-Synth Saw Lead" },
    { zh: "原声木吉它 · 尼龙弦波萨诺瓦律动", en: "Nylon-String Bossa Guitar" }
  ],
  sliderLabel: { zh: "节拍器跟练速度", en: "Practice Tempo" },
  sliderUnit: { zh: " BPM", en: " BPM" },
  stepperLabel: { zh: "每周连胜冷冻护盾储备数", en: "Streak Freeze Shields" },
  switches: [
    { zh: "开启鼓垫点击清脆木鱼声音反馈", en: "Play crisp woodblock sound on button press" },
    { zh: "每晚九点发送连胜火苗保级温馨提醒", en: "Send friendly 9 PM streak saver reminder" }
  ],
  checkboxes: [
    { zh: "加入周末双人合奏经验冲刺赛", en: "Join Weekend Duo XP Sprint Quest" },
    { zh: "开启色盲友好几何形状音级标记", en: "Show shape icons alongside color-coded notes" }
  ],
  radioOptions: [
    {
      title: { zh: "Super 家庭六人畅玩年卡", en: "Super Family 6-Seat Pass" },
      meta: { zh: "¥398 / 年 · 无限红心体力与零广告闯关", en: "$79 / yr · Unlimited hearts & ad-free quests" }
    },
    {
      title: { zh: "个人进阶闯关月卡", en: "Solo Learner Monthly Pass" },
      meta: { zh: "¥45 / 月 · 解锁全部复节奏与爵士大师岛", en: "$9 / mo · Unlocks all Polyrhythm & Jazz islands" }
    }
  ],
  tabs: [
    {
      label: { zh: "今日宝箱", en: "Daily Quests" },
      summary: {
        zh: "完成三局无失误切分音拍击即可开启黄金宝箱，随机掉落双倍经验药水与限定节拍器皮肤。",
        en: "Clear three flawless syncopation rounds to unlock today's golden chest and a 15-minute 2x XP potion."
      }
    },
    {
      label: { zh: "错题重练", en: "Mistake Inbox" },
      summary: {
        zh: "系统已自动收集本周容易混淆的小七和弦与半减七和弦共 6 道听辨题，三分钟即可清零。",
        en: "Review 6 tricky minor-seventh vs. half-diminished chord puzzles collected from your recent runs."
      }
    },
    {
      label: { zh: "勋章陈列室", en: "Badges" },
      summary: {
        zh: "已点亮「三十天不间断鼓手」「绝对音感萌芽」与「波萨诺瓦全三星」共 9 枚立体珐琅徽章。",
        en: "9 3D enamel badges unlocked, including 30-Day Pocket Drummer and Bossa Nova Gold."
      }
    }
  ],
  breadcrumbs: [
    { zh: "波利节拍学院", en: "Polybeat" },
    { zh: "第三章群岛", en: "Unit 3 Islands" },
    { zh: "切分音雨林岛", en: "Syncopation Grove" }
  ],
  commandItems: [
    { label: { zh: "立即开启一局 60 秒闪电听音冲刺", en: "Launch 60-Second Lightning Ear Blitz" }, shortcut: "⌘B" },
    { label: { zh: "使用一枚连胜冷冻护盾保住当前天数", en: "Activate Streak Freeze Shield" }, shortcut: "⌘F" },
    { label: { zh: "试听当前和弦分解琶音慢速示范", en: "Play Slow Arpeggio Reference" }, shortcut: "⌘P" }
  ],
  alerts: {
    info: {
      zh: "双倍经验欢乐时刻已开启！未来 15 分钟内所有通关积分翻倍结算。",
      en: "2x XP Happy Hour is live! Every quest completed in the next 15 minutes earns double points."
    },
    success: {
      zh: "太棒了！你已连续 19 天完成乐理打卡，成功晋级本周翡翠联赛前三名！",
      en: "Awesome! 19-day streak locked in and you climbed into the Emerald League top three!"
    },
    warning: {
      zh: "距离今日午夜仅剩 2 小时，快花三分钟完成一局保住你的 19 天连胜火苗！",
      en: "Only 2 hours left until midnight—finish one quick quest to keep your 19-day streak lit!"
    },
    error: {
      zh: "本局红心体力已耗尽，可前往错题靶场免费回复一颗红心或升级无限体力。",
      en: "Out of hearts for this boss stage—practice one review round to refill a heart free."
    }
  },
  toastTitle: { zh: "解锁黄金连胜宝箱！", en: "Golden Quest Chest Unlocked!" },
  toastDesc: {
    zh: "恭喜获得 +50 宝石与一枚周末连胜保护盾。",
    en: "You earned +50 gems and a weekend Streak Freeze shield."
  },
  progressLabel: { zh: "本周翡翠联赛晋级线进度", en: "Emerald League Promotion Progress" },
  progressValue: 86,
  posterTints: ["#FEF08A", "#BAE6FD", "#BBF7D0", "#DDD6FE"],
  filterChips: [
    { zh: "节奏拍击", en: "Rhythm Tap" },
    { zh: "和弦听辨", en: "Chord Ear" },
    { zh: "音程视唱", en: "Intervals" },
    { zh: "合成器音色", en: "Synth Lab" }
  ],
  statusTags: [
    { zh: "满星通关", en: "3-Star Clear" },
    { zh: "双倍积分", en: "2x XP Live" },
    { zh: "新岛解锁", en: "Unlocked" }
  ],
  avatars: ["MK", "YO", "RJ", "SN"],
  tableHeaders: {
    code: { zh: "名次", en: "Rank" },
    item: { zh: "乐友昵称", en: "Learner" },
    group: { zh: "主修岛屿", en: "Current Island" },
    status: { zh: "晋级状态", en: "Zone" },
    metric: { zh: "本周经验", en: "Weekly XP" }
  },
  tableRows: [
    {
      code: "#01",
      name: { zh: "林小满 · 合成器手", en: "Mika Lin · Synth Lead" },
      category: { zh: "三对二火山口", en: "Polyrhythm Crater" },
      status: "active",
      statusLabel: { zh: "晋级区", en: "PROMOTING" },
      metric: { zh: "1,480 分", en: "1,480 XP" }
    },
    {
      code: "#02",
      name: { zh: "你（波利学员）", en: "You (Polybeat)" },
      category: { zh: "切分音雨林岛", en: "Syncopation Grove" },
      status: "active",
      statusLabel: { zh: "晋级区", en: "PROMOTING" },
      metric: { zh: "1,420 分", en: "1,420 XP" }
    },
    {
      code: "#03",
      name: { zh: "陆仁杰 · 贝斯律动", en: "Renjie Lu · Groove Bass" },
      category: { zh: "大七和弦灯塔", en: "Major-7th Cove" },
      status: "active",
      statusLabel: { zh: "晋级区", en: "PROMOTING" },
      metric: { zh: "1,310 分", en: "1,310 XP" }
    },
    {
      code: "#04",
      name: { zh: "苏南 · 爵士鼓房", en: "Sunan · Pocket Drums" },
      category: { zh: "切分音雨林岛", en: "Syncopation Grove" },
      status: "warning",
      statusLabel: { zh: "保级区", en: "SAFE ZONE" },
      metric: { zh: "1,180 分", en: "1,180 XP" }
    }
  ],
  dialogTitle: { zh: "花费 200 宝石装备一枚连胜冷冻护盾？", en: "Equip a Streak Freeze Shield for 200 Gems?" },
  dialogBody: {
    zh: "装备后即使旅途中偶尔漏打卡一天，也能完好守护你来之不易的 19 天连胜火苗记录。",
    en: "Protects your 19-day streak flame automatically if you miss a busy travel day."
  },
  dialogConfirm: { zh: "立即装备护盾", en: "Equip Shield Now" },
  tooltipTrigger: { zh: "厚边按压回弹原理", en: "4px Tactile Lip" },
  tooltipContent: {
    zh: "底部 4px 深色实心唇边在点击时下沉 2px，模拟真实街机按键手感",
    en: "4px solid bottom lip depresses 2px on active tap for physical arcade feedback"
  },
  calendarMonth: { zh: "2026 年 12 月 · 每日连胜火苗打卡日历", en: "December 2026 · Daily Streak Flame Log" },
  accordionItems: [
    {
      title: {
        zh: "零乐理基础的新手，每天只玩五分钟真的能听懂爵士和弦吗？",
        en: "Can total beginners really recognize jazz chords in 5 minutes a day?"
      },
      body: {
        zh: "可以！我们先通过高低色彩鲜明的节奏积木建立直觉听感，完全跳过死记硬背音名，两周即可盲听区分大小七和弦。",
        en: "Yes! Interactive ear puzzles build intuitive pitch-color memory first before introducing formal notation."
      }
    },
    {
      title: {
        zh: "为什么闯关厚边风格的按钮和卡片都带有一层不模糊的实心底边？",
        en: "Why do buttons and cards use a solid 4px bottom lip instead of soft drop shadows?"
      },
      body: {
        zh: "零模糊的 4px 同色系深唇边能赋予界面实体玩具按键般的厚度感，配合点击下沉位移带来极强的正向操作反馈。",
        en: "Crisp zero-blur bottom lips make digital controls feel like physical toy keys that reward every tap."
      }
    },
    {
      title: {
        zh: "家庭畅玩年卡支持几个独立学习进度与好友合奏？",
        en: "How many learner profiles fit on one Super Family pass?"
      },
      body: {
        zh: "最多支持 6 位家庭成员或乐队伙伴共享，每人拥有独立的闯关岛屿进度、连胜记录与联赛段位。",
        en: "Up to six family or band members get independent quest maps, streak flames, and weekly leagues."
      }
    }
  ]
};
