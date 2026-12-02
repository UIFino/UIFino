import type { ComponentAssetMeta } from "@/core/codegen";
import { MotionRollingTickerDemo } from "./demo";
import { filesSource as motionRollingTickerFiles } from "./source";

export const motionRollingTickerMeta: ComponentAssetMeta = {
  id: "motion-rolling-ticker",
  name: "Rolling Digit Price Ticker",
  nameZh: "按位翻牌价格跳动器",
  subcat: "Numeric",
  layout: "bento-grid",
  archetype: "motion-lab",
  tags: ["motion", "counter", "pricing", "ticker", "rolling", "digits", "60fps"],
  descEn:
    "Zero-dependency per-digit vertical rolling counter using GPU translate3d transitions, staggered digit settling, and reduced-motion bypass.",
  descZh:
    "零外部依赖的按位独立翻牌数字滚筒，月付切年付或调节席位时每位数字独立上下顺滑滚动，原生遵循等宽数字与减弱动态偏好。",
  contract: [
    "Animate individual digit columns solely via translate3d on the compositor thread for zero layout thrashing.",
    "Preserve exact character slot width with tabular-nums so currency prefixes and suffixes never jitter.",
    "Disable roll transitions immediately when prefers-reduced-motion: reduce is active.",
    "Provide a screen-reader-only static text node so assistive tech announces the complete formatted figure."
  ],
  contractZh: [
    "每位数字滚筒仅通过 GPU 合成层 translate3d 位移驱动，滚动过程零重排掉帧。",
    "强制锁定等宽数字槽宽（tabular-nums），切换位数或价格时前后缀绝不左右抖动。",
    "检测到系统 prefers-reduced-motion: reduce 减弱动态偏好时立即关闭过渡直接定格。",
    "为读屏器保留完整静态文本节点（sr-only），避免逐位播报零散数字。"
  ],
  DemoComponent: MotionRollingTickerDemo,
  filesSource: motionRollingTickerFiles,
  dependencies: [],
  propsSpec: [
    {
      name: "value",
      type: "number",
      defaultValue: "required",
      descEn: "Target numeric figure rolled smoothly per digit.",
      descZh: "需要按位滚动展示的目标数值。"
    },
    {
      name: "decimals",
      type: "number",
      defaultValue: "0",
      descEn: "Fixed number of decimal places to format.",
      descZh: "保留的小数位数。"
    },
    {
      name: "useGrouping",
      type: "boolean",
      defaultValue: "true",
      descEn: "Toggle thousands separator formatting.",
      descZh: "是否启用千分位逗号分隔。"
    },
    {
      name: "prefix",
      type: "string",
      defaultValue: "undefined",
      descEn: "Optional currency or unit prefix (e.g. ¥, $).",
      descZh: "数值前的货币或单位前缀（如 ¥、$）。"
    },
    {
      name: "suffix",
      type: "string",
      defaultValue: "undefined",
      descEn: "Optional billing period or unit suffix (e.g. / mo).",
      descZh: "数值后的计费周期或单位后缀（如 / 月）。"
    },
    {
      name: "durationMs",
      type: "number",
      defaultValue: "420",
      descEn: "Transition duration in milliseconds per digit column.",
      descZh: "单列数字滚筒的过渡时长（毫秒）。"
    },
    {
      name: "staggerMs",
      type: "number",
      defaultValue: "26",
      descEn: "Subtle right-to-left stagger delay between adjacent digits.",
      descZh: "相邻数位间由右向左的微错峰延迟（毫秒）。"
    },
    {
      name: "replayKey",
      type: "number",
      defaultValue: "0",
      descEn: "Increment to reset digits to zero and replay the roll animation.",
      descZh: "递增该值可归零重播按位翻牌动效。"
    }
  ]
};
