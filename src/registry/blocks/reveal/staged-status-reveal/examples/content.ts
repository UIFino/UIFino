import type { StagedStatusItem } from "../staged-status-reveal";

export const buildChecks: Record<
  "en" | "zh",
  {
    readonly heading: string;
    readonly replay: string;
    readonly items: readonly StagedStatusItem[];
  }
> = {
  en: {
    heading: "Build checks",
    replay: "Replay",
    items: [
      { id: "install", title: "Install dependencies", meta: "3.8s", monoMeta: true, statusLabel: "Passed", tone: "done" },
      { id: "typecheck", title: "Typecheck", meta: "5.1s", monoMeta: true, statusLabel: "Passed", tone: "done" },
      { id: "tests", title: "Unit tests", meta: "8.4s", monoMeta: true, statusLabel: "Passed", tone: "done" },
      { id: "bundle", title: "Bundle size", meta: "+14 KB", monoMeta: true, statusLabel: "Warning", tone: "warning" },
      { id: "edge", title: "Edge deploy", meta: "1.6s", monoMeta: true, statusLabel: "Passed", tone: "done" }
    ]
  },
  zh: {
    heading: "构建检查",
    replay: "重播",
    items: [
      { id: "install", title: "安装依赖", meta: "3.8s", monoMeta: true, statusLabel: "通过", tone: "done" },
      { id: "typecheck", title: "类型检查", meta: "5.1s", monoMeta: true, statusLabel: "通过", tone: "done" },
      { id: "tests", title: "单元测试", meta: "8.4s", monoMeta: true, statusLabel: "通过", tone: "done" },
      { id: "bundle", title: "产物体积", meta: "+14 KB", monoMeta: true, statusLabel: "提示", tone: "warning" },
      { id: "edge", title: "边缘部署", meta: "1.6s", monoMeta: true, statusLabel: "通过", tone: "done" }
    ]
  }
};

export const releaseRollout: Record<
  "en" | "zh",
  {
    readonly heading: string;
    readonly groupLabel: string;
    readonly releases: readonly {
      readonly id: string;
      readonly label: string;
      readonly steps: readonly StagedStatusItem[];
    }[];
  }
> = {
  en: {
    heading: "Release rollout",
    groupLabel: "Release version",
    releases: [
      {
        id: "v2-4-0",
        label: "v2.4.0",
        steps: [
          { id: "r1", title: "Canary 5%", meta: "us-east", monoMeta: true, statusLabel: "Done", tone: "done" },
          { id: "r2", title: "Schema lock", meta: "210 ms", monoMeta: true, statusLabel: "Slow", tone: "warning" },
          { id: "r3", title: "Error rate check", meta: "1.8%", monoMeta: true, statusLabel: "Blocked", tone: "error" },
          { id: "r4", title: "Global rollout", meta: "6 regions", statusLabel: "Paused", tone: "pending" }
        ]
      },
      {
        id: "v2-3-9",
        label: "v2.3.9",
        steps: [
          { id: "p1", title: "Canary 5%", meta: "us-east", monoMeta: true, statusLabel: "Done", tone: "done" },
          { id: "p2", title: "Schema lock", meta: "18 ms", monoMeta: true, statusLabel: "Done", tone: "done" },
          { id: "p3", title: "Error rate check", meta: "0.02%", monoMeta: true, statusLabel: "Done", tone: "done" },
          { id: "p4", title: "Global rollout", meta: "6 regions", statusLabel: "Live", tone: "done" }
        ]
      }
    ]
  },
  zh: {
    heading: "发布进度",
    groupLabel: "发布版本",
    releases: [
      {
        id: "v2-4-0",
        label: "v2.4.0",
        steps: [
          { id: "r1", title: "灰度 5%", meta: "us-east", monoMeta: true, statusLabel: "完成", tone: "done" },
          { id: "r2", title: "表结构锁", meta: "210 ms", monoMeta: true, statusLabel: "偏慢", tone: "warning" },
          { id: "r3", title: "错误率校验", meta: "1.8%", monoMeta: true, statusLabel: "阻断", tone: "error" },
          { id: "r4", title: "全量发布", meta: "6 个区域", statusLabel: "已暂停", tone: "pending" }
        ]
      },
      {
        id: "v2-3-9",
        label: "v2.3.9",
        steps: [
          { id: "p1", title: "灰度 5%", meta: "us-east", monoMeta: true, statusLabel: "完成", tone: "done" },
          { id: "p2", title: "表结构锁", meta: "18 ms", monoMeta: true, statusLabel: "完成", tone: "done" },
          { id: "p3", title: "错误率校验", meta: "0.02%", monoMeta: true, statusLabel: "完成", tone: "done" },
          { id: "p4", title: "全量发布", meta: "6 个区域", statusLabel: "已上线", tone: "done" }
        ]
      }
    ]
  }
};
