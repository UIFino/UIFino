export interface QuestIsland {
  readonly id: "syncopation" | "chords" | "polyrhythm";
  readonly title: { readonly zh: string; readonly en: string };
  readonly subtitle: { readonly zh: string; readonly en: string };
  readonly xpReward: number;
  readonly completedLessons: number;
  readonly totalLessons: number;
  readonly badgeTint: string;
  readonly targetPattern: readonly boolean[];
  readonly prompt: { readonly zh: string; readonly en: string };
}

export const QUEST_ISLANDS: readonly QuestIsland[] = [
  {
    id: "syncopation",
    title: { zh: "切分音雨林岛", en: "Syncopation Grove" },
    subtitle: { zh: "掌握反拍重音与放克十六分休止", en: "Off-beat accents & funky sixteenth rests" },
    xpReward: 25,
    completedLessons: 5,
    totalLessons: 6,
    badgeTint: "#FACC15",
    targetPattern: [true, false, true, true],
    prompt: {
      zh: "点亮第 1、3、4 拍鼓垫，拼出经典波萨诺瓦切分律动！",
      en: "Light up pads 1, 3, and 4 to lock the classic Bossa clave groove!"
    }
  },
  {
    id: "chords",
    title: { zh: "大七和弦灯塔", en: "Major-Seventh Lighthouse" },
    subtitle: { zh: "用耳朵分辨温暖爵士四声部转位", en: "Spot warm four-voice jazz inversions by ear" },
    xpReward: 35,
    completedLessons: 3,
    totalLessons: 6,
    badgeTint: "#38BDF8",
    targetPattern: [true, true, false, true],
    prompt: {
      zh: "点亮根音、三音与七音（1、2、4 号垫），听辨爵士柔和色彩！",
      en: "Activate root, third, and seventh (pads 1, 2, 4) to voice Maj7!"
    }
  },
  {
    id: "polyrhythm",
    title: { zh: "三对二火山口", en: "3-Against-2 Crater" },
    subtitle: { zh: "双手独立敲出西非复节奏交错感", en: "Layer cross-rhythms with rock-solid timing" },
    xpReward: 50,
    completedLessons: 1,
    totalLessons: 5,
    badgeTint: "#FB923C",
    targetPattern: [true, true, true, false],
    prompt: {
      zh: "连续点亮前 3 拍再留空尾拍，建立三连音推进惯性！",
      en: "Engage the first three pads and rest on beat four for triplet drive!"
    }
  }
];

export const BEAT_PADS = [
  {
    idx: 0,
    voice: { zh: "底鼓重拍", en: "Kick" },
    syllable: "BOOM",
    tintLight: "#FEF08A",
    borderLight: "#EAB308"
  },
  {
    idx: 1,
    voice: { zh: "轻擦踩镲", en: "Hi-Hat" },
    syllable: "TSK",
    tintLight: "#BAE6FD",
    borderLight: "#0284C7"
  },
  {
    idx: 2,
    voice: { zh: "切分军鼓", en: "Snare" },
    syllable: "CLAP",
    tintLight: "#BBF7D0",
    borderLight: "#16A34A"
  },
  {
    idx: 3,
    voice: { zh: "木鱼尾音", en: "Clave" },
    syllable: "TAK",
    tintLight: "#DDD6FE",
    borderLight: "#7C3AED"
  }
] as const;

export const LEAGUE_PLAYERS = [
  {
    rank: 1,
    initials: "MK",
    name: { zh: "林小满 · 合成器手", en: "Mika Lin · Synth Lead" },
    streak: 42,
    xp: 1480,
    highlight: false
  },
  {
    rank: 2,
    initials: "YO",
    name: { zh: "你（波利学员）", en: "You (Polybeat Learner)" },
    streak: 18,
    xp: 1395,
    highlight: true
  },
  {
    rank: 3,
    initials: "RJ",
    name: { zh: "陆仁杰 · 贝斯律动", en: "Renjie Lu · Groove Bass" },
    streak: 29,
    xp: 1310,
    highlight: false
  },
  {
    rank: 4,
    initials: "SN",
    name: { zh: "苏南 · 爵士鼓房", en: "Sunan · Pocket Drums" },
    streak: 14,
    xp: 1180,
    highlight: false
  }
] as const;
