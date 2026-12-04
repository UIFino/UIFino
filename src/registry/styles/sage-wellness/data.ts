export interface HerbalBlend {
  readonly id: "morning" | "afternoon" | "evening";
  readonly name: { readonly zh: string; readonly en: string };
  readonly botanicalLatin: string;
  readonly ratioNote: { readonly zh: string; readonly en: string };
  readonly waterTemp: string;
  readonly steepTime: { readonly zh: string; readonly en: string };
  readonly priceCny: number;
  readonly priceUsd: number;
  readonly moodTag: { readonly zh: string; readonly en: string };
  readonly tastingNotes: { readonly zh: string; readonly en: string };
  readonly ingredients: readonly {
    readonly herb: { readonly zh: string; readonly en: string };
    readonly share: string;
  }[];
}

export const HERBAL_BLENDS: readonly HerbalBlend[] = [
  {
    id: "morning",
    name: { zh: "晨雾 · 银叶鼠尾草与柠檬马鞭草", en: "Morning Mist · Silver Sage & Verbena" },
    botanicalLatin: "Salvia officinalis · Aloysia citrodora",
    ratioNote: { zh: "零咖啡因 · 清晨温和唤醒", en: "Caffeine-free · Gentle morning clarity" },
    waterTemp: "88°C",
    steepTime: { zh: "浸泡 3 分 30 秒", en: "Steep 3m 30s" },
    priceCny: 128,
    priceUsd: 22,
    moodTag: { zh: "清透呼吸", en: "Clear Breath" },
    tastingNotes: {
      zh: "初闻是雨后鼠尾草绒叶的清冽草木香，入口转作柠檬马鞭草与白梨皮的柔和甘甜。",
      en: "Opens with dewy Mediterranean sage leaf, settling into crisp lemon verbena and soft pear peel."
    },
    ingredients: [
      { herb: { zh: "达尔马提亚有机鼠尾草", en: "Dalmatian Silver Sage" }, share: "48%" },
      { herb: { zh: "普罗旺斯整叶马鞭草", en: "Whole-Leaf Verbena" }, share: "34%" },
      { herb: { zh: "低温慢烘白梨薄片", en: "Sun-Dried White Pear" }, share: "18%" }
    ]
  },
  {
    id: "afternoon",
    name: { zh: "午后 · 罗马洋甘菊与金桂乌龙茎", en: "Afternoon Calm · Chamomile & Roasted Stem" },
    botanicalLatin: "Chamaemelum nobile · Camellia kukicha",
    ratioNote: { zh: "微量茶氨酸 · 舒缓屏幕紧绷", en: "Trace L-theanine · Unwinds screen fatigue" },
    waterTemp: "92°C",
    steepTime: { zh: "浸泡 4 分钟", en: "Steep 4m 00s" },
    priceCny: 138,
    priceUsd: 24,
    moodTag: { zh: "松弛专注", en: "Soft Focus" },
    tastingNotes: {
      zh: "整朵金黄洋甘菊带来温暖熟苹果蜜香，三年陈茶茎浅焙收尾，久泡不涩。",
      en: "Whole golden chamomile heads yield warm honeyed apple notes grounded by toasted kukicha twigs."
    },
    ingredients: [
      { herb: { zh: "克罗地亚整朵洋甘菊", en: "Whole Roman Chamomile" }, share: "52%" },
      { herb: { zh: "浅火慢焙三年茶茎", en: "Light-Roast Tea Stems" }, share: "30%" },
      { herb: { zh: "桂林秋采金桂花冠", en: "Autumn Osmanthus" }, share: "18%" }
    ]
  },
  {
    id: "evening",
    name: { zh: "晚风 · 椴树花冠与香蜂草安神方", en: "Evening Hush · Linden Blossom & Melissa" },
    botanicalLatin: "Tilia cordata · Melissa officinalis",
    ratioNote: { zh: "零咖啡因 · 睡前一小时慢饮", en: "Zero caffeine · Pre-sleep wind-down" },
    waterTemp: "85°C",
    steepTime: { zh: "加盖焖泡 5 分钟", en: "Covered steep 5m" },
    priceCny: 146,
    priceUsd: 26,
    moodTag: { zh: "深睡安宁", en: "Deep Rest" },
    tastingNotes: {
      zh: "野生椴树花苞释放温润椴树蜜气息，配以香蜂草与燕麦青穗，像裹进晒过太阳的亚麻毯。",
      en: "Wild linden bracts steep into silkyfloral honey alongside lemon balm and milky oat tops."
    },
    ingredients: [
      { herb: { zh: "阿尔卑斯野生椴树花", en: "Alpine Linden Blossoms" }, share: "45%" },
      { herb: { zh: "有机香蜂草嫩梢", en: "Organic Lemon Balm" }, share: "35%" },
      { herb: { zh: "初夏采收燕麦青穗", en: "Milky Oat Tops" }, share: "20%" }
    ]
  }
];

export const STEEP_RITUALS = [
  {
    id: "first" as const,
    title: { zh: "头道润叶 · 唤醒草木精油", en: "First Infusion · Awaken Oils" },
    seconds: 90,
    note: {
      zh: "沿壶壁缓注 88°C 软水，加盖静置九十秒锁住鼠尾草挥发芳香。",
      en: "Pour 88°C filtered water gently down the stoneware wall and cover for 90 seconds."
    }
  },
  {
    id: "second" as const,
    title: { zh: "二道甘醇 · 花蜜层次全开", en: "Second Infusion · Full Bloom" },
    seconds: 180,
    note: {
      zh: "花冠与草茎完全舒展，汤色呈清澈琥珀浅金，适合搭配阅读慢饮。",
      en: "Whole blossoms unfurl completely into a luminous golden liquor with rounded sweetness."
    }
  },
  {
    id: "cold" as const,
    title: { zh: "晨间冷萃 · 六小时清甜净饮", en: "Overnight Cold Steep · Crisp" },
    seconds: 360,
    note: {
      zh: "以常温山泉水投入玻璃分享壶冷藏过夜，单宁零析出，口感格外清润。",
      en: "Steep in cool spring water inside borosilicate glass for zero bitterness and silky clarity."
    }
  }
] as const;
