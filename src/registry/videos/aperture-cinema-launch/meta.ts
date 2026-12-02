import type { VideoTemplateSpec } from "../_taxonomy";
import { ApertureCinemaLaunchComposition } from "./composition";
import { filesSource } from "./source";

export const apertureCinemaLaunch: VideoTemplateSpec = {
  id: "aperture-cinema-launch",
  assetKind: "film",
  category: "film",
  name: "Aperture Cinema Launch",
  nameZh: "光圈 · 连续镜头科技发布大片",
  taglineEn: "5-beat continuous 3D camera product launch film with real screenshot staging",
  taglineZh: "5 拍一镜到底连续电影发布大片，支持直接替换真实产品截图",
  descEn:
    "A single-world 18-second cinema launch film replacing flat slides with optical blur-to-focus typography, 2.5D real product staging, continuous 3D camera push-in with velocity-derived motion blur, horizontal whip-pan match-cut morph, and specular light-wipe outro.",
  descZh:
    "告别静态幻灯片拼接：5 拍连续镜头一镜到底——光学柔焦破冰、穿屏缩放进入 2.5D 真实产品全景（支持上传自己产品的截图）、虚拟摄像机推镜特写与光标实操、急摇动态模糊甩镜衔接单焦点大字冲击，最后扫光落版。",
  fps: 60,
  totalFrames: 1080,
  posterFrame: 760,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "dark",
  skinId: "linear",
  skinLabel: "Linear",
  compatibleSkinIds: ["linear", "vercel", "raycast", "stripe", "claude", "hairline-grid"],
  references: ["linear.app", "apple.com", "vercel.com"],
  accent: "#5E6AD2",
  canvas: "#08090A",
  surface: "#0F1115",
  border: "#262A34",
  supportsUserMedia: true,
  defaultMediaUrl: "/catalog/linear/pages/home-desktop.jpg",
  motionParams: [
    {
      key: "tiltDeg",
      labelZh: "2.5D 产品倾角",
      labelEn: "2.5D Tilt Angle",
      min: 0,
      max: 22,
      step: 1,
      defaultValue: 13,
      unit: "°"
    },
    {
      key: "zoomScale",
      labelZh: "推镜放大倍率",
      labelEn: "Push-In Zoom",
      min: 1.35,
      max: 2.4,
      step: 0.05,
      defaultValue: 2.05,
      unit: "×"
    },
    {
      key: "blurStrength",
      labelZh: "甩镜动态模糊",
      labelEn: "Motion Blur",
      min: 0,
      max: 36,
      step: 2,
      defaultValue: 26,
      unit: "px"
    },
    {
      key: "grainOpacity",
      labelZh: "胶片颗粒质感",
      labelEn: "Film Grain",
      min: 0,
      max: 8,
      step: 0.4,
      defaultValue: 4.2,
      unit: "%"
    }
  ],
  motionPeakFrames: [
    {
      id: "01-blur",
      frame: 142,
      labelZh: "穿屏光学模糊峰值",
      labelEn: "Zoom-Through Blur Peak"
    },
    {
      id: "02-3d-zoom",
      frame: 396,
      labelZh: "2.5D 摄像机推镜中段",
      labelEn: "3D Camera Push Mid-Flight"
    },
    {
      id: "03-whip-pan",
      frame: 655,
      labelZh: "急摇横向动态模糊峰值",
      labelEn: "Horizontal Whip-Pan Blur Peak"
    }
  ],
  covers: {
    dark: "/videos/aperture-cinema-launch/cover-dark.jpg",
    light: "/videos/aperture-cinema-launch/cover-light.jpg",
    enDark: "/videos/aperture-cinema-launch/cover-en-dark.jpg",
    enLight: "/videos/aperture-cinema-launch/cover-en-light.jpg"
  },
  scenes: [
    {
      id: "opening",
      startFrame: 0,
      durationInFrames: 156,
      previewFrame: 78,
      labelZh: "光学柔焦开场",
      labelEn: "Optical Focus Opening",
      summaryZh: "大字自光学失焦收束至锐利焦平面，停留呼吸后穿屏缩放冲入产品舞台",
      summaryEn: "Headline pulls cleanly from optical defocus into razor sharpness, holds, then zooms through into Beat 02",
      motionNoteZh: "expoOut 柔焦收束 + 穿屏缩放",
      motionNoteEn: "expoOut focus pull + zoom-through punch-in",
      shotScaleZh: "极简居中特写",
      shotScaleEn: "Centered Title Close-Up",
      cameraPathZh: "光学失焦 18px→0px + 1.09→1.0 焦平面收束",
      cameraPathEn: "Optical blur 18px→0px + 1.09→1.0 focus lock",
      transitionZh: "穿屏径向模糊缩放",
      transitionEn: "Optical Zoom-Through Blur",
      primitiveRef: "type-blur-focus",
      pauseSec: 0.9,
      thumbDark: "/videos/aperture-cinema-launch/scene-opening-dark.jpg",
      thumbLight: "/videos/aperture-cinema-launch/scene-opening-light.jpg"
    },
    {
      id: "establishing",
      startFrame: 156,
      durationInFrames: 204,
      previewFrame: 278,
      labelZh: "2.5D 产品全景",
      labelEn: "2.5D Product Establishing",
      summaryZh: "真实高清产品截图装入 2.5D 玻璃微倾精装框，45° 镜面扫光掠过建立秩序感",
      summaryEn: "Real high-res product screenshot lands in a tilted 2.5D glass bezel with a 45° specular sheen sweep",
      motionNoteZh: "power4Out 重力落位 + 45° 扫光",
      motionNoteEn: "power4Out studio settle + 45° glass sheen",
      shotScaleZh: "2.5D 广角全景",
      shotScaleEn: "2.5D Wide Establishing",
      cameraPathZh: "rotateX(13°) rotateY(-11°) 稳重落位 + 微滚屏",
      cameraPathEn: "rotateX(13deg) rotateY(-11deg) settle + gentle scroll",
      transitionZh: "同画布无缝推进",
      transitionEn: "Continuous Single-World Push",
      primitiveRef: "ui-product-stage",
      pauseSec: 1.2,
      thumbDark: "/videos/aperture-cinema-launch/scene-establishing-dark.jpg",
      thumbLight: "/videos/aperture-cinema-launch/scene-establishing-light.jpg"
    },
    {
      id: "push-in",
      startFrame: 360,
      durationInFrames: 276,
      previewFrame: 518,
      labelZh: "推镜特写与实操",
      labelEn: "Camera Push-In & Click",
      summaryZh: "摄像机不断镜直接推进至 2.05× 并摆正聚焦局部，阻尼光标点击触发气泡",
      summaryEn: "Virtual camera dives seamlessly to 2.05x while leveling tilt, dimming edges for a crisp studio cursor click and callout",
      motionNoteZh: "power2InOut 推进 + 速度动态模糊 + 聚光点击",
      motionNoteEn: "power2InOut 2.05x push + velocity blur + spotlight click",
      shotScaleZh: "微距局部特写",
      shotScaleEn: "Macro Feature Close-Up",
      cameraPathZh: "0.88×→2.05× 摆正聚焦，落地后模糊归零",
      cameraPathEn: "0.88x→2.05x tilt-to-flat dolly with zero landed blur",
      transitionZh: "反向蓄力急摇甩镜",
      transitionEn: "Anticipation Horizontal Whip-Pan",
      primitiveRef: "cam-context-zoom",
      pauseSec: 1.4,
      thumbDark: "/videos/aperture-cinema-launch/scene-push-in-dark.jpg",
      thumbLight: "/videos/aperture-cinema-launch/scene-push-in-light.jpg"
    },
    {
      id: "whip-impact",
      startFrame: 636,
      durationInFrames: 252,
      previewFrame: 760,
      labelZh: "急摇甩镜与核心冲击",
      labelEn: "Whip-Pan & Impact",
      summaryZh: "4 帧反向蓄力后极速横甩叠加真实横向动态模糊，产品框匹配变形并破幕弹出单一核心指标",
      summaryEn: "4-frame reverse anticipation whips horizontally with authentic directional blur, morphing the product frame beside one masked kinetic metric",
      motionNoteZh: "anticipate + 急摇动态模糊 + 遮罩破幕字效",
      motionNoteEn: "anticipate + horizontal whip blur + masked slam",
      shotScaleZh: "左右构图冲击",
      shotScaleEn: "Split Impact Medium",
      cameraPathZh: "横向 26px SVG 定向动态模糊 → expoOut 刹停",
      cameraPathEn: "Horizontal 26px SVG directional blur → expoOut brake",
      transitionZh: "斜向扫光遮罩",
      transitionEn: "Diagonal Specular Light-Wipe",
      primitiveRef: "tr-whip-pan-blur",
      pauseSec: 1.8,
      thumbDark: "/videos/aperture-cinema-launch/scene-whip-impact-dark.jpg",
      thumbLight: "/videos/aperture-cinema-launch/scene-whip-impact-light.jpg"
    },
    {
      id: "outro",
      startFrame: 888,
      durationInFrames: 192,
      previewFrame: 990,
      labelZh: "扫光收束落版",
      labelEn: "Specular End Card",
      summaryZh: "斜向扫光拉开光圈标志、品牌名称与高对比网址按钮，留足 2 秒克制余韵",
      summaryEn: "Diagonal light-wipe reveals the Aperture shutter mark, brand name, and solid-accent URL CTA with a poised 2.0s hold",
      motionNoteZh: "斜向光束遮罩 + 镜头轻拉回",
      motionNoteEn: "Diagonal light-wipe + subtle optical pullback",
      shotScaleZh: "居中落版全景",
      shotScaleEn: "Centered Closing Lockup",
      cameraPathZh: "1.07→1.0 光学轻拉回 + 光圈叶片合拢",
      cameraPathEn: "1.07→1.0 gentle pullback + iris settle",
      transitionZh: "电影余韵收尾",
      transitionEn: "Poised 2.0s Cinema Hold",
      primitiveRef: "film-atmosphere-grade",
      pauseSec: 2.0,
      thumbDark: "/videos/aperture-cinema-launch/scene-outro-dark.jpg",
      thumbLight: "/videos/aperture-cinema-launch/scene-outro-light.jpg"
    }
  ],
  textSlots: [
    {
      key: "brandName",
      labelZh: "品牌 / 产品名",
      labelEn: "Brand / Product",
      defaultZh: "光圈 Aperture 2.0",
      defaultEn: "Aperture 2.0",
      maxLength: 28
    },
    {
      key: "openingLine",
      labelZh: "开场主张句",
      labelEn: "Opening Manifesto",
      defaultZh: "为精密工程而生的连续镜头发布大片",
      defaultEn: "Continuous cinema built for precision teams",
      maxLength: 56
    },
    {
      key: "calloutTitle",
      labelZh: "特写亮点文案",
      labelEn: "Focal Callout",
      defaultZh: "全局指令一触即发",
      defaultEn: "Instant command focus",
      maxLength: 32
    },
    {
      key: "heroMetric",
      labelZh: "核心数字冲击",
      labelEn: "Hero Metric",
      defaultZh: "60fps",
      defaultEn: "60fps",
      maxLength: 14
    },
    {
      key: "siteUrl",
      labelZh: "落版官网网址",
      labelEn: "Website URL",
      defaultZh: "aperture.studio",
      defaultEn: "aperture.studio",
      maxLength: 36
    }
  ],
  sfxCues: [
    { frame: 12, kind: "chime", label: "Optical focus shimmer" },
    { frame: 136, kind: "whoosh", label: "Zoom-through punch-in" },
    { frame: 364, kind: "whoosh", label: "3D camera dolly push" },
    { frame: 496, kind: "tap", label: "Studio cursor click" },
    { frame: 644, kind: "impact", label: "Horizontal whip-pan snap" },
    { frame: 888, kind: "chime", label: "Specular light-wipe outro" }
  ],
  goodForZh: ["旗舰产品发布片", "官网首屏电影感 Hero 影片", "社媒横竖双画幅发布预告"],
  goodForEn: ["Flagship product launches", "Hero homepage cinema films", "Social 16:9 & 9:16 launch trailers"],
  notForZh: ["超过 60 秒的长篇功能教程", "密密麻麻的多表数据汇报"],
  notForEn: ["Multi-minute feature walkthroughs", "Dense spreadsheet dashboards"],
  guardrailsZh: [
    "全片 5 拍共用连续 3D 镜头语言与三层电影底妆，禁止拆成静态 PPT 切页",
    "所有产品画面均基于真实高清截图（支持用户上传替换），禁止画低质感假线框",
    "急摇与推镜仅在高速运动帧施加 SVG 定向动态模糊，落地停留帧模糊严格归零"
  ],
  guardrailsEn: [
    "Chain all 5 beats inside one continuous 3D optical stage under 3-layer FilmGrade — zero PPT slide cuts",
    "Render real high-resolution product screenshots inside ProductFrame3D (user upload supported) — zero fake wireframes",
    "Apply directional SVG motion blur strictly during high-velocity motion and snap to exact 0px on landed frames"
  ],
  springPresetSummaryZh: "Cinema Engine v2.0（expoOut + power4Out + power2InOut + anticipate，阻尼 24 / 刚度 210）",
  springPresetSummaryEn: "Cinema Engine v2.0 (expoOut + power4Out + power2InOut + anticipate, damping 24 / stiffness 210)",
  dependencies: ["lucide-react"],
  filesSource,
  CompositionComponent: ApertureCinemaLaunchComposition
};
