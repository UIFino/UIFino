import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "staged-status-reveal",
  category: "reveal",
  title: { en: "Staged status reveal", zh: "分步流水揭示列表" },
  description: {
    en: "Sequential build check and release rollout rows that enter in causal order with subtle badge follow-through, instant initial render and replayable transitions.",
    zh: "按因果顺序依次滑入落定的构建检查与发布进度列表，带徽章错拍跟随、首屏即显与可重播过渡。"
  },
  tags: ["reveal", "stagger", "checklist", "pipeline", "rollout", "motion"],
  reference: { url: "https://linear.app", note: "Restrained sequential list entrance on view changes" },
  defaultSkin: "claude",
  defaultMode: "light"
};
