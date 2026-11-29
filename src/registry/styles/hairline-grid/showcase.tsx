"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight, Check, Copy, RefreshCw, Terminal } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";

interface EdgeRegionSpec {
  readonly code: string;
  readonly cityZh: string;
  readonly cityEn: string;
  readonly cluster: "apac" | "americas" | "europe";
  readonly latencyMs: number;
  readonly coldStartMs: number;
  readonly cacheHit: string;
  readonly sha: string;
}

const EDGE_REGIONS: readonly EdgeRegionSpec[] = [
  {
    code: "hnd1",
    cityZh: "东京 · 自治主干",
    cityEn: "Tokyo · Core PoP",
    cluster: "apac",
    latencyMs: 11.2,
    coldStartMs: 3.4,
    cacheHit: "HIT (99.4%)",
    sha: "9f4e2b1"
  },
  {
    code: "sin1",
    cityZh: "新加坡 · 亚太中继",
    cityEn: "Singapore · APAC Hub",
    cluster: "apac",
    latencyMs: 14.6,
    coldStartMs: 3.8,
    cacheHit: "HIT (98.9%)",
    sha: "9f4e2b1"
  },
  {
    code: "fra1",
    cityZh: "法兰克福 · 欧洲核心",
    cityEn: "Frankfurt · EU Core",
    cluster: "europe",
    latencyMs: 16.4,
    coldStartMs: 3.6,
    cacheHit: "HIT (99.2%)",
    sha: "9f4e2b1"
  },
  {
    code: "iad1",
    cityZh: "弗吉尼亚 · 北美主干",
    cityEn: "Ashburn · US East",
    cluster: "americas",
    latencyMs: 18.9,
    coldStartMs: 4.1,
    cacheHit: "HIT (99.6%)",
    sha: "9f4e2b1"
  },
  {
    code: "sjc1",
    cityZh: "圣何塞 · 西岸节点",
    cityEn: "San Jose · US West",
    cluster: "americas",
    latencyMs: 21.5,
    coldStartMs: 3.9,
    cacheHit: "REVALIDATED",
    sha: "9f4e2b1"
  }
];

function CrosshairMark({
  color,
  className
}: {
  readonly color: string;
  readonly className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex h-3 w-3 items-center justify-center select-none ${className}`}
      style={{ color }}
    >
      <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
        <path d="M4.5 0V9M0 4.5H9" stroke="currentColor" strokeWidth="1" />
      </svg>
    </span>
  );
}

function HatchDividerBand({
  borderColor,
  hatchColor,
  crosshairColor
}: {
  readonly borderColor: string;
  readonly hatchColor: string;
  readonly crosshairColor: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative h-3 w-full border-y"
      style={{
        borderColor,
        backgroundImage: `repeating-linear-gradient(-45deg, ${hatchColor} 0px, ${hatchColor} 1px, transparent 1px, transparent 7px)`
      }}
    >
      <CrosshairMark color={crosshairColor} className="-top-1.5 -left-1.5" />
      <CrosshairMark color={crosshairColor} className="-top-1.5 -right-1.5" />
      <CrosshairMark color={crosshairColor} className="-bottom-1.5 -left-1.5" />
      <CrosshairMark color={crosshairColor} className="-right-1.5 -bottom-1.5" />
    </div>
  );
}

export function HairlineGridShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const [scope, setScope] = useState<"all" | "apac" | "west">("all");
  const [selectedCode, setSelectedCode] = useState<string>("hnd1");
  const [copiedCli, setCopiedCli] = useState(false);
  const [pingTick, setPingTick] = useState(0);

  const visibleRegions = EDGE_REGIONS.filter((r) => {
    if (scope === "apac") return r.cluster === "apac";
    if (scope === "west") return r.cluster === "americas" || r.cluster === "europe";
    return true;
  });

  const activeRegion =
    visibleRegions.find((r) => r.code === selectedCode) ?? visibleRegions[0] ?? EDGE_REGIONS[0]!;

  const jitter = ((pingTick * 7) % 5) * 0.3 - 0.6;
  const liveLatency = Math.max(8.4, Number((activeRegion.latencyMs + jitter).toFixed(1)));
  const tlsMs = Number((liveLatency * 0.28).toFixed(1));
  const cacheMs = Number((liveLatency * 0.22).toFixed(1));
  const computeMs = Number(Math.max(1.8, liveLatency - tlsMs - cacheMs).toFixed(1));
  const traceSeq = (4820 + pingTick * 13).toString(16).toUpperCase();

  const isDark = p.mode === "dark";
  const hatchColor = isDark ? "rgba(255, 255, 255, 0.065)" : "rgba(9, 9, 11, 0.065)";
  const heroGridLine = isDark ? "rgba(255, 255, 255, 0.045)" : "rgba(9, 9, 11, 0.048)";
  const crosshairColor = isDark ? "#525663" : "#A1A1AA";

  const primaryCtaStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderRadius: `${p.ctrlRadiusPx}px`,
    border: `${p.borderWidthPx}px solid ${p.actionBg}`
  };

  const secondaryBtnStyle: CSSProperties = {
    backgroundColor: palette.surface,
    color: palette.ink,
    borderRadius: `${p.ctrlRadiusPx}px`,
    border: `${p.borderWidthPx}px solid ${palette.border}`
  };

  const signalBadgeStyle: CSSProperties = {
    backgroundColor: p.signalBg,
    color: p.signalFg,
    borderRadius: `${p.badgeRadiusPx}px`,
    border: `1px solid ${p.accentBorder}`
  };

  const handleCopyCli = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText("npx kestrel deploy --edge");
    }
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1800);
  };

  const metrics = isZh
    ? [
        { idx: "01", value: "3.8ms", label: "全球冷启动 P99", note: "V8 确定性沙盒" },
        { idx: "02", value: "38", label: "自治边缘节点", note: "覆盖六大洲主干网" },
        { idx: "03", value: "99.99%", label: "多活可用承诺", note: "跨区自动秒级切换" },
        { idx: "04", value: "0ms", label: "原子版本回滚", note: "不可变快照指针" }
      ]
    : [
        { idx: "01", value: "3.8ms", label: "Global Cold Start P99", note: "Deterministic isolates" },
        { idx: "02", value: "38", label: "Autonomous Edge PoPs", note: "Six-continent backbone" },
        { idx: "03", value: "99.99%", label: "Multi-Active Uptime", note: "Sub-second failover" },
        { idx: "04", value: "0ms", label: "Atomic Rollback", note: "Immutable snapshot ref" }
      ];

  const capabilities = isZh
    ? [
        {
          idx: "01",
          title: "确定性微隔离",
          desc: "每次请求在独立内存沙盒内执行，无容器冷启抖动，高并发下尾延迟依然平稳。",
          kind: "grid" as const
        },
        {
          idx: "02",
          title: "原子化灰度切流",
          desc: "按路由前缀或区域权重实时分配流量，异常时 0 毫秒切回上一版不可变快照。",
          kind: "rail" as const
        },
        {
          idx: "03",
          title: "零配置全球同步",
          desc: "一次推送同步写入 38 个自治域边缘缓存，自动处理就近回源与后台增量刷新。",
          kind: "frames" as const
        }
      ]
    : [
        {
          idx: "01",
          title: "Deterministic Isolates",
          desc: "Every invocation runs inside a lightweight sandbox with flat tail latency under burst load.",
          kind: "grid" as const
        },
        {
          idx: "02",
          title: "Atomic Traffic Cutover",
          desc: "Shift production traffic by path or PoP weight and revert to immutable snapshots in 0ms.",
          kind: "rail" as const
        },
        {
          idx: "03",
          title: "Zero-Config Replication",
          desc: "Push once to replicate code and KV reads across 38 PoPs with automatic SWR revalidation.",
          kind: "frames" as const
        }
      ];

  return (
    <div
      className="flex min-h-full w-full flex-1 flex-col px-2.5 @3xl:px-6"
      style={{ backgroundColor: palette.canvas, color: palette.ink }}
    >
      {/* Continuous Vertical Architectural Rails */}
      <div
        className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col border-x"
        style={{ borderColor: palette.border, backgroundColor: palette.surface }}
      >
        {/* 01 · Razor-Minimal Top Navigation */}
        <header
          className="flex h-[54px] items-center justify-between gap-4 border-b px-6 @3xl:px-10"
          style={{ borderColor: palette.border }}
        >
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="relative flex h-4 w-4 items-center justify-center border"
                style={{
                  borderColor: palette.ink,
                  borderRadius: `${Math.min(4, p.ctrlRadiusPx)}px`
                }}
              >
                <span
                  className="h-1.5 w-1.5"
                  style={{
                    backgroundColor: p.signalBg,
                    border: `1px solid ${p.accentBorder}`
                  }}
                />
              </span>
              <span className="font-mono text-[12px] font-semibold tracking-[0.14em]">
                KESTREL
              </span>
            </div>

            <nav
              className="hidden items-center gap-6 text-[12.5px] @2xl:flex"
              style={{ color: palette.muted }}
            >
              <span>{isZh ? "运行时" : "Runtime"}</span>
              <span>{isZh ? "节点网络" : "Network"}</span>
              <span>{isZh ? "基准数据" : "Benchmarks"}</span>
              <span>{isZh ? "文档" : "Docs"}</span>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className="hidden font-mono text-[11px] @xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh ? "控制台" : "Console"}
            </span>
            <button
              type="button"
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 px-3.5 text-[12px] font-semibold transition-opacity hover:opacity-90"
              style={primaryCtaStyle}
            >
              <span>{isZh ? "开始部署" : "Deploy"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* 02 · Monumental Architectural Hero */}
        <section
          className="relative overflow-hidden px-6 py-12 @2xl:px-10 @3xl:px-14 @3xl:py-[72px]"
          style={{ backgroundColor: palette.canvas }}
        >
          {/* Subtle Radial-Masked 28px Blueprint Hairline Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, ${heroGridLine} 1px, transparent 1px), linear-gradient(to bottom, ${heroGridLine} 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
              maskImage: "radial-gradient(ellipse 72% 76% at 28% 36%, black 20%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 72% 76% at 28% 36%, black 20%, transparent 100%)"
            }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 @4xl:flex-row @4xl:items-end">
            <div className="grid max-w-[680px] gap-6">
              {/* Eyebrow Coordinate Strip */}
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                <span
                  className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold tracking-[0.08em]"
                  style={signalBadgeStyle}
                >
                  V4.2
                </span>
                <span className="tracking-[0.08em] uppercase" style={{ color: palette.muted }}>
                  {isZh
                    ? "边缘计算运行时 · 38 自治节点在线"
                    : "GLOBAL EDGE RUNTIME · 38 AUTONOMOUS POPS"}
                </span>
              </div>

              {/* Display Headline */}
              <h1
                className="m-0 text-[30px] leading-[1.08] font-semibold @2xl:text-[40px] @4xl:text-[48px]"
                style={{
                  fontFamily: p.fontDisplayCss,
                  letterSpacing: "-0.035em"
                }}
              >
                {isZh ? (
                  <>
                    零噪声边缘算力，
                    <br />
                    毫秒级全球触达。
                  </>
                ) : (
                  <>
                    Zero-noise edge compute,
                    <br />
                    built for millisecond scale.
                  </>
                )}
              </h1>

              {/* Concise Lead Description */}
              <p
                className="m-0 max-w-[54ch] text-[14px] leading-[1.7] @3xl:text-[15px]"
                style={{ color: palette.muted }}
              >
                {isZh
                  ? "把无服务器函数、只读向量索引与静态快照同时分发至全球 38 座自治节点。冷启动低于 4 毫秒，每次推送自动生成可即时回滚的隔离环境。"
                  : "Distribute serverless functions, vector caches, and atomic snapshots across 38 autonomous edge regions with sub-4ms cold starts and instant rollbacks."}
              </p>

              {/* Primary CTA + Copyable CLI Anchor */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  className="inline-flex h-10 cursor-pointer items-center gap-2 px-5 text-[13px] font-semibold transition-opacity hover:opacity-90"
                  style={primaryCtaStyle}
                >
                  <span>{isZh ? "免费部署首个节点" : "Start Deploying"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyCli}
                  className="inline-flex h-10 cursor-pointer items-center gap-3 px-3.5 font-mono text-[12px] transition-colors"
                  style={secondaryBtnStyle}
                >
                  <span className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5" style={{ color: palette.muted }} />
                    <span style={{ color: palette.muted }}>$</span>
                    <span>npx kestrel deploy --edge</span>
                  </span>
                  <span
                    className="inline-flex items-center border-l pl-2.5"
                    style={{ borderColor: palette.border, color: copiedCli ? p.accentText : palette.muted }}
                  >
                    {copiedCli ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </span>
                </button>
              </div>
            </div>

            {/* Wide-View Architectural Coordinate Spec Stamp */}
            <div
              className="hidden w-[264px] shrink-0 border p-4 font-mono text-[10.5px] @4xl:grid @4xl:gap-2.5"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.surface,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              <div
                className="flex items-center justify-between border-b pb-2"
                style={{ borderColor: palette.border }}
              >
                <span style={{ color: palette.muted }}>RUNTIME SPEC</span>
                <span className="font-semibold">EDGE / HTTP3</span>
              </div>
              {[
                ["PRIMARY POP", activeRegion.code.toUpperCase()],
                ["COLD START", `${activeRegion.coldStartMs.toFixed(1)}ms`],
                ["ISOLATION", "V8 SANDBOX"],
                ["GRID SEAM", `1px · ${p.cardRadiusPx}px`]
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between tabular-nums">
                  <span style={{ color: palette.muted }}>{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Architectural Diagonal Hatch Band */}
        <HatchDividerBand
          borderColor={palette.border}
          hatchColor={hatchColor}
          crosshairColor={crosshairColor}
        />

        {/* 03 · 4-Column Seamless 1px Architectural Metric Strip */}
        <section
          className="grid grid-cols-2 gap-px @3xl:grid-cols-4"
          style={{ backgroundColor: palette.border }}
        >
          {metrics.map((m, idx) => (
            <div
              key={m.idx}
              className="flex flex-col justify-between gap-4 p-5 @3xl:p-7"
              style={{
                backgroundColor: palette.surface,
                borderRadius: p.cardRadiusPx > 0 ? `${Math.min(4, p.cardRadiusPx)}px` : "0px"
              }}
            >
              <div
                className="flex items-center justify-between font-mono text-[10px] tracking-[0.1em]"
                style={{ color: palette.muted }}
              >
                <span>{m.idx}</span>
                {idx === 0 ? (
                  <span
                    className="inline-flex h-1.5 w-1.5"
                    style={{
                      backgroundColor: p.signalBg,
                      border: `1px solid ${p.accentBorder}`
                    }}
                  />
                ) : null}
              </div>

              <div className="grid gap-1">
                <div
                  className="font-mono text-[26px] leading-none font-semibold tabular-nums @3xl:text-[32px]"
                  style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.03em" }}
                >
                  {m.value}
                </div>
                <div className="pt-1 text-[12.5px] font-medium">{m.label}</div>
                <div className="font-mono text-[10.5px]" style={{ color: palette.muted }}>
                  {m.note}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 04 · Interactive Edge Latency Ruler & Live Trace Inspector */}
        <section
          className="grid grid-cols-1 gap-px border-t @3xl:grid-cols-[1.12fr_0.88fr]"
          style={{ borderColor: palette.border, backgroundColor: palette.border }}
        >
          {/* Left Cell: Precision Edge Latency Ruler */}
          <div
            className="flex flex-col justify-between gap-6 p-6 @3xl:p-9"
            style={{ backgroundColor: palette.surface }}
          >
            <div className="grid gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="grid gap-1">
                  <span
                    className="font-mono text-[10px] tracking-[0.12em] uppercase"
                    style={{ color: palette.muted }}
                  >
                    {isZh ? "全球节点实测延迟" : "REGIONAL LATENCY BENCHMARK"}
                  </span>
                  <h2
                    className="m-0 text-[18px] font-semibold"
                    style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.02em" }}
                  >
                    {isZh ? "点击节点查看实时路由追踪" : "Select a PoP to inspect live trace"}
                  </h2>
                </div>

                {/* Scope Filter */}
                <div
                  className="inline-flex p-0.5"
                  style={{
                    backgroundColor: palette.elevated,
                    border: `1px solid ${palette.border}`,
                    borderRadius: `${p.ctrlRadiusPx}px`
                  }}
                >
                  {(
                    [
                      { id: "all", zh: "全部", en: "All" },
                      { id: "apac", zh: "亚太", en: "APAC" },
                      { id: "west", zh: "欧美", en: "US/EU" }
                    ] as const
                  ).map((tab) => {
                    const active = scope === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setScope(tab.id)}
                        className="h-6 cursor-pointer px-2.5 font-mono text-[10.5px] font-medium transition-colors"
                        style={{
                          backgroundColor: active ? palette.surface : "transparent",
                          color: active ? palette.ink : palette.muted,
                          borderRadius: `${Math.max(0, p.ctrlRadiusPx - 2)}px`,
                          boxShadow: active ? `0 0 0 1px ${palette.border}` : "none"
                        }}
                      >
                        {isZh ? tab.zh : tab.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Latency Ruler Rows */}
              <div className="grid gap-1">
                {visibleRegions.map((reg) => {
                  const active = reg.code === activeRegion.code;
                  const barPct = Math.min(100, Math.round((reg.latencyMs / 30) * 100));
                  return (
                    <button
                      key={reg.code}
                      type="button"
                      onClick={() => setSelectedCode(reg.code)}
                      className="group relative grid cursor-pointer gap-2 px-3.5 py-3 text-left transition-colors"
                      style={{
                        backgroundColor: active ? palette.elevated : "transparent",
                        border: `1px solid ${active ? palette.border : "transparent"}`,
                        borderRadius: `${p.ctrlRadiusPx}px`
                      }}
                    >
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-[2px]"
                          style={{ backgroundColor: isDark ? p.signalBg : palette.ink }}
                        />
                      ) : null}

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="font-mono text-[11px] font-semibold uppercase"
                            style={{ color: active ? palette.ink : palette.muted }}
                          >
                            {reg.code}
                          </span>
                          <span className="truncate font-medium">
                            {isZh ? reg.cityZh : reg.cityEn}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] tabular-nums">
                          <span style={{ color: palette.muted }}>{reg.cacheHit}</span>
                          <span className="w-[46px] text-right font-semibold">
                            {reg.latencyMs.toFixed(1)}ms
                          </span>
                        </div>
                      </div>

                      {/* Precision 2px Ruler Bar */}
                      <div
                        className="h-[2px] w-full overflow-hidden"
                        style={{ backgroundColor: p.subtleBorder }}
                      >
                        <div
                          className="h-full transition-all duration-300"
                          style={{
                            width: `${barPct}%`,
                            backgroundColor: active
                              ? isDark
                                ? p.signalBg
                                : palette.ink
                              : palette.muted,
                            opacity: active ? 1 : 0.4
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Precision Axis Footer */}
            <div
              className="flex items-center justify-between border-t pt-3 font-mono text-[10px] tabular-nums"
              style={{ borderColor: palette.border, color: palette.muted }}
            >
              <span>0ms</span>
              <span>10ms</span>
              <span>20ms</span>
              <span>30ms BUDGET</span>
            </div>
          </div>

          {/* Right Cell: Live Edge Trace & Response Inspector */}
          <div
            className="flex flex-col justify-between gap-6 p-6 @3xl:p-9"
            style={{ backgroundColor: palette.canvas }}
          >
            <div className="grid gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.08em] uppercase">
                  <span
                    className="inline-block h-2 w-2"
                    style={{
                      backgroundColor: p.signalBg,
                      border: `1px solid ${p.accentBorder}`
                    }}
                  />
                  <span>LIVE EDGE TRACE · {activeRegion.code.toUpperCase()}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setPingTick((n) => n + 1)}
                  className="inline-flex h-7 cursor-pointer items-center gap-1.5 px-2.5 font-mono text-[10.5px] font-medium transition-opacity hover:opacity-80"
                  style={secondaryBtnStyle}
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{isZh ? "重新探测" : "Ping"}</span>
                </button>
              </div>

              {/* Clean Monospace HTTP Header Block */}
              <div
                className="grid gap-1.5 p-4 font-mono text-[11.5px] leading-[1.65]"
                style={{
                  backgroundColor: palette.surface,
                  border: `1px solid ${palette.border}`,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                <div
                  className="flex items-center justify-between border-b pb-2"
                  style={{ borderColor: palette.border }}
                >
                  <span className="font-semibold">HTTP/3 200 OK</span>
                  <span
                    className="px-1.5 py-0.5 text-[9.5px] font-bold"
                    style={signalBadgeStyle}
                  >
                    {liveLatency.toFixed(1)}ms
                  </span>
                </div>

                <div className="grid gap-1 pt-1 tabular-nums">
                  {[
                    ["x-kestrel-pop", `${activeRegion.code}-edge-04`],
                    ["x-cold-start", `${activeRegion.coldStartMs.toFixed(1)}ms`],
                    ["x-cache-state", activeRegion.cacheHit],
                    ["x-deploy-sha", activeRegion.sha],
                    ["x-trace-id", `req_${traceSeq}`]
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-3">
                      <span style={{ color: palette.muted }}>{k}:</span>
                      <span className="truncate font-medium">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3-Column Timing Split */}
            <div
              className="grid grid-cols-3 gap-px border"
              style={{ borderColor: palette.border, backgroundColor: palette.border }}
            >
              {[
                { k: "TLS 1.3", v: `${tlsMs}ms` },
                { k: isZh ? "边缘缓存" : "CACHE", v: `${cacheMs}ms` },
                { k: isZh ? "函数执行" : "COMPUTE", v: `${computeMs}ms` }
              ].map((seg) => (
                <div
                  key={seg.k}
                  className="grid gap-0.5 px-3 py-2.5 font-mono"
                  style={{ backgroundColor: palette.surface }}
                >
                  <span className="text-[9.5px]" style={{ color: palette.muted }}>
                    {seg.k}
                  </span>
                  <span className="text-[13px] font-semibold tabular-nums">{seg.v}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Architectural Diagonal Hatch Band */}
        <HatchDividerBand
          borderColor={palette.border}
          hatchColor={hatchColor}
          crosshairColor={crosshairColor}
        />

        {/* 05 · 3-Column Collapsed Architectural Capabilities Grid */}
        <section
          className="grid grid-cols-1 gap-px @2xl:grid-cols-3"
          style={{ backgroundColor: palette.border }}
        >
          {capabilities.map((cap) => (
            <div
              key={cap.idx}
              className="flex flex-col justify-between gap-6 p-6 @3xl:p-8"
              style={{ backgroundColor: palette.surface }}
            >
              <div className="grid gap-2.5">
                <span
                  className="font-mono text-[10px] tracking-[0.12em]"
                  style={{ color: palette.muted }}
                >
                  {cap.idx}
                </span>
                <h3
                  className="m-0 text-[15.5px] font-semibold"
                  style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.015em" }}
                >
                  {cap.title}
                </h3>
                <p className="m-0 text-[12.5px] leading-[1.65]" style={{ color: palette.muted }}>
                  {cap.desc}
                </p>
              </div>

              {/* Minimal Geometric Architectural Micro-Diagram */}
              {cap.kind === "grid" ? (
                <div
                  aria-hidden="true"
                  className="grid grid-cols-6 gap-px border p-1.5"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.canvas,
                    borderRadius: `${p.ctrlRadiusPx}px`
                  }}
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-3.5"
                      style={{
                        backgroundColor: i === 7 ? p.signalBg : palette.surface,
                        border: `1px solid ${i === 7 ? p.accentBorder : palette.border}`
                      }}
                    />
                  ))}
                </div>
              ) : cap.kind === "rail" ? (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-between border px-3 py-2.5 font-mono text-[10px]"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.canvas,
                    borderRadius: `${p.ctrlRadiusPx}px`
                  }}
                >
                  <span style={{ color: palette.muted }}>v4.1</span>
                  <span className="mx-2 h-px flex-1" style={{ backgroundColor: palette.border }} />
                  <span className="px-1.5 py-0.5 font-bold" style={signalBadgeStyle}>
                    v4.2 · 100%
                  </span>
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="grid grid-cols-3 gap-1.5 font-mono text-[9.5px]"
                  style={{ color: palette.muted }}
                >
                  {["HND1", "FRA1", "IAD1"].map((node, i) => (
                    <div
                      key={node}
                      className="flex items-center justify-between border px-2 py-2"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.canvas,
                        borderRadius: `${p.ctrlRadiusPx}px`
                      }}
                    >
                      <span>{node}</span>
                      <span
                        className="h-1.5 w-1.5"
                        style={{
                          backgroundColor: i === 0 ? p.signalBg : palette.ink,
                          opacity: i === 0 ? 1 : 0.35
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>

        {/* 06 · Minimal Architectural Footer */}
        <footer
          className="flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 font-mono text-[10.5px] @3xl:px-10"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-1.5 w-1.5"
              style={{
                backgroundColor: p.signalBg,
                border: `1px solid ${p.accentBorder}`
              }}
            />
            <span>{isZh ? "全部 38 节点运行正常" : "ALL 38 EDGE REGIONS OPERATIONAL"}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>STATUS</span>
            <span>CHANGELOG</span>
            <span>DOCS</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
