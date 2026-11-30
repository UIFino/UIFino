import type { StyleSpecimenUniverse } from "@/core/styles";

export const neoBrutalismSpecimenUniverse: StyleSpecimenUniverse = {
  brandMark: "KLAXON!",
  wallSubtitle: {
    zh: "克拉克森造物局 · 潮品商店全量组件墙",
    en: "KLAXON! Foundry · Full Store Component Kit"
  },
  heroImgLight: "/styles/neo-brutalism/hero-synth-deck.png",
  heroImgDark: "/styles/neo-brutalism/hero-synth-deck.png",
  heroCardTitle: { zh: "DECK-01 口袋合成机械键盘", en: "DECK-01 Pocket Synth Deck" },
  heroCardMeta: { zh: "32 键热插拔 · 双金属阻尼旋钮 · 现货直发", en: "32 hot-swap keys · Dual rotary encoders" },
  heroCardValue: { zh: "¥1,699", en: "$239" },
  displayHeadline: {
    zh: "好工具就该让人忍不住伸手去拧。",
    en: "Hardware made to be turned, tapped, and kept."
  },
  bodySample: {
    zh: "拒绝冷冰冰的塑料办公外设，用厚实的阳极氧化铝、清脆段落轴和明快丝网印撞色，把每天八小时的桌面敲击变成上瘾的手感玩具。",
    en: "No soulless beige plastic peripherals—CNC aluminum enclosures, crisp tactile switches, and unapologetic silkscreen color built for eight hours of daily joy."
  },
  quoteSample: {
    zh: "插上电脑打开浏览器就能三秒改键，不用装任何臃肿后台驱动。",
    en: "Plug in over USB-C and remap every knob in your browser—zero bloated background drivers."
  },
  kpis: [
    { label: { zh: "第四批现货", en: "Batch #4 Stock" }, value: { zh: "18 台", en: "18 units" } },
    { label: { zh: "玩家好评率", en: "Rating" }, value: "99.4%" },
    { label: { zh: "轴座质保", en: "Warranty" }, value: { zh: "3 年", en: "3 yrs" } }
  ],
  primaryCta: { zh: "立即结账", en: "Checkout Now" },
  secondaryCta: { zh: "加入心愿单", en: "Save to List" },
  dangerCta: { zh: "清空购物袋", en: "Clear Bag" },
  searchPlaceholder: { zh: "搜键帽、航插弹簧线或巨型旋钮配件…", en: "Search keycaps, coiled cables, or rotary knobs…" },
  textareaPlaceholder: {
    zh: "填写定制底壳刻字内容、顺丰派送时段或混装轴体备注…",
    en: "Enter custom backplate engraving, courier notes, or mixed switch requests…"
  },
  inputLabel: { zh: "老玩家立减口令", en: "Founders Discount Code" },
  inputDefaultValue: "KLAXON280",
  inputValidText: { zh: "口令有效 · 立减 ¥280", en: "Applied · $38 off" },
  inputInvalidText: { zh: "请输入至少 4 位有效口令", en: "Enter a valid promo code" },
  selectLabel: { zh: "出厂预装机械轴体", en: "Pre-installed Switch Pack" },
  selectOptions: [
    { zh: "段落橘轴 · 55g 干脆确认感", en: "Tactile Tangerine · 55g" },
    { zh: "清脆柠黄轴 · 48g 线性顺滑", en: "Crisp Lemon · 48g Linear" },
    { zh: "静音冰蓝轴 · 42g 深夜办公", en: "Silent Ice Blue · 42g" }
  ],
  sliderLabel: { zh: "桌面配件加购预算", en: "Accessory Budget Cap" },
  sliderUnit: { zh: "0 元", en: " USD" },
  stepperLabel: { zh: "单次采购台数", en: "Order Quantity" },
  switches: [
    { zh: "顺丰全额运输保价（限时免费）", en: "Insured express courier (Free)" },
    { zh: "随箱附赠双头钢丝拔轴器套装", en: "Include dual-head switch puller kit" }
  ],
  checkboxes: [
    { zh: "随箱附带开源外壳 3D 打印图纸卡", en: "Include open-source 3D shell blueprint card" },
    { zh: "加购橙白双色航插弹簧数据线", en: "Bundle tangerine coiled aviator cable" }
  ],
  radioOptions: [
    {
      title: { zh: "顺丰空运次日达", en: "SF Express Air" },
      meta: { zh: "满 ¥299 免邮 · 当日发货", en: "Free over $49 · Ships today" }
    },
    {
      title: { zh: "海外仓全球直邮", en: "Global Priority Air" },
      meta: { zh: "¥68 固定运费 · 含税清关", en: "Flat $12 · Duties included" }
    }
  ],
  tabs: [
    {
      label: { zh: "包装清单", en: "In the Box" },
      summary: {
        zh: "内含 DECK-01 整机、橙白航插弹簧线、3 枚可替换阳极旋钮帽、钢丝拔键器与纸质丝网印说明书。",
        en: "Includes DECK-01 unit, coiled aviator USB-C cable, 3 anodized knob caps, puller tool, and silkscreen manual."
      }
    },
    {
      label: { zh: "网页改键", en: "Web Remap" },
      summary: {
        zh: "基于 WebHID 协议直连，打开网页三秒绑定剪辑时间轴、音频增益或一键静音宏指令，换电脑即插即用。",
        en: "Instant WebHID remapping—bind timeline scrubbing, audio gain, or macros in 3 seconds with onboard memory."
      }
    },
    {
      label: { zh: "退换售后", en: "Warranty" },
      summary: {
        zh: "支持 30 天桌面把玩无理由退换；轴座与金属编码器享三年免费换新服务，顺丰双向包邮。",
        en: "30-day no-questions-asked desk trial plus 3-year free replacement for hot-swap sockets and encoders."
      }
    }
  ],
  breadcrumbs: [
    { zh: "商店首页", en: "Store" },
    { zh: "桌面硬件", en: "Hardware" },
    { zh: "DECK-01", en: "DECK-01" }
  ],
  commandItems: [
    { label: { zh: "打开 WebHID 网页改键器", en: "Launch WebHID Key Remapper" }, shortcut: "⌘K" },
    { label: { zh: "下载开源 CNC 外壳图纸", en: "Download Open-Source CAD Pack" }, shortcut: "⌘D" },
    { label: { zh: "查看第四批发货排队进度", en: "Check Batch #4 Dispatch Queue" }, shortcut: "⇧Q" }
  ],
  alerts: {
    info: { zh: "第四批 DECK-01 现货还剩 18 台，今日 17:00 前下单顺丰当天发出。", en: "18 units left in Batch #4—orders before 5 PM ship today." },
    success: { zh: "已成功使用口令 KLAXON280，当前订单立减 ¥280。", en: "Promo KLAXON280 applied—$38 deducted from your bag." },
    warning: { zh: "「复古暖白」外壳仅余 3 套库存，结账前不会锁定名额。", en: "Only 3 Warm Cream aluminum shells remaining in stock." },
    error: { zh: "当前地区暂不支持货到付款，请切换在线支付或海外直邮。", en: "Cash on delivery unavailable here—choose instant checkout." }
  },
  toastTitle: { zh: "已加入购物袋！", en: "Added to Your Bag!" },
  toastDesc: { zh: "DECK-01 口袋合成键盘（段落橘轴）× 1，已自动匹配满减包邮。", en: "DECK-01 Synth Deck (Tangerine) × 1 with free express shipping." },
  progressLabel: { zh: "第四批现货已抢购进度", en: "Batch #4 Claimed Progress" },
  progressValue: 82,
  filterChips: [
    { zh: "现货直发", en: "In Stock" },
    { zh: "全铝铣削", en: "CNC Aluminum" },
    { zh: "免驱改键", en: "Driverless" },
    { zh: "30天试手", en: "30-Day Trial" }
  ],
  statusTags: [
    { zh: "今日发货", en: "Ships Today" },
    { zh: "少量现货", en: "Low Stock" },
    { zh: "已售罄", en: "Sold Out" }
  ],
  avatars: ["KL", "AX", "ON", "01"],
  tableHeaders: {
    code: { zh: "型号", en: "SKU" },
    item: { zh: "硬件单品", en: "Product" },
    group: { zh: "分类", en: "Category" },
    status: { zh: "库存状态", en: "Stock" },
    metric: { zh: "售价", en: "Price" }
  },
  tableRows: [
    {
      code: "DECK-01",
      name: { zh: "口袋合成机械键盘", en: "Pocket Synth Mechanical Deck" },
      category: { zh: "主力键盘", en: "Keyboards" },
      status: "active",
      statusLabel: { zh: "现货 18 台", en: "18 In Stock" },
      metric: { zh: "¥1,699", en: "$239" }
    },
    {
      code: "KNOB-XL",
      name: { zh: "桌面巨型金属旋钮座", en: "Oversized Rotary Control Dock" },
      category: { zh: "剪辑调色", en: "Controllers" },
      status: "active",
      statusLabel: { zh: "现货充足", en: "In Stock" },
      metric: { zh: "¥649", en: "$89" }
    },
    {
      code: "MON-02",
      name: { zh: "透明腔体直推监听耳机", en: "Clear-Shell Studio Monitor" },
      category: { zh: "桌面音频", en: "Audio" },
      status: "warning",
      statusLabel: { zh: "仅剩 4 副", en: "Only 4 Left" },
      metric: { zh: "¥899", en: "$129" }
    },
    {
      code: "PAD-4",
      name: { zh: "口袋快剪四键小键盘", en: "4-Key Macro Pocket Pad" },
      category: { zh: "便携配件", en: "Accessories" },
      status: "pending",
      statusLabel: { zh: "下周补货", en: "Restocking" },
      metric: { zh: "¥329", en: "$45" }
    }
  ],
  dialogTitle: { zh: "确认提交第四批现货订单？", en: "Lock in your Batch #4 order?" },
  dialogBody: {
    zh: "下单后将在 2 小时内为你打包贴标并生成顺丰运单，发货前可随时免费更换轴体或外壳配色。",
    en: "We pack and label within 2 hours—swap switch type or aluminum shell finish free anytime before dispatch."
  },
  dialogConfirm: { zh: "确认下单 · ¥1,419", en: "Place Order · $201" },
  tooltipTrigger: { zh: "为什么免驱动？", en: "Why Driverless?" },
  tooltipContent: { zh: "内置板载存储芯片，改键配置直接写进硬件机身", en: "All keymaps persist inside onboard flash memory" },
  calendarMonth: { zh: "2026 年 12 月 · 现货发货日历", en: "Dec 2026 · Dispatch Dates" },
  accordionItems: [
    {
      title: { zh: "macOS 和 Windows 都能直接拧旋钮调时间轴吗？", en: "Do the rotary encoders work natively on macOS and Windows?" },
      body: {
        zh: "开箱免驱原生支持两套系统，剪映、DaVinci Resolve、Premiere 与 Lightroom 均可一键套用官方预设旋钮配置。",
        en: "Works out of the box on both macOS and Windows with ready presets for DaVinci Resolve, Premiere, and Lightroom."
      }
    },
    {
      title: { zh: "自己以后想换别的品牌机械轴体兼容吗？", en: "Are the hot-swap sockets compatible with third-party switches?" },
      body: {
        zh: "采用标准五脚凯华热插拔轴座，市面绝大多数 MX 十字轴体都能三秒徒手插拔更换，完全不锁生态。",
        en: "Uses standard 5-pin hot-swap sockets compatible with virtually any MX-style mechanical switch on the market."
      }
    },
    {
      title: { zh: "开源外壳 3D 图纸拿来做个人配色有限制吗？", en: "Can I 3D-print custom shells from the open-source files?" },
      body: {
        zh: "随箱附带 STEP 与 STL 完整工程文件，个人改色、3D 打印或 CNC 自制上盖全部免费开放。",
        en: "Full STEP and STL CAD files are included—print or mill your own custom top cases freely for personal builds."
      }
    }
  ],
  posterTints: ["#FDD50A", "#B0E7FD", "#D7FCA2", "#DDD6FE"]
};
