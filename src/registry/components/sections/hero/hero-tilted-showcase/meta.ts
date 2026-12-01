import type { ComponentAssetMeta } from "@/core/codegen";
import { HeroTiltedShowcaseDemo } from "./demo";
import { filesSource as heroTiltedShowcaseFiles } from "./source";

export const heroTiltedShowcaseMeta: ComponentAssetMeta = {
  id: "hero-tilted-showcase",
  name: "3D Tilted Dual-Layer Hero",
  nameZh: "3D 斜切双层界面首屏",
  subcat: "3D Product",
  layout: "hero-tilted-showcase",
  archetype: "editorial-hero",
  tags: ["hero", "3d", "isometric", "light-first", "saas", "showcase", "mask"],
  descEn:
    "Architectural left-aligned hero pairing a tight-tracked 60px headline and 5-layer ambient-shadow primary CTA with dual staggered 3D isometric product boards that dissolve seamlessly into the canvas.",
  descZh:
    "建筑级留白左对齐首屏，融合 60px 紧字距双行大标题、五层斜向左下环境投影主按钮，以及双层错位 3D 透视高保真协作看板与多向渐隐融底遮罩，支持一键切换项目看板与审批流视图。",
  defaultStageMode: "light",
  defaultSkin: "vercel",
  references: [
    {
      name: "Agenforce Marketing Hero",
      url: "https://agenforce-marketing-template.vercel.app/",
      noteZh:
        "1:1 复刻纯白建筑留白、60px/-1.5px 紧字距双行标题、五层斜向左下弥散按钮投影、matrix3d 双层错位透视看板与右侧/底边多向渐隐融底，原创替换为 Kova 科瓦协作内容。",
      noteEn:
        "1:1 pixel recreation of pure white architectural pacing, 60px/-1.5px two-line headline, 5-layer diagonal ambient button shadow, staggered matrix3d workspace planes, and right/bottom dissolve masks with original Kova workspace content."
    }
  ],
  contract: [
    "Default to pure architectural light canvas (defaultStageMode: 'light', defaultSkin: 'vercel') while cleanly adapting all 17 --ui-* CSS variables across dark Obsidian and editorial skins.",
    "Preserve exact 5-layer diagonal ambient drop shadow on the primary CTA and dual-layer matrix3d perspective planes with multi-directional right and bottom canvas dissolve veils.",
    "Scale the 3D tilted workspace smoothly via Tailwind @container breakpoints so 390px mobile renders cleanly with zero horizontal overflow.",
    "Honor prefers-reduced-motion on hover lift transitions and expose keyboard-accessible CTA controls with visible focus rings."
  ],
  contractZh: [
    "默认以纯白极简浅色皮肤亮相，同时 100% 绑定 17 项 --ui-* 变量，在深色黑曜石与人文衬线大圆角皮肤下同样自然融底。",
    "严格保留主按钮五层斜向左下物理环境投影、双层错位 matrix3d 透视高保真看板与右向/底向无缝融底遮罩。",
    "基于 @container 容器查询逐档缩放 3D 透视界面，确保 390px 手机端零横向溢出与零顶角平切。",
    "所有交互按钮具备清晰的键盘焦点环，3D 悬停微动效遵循系统减弱动态偏好。"
  ],
  DemoComponent: HeroTiltedShowcaseDemo,
  filesSource: heroTiltedShowcaseFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "headlinePrimary",
      type: "string",
      defaultValue: "required",
      descEn: "First display line of the 60px tight-tracked hero headline.",
      descZh: "60px 紧字距双行大标题的第一行主宣言。"
    },
    {
      name: "headlineSecondary",
      type: "string",
      defaultValue: "required",
      descEn: "Second display line completing the architectural headline rhythm.",
      descZh: "双行大标题的第二行收束宣言。"
    },
    {
      name: "subtitle",
      type: "string",
      defaultValue: "required",
      descEn: "Concise two-line product value proposition below the display heading.",
      descZh: "主标题下方两行克制的价值说明文案。"
    },
    {
      name: "primaryCtaLabel",
      type: "string",
      defaultValue: "required",
      descEn: "Primary high-contrast button label featuring the 5-layer diagonal ambient shadow.",
      descZh: "带五层斜向左下环境投影的主行动按钮文案。"
    },
    {
      name: "secondaryCtaLabel",
      type: "string",
      defaultValue: "required",
      descEn: "Borderless secondary action label that cycles through the 3D product scenes.",
      descZh: "极简无框次行动按钮文案，点击可实时切换 3D 界面场景。"
    },
    {
      name: "brandName",
      type: "string",
      defaultValue: "required",
      descEn: "Workspace brand label rendered inside the 3D tilted sidebar header.",
      descZh: "嵌入 3D 透视界面左侧边栏顶部的原创工作区品牌名。"
    },
    {
      name: "scenes",
      type: "readonly HeroShowcaseScene[]",
      defaultValue: "required",
      descEn: "Structured product board scenes rendered across foreground and background 3D planes.",
      descZh: "驱动前景与背景双层 3D 透视界面的真实多列看板数据集合。"
    },
    {
      name: "compact",
      type: "boolean",
      defaultValue: "false",
      descEn: "Miniature 16:10 gallery framing preserving the 3D dual-plane diagonal silhouette.",
      descZh: "适配二级分类画廊 16:10 展框的微缩构图，完整保留 3D 斜切双层轮廓。"
    }
  ]
};
