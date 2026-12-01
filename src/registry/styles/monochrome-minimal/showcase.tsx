"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Download } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import {
  GLYPH_SPECIMENS,
  LICENSE_FORMATS,
  TYPEFACE_RELEASES,
  type TypefaceId
} from "./data";

type WeightStop = 300 | 400 | 600 | 800;
type TrackingStop = "-0.04em" | "-0.015em" | "0.03em";
type SeatTier = 1 | 2 | 4;

export function MonochromeMinimalShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [activeFamilyId, setActiveFamilyId] = useState<TypefaceId>("kern-sans");
  const [weightStop, setWeightStop] = useState<WeightStop>(600);
  const [trackingStop, setTrackingStop] = useState<TrackingStop>("-0.04em");
  const [tabularNumsOn, setTabularNumsOn] = useState<boolean>(true);
  const [slashedZeroOn, setSlashedZeroOn] = useState<boolean>(true);
  const [customTextZh, setCustomTextZh] = useState<string>(
    "纯粹黑白灰阶里的字形骨骼 Ag 0194"
  );
  const [customTextEn, setCustomTextEn] = useState<string>(
    "Pure Grayscale Architecture Ag 0194"
  );

  const [activeGlyphIdx, setActiveGlyphIdx] = useState<number>(0);
  const [selectedFormats, setSelectedFormats] = useState<readonly string[]>([
    "desktop",
    "webfont"
  ]);
  const [seatMultiplier, setSeatMultiplier] = useState<SeatTier>(1);
  const [licenseIssued, setLicenseIssued] = useState<boolean>(false);
  const [trialDownloaded, setTrialDownloaded] = useState<boolean>(false);

  const testerRef = useRef<HTMLElement | null>(null);
  const catalogRef = useRef<HTMLElement | null>(null);
  const glyphsRef = useRef<HTMLElement | null>(null);
  const licenseRef = useRef<HTMLDivElement | null>(null);

  const activeFamily =
    TYPEFACE_RELEASES.find((f) => f.id === activeFamilyId) ??
    TYPEFACE_RELEASES[0]!;
  const activeGlyph = GLYPH_SPECIMENS[activeGlyphIdx] ?? GLYPH_SPECIMENS[0]!;

  const toggleFormat = (fmtId: string) => {
    setLicenseIssued(false);
    setSelectedFormats((prev) => {
      if (prev.includes(fmtId)) {
        return prev.length > 1 ? prev.filter((id) => id !== fmtId) : prev;
      }
      return [...prev, fmtId];
    });
  };

  const baseCny = LICENSE_FORMATS.filter((f) =>
    selectedFormats.includes(f.id)
  ).reduce((sum, f) => sum + f.baseCny, 0);

  const baseUsd = LICENSE_FORMATS.filter((f) =>
    selectedFormats.includes(f.id)
  ).reduce((sum, f) => sum + f.baseUsd, 0);

  const totalCny = baseCny * seatMultiplier;
  const totalUsd = baseUsd * seatMultiplier;

  const invertedSolidBtnStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderRadius: `${p.ctrlRadiusPx}px`
  };

  const ghostOutlineBtnStyle: CSSProperties = {
    backgroundColor: "transparent",
    color: palette.ink,
    borderColor: palette.border,
    borderRadius: `${p.ctrlRadiusPx}px`
  };

  const cardSurfaceStyle: CSSProperties = {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: `${p.cardRadiusPx}px`
  };

  const heroSculptureSrc = isDark
    ? "/styles/monochrome-minimal/hero-obsidian-monolith.png"
    : "/styles/monochrome-minimal/hero-alabaster-arch.png";

  const fontFeatureSettings = [
    tabularNumsOn ? '"tnum" 1' : '"tnum" 0',
    slashedZeroOn ? '"zero" 1' : '"zero" 0'
  ].join(", ");

  return (
    <div
      className="relative flex min-h-full w-full shrink-0 flex-1 flex-col transition-colors duration-200"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* Top Pure-Monochrome Foundry Navigation — Zero Color, Pure Site Sections */}
      <header
        className="sticky top-0 z-20 border-b backdrop-blur-xs"
        style={{
          borderColor: palette.border,
          backgroundColor: isDark
            ? "rgba(0, 0, 0, 0.90)"
            : "rgba(255, 255, 255, 0.90)"
        }}
      >
        <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-5 py-3.5 @3xl:px-8">
          {/* Stark Inverted Geometric Brand Mark */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[10px] font-bold"
              style={{
                backgroundColor: p.signalBg,
                color: p.signalFg,
                borderRadius: `${p.badgeRadiusPx}px`
              }}
            >
              K
            </span>
            <span
              className="text-sm font-semibold tracking-tight uppercase"
              style={{ fontFamily: p.fontDisplayCss }}
            >
              KERN &amp; CAST
            </span>
            <span
              className="hidden text-xs @5xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh ? "· 独立可变字体铸造厂" : "· Independent Type Foundry"}
            </span>
          </div>

          {/* Pure Foundry Top-Level Sections */}
          <nav
            aria-label={isZh ? "字坊主导航" : "Foundry navigation"}
            className="hidden items-center gap-6 text-xs font-medium whitespace-nowrap @2xl:flex @4xl:gap-8"
            style={{ color: palette.muted }}
          >
            <button
              type="button"
              onClick={() =>
                catalogRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
              style={{ color: palette.ink }}
            >
              {isZh ? "字库" : "Typefaces"}
            </button>
            <button
              type="button"
              onClick={() =>
                testerRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "center"
                })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "试打" : "Tester"}
            </button>
            <button
              type="button"
              onClick={() =>
                glyphsRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "字形" : "Glyphs"}
            </button>
            <button
              type="button"
              onClick={() =>
                licenseRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "授权" : "Licensing"}
            </button>
          </nav>

          {/* Inverted Monochrome Solid CTA */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              className="hidden font-mono text-[11px] @4xl:inline"
              style={{ color: palette.muted }}
            >
              WOFF2 · OTF · v4.2
            </span>
            <button
              type="button"
              onClick={() => setTrialDownloaded(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-85"
              style={invertedSolidBtnStyle}
            >
              {trialDownloaded ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>
                {trialDownloaded
                  ? isZh
                    ? "试用包已就绪"
                    : "Trial Ready"
                  : isZh
                    ? "下载试用包"
                    : "Trial Fonts"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Sculptural Zero-Hue Layout */}
      <main className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col gap-10 px-5 py-8 @3xl:gap-12 @3xl:px-8 @3xl:py-11">
        {/* SECTION 1: SCULPTURAL MONOCHROME HERO + LIVE VARIABLE SPECIMEN TESTER */}
        <section className="flex flex-col gap-8">
          <div className="grid grid-cols-1 items-center gap-8 @3xl:grid-cols-12">
            {/* Left 7 Columns: Pure Weight & Negative-Space Typography */}
            <div className="flex flex-col justify-between @3xl:col-span-7">
              <div>
                <div
                  className="inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[11px]"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.surface,
                    color: palette.muted,
                    borderRadius: `${p.badgeRadiusPx}px`
                  }}
                >
                  <span>
                    {isZh
                      ? "苏黎世 & 上海联合铸字 · 22,430 字符全覆盖"
                      : "Zürich & Shanghai Atelier · 22,430 Glyphs"}
                  </span>
                </div>

                <h1
                  className="mt-5 text-3xl leading-[1.08] font-semibold tracking-tight @2xl:text-[44px] @4xl:text-[52px]"
                  style={{
                    fontFamily: p.fontDisplayCss,
                    letterSpacing: "-0.035em"
                  }}
                >
                  {isZh ? (
                    <>
                      褪尽一切色彩干扰，
                      <br />
                      只留字符与留白张力。
                    </>
                  ) : (
                    <>
                      Strip Every Hue Away.
                      <br />
                      Let Letterforms Speak.
                    </>
                  )}
                </h1>

                <p
                  className="mt-4 max-w-[48ch] text-sm leading-relaxed @2xl:text-[15px]"
                  style={{ color: palette.muted }}
                >
                  {isZh
                    ? "专为高分屏阅读与当代书籍装帧打造的零色相可变字库家族。单个 48KB 文件连续贯通极细至重黑九档字重，一次性买断终身自托管。"
                    : "Engineered for high-DPI interfaces and architectural print monographs. Continuous variable weight axes in a single 48KB file with perpetual self-hosted licensing."}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    testerRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "center"
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-85"
                  style={invertedSolidBtnStyle}
                >
                  <span>{isZh ? "在线试打字重轴" : "Launch Type Tester"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    licenseRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 border px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors"
                  style={ghostOutlineBtnStyle}
                >
                  <span>
                    {isZh ? "测算工作室买断价" : "Calculate License"}
                  </span>
                </button>
              </div>
            </div>

            {/* Right 5 Columns: Seamless Pure-Black / Pure-White Sculptural Form */}
            <div className="flex items-center justify-center @3xl:col-span-5">
              <div
                className="relative aspect-square w-full max-w-[340px] overflow-hidden @3xl:max-w-[380px]"
                style={{
                  backgroundColor: palette.canvas,
                  maskImage:
                    "radial-gradient(circle at center, black 66%, transparent 99%)",
                  WebkitMaskImage:
                    "radial-gradient(circle at center, black 66%, transparent 99%)"
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroSculptureSrc}
                  alt={
                    isZh
                      ? "纯黑白几何建筑折带与石膏拱门光影雕塑"
                      : "Pure monochrome geometric architectural sculpture in directional studio light"
                  }
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* INTERACTIVE LIVE VARIABLE TYPE SPECIMEN STAGE */}
          <section
            ref={testerRef}
            className="scroll-mt-20 overflow-hidden border"
            style={cardSurfaceStyle}
          >
            {/* Top Axis Control Toolbar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 text-xs"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.elevated
              }}
            >
              {/* Typeface Switcher */}
              <div className="flex flex-wrap items-center gap-1.5">
                {TYPEFACE_RELEASES.map((rel) => {
                  const active = rel.id === activeFamily.id;
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => {
                        setActiveFamilyId(rel.id);
                        setCustomTextZh(rel.sampleZh);
                        setCustomTextEn(rel.sampleEn);
                      }}
                      className="cursor-pointer border px-2.5 py-1 font-medium whitespace-nowrap transition-colors"
                      style={{
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        borderColor: active ? palette.ink : palette.border,
                        backgroundColor: active ? palette.ink : "transparent",
                        color: active ? palette.canvas : palette.muted
                      }}
                    >
                      {rel.name}
                    </button>
                  );
                })}
              </div>

              {/* Weight & Tracking Stops */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 font-mono text-[11px]">
                  <span style={{ color: palette.muted }}>WGHT</span>
                  {([300, 400, 600, 800] as const).map((w) => {
                    const active = weightStop === w;
                    return (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setWeightStop(w)}
                        className="cursor-pointer border px-2 py-0.5 tabular-nums transition-colors"
                        style={{
                          borderRadius: `${p.ctrlRadiusPx}px`,
                          borderColor: active ? palette.ink : palette.border,
                          backgroundColor: active ? palette.surface : "transparent",
                          color: active ? palette.ink : palette.muted,
                          fontWeight: active ? 700 : 400
                        }}
                      >
                        {w}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1 font-mono text-[11px]">
                  <span style={{ color: palette.muted }}>TRK</span>
                  {(
                    [
                      { val: "-0.04em", label: "-4%" },
                      { val: "-0.015em", label: "-1.5%" },
                      { val: "0.03em", label: "+3%" }
                    ] as const
                  ).map((trk) => {
                    const active = trackingStop === trk.val;
                    return (
                      <button
                        key={trk.val}
                        type="button"
                        onClick={() => setTrackingStop(trk.val)}
                        className="cursor-pointer border px-2 py-0.5 tabular-nums transition-colors"
                        style={{
                          borderRadius: `${p.ctrlRadiusPx}px`,
                          borderColor: active ? palette.ink : palette.border,
                          backgroundColor: active ? palette.surface : "transparent",
                          color: active ? palette.ink : palette.muted
                        }}
                      >
                        {trk.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Editable Oversized Specimen Canvas */}
            <div className="p-6 @3xl:px-8 @3xl:py-9">
              <label className="sr-only" htmlFor="monochrome-type-tester">
                {isZh ? "输入试打文本" : "Type custom specimen text"}
              </label>
              <input
                id="monochrome-type-tester"
                type="text"
                value={isZh ? customTextZh : customTextEn}
                onChange={(e) =>
                  isZh
                    ? setCustomTextZh(e.target.value)
                    : setCustomTextEn(e.target.value)
                }
                className="w-full bg-transparent text-2xl leading-tight outline-none @2xl:text-4xl @4xl:text-[42px]"
                style={{
                  color: palette.ink,
                  fontFamily: activeFamily.fontCss,
                  fontWeight: activeFamily.id === "kern-serif" ? 400 : weightStop,
                  letterSpacing: trackingStop,
                  fontFeatureSettings
                }}
              />

              <div
                className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs"
                style={{ borderColor: palette.border, color: palette.muted }}
              >
                <span>
                  {isZh
                    ? "点击上方大字可直接键入任意中西文标题测试字重与字偶距"
                    : "Click headline above to type custom copy and inspect live axis metrics"}
                </span>

                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setTabularNumsOn((v) => !v)}
                    className="cursor-pointer border px-2 py-0.5 transition-colors"
                    style={{
                      borderRadius: `${p.ctrlRadiusPx}px`,
                      borderColor: tabularNumsOn ? palette.ink : palette.border,
                      color: tabularNumsOn ? palette.ink : palette.muted
                    }}
                  >
                    tnum:{tabularNumsOn ? "on" : "off"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlashedZeroOn((v) => !v)}
                    className="cursor-pointer border px-2 py-0.5 transition-colors"
                    style={{
                      borderRadius: `${p.ctrlRadiusPx}px`,
                      borderColor: slashedZeroOn ? palette.ink : palette.border,
                      color: slashedZeroOn ? palette.ink : palette.muted
                    }}
                  >
                    zero:{slashedZeroOn ? "on" : "off"}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </section>

        {/* SECTION 2: TYPEFACE CATALOG INDEX & METAL SPACING FURNITURE */}
        <section ref={catalogRef} className="scroll-mt-16">
          <div className="grid grid-cols-1 gap-6 @3xl:grid-cols-12">
            {/* Left 7 Cols: Clickable Typeface Family Ledger */}
            <div
              className="flex flex-col justify-between overflow-hidden border @3xl:col-span-7"
              style={cardSurfaceStyle}
            >
              <div>
                <div
                  className="flex items-baseline justify-between border-b px-5 py-3.5"
                  style={{ borderColor: palette.border }}
                >
                  <h2
                    className="text-base font-semibold tracking-tight"
                    style={{ fontFamily: p.fontDisplayCss }}
                  >
                    {isZh ? "当季核心商业字族" : "Core Foundry Releases"}
                  </h2>
                  <span className="font-mono text-xs" style={{ color: palette.muted }}>
                    {isZh ? "点击切换试打字体" : "Select to load in tester"}
                  </span>
                </div>

                {TYPEFACE_RELEASES.map((item, idx) => {
                  const selected = item.id === activeFamily.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveFamilyId(item.id);
                        setCustomTextZh(item.sampleZh);
                        setCustomTextEn(item.sampleEn);
                      }}
                      className={`flex w-full cursor-pointer flex-col justify-between gap-2 px-5 py-4 text-left transition-colors @2xl:flex-row @2xl:items-center ${
                        idx > 0 ? "border-t" : ""
                      }`}
                      style={{
                        borderColor: palette.border,
                        backgroundColor: selected ? palette.elevated : "transparent"
                      }}
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className="text-lg tracking-tight"
                            style={{
                              fontFamily: item.fontCss,
                              fontWeight: item.id === "kern-serif" ? 400 : 600
                            }}
                          >
                            {item.name}
                          </span>
                          {selected && (
                            <span
                              className="px-2 py-0.5 font-mono text-[10px] font-bold"
                              style={{
                                backgroundColor: p.signalBg,
                                color: p.signalFg,
                                borderRadius: `${p.badgeRadiusPx}px`
                              }}
                            >
                              {isZh ? "试打中" : "ACTIVE"}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs" style={{ color: palette.muted }}>
                          {isZh ? item.subZh : item.subEn} ·{" "}
                          {isZh ? item.stylesCountZh : item.stylesCountEn}
                        </p>
                      </div>

                      <span
                        className="font-mono text-xs tabular-nums"
                        style={{ color: palette.muted }}
                      >
                        {item.glyphsCount}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                className="border-t px-5 py-3 text-xs"
                style={{ borderColor: palette.border, color: palette.muted }}
              >
                {isZh
                  ? "全部字族均同步提供可变单文件（WOFF2）与静态印艺母版（OTF）。"
                  : "All families ship with both variable WOFF2 web subsets and static OTF print masters."}
              </div>
            </div>

            {/* Right 5 Cols: Silver-Gelatin Metal Spacing Blocks Visual */}
            <figure
              className="flex flex-col justify-between overflow-hidden border @3xl:col-span-5"
              style={cardSurfaceStyle}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden @3xl:flex-1 @3xl:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/monochrome-minimal/still-metal-spacers.png"
                  alt={
                    isZh
                      ? "精密铣削金属铅空块正交排版间距规黑白静物摄影"
                      : "Precision-milled steel typographic spacing blocks in silver-gelatin monochrome"
                  }
                  className="h-full min-h-[210px] w-full object-cover"
                />
              </div>

              <figcaption
                className="border-t p-4 text-xs leading-relaxed"
                style={{ borderColor: palette.border, color: palette.muted }}
              >
                <strong style={{ color: palette.ink }}>
                  {isZh ? "4,800 对光学字偶距校准" : "4,800 Optical Kerning Pairs"}
                </strong>
                {" — "}
                {isZh
                  ? "传承金属活字铅空块比例传统，手工微调中西文标点挤压与斜体边界。"
                  : "Hand-spaced following metal furniture geometry for even paragraph density."}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* SECTION 3: GLYPH ANATOMY INSPECTOR & PERPETUAL LICENSE CALCULATOR */}
        <section ref={glyphsRef} className="scroll-mt-16">
          <div className="grid grid-cols-1 gap-6 @3xl:grid-cols-12">
            {/* Left 6 Cols: Interactive Glyph Proportion Stage */}
            <div
              className="flex flex-col justify-between overflow-hidden border p-6 @3xl:col-span-6"
              style={cardSurfaceStyle}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2
                    className="text-base font-semibold tracking-tight"
                    style={{ fontFamily: p.fontDisplayCss }}
                  >
                    {isZh ? "单字几何度量检视" : "Glyph Metric Anatomy"}
                  </h2>
                  <span className="font-mono text-xs" style={{ color: palette.muted }}>
                    {activeGlyph.unicode} · 1000 UPM
                  </span>
                </div>

                {/* Large Monochrome Glyph Box with Metric Hairlines */}
                <div
                  className="relative mt-4 flex h-48 items-center justify-center overflow-hidden border select-none"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.canvas,
                    borderRadius: `${p.cardRadiusPx}px`
                  }}
                >
                  {/* Cap-Height, X-Height & Baseline Hairlines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-9 border-t border-dashed"
                    style={{ borderColor: palette.border }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-20 border-t border-dashed"
                    style={{ borderColor: palette.border }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-9 border-t"
                    style={{ borderColor: palette.border }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-3 font-mono text-[10px]"
                    style={{ color: palette.muted }}
                  >
                    ASC 740
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px]"
                    style={{ color: palette.muted }}
                  >
                    BASE 0
                  </span>

                  <span
                    className="relative z-10 text-[108px] leading-none"
                    style={{
                      fontFamily: activeFamily.fontCss,
                      fontWeight: weightStop
                    }}
                  >
                    {activeGlyph.char}
                  </span>
                </div>

                {/* 6-Character Selector Grid */}
                <div className="mt-3 grid grid-cols-6 gap-2">
                  {GLYPH_SPECIMENS.map((item, idx) => {
                    const active = idx === activeGlyphIdx;
                    return (
                      <button
                        key={item.unicode}
                        type="button"
                        onClick={() => setActiveGlyphIdx(idx)}
                        className="cursor-pointer border py-2 text-center text-sm font-semibold transition-colors"
                        style={{
                          borderRadius: `${p.ctrlRadiusPx}px`,
                          borderColor: active ? palette.ink : palette.border,
                          backgroundColor: active ? palette.ink : "transparent",
                          color: active ? palette.canvas : palette.ink
                        }}
                      >
                        {item.char}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p
                className="mt-4 text-xs leading-relaxed"
                style={{ color: palette.muted }}
              >
                {isZh ? activeGlyph.metricNoteZh : activeGlyph.metricNoteEn}
              </p>
            </div>

            {/* Right 6 Cols: Perpetual Studio Licensing Calculator */}
            <div
              ref={licenseRef}
              className="flex flex-col justify-between overflow-hidden border p-6 @3xl:col-span-6"
              style={cardSurfaceStyle}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2
                    className="text-base font-semibold tracking-tight"
                    style={{ fontFamily: p.fontDisplayCss }}
                  >
                    {isZh ? "商业买断授权计算器" : "Perpetual License Calculator"}
                  </h2>
                  <span className="font-mono text-xs" style={{ color: palette.muted }}>
                    {isZh ? "一次付费 · 无年费" : "One-Time · Zero Metering"}
                  </span>
                </div>

                {/* Seat Scale Selector */}
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                  {(
                    [
                      { mult: 1 as const, zh: "1–5 席独立室", en: "1–5 Seats" },
                      { mult: 2 as const, zh: "6–25 席团队", en: "6–25 Seats" },
                      { mult: 4 as const, zh: "全集团买断", en: "Unlimited" }
                    ]
                  ).map((tier) => {
                    const active = seatMultiplier === tier.mult;
                    return (
                      <button
                        key={tier.mult}
                        type="button"
                        onClick={() => {
                          setSeatMultiplier(tier.mult);
                          setLicenseIssued(false);
                        }}
                        className="cursor-pointer border py-2 font-medium transition-colors"
                        style={{
                          borderRadius: `${p.ctrlRadiusPx}px`,
                          borderColor: active ? palette.ink : palette.border,
                          backgroundColor: active ? palette.ink : "transparent",
                          color: active ? palette.canvas : palette.muted
                        }}
                      >
                        {isZh ? tier.zh : tier.en}
                      </button>
                    );
                  })}
                </div>

                {/* Media Format Checkboxes */}
                <div className="mt-3 flex flex-col gap-2">
                  {LICENSE_FORMATS.map((fmt) => {
                    const checked = selectedFormats.includes(fmt.id);
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => toggleFormat(fmt.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 border p-3 text-left transition-colors"
                        style={{
                          borderRadius: `${p.ctrlRadiusPx}px`,
                          borderColor: checked ? palette.ink : palette.border,
                          backgroundColor: checked ? palette.elevated : "transparent"
                        }}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold">
                            {isZh ? fmt.nameZh : fmt.nameEn}
                          </div>
                          <div
                            className="mt-0.5 truncate text-[11px]"
                            style={{ color: palette.muted }}
                          >
                            {isZh ? fmt.descZh : fmt.descEn}
                          </div>
                        </div>

                        <span className="shrink-0 font-mono text-xs font-semibold tabular-nums">
                          {isZh
                            ? `¥${(fmt.baseCny * seatMultiplier).toLocaleString("en-US")}`
                            : `$${(fmt.baseUsd * seatMultiplier).toLocaleString("en-US")}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                style={{ borderColor: palette.border }}
              >
                <div>
                  <div className="text-[11px]" style={{ color: palette.muted }}>
                    {isZh ? "买断授权总计" : "Perpetual Total"}
                  </div>
                  <div className="font-mono text-2xl font-bold tracking-tight tabular-nums">
                    {isZh
                      ? `¥${totalCny.toLocaleString("en-US")}`
                      : `$${totalUsd.toLocaleString("en-US")}`}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setLicenseIssued(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-85"
                  style={invertedSolidBtnStyle}
                >
                  {licenseIssued && <Check className="h-3.5 w-3.5" />}
                  <span>
                    {licenseIssued
                      ? isZh
                        ? "已签发授权书 · #KC-8840"
                        : "Issued · #KC-8840"
                      : isZh
                        ? "获取永久授权"
                        : "Acquire License"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* MINIMAL FOUNDRY COLOPHON FOOTER */}
        <footer
          className="flex flex-col justify-between gap-3 border-t pt-6 pb-2 text-xs @2xl:flex-row @2xl:items-center"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          <div>
            <span className="font-semibold" style={{ color: palette.ink }}>
              KERN &amp; CAST FOUNDRY
            </span>
            <span className="mx-2">·</span>
            <span>
              {isZh
                ? "零追踪代码自托管字库 · 苏黎世与上海同步发版"
                : "Zero-telemetry self-hosted typefaces · Zürich & Shanghai"}
            </span>
          </div>
          <div className="font-mono text-[11px]">specimen@kernandcast.ch</div>
        </footer>
      </main>
    </div>
  );
}
