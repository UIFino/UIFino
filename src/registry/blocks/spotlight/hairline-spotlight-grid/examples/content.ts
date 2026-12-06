export const masteringChain = {
  en: {
    busLabel: "Master Bus · 48 kHz / 32-bit float",
    heading: "Signal processing chain",
    activeSummary: (count: number, total: number) => `${count} of ${total} stages engaged`,
    engaged: "Engaged",
    bypassed: "Bypassed",
    resetChain: "Reset chain",
    modules: [
      {
        id: "tape",
        title: "Tape Warmth",
        description: "Half-inch 15\u00A0ips oxide curve adding warm even-order harmonic weight.",
        meta: "Drive +1.6 dB · Bias 0.4 dB"
      },
      {
        id: "mseq",
        title: "Mid-Side EQ",
        description: "Cuts side-channel rumble below 92\u00A0Hz and lifts vocal air near 2.8\u00A0kHz.",
        meta: "Side HPF 92 Hz · Air +0.8 dB"
      },
      {
        id: "transient",
        title: "Transient Shape",
        description: "Shapes snare attack cleanly ahead of main program bus compression.",
        meta: "Attack +12% · Sustain -4%"
      },
      {
        id: "optocomp",
        title: "Optical Comp",
        description: "Slow photo-cell program glue with sidechain high-pass set to 110\u00A0Hz.",
        meta: "Ratio 1.8:1 · GR -1.9 dB"
      },
      {
        id: "imager",
        title: "Stereo Matrix",
        description: "Phase-safe upper-mid expansion checked continuously in mono fold-down.",
        meta: "Width 108% · Corr +0.86"
      },
      {
        id: "limiter",
        title: "True-Peak Limit",
        description: "4x oversampled lookahead brickwall stage calibrated for master delivery.",
        meta: "Ceiling -1.0 dBTP · -14.1 LUFS"
      }
    ]
  },
  zh: {
    busLabel: "母带总线 · 48 kHz / 32 位浮点",
    heading: "母带处理信号链",
    activeSummary: (count: number, total: number) => `已接入 ${count} / ${total} 个处理单元`,
    engaged: "已接入",
    bypassed: "旁路",
    resetChain: "恢复默认链",
    modules: [
      {
        id: "tape",
        title: "磁带谐波饱和",
        description: "模拟半英寸开盘母带机的磁滞曲线，为低频鼓组与贝斯补充温润偶次谐波厚度。",
        meta: "驱动 +1.6 dB · 偏磁 0.4 dB"
      },
      {
        id: "mseq",
        title: "中侧声道均衡",
        description: "滤除侧声道 92\u00A0Hz 以下低频驻波，微提 2.8\u00A0kHz 频段人声齿音与空气清晰度。",
        meta: "侧高通 92 Hz · 空气感 +0.8 dB"
      },
      {
        id: "transient",
        title: "瞬态包络塑形",
        description: "在进入母带总线压缩前精准保留军鼓与拨弦起音轮廓，收敛高频多余毛刺瞬态。",
        meta: "起音 +12% · 释音 -4%"
      },
      {
        id: "optocomp",
        title: "光电总线压缩",
        description: "光敏电阻慢速节目粘合曲线，侧链高通定在 110\u00A0Hz 避免底鼓能量引发抽吸。",
        meta: "比率 1.8:1 · 衰减 -1.9 dB"
      },
      {
        id: "imager",
        title: "立体声场展宽",
        description: "对中高频段做相位兼容声场延展，全程核对单声道折叠后的声像与相位稳定度。",
        meta: "宽度 108% · 相关性 +0.86"
      },
      {
        id: "limiter",
        title: "真峰值限制器",
        description: "四倍过采样前瞻砖墙限幅，锁定流媒体平台目标响度与跨采样真峰值安全余量。",
        meta: "上限 -1.0 dBTP · -14.1 LUFS"
      }
    ]
  }
} as const;

export const cadShortcuts = {
  en: {
    heading: "Assembly inspection actions",
    subheading: "Queue a geometry check on the active STEP model",
    lastTriggered: (title: string) => `Queued action: ${title}`,
    idleHint: "Select any tile to queue an inspection pass",
    items: [
      {
        id: "step-import",
        title: "Import STEP assembly",
        description: "Parse AP242 solid bodies, mate hierarchy and material density tables.",
        meta: "Supports .step, .iges, .x_t",
        shortcut: "⌘I"
      },
      {
        id: "draft-angle",
        title: "Draft-angle analysis",
        description: "Highlight vertical faces under 1.5° pull clearance for mold tooling.",
        meta: "Pull axis: +Z mold half",
        shortcut: "⌘D"
      },
      {
        id: "wall-thickness",
        title: "Wall thickness raycast",
        description: "Flag sink-mark ribs above 3.2\u00A0mm or thin shells under 0.9\u00A0mm thickness.",
        meta: "Mesh sample: 0.15\u00A0mm pitch",
        shortcut: "⌘T"
      },
      {
        id: "cnc-export",
        title: "Export 5-axis setup sheet",
        description: "Bundle datum WCS origin, stock bounding box and carbide tool list.",
        meta: "Post: Heidenhain TNC 640",
        shortcut: "⌘E"
      }
    ]
  },
  zh: {
    heading: "结构件装配检测入口",
    subheading: "选择任一几何检测工序，将其排入当前装配体分析队列",
    lastTriggered: (title: string) => `已排入检测工序：${title}`,
    idleHint: "点击任一卡片将对应检测任务加入队列",
    items: [
      {
        id: "step-import",
        title: "导入 STEP 装配体",
        description: "解析 AP242 实体几何、配合层级树与工程塑料密度属性表。",
        meta: "支持 .step / .iges / .x_t",
        shortcut: "⌘I"
      },
      {
        id: "draft-angle",
        title: "注塑拔模斜度检查",
        description: "标出开模方向小于 1.5° 的立面与倒扣区域，预防模具顶出拉伤。",
        meta: "开模轴向：+Z 动模侧",
        shortcut: "⌘D"
      },
      {
        id: "wall-thickness",
        title: "壁厚均匀性射线扫描",
        description: "筛查大于 3.2\u00A0mm 的缩水加强筋根部及小于 0.9\u00A0mm 的欠注薄壁结构。",
        meta: "采样步距：0.15\u00A0mm",
        shortcut: "⌘T"
      },
      {
        id: "cnc-export",
        title: "导出五轴加工程序单",
        description: "打包工件坐标系原点、毛坯余量尺寸与硬质合金立铣刀清单。",
        meta: "后处理：Heidenhain TNC 640",
        shortcut: "⌘E"
      }
    ]
  }
} as const;
