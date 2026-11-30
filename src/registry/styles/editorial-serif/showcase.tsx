"use client";

import { useRef, useState, type CSSProperties } from "react";
import {
  Bookmark,
  BookOpen,
  Check,
  Feather,
  Headphones,
  Pause,
  Play
} from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import {
  AUDIO_CHAPTERS,
  ESSAY_MARGIN_NOTES,
  QUARTERLY_PIECES,
  type EssayDiscipline
} from "./data";

type ReadingScale = "compact" | "standard" | "relaxed";

export function EditorialSerifShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [readingScale, setReadingScale] = useState<ReadingScale>("standard");
  const [activeNoteId, setActiveNoteId] = useState<number>(1);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [activeChapterId, setActiveChapterId] = useState<string>("ch-2");
  const [disciplineFilter, setDisciplineFilter] = useState<EssayDiscipline>("all");
  const [savedPieceIds, setSavedPieceIds] = useState<readonly string[]>([
    "sunlit-manuscript"
  ]);
  const [patronTier, setPatronTier] = useState<"print" | "digital">("print");
  const [patronJoined, setPatronJoined] = useState<boolean>(false);

  const essayRef = useRef<HTMLElement | null>(null);
  const issuesRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLDivElement | null>(null);
  const patronRef = useRef<HTMLElement | null>(null);

  const activeChapter =
    AUDIO_CHAPTERS.find((c) => c.id === activeChapterId) ?? AUDIO_CHAPTERS[0]!;

  const filteredPieces =
    disciplineFilter === "all"
      ? QUARTERLY_PIECES
      : QUARTERLY_PIECES.filter((item) => item.discipline === disciplineFilter);

  const toggleSavedPiece = (pieceId: string) => {
    setSavedPieceIds((prev) =>
      prev.includes(pieceId)
        ? prev.filter((id) => id !== pieceId)
        : [...prev, pieceId]
    );
  };

  const paperCardShadow =
    p.cardShadow !== "none"
      ? p.cardShadow
      : isDark
        ? "0 8px 24px rgba(0, 0, 0, 0.32)"
        : "0 2px 14px rgba(42, 34, 24, 0.045)";

  const bodyTypographyStyle: CSSProperties =
    readingScale === "compact"
      ? { fontSize: "14px", lineHeight: 1.75 }
      : readingScale === "relaxed"
        ? { fontSize: "17.5px", lineHeight: 2.02 }
        : { fontSize: "15.5px", lineHeight: 1.88 };

  const primaryActionStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.buttonShadow
  };

  const secondaryActionStyle: CSSProperties = {
    backgroundColor: palette.surface,
    color: palette.ink,
    borderColor: palette.border,
    borderRadius: `${p.ctrlRadiusPx}px`
  };

  const disciplineTabs: readonly {
    id: EssayDiscipline;
    zh: string;
    en: string;
  }[] = [
    { id: "all", zh: "全部辑录", en: "All Essays" },
    { id: "architecture", zh: "风物建筑", en: "Architecture" },
    { id: "botany", zh: "植物博物", en: "Botany" },
    { id: "craft", zh: "器物手记", en: "Material Craft" }
  ];

  const coverSaved = savedPieceIds.includes("sunlit-manuscript");

  return (
    <div
      className="relative flex min-h-full w-full shrink-0 flex-1 flex-col transition-colors duration-200"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* Quiet Literary Journal Masthead — Pure Top-Level Editorial Sections */}
      <header
        className="sticky top-0 z-20 border-b backdrop-blur-xs"
        style={{
          borderColor: palette.border,
          backgroundColor: isDark
            ? "rgba(23, 21, 18, 0.92)"
            : "rgba(250, 247, 242, 0.92)"
        }}
      >
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-3.5 @3xl:px-8">
          {/* Botanical Quill Brand Masthead */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center border"
              style={{
                borderColor: p.accentBorder,
                backgroundColor: p.accentSoft,
                color: p.accentText,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              <Feather className="h-3.5 w-3.5" />
            </span>
            <span
              className="text-lg leading-none font-normal tracking-tight"
              style={{ fontFamily: p.fontDisplayCss }}
            >
              Folio &amp; Field
            </span>
            <span
              className="hidden text-xs @5xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh ? "· 纸间田野季刊" : "· Quarterly of Place & Craft"}
            </span>
          </div>

          {/* Pure Editorial Navigation */}
          <nav
            aria-label={isZh ? "刊物栏目导航" : "Journal sections"}
            className="hidden items-center gap-6 text-xs font-medium whitespace-nowrap @2xl:flex @4xl:gap-8"
            style={{ color: palette.muted }}
          >
            <button
              type="button"
              onClick={() =>
                essayRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
              style={{ color: palette.ink }}
            >
              {isZh ? "长文" : "Essays"}
            </button>
            <button
              type="button"
              onClick={() =>
                issuesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "季刊" : "Issues"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlayingAudio(true);
                audioRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "听读" : "Audio"}
            </button>
            <button
              type="button"
              onClick={() =>
                patronRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "书目" : "Editions"}
            </button>
          </nav>

          {/* Right Saved Folio Count + Print Subscription CTA */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              className="hidden items-center gap-1.5 border px-2.5 py-1 text-xs @3xl:inline-flex"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.surface,
                color: palette.muted,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              <Bookmark className="h-3 w-3" style={{ color: p.accentText }} />
              <span>
                {isZh ? `书签 ${savedPieceIds.length}` : `Saved ${savedPieceIds.length}`}
              </span>
            </span>

            <button
              type="button"
              onClick={() =>
                patronRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-opacity hover:opacity-90"
              style={primaryActionStyle}
            >
              <span>{isZh ? "订阅纸刊" : "Subscribe"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Warm-Paper Broadsheet Flow */}
      <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col px-5 py-8 @3xl:px-8 @3xl:py-12">
        {/* SECTION 1: CENTERED LITERARY COVER ESSAY OPENING */}
        <section className="flex flex-col items-center text-center">
          <div
            className="inline-flex items-center gap-2 border px-3 py-1 text-xs font-medium"
            style={{
              borderColor: p.accentBorder,
              backgroundColor: p.accentSoft,
              color: p.accentText,
              borderRadius: `${p.badgeRadiusPx > 0 ? p.badgeRadiusPx : 4}px`
            }}
          >
            <span>
              {isZh
                ? "秋季号 · 第十四辑 · 地中海风物专号"
                : "Autumn Issue · Vol. XIV · Mediterranean Monograph"}
            </span>
          </div>

          <h1
            className="mt-5 max-w-[28ch] text-3xl leading-[1.14] font-normal @2xl:text-[40px] @4xl:text-[46px]"
            style={{
              fontFamily: p.fontDisplayCss,
              letterSpacing: p.letterSpacing
            }}
          >
            {isZh ? (
              <>
                当石灰岩记住潮汐的形状：
                <br />
                地中海干垒石墙田野手记
              </>
            ) : (
              <>
                Where Stone Holds the Tide:
                <br />
                Dry-Stone Valley Notes
              </>
            )}
          </h1>

          <p
            className="mt-4 max-w-[56ch] text-sm leading-relaxed @2xl:text-[15px]"
            style={{ color: palette.muted }}
          >
            {isZh
              ? "沿着马略卡岛索列尔山谷徒步十七日，寻访最后一代不施灰浆的梯田石匠，记录石头、山风与百年油橄榄树共生的时间尺度。"
              : "Seventeen days walking Mallorca's Sóller valley alongside its last dry-stone masons, tracing how mortarless limestone walls hold soil, rain, and centuries-old olive groves."}
          </p>

          <div
            className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs"
            style={{ color: palette.muted }}
          >
            <span className="font-medium" style={{ color: palette.ink }}>
              {isZh ? "撰文 · 林书禾" : "By Clara Lin"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isZh ? "索列尔山谷实地测绘" : "Dispatched from Sóller, Mallorca"}
            </span>
            <span aria-hidden="true">·</span>
            <span>{isZh ? "精读约 18 分钟" : "18 min read"}</span>
          </div>

          {/* Framed Warm-Paper Cover Still-Life Spread */}
          <figure
            className="mt-8 w-full max-w-[1000px] overflow-hidden border text-left"
            style={{
              borderColor: palette.border,
              backgroundColor: palette.surface,
              borderRadius: `${p.cardRadiusPx}px`,
              boxShadow: paperCardShadow
            }}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/styles/editorial-serif/hero-sunlit-manuscript.png"
                alt={
                  isZh
                    ? "午后石窗侧光下的橡木书桌、空白纯棉手稿本、黄铜钢笔与陶杯橄榄枝"
                    : "Sunlit oak desk beside a limestone window with blank cotton notebook, brass fountain pen, olive branch, and terracotta cup"
                }
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption
              className="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3 text-xs"
              style={{
                borderColor: palette.border,
                color: palette.muted
              }}
            >
              <span>
                {isZh
                  ? "索列尔山谷修道院旧址西窗书桌，午后四时的橄榄枝叶影与田野速写本。"
                  : "Afternoon olive shadows across cotton rag paper in a former Sóller valley monastery."}
              </span>
              <span className="font-mono text-[11px]">
                {isZh ? "图版 · 秋季号卷首" : "Plate I · Vol. XIV"}
              </span>
            </figcaption>
          </figure>
        </section>

        {/* SECTION 2: INTERACTIVE LONG-FORM READING ROOM & MARGINALIA */}
        <section ref={essayRef} className="mt-12 scroll-mt-16">
          {/* Reader Comfort & Spoken-Word Audio Bar */}
          <div
            ref={audioRef}
            className="flex flex-col justify-between gap-4 overflow-hidden border p-4 @3xl:flex-row @3xl:items-center @3xl:px-6"
            style={{
              borderColor: palette.border,
              backgroundColor: palette.surface,
              borderRadius: `${p.cardRadiusPx}px`,
              boxShadow: paperCardShadow
            }}
          >
            {/* Left: Type Scale Controls + Bookmark */}
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-medium"
                style={{ color: palette.muted }}
              >
                <BookOpen className="h-3.5 w-3.5" style={{ color: p.accentText }} />
                <span>{isZh ? "阅读版式" : "Reading Scale"}</span>
              </span>

              <div
                className="inline-flex border p-0.5 text-xs"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.elevated,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                {(
                  [
                    { id: "compact", zh: "紧凑", en: "Compact" },
                    { id: "standard", zh: "适中", en: "Standard" },
                    { id: "relaxed", zh: "舒展", en: "Relaxed" }
                  ] as const
                ).map((opt) => {
                  const active = readingScale === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setReadingScale(opt.id)}
                      className="cursor-pointer px-2.5 py-1 font-medium transition-colors"
                      style={{
                        borderRadius: `${Math.max(0, p.ctrlRadiusPx - 2)}px`,
                        backgroundColor: active ? palette.surface : "transparent",
                        color: active ? palette.ink : palette.muted
                      }}
                    >
                      {isZh ? opt.zh : opt.en}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => toggleSavedPiece("sunlit-manuscript")}
                className="inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  ...secondaryActionStyle,
                  borderColor: coverSaved ? p.accentBorder : palette.border,
                  backgroundColor: coverSaved ? p.accentSoft : palette.surface,
                  color: coverSaved ? p.accentText : palette.ink
                }}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>
                  {coverSaved
                    ? isZh
                      ? "已收入书签匣"
                      : "Bookmarked"
                    : isZh
                      ? "收藏本篇"
                      : "Bookmark"}
                </span>
              </button>
            </div>

            {/* Right: Author Spoken-Word Audio Narrator */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlayingAudio((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
                style={primaryActionStyle}
              >
                {isPlayingAudio ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span>
                  {isPlayingAudio
                    ? isZh
                      ? "正在朗读"
                      : "Playing"
                    : isZh
                      ? "作者原声朗读"
                      : "Listen"}
                </span>
              </button>

              <div className="flex items-center gap-1.5">
                {AUDIO_CHAPTERS.map((ch, idx) => {
                  const active = ch.id === activeChapter.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setActiveChapterId(ch.id);
                        setIsPlayingAudio(true);
                      }}
                      className="cursor-pointer border px-2 py-1 font-mono text-[11px] transition-colors"
                      style={{
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        borderColor: active ? p.accentBorder : palette.border,
                        backgroundColor: active ? p.accentSoft : "transparent",
                        color: active ? p.accentText : palette.muted
                      }}
                    >
                      {isZh ? `第${idx + 1}节` : `Ch.${idx + 1}`}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                <Headphones className="h-3.5 w-3.5" style={{ color: palette.muted }} />
                <span style={{ color: palette.muted }}>{activeChapter.time}</span>
              </div>
            </div>
          </div>

          {/* 8:4 Essay Reading Column + Interactive Scholarly Marginalia */}
          <div className="mt-7 grid grid-cols-1 gap-7 @3xl:grid-cols-12 @3xl:gap-8">
            {/* Left 8 Columns: Warm Cotton-Paper Essay Sheet */}
            <article
              className="overflow-hidden border p-6 @3xl:col-span-8 @3xl:p-9"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.surface,
                borderRadius: `${p.cardRadiusPx}px`,
                boxShadow: paperCardShadow
              }}
            >
              {/* Audio Chapter Progress Hairline */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: palette.muted }}>
                    {isZh ? activeChapter.titleZh : activeChapter.titleEn}
                  </span>
                  <span
                    className="font-mono text-[11px] tabular-nums"
                    style={{ color: p.accentText }}
                  >
                    {activeChapter.progressPct}%
                  </span>
                </div>
                <div
                  className="mt-2 h-1 w-full overflow-hidden"
                  style={{
                    backgroundColor: palette.elevated,
                    borderRadius: "999px"
                  }}
                >
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${activeChapter.progressPct}%`,
                      backgroundColor: palette.accent
                    }}
                  />
                </div>
              </div>

              {/* Long-Form Paragraph 1 with Literary Drop Cap */}
              <div style={bodyTypographyStyle}>
                <p className="clearfix">
                  <span
                    aria-hidden="true"
                    className="float-left mr-3 pt-1 text-5xl leading-[0.86] font-normal select-none"
                    style={{
                      fontFamily: p.fontDisplayCss,
                      color: p.accentText
                    }}
                  >
                    {isZh ? "清" : "B"}
                  </span>
                  {isZh
                    ? "晨六点半，海雾尚未从索列尔河谷退去，七十二岁的石匠马特乌已经蹲在坍塌了一角的山坡梯田前挑选楔石。他从不携带铅垂线与水泥袋，只用一把双头短铁锤敲击灰白色石灰岩的纹理，凭清脆或沉闷的回音判断岩石内部是否藏着隐裂"
                    : "efore dawn mist lifts from the Sóller valley floor, seventy-two-year-old mason Mateu kneels beside a breached orchard terrace sorting limestone wedges. He carries neither plumb bob nor mortar sack, tapping each pale stone with a short iron hammer to hear whether hairline fractures hide inside"}
                  <button
                    type="button"
                    onClick={() => setActiveNoteId(1)}
                    className="mx-1 inline-flex cursor-pointer items-center px-1.5 py-0.5 align-baseline font-mono text-[11px] font-semibold transition-colors"
                    style={{
                      backgroundColor:
                        activeNoteId === 1 ? palette.accent : p.accentSoft,
                      color: activeNoteId === 1 ? palette.accentFg : p.accentText,
                      borderRadius: "4px"
                    }}
                  >
                    {isZh ? "[注一]" : "[1]"}
                  </button>
                  {isZh
                    ? "。每一块主石后方都垫着细碎的石片，既锁死重心，又在冬雨倾盆时留出呼吸的空隙。"
                    : ". Behind every face stone sits a bed of smaller limestone chippings that locks gravity in place while letting winter cloudbursts breathe."}
                </p>

                {/* Editorial Serif Pull Quote */}
                <blockquote
                  className="my-7 border-l-2 py-1 pl-5"
                  style={{ borderColor: palette.accent }}
                >
                  <p
                    className="text-xl leading-snug font-normal @2xl:text-2xl"
                    style={{ fontFamily: p.fontDisplayCss }}
                  >
                    {isZh
                      ? "“刚硬的水泥墙总想与山洪硬碰，不出二十年便鼓胀崩裂；唯独干垒石墙懂得放雨水穿堂而过。”"
                      : "“Rigid concrete fights the mountain torrent and cracks within twenty winters; a mortarless wall survives three centuries because it lets the rain pass through.”"}
                  </p>
                </blockquote>

                {/* Long-Form Paragraph 2 */}
                <p>
                  {isZh
                    ? "沿着石阶拾级而上，四百米高处的台地栽满了树龄逾三百年的古油橄榄"
                    : "Climbing the stone steps above four hundred meters, the terraces widen into groves of gnarled centenary olives"}
                  <button
                    type="button"
                    onClick={() => setActiveNoteId(2)}
                    className="mx-1 inline-flex cursor-pointer items-center px-1.5 py-0.5 align-baseline font-mono text-[11px] font-semibold transition-colors"
                    style={{
                      backgroundColor:
                        activeNoteId === 2 ? palette.accent : p.accentSoft,
                      color: activeNoteId === 2 ? palette.accentFg : p.accentText,
                      borderRadius: "4px"
                    }}
                  >
                    {isZh ? "[注二]" : "[2]"}
                  </button>
                  {isZh
                    ? "。树根在石墙背阴处寻得湿润泥土，而墙脚内侧暗藏的三指宽石灰砂浆导流槽，正悄无声息地把昨夜的露水引向果园深处的拱顶蓄水窖"
                    : ". Roots anchor into cool pockets behind the limestone blocks, while narrow lime-plaster runnels tucked along the terrace toe guide night dew toward a vaulted subterranean cistern"}
                  <button
                    type="button"
                    onClick={() => setActiveNoteId(3)}
                    className="mx-1 inline-flex cursor-pointer items-center px-1.5 py-0.5 align-baseline font-mono text-[11px] font-semibold transition-colors"
                    style={{
                      backgroundColor:
                        activeNoteId === 3 ? palette.accent : p.accentSoft,
                      color: activeNoteId === 3 ? palette.accentFg : p.accentText,
                      borderRadius: "4px"
                    }}
                  >
                    {isZh ? "[注三]" : "[3]"}
                  </button>
                  {isZh ? "。" : "."}
                </p>
              </div>
            </article>

            {/* Right 4 Columns: Interactive Scholarly Margin Notes */}
            <aside className="flex flex-col gap-3.5 @3xl:col-span-4">
              <div className="flex items-center justify-between px-1">
                <h2
                  className="text-base font-normal"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  {isZh ? "页边田野批注" : "Field Marginalia"}
                </h2>
                <span className="text-xs" style={{ color: palette.muted }}>
                  {isZh ? "点击正文注脚联动" : "Click markers to focus"}
                </span>
              </div>

              {ESSAY_MARGIN_NOTES.map((note) => {
                const active = note.id === activeNoteId;
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => setActiveNoteId(note.id)}
                    className="flex w-full cursor-pointer flex-col overflow-hidden border p-4 text-left transition-all"
                    style={{
                      borderRadius: `${p.cardRadiusPx}px`,
                      borderColor: active ? palette.accent : palette.border,
                      backgroundColor: active ? p.accentSoft : palette.surface,
                      boxShadow: active ? paperCardShadow : "none"
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-[11px] font-semibold"
                        style={{ color: p.accentText }}
                      >
                        {isZh ? note.marker : `Note ${note.id}`}
                      </span>
                      {active && (
                        <span
                          className="text-[11px] font-medium"
                          style={{ color: p.accentText }}
                        >
                          {isZh ? "当前批注" : "Focused"}
                        </span>
                      )}
                    </div>
                    <h3
                      className="mt-1.5 text-base leading-snug font-normal"
                      style={{ fontFamily: p.fontDisplayCss }}
                    >
                      {isZh ? note.titleZh : note.titleEn}
                    </h3>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: palette.muted }}
                    >
                      {isZh ? note.bodyZh : note.bodyEn}
                    </p>
                  </button>
                );
              })}
            </aside>
          </div>
        </section>

        {/* Soft Sandstone Ornamental Rule */}
        <div
          aria-hidden="true"
          className="my-12 flex items-center gap-4"
          style={{ color: palette.muted }}
        >
          <span className="h-px flex-1" style={{ backgroundColor: palette.border }} />
          <span className="text-xs" style={{ color: p.accentText }}>
            ◆
          </span>
          <span className="h-px flex-1" style={{ backgroundColor: palette.border }} />
        </div>

        {/* SECTION 3: SEASONAL ANTHOLOGY & FIELD DISPATCHES */}
        <section ref={issuesRef} className="scroll-mt-16">
          <div className="flex flex-col justify-between gap-4 @2xl:flex-row @2xl:items-end">
            <div>
              <h2
                className="text-2xl leading-tight font-normal @2xl:text-3xl"
                style={{ fontFamily: p.fontDisplayCss }}
              >
                {isZh ? "本辑收录与往期风物选读" : "Selected Essays & Field Plates"}
              </h2>
              <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                {isZh
                  ? "每篇均配实地摄影图版、手工标本记录与无删减纸本排版。"
                  : "Accompanied by original field plates, herbarium notes, and unhurried print layouts."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {disciplineTabs.map((tab) => {
                const active = disciplineFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDisciplineFilter(tab.id)}
                    className="cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors"
                    style={{
                      borderRadius: `${p.ctrlRadiusPx}px`,
                      borderColor: active ? palette.accent : palette.border,
                      backgroundColor: active ? p.accentSoft : palette.surface,
                      color: active ? p.accentText : palette.muted
                    }}
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 @2xl:grid-cols-3">
            {filteredPieces.map((piece) => {
              const saved = savedPieceIds.includes(piece.id);
              return (
                <article
                  key={piece.id}
                  className="flex flex-col justify-between overflow-hidden border"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.surface,
                    borderRadius: `${p.cardRadiusPx}px`,
                    boxShadow: paperCardShadow
                  }}
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b" style={{ borderColor: palette.border }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={piece.imageSrc}
                        alt={isZh ? piece.titleZh : piece.titleEn}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className="font-medium"
                          style={{ color: p.accentText }}
                        >
                          {isZh ? piece.issueZh : piece.issueEn}
                        </span>
                        <span style={{ color: palette.muted }}>
                          {isZh ? piece.readTimeZh : piece.readTimeEn}
                        </span>
                      </div>

                      <h3
                        className="mt-2.5 text-xl leading-snug font-normal"
                        style={{ fontFamily: p.fontDisplayCss }}
                      >
                        {isZh ? piece.titleZh : piece.titleEn}
                      </h3>

                      <p
                        className="mt-2.5 text-xs leading-relaxed"
                        style={{ color: palette.muted }}
                      >
                        {isZh ? piece.excerptZh : piece.excerptEn}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center justify-between gap-2 border-t px-5 py-3 text-xs"
                    style={{ borderColor: palette.border }}
                  >
                    <span className="truncate" style={{ color: palette.muted }}>
                      {isZh ? piece.authorZh : piece.authorEn}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleSavedPiece(piece.id)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-medium transition-opacity hover:opacity-80"
                      style={{ color: saved ? p.accentText : palette.ink }}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      <span>
                        {saved
                          ? isZh
                            ? "已存书签"
                            : "Saved"
                          : isZh
                            ? "加入书签"
                            : "Save"}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: ANNUAL PRINT & DIGITAL PATRONAGE */}
        <section ref={patronRef} className="mt-12 scroll-mt-16">
          <div
            className="grid grid-cols-1 gap-7 overflow-hidden border p-6 @3xl:grid-cols-12 @3xl:p-8"
            style={{
              borderColor: palette.border,
              backgroundColor: palette.elevated,
              borderRadius: `${p.cardRadiusPx}px`
            }}
          >
            <div className="flex flex-col justify-between @3xl:col-span-7">
              <div>
                <span
                  className="text-xs font-medium"
                  style={{ color: p.accentText }}
                >
                  {isZh
                    ? "年度纸刊订阅 · 110g 无酸纯棉纸锁线装帧"
                    : "Annual Print Patronage · 110gsm Acid-Free Cotton Stock"}
                </span>
                <h2
                  className="mt-2 text-2xl leading-snug font-normal @2xl:text-3xl"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  {isZh
                    ? "每年春分、夏至、秋分、冬至，寄一册耐读的纸本到您案头。"
                    : "Four Smyth-sewn seasonal volumes delivered at every equinox and solstice."}
                </h2>
                <p
                  className="mt-3 max-w-[54ch] text-xs leading-relaxed @2xl:text-sm"
                  style={{ color: palette.muted }}
                >
                  {isZh
                    ? "全刊无商业广告插页，书脊可一百八十度平摊于木桌；订阅即同步解锁过往十四辑完整数字档案与作者原声散文朗读。"
                    : "Zero display advertising, flat-opening sewn spines, and immediate access to all fourteen archival volumes in digital and author-narrated audio."}
                </p>
              </div>

              <div
                className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"
                style={{ color: palette.muted }}
              >
                <span>{isZh ? "✓ 附赠手绘植物学藏书票" : "✓ Botanical bookplate included"}</span>
                <span>{isZh ? "✓ 牛皮瓦楞护封防折寄送" : "✓ Rigid kraft corner-protected mailers"}</span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 @3xl:col-span-5">
              <div className="grid grid-cols-1 gap-2.5">
                {(
                  [
                    {
                      id: "print" as const,
                      titleZh: "四季纸刊珍藏 + 数字全库",
                      titleEn: "Four Print Volumes + Archive",
                      priceZh: "¥360 / 年",
                      priceEn: "$64 / yr",
                      metaZh: "含四册纯棉纸新刊包邮寄送",
                      metaEn: "Includes worldwide book-post shipping"
                    },
                    {
                      id: "digital" as const,
                      titleZh: "纯数字长文与有声朗读年卡",
                      titleEn: "Digital Essays & Audio Pass",
                      priceZh: "¥168 / 年",
                      priceEn: "$28 / yr",
                      metaZh: "畅读十四辑全库与作者原声",
                      metaEn: "Full 14-issue digital & audio library"
                    }
                  ]
                ).map((plan) => {
                  const active = patronTier === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => {
                        setPatronTier(plan.id);
                        setPatronJoined(false);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between overflow-hidden border p-3.5 text-left transition-colors"
                      style={{
                        borderRadius: `${p.cardRadiusPx}px`,
                        borderColor: active ? palette.accent : palette.border,
                        backgroundColor: palette.surface
                      }}
                    >
                      <div>
                        <div className="text-xs font-semibold">
                          {isZh ? plan.titleZh : plan.titleEn}
                        </div>
                        <div className="mt-0.5 text-[11px]" style={{ color: palette.muted }}>
                          {isZh ? plan.metaZh : plan.metaEn}
                        </div>
                      </div>
                      <span
                        className="text-base font-normal whitespace-nowrap"
                        style={{
                          fontFamily: p.fontDisplayCss,
                          color: active ? p.accentText : palette.ink
                        }}
                      >
                        {isZh ? plan.priceZh : plan.priceEn}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setPatronJoined(true)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium transition-opacity hover:opacity-90"
                style={primaryActionStyle}
              >
                {patronJoined && <Check className="h-3.5 w-3.5" />}
                <span>
                  {patronJoined
                    ? isZh
                      ? "已登记秋季首印寄送 · 编号 FF-1408"
                      : "Enrolled for Vol. XIV · Folio #FF-1408"
                    : isZh
                      ? "成为年度读者会员"
                      : "Become an Annual Patron"}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* QUIET LITERARY COLOPHON FOOTER */}
        <footer
          className="mt-12 border-t pt-6 pb-2 text-xs"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          <div className="flex flex-col justify-between gap-4 @2xl:flex-row @2xl:items-center">
            <div>
              <span
                className="text-sm font-normal"
                style={{ fontFamily: p.fontDisplayCss, color: palette.ink }}
              >
                Folio &amp; Field Press
              </span>
              <span className="mx-2">·</span>
              <span>
                {isZh
                  ? "纸间田野出版室 · 大豆油墨印制于无酸纯棉道林纸"
                  : "Printed with vegetable inks on unbleached cotton rag paper"}
              </span>
            </div>
            <div className="font-mono text-[11px]">
              ISSN 2754-8190 · letters@folioandfield.press
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
