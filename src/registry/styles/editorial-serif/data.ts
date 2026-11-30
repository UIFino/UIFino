export type EssayDiscipline = "all" | "architecture" | "botany" | "craft";

export interface MarginNote {
  readonly id: number;
  readonly marker: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly bodyZh: string;
  readonly bodyEn: string;
}

export const ESSAY_MARGIN_NOTES: readonly MarginNote[] = [
  {
    id: 1,
    marker: "注一",
    titleZh: "干垒石工（Pedra en Sec）",
    titleEn: "Dry-Stone Masonry (Pedra en Sec)",
    bodyZh:
      "马略卡岛特拉蒙塔纳山脉石匠不使用任何灰浆，仅凭楔形石灰岩自重咬合抵御冬季暴雨冲刷，山间现存梯田总长逾两万公里。",
    bodyEn:
      "Tramuntana masons use zero mortar, relying solely on wedged limestone gravity joints that let winter cloudbursts drain freely without collapsing."
  },
  {
    id: 2,
    marker: "注二",
    titleZh: "百年古橄榄嫁接谱系",
    titleEn: "Centenary Wild Olive Grafts",
    bodyZh:
      "海拔四百米以上的扭曲树干多由十六世纪野生油橄榄砧木嫁接而来，树冠故意修剪得低矮开阔，便于山风穿过并减少水分蒸发。",
    bodyEn:
      "Gnarled trunks above 400 meters were grafted onto wild oleaster rootstock in the 16th century and pruned low so sea winds pass without uprooting."
  },
  {
    id: 3,
    marker: "注三",
    titleZh: "石灰砂浆暗渠与蓄水池",
    titleEn: "Lime-Plaster Cistern Channels",
    bodyZh:
      "每一层石砌台地内侧都暗藏三指宽的导流石槽，将春季融雪与秋雨汇入覆有拱顶的地下凉水窖，供果园度过漫长夏旱。",
    bodyEn:
      "Narrow stone runnels tucked behind each terrace wall guide autumn rain into vaulted subterranean cisterns, sustaining orchards through dry summers."
  }
];

export interface AudioChapter {
  readonly id: string;
  readonly time: string;
  readonly progressPct: number;
  readonly titleZh: string;
  readonly titleEn: string;
}

export const AUDIO_CHAPTERS: readonly AudioChapter[] = [
  {
    id: "ch-1",
    time: "02:14 / 18:40",
    progressPct: 18,
    titleZh: "一、山谷雾气与无灰浆石墙",
    titleEn: "I. Valley Mist & Mortarless Walls"
  },
  {
    id: "ch-2",
    time: "08:45 / 18:40",
    progressPct: 47,
    titleZh: "二、老橄榄树的向风切面",
    titleEn: "II. Windward Crown of Old Olives"
  },
  {
    id: "ch-3",
    time: "14:20 / 18:40",
    progressPct: 76,
    titleZh: "三、地下拱顶水窖的回声",
    titleEn: "III. Echoes Inside the Vaulted Cistern"
  }
];

export interface QuarterlyPiece {
  readonly id: string;
  readonly discipline: Exclude<EssayDiscipline, "all">;
  readonly disciplineZh: string;
  readonly disciplineEn: string;
  readonly issueZh: string;
  readonly issueEn: string;
  readonly readTimeZh: string;
  readonly readTimeEn: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly authorZh: string;
  readonly authorEn: string;
  readonly excerptZh: string;
  readonly excerptEn: string;
  readonly imageSrc: string;
}

export const QUARTERLY_PIECES: readonly QuarterlyPiece[] = [
  {
    id: "botanical-herbarium",
    discipline: "botany",
    disciplineZh: "植物博物",
    disciplineEn: "Botanical Notes",
    issueZh: "第十四辑 · 植物志",
    issueEn: "Vol. XIV · Flora",
    readTimeZh: "阅读约 14 分钟",
    readTimeEn: "14 min read",
    titleZh: "夹在棉纸里的地中海夏末：无花果叶、迷迭香与矿物颜料标本簿",
    titleEn: "Pressed Late Summer: Fig Leaves, Wild Rosemary & Mineral Earth",
    authorZh: "周予安 · 里斯本植物园客座手记",
    authorEn: "Dr. Yu'an Zhou · Lisbon Herbarium Notes",
    excerptZh:
      "在电子光谱仪普及之前，植物采集者依靠手工棉纸吸走叶片水分，并用生赭石与赤陶色块在一旁标定果实成熟的准确色温。",
    excerptEn:
      "Long before portable spectrometers, field botanists pressed Mediterranean foliage into rag paper alongside raw sienna swatches to record ripeness.",
    imageSrc: "/styles/editorial-serif/still-botanical-herbarium.png"
  },
  {
    id: "ceramic-kiln",
    discipline: "craft",
    disciplineZh: "器物手记",
    disciplineEn: "Material Craft",
    issueZh: "第十三辑 · 窑火与土",
    issueEn: "Vol. XIII · Earth & Kiln",
    readTimeZh: "阅读约 16 分钟",
    readTimeEn: "16 min read",
    titleZh: "不施釉的诚实：翁布里亚山城素烧陶瓮如何让井水保持微凉",
    titleEn: "Unglazed Honesty: How Porous Umbrian Clay Keeps Well Water Cool",
    authorZh: "沈知微 · 佩鲁贾田野访谈录",
    authorEn: "Zhiwei Shen · Umbria Workshop Dispatch",
    excerptZh:
      "当陶土在九百六十度柴窑中停火，微米级气孔得以保留；盛满清泉后器壁极其缓慢地渗出微汗，借蒸发带走盛夏午后的燥热。",
    excerptEn:
      "Fired just below vitrification in wood kilns, unglazed terracotta breathes microscopic moisture that cools drinking water through summer afternoons.",
    imageSrc: "/styles/editorial-serif/still-ceramic-kiln.png"
  },
  {
    id: "sunlit-manuscript",
    discipline: "architecture",
    disciplineZh: "风物建筑",
    disciplineEn: "Place & Architecture",
    issueZh: "第十四辑 · 封面长文",
    issueEn: "Vol. XIV · Cover Essay",
    readTimeZh: "阅读约 18 分钟",
    readTimeEn: "18 min read",
    titleZh: "石灰水粉刷的窗洞尺度：南欧修道院书桌为何总是侧对晨光",
    titleEn: "Limewashed Embrasures: Why Monastic Desks Greet Sidelight",
    authorZh: "林书禾 · 马略卡与普罗旺斯测绘散记",
    authorEn: "Clara Lin · Mediterranean Field Notebook",
    excerptZh:
      "深达六十厘米的内倾石窗洞像一只柔和的漫射灯箱，将刺眼的海岸烈日驯服为铺在橡木桌面与无酸纸页上的温润侧光。",
    excerptEn:
      "Sixty-centimeter splayed limestone reveals tame harsh coastal glare into a calm wash of lateral daylight across oak desks and rag paper.",
    imageSrc: "/styles/editorial-serif/hero-sunlit-manuscript.png"
  }
];
