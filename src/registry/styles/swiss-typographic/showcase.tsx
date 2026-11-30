"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Minus, Plus, RotateCw } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import {
  ARCHIVE_EXHIBITS,
  SYMPOSIUM_TALKS,
  type ArchiveCategory
} from "./data";
import { MonographCoverSpread, SwissRailwayClockDiagram } from "./diagrams";

export function SwissTypographicShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [ticketOpen, setTicketOpen] = useState<boolean>(false);
  const [selectedDay, setSelectedDay] = useState<"sat" | "sun" | "thu">("sat");
  const [selectedSlot, setSelectedSlot] = useState<"10:00" | "13:30" | "16:30">("10:00");
  const [visitorCount, setVisitorCount] = useState<number>(2);
  const [ticketConfirmed, setTicketConfirmed] = useState<boolean>(false);

  const [categoryFilter, setCategoryFilter] = useState<ArchiveCategory>("all");
  const [activeExhibitId, setActiveExhibitId] = useState<string>("turntable-sk4");
  const [clockPulseStep, setClockPulseStep] = useState<number>(0);

  const [reservedTalkIds, setReservedTalkIds] = useState<readonly string[]>(["talk-grid"]);
  const [bookEdition, setBookEdition] = useState<"zh-en" | "de-en">("zh-en");
  const [bookAdded, setBookAdded] = useState<boolean>(false);

  const exhibitionsRef = useRef<HTMLElement | null>(null);
  const archiveRef = useRef<HTMLElement | null>(null);
  const publicationsRef = useRef<HTMLElement | null>(null);
  const visitRef = useRef<HTMLElement | null>(null);

  const filteredExhibits =
    categoryFilter === "all"
      ? ARCHIVE_EXHIBITS
      : ARCHIVE_EXHIBITS.filter((item) => item.category === categoryFilter);

  const activeExhibit =
    filteredExhibits.find((item) => item.id === activeExhibitId) ??
    filteredExhibits[0] ??
    ARCHIVE_EXHIBITS[0]!;

  const handleCategoryChange = (next: ArchiveCategory) => {
    setCategoryFilter(next);
    const nextItems =
      next === "all"
        ? ARCHIVE_EXHIBITS
        : ARCHIVE_EXHIBITS.filter((item) => item.category === next);
    if (!nextItems.some((item) => item.id === activeExhibitId) && nextItems[0]) {
      setActiveExhibitId(nextItems[0].id);
    }
  };

  const toggleTalkReservation = (talkId: string) => {
    setReservedTalkIds((prev) =>
      prev.includes(talkId) ? prev.filter((id) => id !== talkId) : [...prev, talkId]
    );
  };

  const primaryActionStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.buttonShadow
  };

  const secondaryActionStyle: CSSProperties = {
    backgroundColor: "transparent",
    color: palette.ink,
    borderColor: palette.ink,
    borderRadius: `${p.ctrlRadiusPx}px`
  };

  const categoryTabs: readonly {
    id: ArchiveCategory;
    zh: string;
    en: string;
    count: number;
  }[] = [
    { id: "all", zh: "全部展出藏品", en: "All Works", count: ARCHIVE_EXHIBITS.length },
    {
      id: "architecture",
      zh: "建筑与空间模型",
      en: "Architecture",
      count: ARCHIVE_EXHIBITS.filter((i) => i.category === "architecture").length
    },
    {
      id: "acoustics",
      zh: "声学工业器物",
      en: "Acoustics",
      count: ARCHIVE_EXHIBITS.filter((i) => i.category === "acoustics").length
    },
    {
      id: "horology",
      zh: "公共精密计时",
      en: "Horology",
      count: ARCHIVE_EXHIBITS.filter((i) => i.category === "horology").length
    }
  ];

  const ticketDays = [
    { id: "sat" as const, zh: "12月05日 周六", en: "Sat · Dec 05" },
    { id: "sun" as const, zh: "12月06日 周日", en: "Sun · Dec 06" },
    { id: "thu" as const, zh: "12月10日 周四夜场", en: "Thu Late · Dec 10" }
  ];

  return (
    <div
      className="relative flex min-h-full w-full shrink-0 flex-1 flex-col transition-colors duration-200"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* Top Global Museum Navigation Bar — Strictly Site-Level Architecture */}
      <header
        className="sticky top-0 z-20 border-t-2 border-b backdrop-blur-xs"
        style={{
          borderTopColor: palette.ink,
          borderBottomColor: palette.border,
          backgroundColor: isDark ? "rgba(17, 17, 16, 0.94)" : "rgba(245, 243, 236, 0.94)"
        }}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3.5 @3xl:px-8">
          {/* Swiss Museum Wordmark */}
          <div className="flex shrink-0 items-center gap-2.5">
            <span
              aria-hidden="true"
              className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center"
              style={{ backgroundColor: p.signalBg }}
            >
              <span className="h-3 w-1" style={{ backgroundColor: p.signalFg }} />
              <span
                className="absolute h-1 w-3"
                style={{ backgroundColor: p.signalFg }}
              />
            </span>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap">
              <span
                className="text-sm font-bold tracking-tight uppercase"
                style={{ fontFamily: p.fontDisplayCss }}
              >
                WERKHAUS BASEL
              </span>
              <span
                className="hidden text-xs @5xl:inline"
                style={{ color: palette.muted }}
              >
                {isZh ? "巴塞尔现代造物馆" : "Basel Design Museum"}
              </span>
            </div>
          </div>

          {/* Global Site Navigation (Zero Product Feature Buzzwords) */}
          <nav
            aria-label={isZh ? "全站主导航" : "Museum navigation"}
            className="hidden items-center gap-5 text-xs font-medium whitespace-nowrap @2xl:flex @4xl:gap-7"
          >
            <button
              type="button"
              onClick={() =>
                exhibitionsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-opacity hover:opacity-70"
            >
              {isZh ? "展览" : "Exhibitions"}
            </button>
            <button
              type="button"
              onClick={() =>
                archiveRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-opacity hover:opacity-70"
            >
              {isZh ? "馆藏" : "Archive"}
            </button>
            <button
              type="button"
              onClick={() =>
                publicationsRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                })
              }
              className="cursor-pointer transition-opacity hover:opacity-70"
            >
              {isZh ? "出版" : "Publications"}
            </button>
            <button
              type="button"
              onClick={() =>
                visitRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-opacity hover:opacity-70"
            >
              {isZh ? "参观" : "Visit"}
            </button>
          </nav>

          {/* Right Hours + Timed Entry CTA */}
          <div className="flex shrink-0 items-center gap-3 whitespace-nowrap">
            <span
              className="hidden font-mono text-[11px] @5xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh ? "周二–周日 10:00–18:00" : "Tue–Sun 10:00–18:00"}
            </span>
            <button
              type="button"
              onClick={() => setTicketOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
              style={primaryActionStyle}
            >
              <span>
                {ticketConfirmed
                  ? isZh
                    ? "门票已出票 · WB-8492"
                    : "Pass Issued · WB-8492"
                  : isZh
                    ? "预约门票"
                    : "Tickets"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Inline Timed Admission Booking Strip */}
        {ticketOpen && (
          <div
            className="border-t px-5 py-4 @3xl:px-8"
            style={{
              borderColor: palette.border,
              backgroundColor: palette.surface
            }}
          >
            <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {ticketDays.map((day) => {
                  const active = selectedDay === day.id;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => {
                        setSelectedDay(day.id);
                        setTicketConfirmed(false);
                      }}
                      className="cursor-pointer border px-2.5 py-1 text-xs font-medium transition-colors"
                      style={{
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        borderColor: active ? palette.ink : palette.border,
                        backgroundColor: active ? palette.ink : "transparent",
                        color: active ? palette.canvas : palette.ink
                      }}
                    >
                      {isZh ? day.zh : day.en}
                    </button>
                  );
                })}

                <span
                  aria-hidden="true"
                  className="mx-1 hidden h-4 w-px @2xl:inline-block"
                  style={{ backgroundColor: palette.border }}
                />

                {(["10:00", "13:30", "16:30"] as const).map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(slot);
                        setTicketConfirmed(false);
                      }}
                      className="cursor-pointer border px-2.5 py-1 font-mono text-xs transition-colors"
                      style={{
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        borderColor: active ? palette.accent : palette.border,
                        backgroundColor: active ? p.accentSoft : "transparent",
                        color: active ? p.accentText : palette.muted
                      }}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="inline-flex items-center border"
                  style={{
                    borderColor: palette.border,
                    borderRadius: `${p.ctrlRadiusPx}px`
                  }}
                >
                  <button
                    type="button"
                    aria-label={isZh ? "减少人数" : "Decrease visitors"}
                    onClick={() => {
                      setVisitorCount((c) => Math.max(1, c - 1));
                      setTicketConfirmed(false);
                    }}
                    className="cursor-pointer px-2 py-1 hover:opacity-75"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="px-2.5 font-mono text-xs tabular-nums">
                    {visitorCount} {isZh ? "人" : "pax"}
                  </span>
                  <button
                    type="button"
                    aria-label={isZh ? "增加人数" : "Increase visitors"}
                    onClick={() => {
                      setVisitorCount((c) => Math.min(8, c + 1));
                      setTicketConfirmed(false);
                    }}
                    className="cursor-pointer px-2 py-1 hover:opacity-75"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setTicketConfirmed(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 font-mono text-xs font-semibold"
                  style={primaryActionStyle}
                >
                  {ticketConfirmed ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{isZh ? "已锁定电子票" : "Confirmed"}</span>
                    </>
                  ) : (
                    <span>
                      {isZh
                        ? `确认出票 · CHF ${visitorCount * 24}`
                        : `Confirm · CHF ${visitorCount * 24}`}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Swiss Asymmetric Editorial Grid */}
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-5 py-7 @3xl:px-8 @3xl:py-10">
        {/* SECTION 1: CENTENARY EXHIBITION HERO */}
        <section ref={exhibitionsRef} className="scroll-mt-16">
          <div className="grid grid-cols-1 gap-7 @3xl:grid-cols-12 @3xl:gap-8">
            {/* Left 5 Columns: Oversized Swiss Grotesk Numerals & Editorial Manifesto */}
            <div className="flex flex-col justify-between @3xl:col-span-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider uppercase">
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0"
                    style={{ backgroundColor: p.signalBg }}
                  />
                  <span style={{ color: p.accentText }}>
                    {isZh
                      ? "当季百年大展 · 北翼全层"
                      : "CENTENARY EXHIBITION · NORTH WING"}
                  </span>
                </div>

                {/* Iconic Swiss Poster Year Span */}
                <div
                  className="mt-4 font-mono text-4xl leading-none font-bold tracking-tighter tabular-nums @2xl:text-5xl"
                  style={{
                    fontFamily: p.fontDisplayCss,
                    letterSpacing: "-0.045em"
                  }}
                >
                  <span>1926</span>
                  <span style={{ color: palette.accent }}>—</span>
                  <span>2026</span>
                </div>

                <h1
                  className="mt-3 text-3xl leading-[1.08] font-bold tracking-tight @2xl:text-4xl"
                  style={{
                    fontFamily: p.fontDisplayCss,
                    letterSpacing: p.letterSpacing
                  }}
                >
                  {isZh ? (
                    <>
                      形式与尺度：
                      <br />
                      瑞士现代构造百年
                    </>
                  ) : (
                    <>
                      Form &amp; Measure:
                      <br />
                      Constructive Order
                    </>
                  )}
                </h1>

                <p
                  className="mt-4 max-w-[44ch] text-sm leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  {isZh
                    ? "汇集苏黎世、巴塞尔与索洛图恩三地馆藏的 420 件建筑结构模型、联邦铁路母钟机芯、直臂声学原型与活字网格海报手稿，重访现代设计摒弃矫饰的百年源流。"
                    : "Bringing together 420 architectural models, federal railway master clocks, acoustic instruments, and letterpress grid proofs from Zürich, Basel, and Solothurn."}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setTicketOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
                  style={primaryActionStyle}
                >
                  <span>
                    {isZh ? "预约分时观展 · CHF 24" : "Book Pass · CHF 24"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    archiveRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 border px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors"
                  style={secondaryActionStyle}
                >
                  <span>{isZh ? "检索展出原件" : "Browse Works"}</span>
                </button>
              </div>
            </div>

            {/* Right 7 Columns: Full-Bleed Architectural Daylight Photography */}
            <div className="@3xl:col-span-7">
              <figure
                className="overflow-hidden border"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surface,
                  borderRadius: `${p.cardRadiusPx}px`
                }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/styles/swiss-typographic/hero-concrete-atrium.png"
                    alt={
                      isZh
                        ? "巴塞尔造物馆清水混凝土天光中庭与朱砂折板钢构雕塑"
                        : "Board-formed concrete skylight atrium with folded vermilion steel sculpture"
                    }
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption
                  className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 font-mono text-[11px]"
                  style={{
                    borderColor: palette.border,
                    color: palette.muted
                  }}
                >
                  <span>
                    {isZh
                      ? "中央天光井 · 1958 铸字车间锯齿采光顶与折板钢雕实景"
                      : "Central Lightwell · Folded Steel in 1958 Foundry Atrium"}
                  </span>
                  <span className="tabular-nums">WB-1996-03</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4-Column Swiss Exhibition Ledger Strip */}
          <div
            className="mt-8 grid grid-cols-2 border-t-2 border-b @2xl:grid-cols-4"
            style={{
              borderTopColor: palette.ink,
              borderBottomColor: palette.border
            }}
          >
            {[
              {
                labelZh: "展览周期",
                labelEn: "EXHIBITION DATES",
                value: "2026.10 – 2027.03",
                subZh: "跨年常设与特展联展",
                subEn: "Main Wing · Halls A–C"
              },
              {
                labelZh: "展出原件",
                labelEn: "EXHIBITED WORKS",
                value: isZh ? "420 件" : "420 Works",
                subZh: "含 68 件首次公开手稿",
                subEn: "68 unexhibited proofs"
              },
              {
                labelZh: "开放时段",
                labelEn: "GALLERY HOURS",
                value: "10:00 – 18:00",
                subZh: "周四夜场延至 20:00",
                subEn: "Thu open until 20:00"
              },
              {
                labelZh: "标准票价",
                labelEn: "ADMISSION",
                value: "CHF 24",
                subZh: "26 岁以下青年免票",
                subEn: "Under 26 admitted free"
              }
            ].map((cell, idx) => (
              <div
                key={cell.labelEn}
                className={`flex flex-col justify-between py-4 ${
                  idx > 0 ? "@2xl:border-l @2xl:pl-5" : ""
                } ${idx % 2 === 1 ? "border-l pl-4 @2xl:pl-5" : "pr-4"} ${
                  idx >= 2 ? "border-t @2xl:border-t-0" : ""
                }`}
                style={{ borderColor: palette.border }}
              >
                <span
                  className="font-mono text-[10px] font-semibold tracking-wider uppercase"
                  style={{ color: palette.muted }}
                >
                  {isZh ? cell.labelZh : cell.labelEn}
                </span>
                <span
                  className="mt-1.5 font-mono text-lg font-bold tracking-tight tabular-nums @3xl:text-xl"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  {cell.value}
                </span>
                <span className="mt-0.5 text-xs" style={{ color: palette.muted }}>
                  {isZh ? cell.subZh : cell.subEn}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: ASYMMETRIC 3:9 COLLECTION ARCHIVE */}
        <section
          ref={archiveRef}
          className="mt-12 scroll-mt-16 border-t-2 pt-7"
          style={{ borderTopColor: palette.ink }}
        >
          <div className="grid grid-cols-1 gap-7 @3xl:grid-cols-12 @3xl:gap-8">
            {/* Left 3 Columns: Flush-Left Section Stub & Category Index */}
            <div className="flex flex-col justify-between @3xl:col-span-3">
              <div>
                <h2
                  className="text-xl font-bold tracking-tight @2xl:text-2xl"
                  style={{
                    fontFamily: p.fontDisplayCss,
                    letterSpacing: p.letterSpacing
                  }}
                >
                  {isZh ? "常设馆藏档案" : "Collection Archive"}
                </h2>
                <p
                  className="mt-2 text-xs leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  {isZh
                    ? "按构造门类调阅核心展品尺度、材料配比与展厅位置。"
                    : "Inspect exhibited works by structural discipline, material specification, and gallery hall."}
                </p>

                {/* Orthogonal Swiss Category Filter Tabs */}
                <div
                  className="mt-5 flex flex-col border-t"
                  style={{ borderColor: palette.border }}
                >
                  {categoryTabs.map((tab) => {
                    const active = categoryFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleCategoryChange(tab.id)}
                        className="flex cursor-pointer items-center justify-between border-b py-2.5 text-left text-xs font-medium transition-colors"
                        style={{
                          borderColor: palette.border,
                          color: active ? palette.ink : palette.muted
                        }}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="inline-block h-2 w-2 shrink-0"
                            style={{
                              backgroundColor: active ? palette.accent : "transparent",
                              border: active ? "none" : `1px solid ${palette.border}`
                            }}
                          />
                          <span className={active ? "font-semibold" : ""}>
                            {isZh ? tab.zh : tab.en}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] tabular-nums">
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="mt-6 hidden border-l-2 pl-3 text-[11px] leading-relaxed @3xl:block"
                style={{
                  borderColor: palette.accent,
                  color: palette.muted
                }}
              >
                {isZh
                  ? "全部馆藏原件均按 1:1 正交比例测绘归档，三层图纸阅览室每周三、五开放。"
                  : "All permanent works are cataloged to 1:1 orthogonal scale; study room open Wed & Fri."}
              </div>
            </div>

            {/* Right 9 Columns: Active Object Inspection Stage + Clickable Index Table */}
            <div className="flex flex-col gap-6 @3xl:col-span-9">
              {/* Featured Active Exhibit Stage */}
              <article
                className="grid grid-cols-1 overflow-hidden border @2xl:grid-cols-12"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surface,
                  borderRadius: `${p.cardRadiusPx}px`
                }}
              >
                {/* Visual Plinth (Left 6 Cols) */}
                <div
                  className="relative overflow-hidden border-b @2xl:col-span-6 @2xl:border-r @2xl:border-b-0"
                  style={{ borderColor: palette.border }}
                >
                  {activeExhibit.id === "master-pulse-clock" ? (
                    <SwissRailwayClockDiagram
                      physics={p}
                      secondStep={clockPulseStep}
                      isZh={isZh}
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={activeExhibit.imageSrc}
                      alt={isZh ? activeExhibit.titleZh : activeExhibit.titleEn}
                      className="h-full min-h-[250px] w-full object-cover"
                    />
                  )}
                </div>

                {/* Archival Catalog Card (Right 6 Cols) */}
                <div className="flex flex-col justify-between p-5 @2xl:col-span-6 @3xl:p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase"
                        style={{
                          backgroundColor: p.signalBg,
                          color: p.signalFg,
                          borderRadius: `${p.badgeRadiusPx}px`
                        }}
                      >
                        {activeExhibit.accession}
                      </span>
                      <span
                        className="font-mono text-2xl font-bold tracking-tight tabular-nums"
                        style={{ fontFamily: p.fontDisplayCss }}
                      >
                        {activeExhibit.year}
                      </span>
                    </div>

                    <h3
                      className="mt-3 text-lg leading-snug font-bold tracking-tight"
                      style={{ fontFamily: p.fontDisplayCss }}
                    >
                      {isZh ? activeExhibit.titleZh : activeExhibit.titleEn}
                    </h3>
                    <p
                      className="mt-1 text-xs font-medium"
                      style={{ color: palette.muted }}
                    >
                      {isZh ? activeExhibit.creatorZh : activeExhibit.creatorEn}
                    </p>

                    <p
                      className="mt-3.5 text-xs leading-relaxed"
                      style={{ color: palette.ink }}
                    >
                      {isZh ? activeExhibit.noteZh : activeExhibit.noteEn}
                    </p>
                  </div>

                  {/* Orthogonal Museum Spec Key-Value Lines */}
                  <div
                    className="mt-5 border-t pt-3 font-mono text-[11px]"
                    style={{ borderColor: palette.border }}
                  >
                    <div className="flex justify-between gap-3 py-1">
                      <span style={{ color: palette.muted }}>
                        {isZh ? "构造材料" : "MATERIAL"}
                      </span>
                      <span className="text-right">
                        {isZh ? activeExhibit.materialZh : activeExhibit.materialEn}
                      </span>
                    </div>
                    <div
                      className="flex justify-between gap-3 border-t py-1"
                      style={{ borderColor: palette.border }}
                    >
                      <span style={{ color: palette.muted }}>
                        {isZh ? "外形尺度" : "DIMENSIONS"}
                      </span>
                      <span className="tabular-nums">{activeExhibit.dimensions}</span>
                    </div>
                    <div
                      className="flex items-center justify-between gap-3 border-t pt-1.5"
                      style={{ borderColor: palette.border }}
                    >
                      <span style={{ color: palette.muted }}>
                        {isZh ? "展出位置" : "GALLERY"}
                      </span>
                      <span className="font-semibold" style={{ color: p.accentText }}>
                        {isZh ? activeExhibit.hallZh : activeExhibit.hallEn}
                      </span>
                    </div>

                    {activeExhibit.id === "master-pulse-clock" && (
                      <button
                        type="button"
                        onClick={() => setClockPulseStep((s) => s + 1)}
                        className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 border py-1.5 text-xs font-semibold transition-colors"
                        style={{
                          borderColor: palette.ink,
                          borderRadius: `${p.ctrlRadiusPx}px`,
                          color: palette.ink
                        }}
                      >
                        <RotateCw className="h-3 w-3" />
                        <span>
                          {isZh ? "触发母钟同步电脉冲" : "Trigger Master Impulse"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </article>

              {/* Clickable Swiss Archival Index Rows */}
              <div
                className="overflow-hidden border"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surface,
                  borderRadius: `${p.cardRadiusPx}px`
                }}
              >
                <div
                  className="grid grid-cols-12 border-b px-4 py-2 font-mono text-[10px] font-semibold tracking-wider uppercase"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.elevated,
                    color: palette.muted
                  }}
                >
                  <span className="col-span-3 @2xl:col-span-2">
                    {isZh ? "馆藏号" : "ACCESSION"}
                  </span>
                  <span className="col-span-2 @2xl:col-span-1">
                    {isZh ? "年代" : "YEAR"}
                  </span>
                  <span className="col-span-7 @2xl:col-span-5">
                    {isZh ? "藏品名称" : "WORK"}
                  </span>
                  <span className="hidden @2xl:col-span-4 @2xl:block @2xl:text-right">
                    {isZh ? "展厅" : "HALL"}
                  </span>
                </div>

                {filteredExhibits.map((item, idx) => {
                  const selected = item.id === activeExhibit.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveExhibitId(item.id)}
                      className={`grid w-full cursor-pointer grid-cols-12 items-center px-4 py-3 text-left text-xs transition-colors ${
                        idx > 0 ? "border-t" : ""
                      }`}
                      style={{
                        borderColor: palette.border,
                        backgroundColor: selected ? p.accentSoft : "transparent"
                      }}
                    >
                      <span
                        className="col-span-3 font-mono text-[11px] font-semibold tabular-nums @2xl:col-span-2"
                        style={{ color: selected ? p.accentText : palette.muted }}
                      >
                        {item.accession}
                      </span>
                      <span className="col-span-2 font-mono text-[11px] tabular-nums @2xl:col-span-1">
                        {item.year}
                      </span>
                      <span className="col-span-7 truncate pr-2 font-medium @2xl:col-span-5">
                        {isZh ? item.titleZh : item.titleEn}
                      </span>
                      <span
                        className="hidden truncate font-mono text-[11px] @2xl:col-span-4 @2xl:block @2xl:text-right"
                        style={{ color: palette.muted }}
                      >
                        {isZh ? item.hallZh : item.hallEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: ACADEMIC SYMPOSIUM & CLOTHBOUND MONOGRAPH */}
        <section
          ref={publicationsRef}
          className="mt-12 scroll-mt-16 border-t-2 pt-7"
          style={{ borderTopColor: palette.ink }}
        >
          <div className="grid grid-cols-1 gap-8 @3xl:grid-cols-12">
            {/* Left 7 Columns: Curatorial Symposium Schedule */}
            <div className="flex flex-col justify-between @3xl:col-span-7">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h2
                    className="text-xl font-bold tracking-tight @2xl:text-2xl"
                    style={{
                      fontFamily: p.fontDisplayCss,
                      letterSpacing: p.letterSpacing
                    }}
                  >
                    {isZh ? "学术论坛与公教导览" : "Symposium & Walkthroughs"}
                  </h2>
                  <span
                    className="font-mono text-[11px]"
                    style={{ color: palette.muted }}
                  >
                    {isZh ? "凭当日门票免费入座" : "Included with admission"}
                  </span>
                </div>

                <div
                  className="mt-5 border-t"
                  style={{ borderColor: palette.border }}
                >
                  {SYMPOSIUM_TALKS.map((talk) => {
                    const isReserved = reservedTalkIds.includes(talk.id);
                    return (
                      <div
                        key={talk.id}
                        className="flex flex-col justify-between gap-3 border-b py-4 @2xl:flex-row @2xl:items-center"
                        style={{ borderColor: palette.border }}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tabular-nums">
                            <span className="font-semibold" style={{ color: p.accentText }}>
                              {talk.date} · {talk.time}
                            </span>
                            <span style={{ color: palette.muted }}>
                              {isZh ? talk.hallZh : talk.hallEn}
                            </span>
                          </div>
                          <h3
                            className="mt-1 text-sm font-bold tracking-tight"
                            style={{ fontFamily: p.fontDisplayCss }}
                          >
                            {isZh ? talk.titleZh : talk.titleEn}
                          </h3>
                          <p className="mt-0.5 text-xs" style={{ color: palette.muted }}>
                            {isZh ? talk.speakerZh : talk.speakerEn}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleTalkReservation(talk.id)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start border px-3 py-1.5 text-xs font-semibold transition-colors @2xl:self-center"
                          style={{
                            borderRadius: `${p.ctrlRadiusPx}px`,
                            borderColor: isReserved ? palette.accent : palette.ink,
                            backgroundColor: isReserved ? p.signalBg : "transparent",
                            color: isReserved ? p.signalFg : palette.ink
                          }}
                        >
                          {isReserved && <Check className="h-3.5 w-3.5" />}
                          <span>
                            {isReserved
                              ? isZh
                                ? "已留座"
                                : "Seat Held"
                              : isZh
                                ? "预约席位"
                                : "Reserve Seat"}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Museum Bookshop Clothbound Monograph */}
            <div className="@3xl:col-span-5">
              <div
                className="flex h-full flex-col justify-between overflow-hidden border border-t-2 p-5"
                style={{
                  borderColor: palette.border,
                  borderTopColor: palette.ink,
                  backgroundColor: palette.surface,
                  borderRadius: `${p.cardRadiusPx}px`
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2
                      className="text-base font-bold tracking-tight"
                      style={{ fontFamily: p.fontDisplayCss }}
                    >
                      {isZh ? "同名精装展览图录" : "Exhibition Monograph"}
                    </h2>

                    <div
                      className="inline-flex border p-0.5 font-mono text-[10px]"
                      style={{
                        borderColor: palette.border,
                        borderRadius: `${p.ctrlRadiusPx}px`
                      }}
                    >
                      {(
                        [
                          { id: "zh-en", label: "ZH / EN" },
                          { id: "de-en", label: "DE / EN" }
                        ] as const
                      ).map((ed) => {
                        const active = bookEdition === ed.id;
                        return (
                          <button
                            key={ed.id}
                            type="button"
                            onClick={() => setBookEdition(ed.id)}
                            className="cursor-pointer px-2 py-0.5 font-semibold transition-colors"
                            style={{
                              borderRadius: `${Math.max(0, p.ctrlRadiusPx - 2)}px`,
                              backgroundColor: active ? palette.ink : "transparent",
                              color: active ? palette.canvas : palette.muted
                            }}
                          >
                            {ed.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-3.5">
                    <MonographCoverSpread physics={p} edition={bookEdition} />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                  <div>
                    <div
                      className="font-mono text-base font-bold tabular-nums"
                      style={{ fontFamily: p.fontDisplayCss }}
                    >
                      CHF 68
                    </div>
                    <div className="text-[11px]" style={{ color: palette.muted }}>
                      {isZh
                        ? "亚麻布面锁线装帧 · 瑞士印制"
                        : "Linen thread-sewn hardcover"}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBookAdded((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                    style={primaryActionStyle}
                  >
                    {bookAdded && <Check className="h-3.5 w-3.5" />}
                    <span>
                      {bookAdded
                        ? isZh
                          ? "已加入书店预订袋"
                          : "Added to Bookshop Bag"
                        : isZh
                          ? "预订精装图录"
                          : "Order Monograph"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MUSEUM FOOTER & VISITOR ACCESS */}
        <footer
          ref={visitRef}
          className="mt-12 scroll-mt-16 border-t-2 pt-6 pb-2 text-xs"
          style={{ borderTopColor: palette.ink, color: palette.muted }}
        >
          <div className="grid grid-cols-1 gap-6 @2xl:grid-cols-3">
            <div>
              <div className="font-bold uppercase" style={{ color: palette.ink }}>
                WERKHAUS BASEL
              </div>
              <p className="mt-1 leading-relaxed">
                St. Alban-Rheinweg 94, CH-4052 Basel
                <br />
                {isZh
                  ? "巴塞尔中央车站乘 2 路有轨电车至 Kunstmuseum 站步行 4 分钟"
                  : "4 min walk from Kunstmuseum stop via Basel Tram 2"}
              </p>
            </div>
            <div>
              <div className="font-bold" style={{ color: palette.ink }}>
                {isZh ? "开放与无障碍服务" : "Hours & Accessibility"}
              </div>
              <p className="mt-1 leading-relaxed">
                {isZh
                  ? "周二至周日 10:00–18:00（周一闭馆）；全馆直梯贯通，提供免费寄存柜。"
                  : "Tue–Sun 10:00–18:00 (Closed Mon); step-free lift access across all wings."}
              </p>
            </div>
            <div className="@2xl:text-right">
              <div className="font-mono text-[11px]" style={{ color: palette.ink }}>
                archival-desk@werkhaus-basel.ch
              </div>
              <p className="mt-1">
                {isZh
                  ? "支持瑞士博物馆通票与 ICOM 会员卡免票入场"
                  : "Swiss Museum Pass & ICOM cards honored"}
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
