import type { ComponentAssetMeta } from "@/core/codegen";
import { CmdkProtocolPaletteDemo } from "./demo";
import { filesSource as cmdkProtocolPaletteFiles } from "./source";

export const cmdkProtocolPaletteMeta: ComponentAssetMeta = {
  id: "cmdk-protocol-palette",
  name: "Global Command Palette",
  nameZh: "全局快捷键命令面板",
  subcat: "Search",
  layout: "auth-card",
  archetype: "cmdk-palette",
  tags: ["cmdk", "command", "search", "keyboard", "shortcuts", "palette"],
  descEn:
    "Accessible workspace command palette with instant fuzzy filtering, group scope tabs, ArrowUp/ArrowDown keyboard navigation, execution toast feedback, shortcut keycaps, and full loading/empty/error states.",
  descZh:
    "对标 Raycast 与 Linear 的全局快捷键命令面板，内置实时模糊搜索、分组范围筛选、键盘上下导航高亮与回车执行回显、等宽快捷键键帽，并完备支持骨架加载、空结果与报错重试四态。",
  references: [
    {
      name: "Raycast Command Launcher",
      url: "https://raycast.com",
      noteZh: "借鉴顶栏检索框与范围筛选配合、精致键帽底栏与紧凑分组高亮行质感",
      noteEn: "Inspired by top search + type filter pairing, tactile shortcut footer, and clean active row elevation"
    },
    {
      name: "Linear ⌘K Command Menu",
      url: "https://linear.app",
      noteZh: "借鉴高密度工作区跳转、键盘优先导航及无障碍 combobox/listbox 交互规范",
      noteEn: "Inspired by keyboard-first workspace navigation and ARIA combobox/listbox accessibility"
    }
  ],
  contract: [
    "Implement ARIA combobox, listbox, option, and aria-activedescendant bindings with full ArrowUp / ArrowDown / Enter / Escape keyboard support.",
    "Render shortcut keycaps and result counters with tabular-nums and truncate long descriptions safely in 390px containers.",
    "Provide tailored loading skeleton groups, actionable empty-search recovery, and error retry states via the status prop.",
    "Bind every surface, border, radius, spacing, shadow, and highlight to --ui-* CSS variables with zero dark boolean props."
  ],
  contractZh: [
    "完整落实 combobox / listbox / option 无障碍语义，支持上下方向键循环高亮、回车执行与 Esc 一键清空。",
    "右侧快捷键键帽与底部结果计数强制开启等宽数字对齐，390px 窄屏长描述自动截断不撑爆容器。",
    "通过状态属性提供贴合自身分组结构的骨架加载、空结果一键重置与索引中断报错重试四态。",
    "所有表面、圆角、内边距、阴影与顶光均由 --ui-* 语义变量驱动，跨皮肤双模自动适配。"
  ],
  DemoComponent: CmdkProtocolPaletteDemo,
  filesSource: cmdkProtocolPaletteFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "workspaceLabel",
      type: "string",
      defaultValue: "required",
      descEn: "Workspace title displayed in the bottom keyboard hint bar.",
      descZh: "底栏左侧展示的当前工作区名称。"
    },
    {
      name: "groups",
      type: "readonly CommandPaletteGroup[]",
      defaultValue: "required",
      descEn: "Ordered command groups used for scope filter tabs and section headers.",
      descZh: "指令分组定义数组，同时驱动顶部分组筛选与列表分组标题。"
    },
    {
      name: "items",
      type: "readonly CommandPaletteItem[]",
      defaultValue: "required",
      descEn: "Searchable command entries with icons, descriptions, keywords, and shortcut keycaps.",
      descZh: "可检索指令条目数组，含图标、说明、关键词与快捷键键帽。"
    },
    {
      name: "status",
      type: '"ready" | "loading" | "empty" | "error"',
      defaultValue: '"ready"',
      descEn: "Controls live list, structured loading skeleton, empty state, or error recovery banner.",
      descZh: "控制命令面板的正常、加载骨架、空结果与索引异常状态。"
    },
    {
      name: "onSelectItem",
      type: "(item: CommandPaletteItem) => void",
      defaultValue: "undefined",
      descEn: "Callback fired when a user clicks an item or presses Enter on the active option.",
      descZh: "点击条目或按回车键执行高亮指令时触发的回调。"
    },
    {
      name: "onRetry",
      type: "() => void",
      defaultValue: "undefined",
      descEn: "Recovery handler wired to the retry button in error state.",
      descZh: "报错状态下点击重新加载索引按钮时的恢复回调。"
    },
    {
      name: "compact",
      type: "boolean",
      defaultValue: "false",
      descEn: "Condensed card preview layout tailored for 16:10 gallery thumbnails.",
      descZh: "紧凑预览构图，适配二级分类画廊 16:10 缩略图。"
    }
  ]
};
