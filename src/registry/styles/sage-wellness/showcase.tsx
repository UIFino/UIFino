"use client";

import { useState, type CSSProperties } from "react";
import { Check, Clock, Droplets, Heart, Leaf, Sparkles } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import { HERBAL_BLENDS, STEEP_RITUALS, type HerbalBlend } from "./data";

export function SageWellnessShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [blendId, setBlendId] = useState<HerbalBlend["id"]>("morning");
  const [ritualId, setRitualId] = useState<(typeof STEEP_RITUALS)[number]["id"]>("second");
  const [boxSize, setBoxSize] = useState<2 | 4>(2);
  const [savedPantry, setSavedPantry] = useState<boolean>(false);

  const activeBlend = HERBAL_BLENDS.find((b) => b.id === blendId) ?? HERBAL_BLENDS[0]!;
  const activeRitual = STEEP_RITUALS.find((r) => r.id === ritualId) ?? STEEP_RITUALS[1]!;

  const boxPriceCny = boxSize === 2 ? activeBlend.priceCny * 2 - 26 : activeBlend.priceCny * 4 - 72;
  const boxPriceUsd = boxSize === 2 ? activeBlend.priceUsd * 2 - 4 : activeBlend.priceUsd * 4 - 12;

  const linenCardStyle: CSSProperties = {
    backgroundColor: palette.surface,
    border: `1px solid ${palette.border}`,
    borderRadius: `${p.cardRadiusPx}px`,
    boxShadow: p.cardShadow
  };

  return (
    <div
      className="flex min-h-full w-full shrink-0 flex-1 flex-col"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col gap-7 px-4 py-5 @3xl:gap-9 @3xl:px-8 @3xl:py-8">
        <header
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
          style={linenCardStyle}
        >
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full"
                style={{
                  backgroundColor: p.accentSoft,
                  color: p.accentText
                }}
              >
                <Leaf className="h-4 w-4" />
              </span>
              <span className="text-[16px] font-semibold tracking-[-0.01em]">
                VERDANT STEEP
              </span>
              <span className="hidden text-[12px] @sm:inline" style={{ color: palette.muted }}>
                {isZh ? "青野草木茶研所" : "Botanical Tea Atelier"}
              </span>
            </div>

            <nav
              className="hidden items-center gap-6 text-[13px] @3xl:flex"
              style={{ color: palette.muted }}
            >
              <span style={{ color: palette.ink, fontWeight: 600 }}>
                {isZh ? "节气配方" : "Blends"}
              </span>
              <span>{isZh ? "手工茶器" : "Teaware"}</span>
              <span>{isZh ? "慢泡手记" : "Journal"}</span>
              <span>{isZh ? "月度订阅" : "Subscription"}</span>
            </nav>
          </div>

          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 text-[12px] font-medium"
            style={{
              backgroundColor: p.accentSoft,
              color: p.accentText,
              borderRadius: "999px"
            }}
          >
            <Droplets className="h-3.5 w-3.5" />
            {isZh ? `今日宜饮 · ${activeBlend.waterTemp} 慢泡` : `Today's Steep · ${activeBlend.waterTemp}`}
          </span>
        </header>

        <section className="overflow-hidden" style={linenCardStyle}>
          <div className="grid grid-cols-1 @3xl:grid-cols-[1.04fr_0.96fr]">
            <div className="flex flex-col justify-between gap-6 p-6 @3xl:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-[11.5px] font-medium"
                    style={{
                      backgroundColor: p.signalBg,
                      color: p.signalFg,
                      borderRadius: "999px"
                    }}
                  >
                    <Sparkles className="h-3 w-3" />
                    {isZh ? activeBlend.moodTag.zh : activeBlend.moodTag.en}
                  </span>
                  <span className="text-[12.5px]" style={{ color: palette.muted }}>
                    {isZh ? activeBlend.ratioNote.zh : activeBlend.ratioNote.en}
                  </span>
                </div>

                <h1
                  className="text-[27px] leading-[1.22] font-semibold tracking-[-0.02em] text-balance @3xl:text-[36px]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {isZh
                    ? "顺应一日光影起落，用整叶草木慢泡一杯无焦虑呼吸时刻。"
                    : "Whole-leaf botanical infusions tuned to the unhurried rhythm of your day."}
                </h1>

                <p className="text-[14px] leading-[1.72]" style={{ color: palette.muted }}>
                  {isZh
                    ? "坚持整朵采摘有机洋甘菊、银叶鼠尾草与三年慢焙茶茎，不碾碎茶末、不添香精，让每一次注水都回归自然清甜。"
                    : "Crafted from whole organic sage leaves, uncrushed chamomile blossoms, and roasted stems—zero dust, zero synthetic aroma."}
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t pt-5" style={{ borderColor: palette.border }}>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span style={{ color: palette.muted }}>
                    {isZh ? "选择茶寮订阅木匣规格" : "Choose Seasonal Pantry Tin Set"}
                  </span>
                  <span className="font-medium" style={{ color: p.accentText }}>
                    {isZh ? "附手工粗陶试饮杯" : "Includes stoneware tasting cup"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {([
                    { count: 2 as const, zh: "双罐早晚节气组", en: "2-Tin Morning & Night" },
                    { count: 4 as const, zh: "四罐全季分享木匣", en: "4-Tin Seasonal Wood Box" }
                  ]).map((opt) => {
                    const active = boxSize === opt.count;
                    return (
                      <button
                        key={opt.count}
                        type="button"
                        onClick={() => setBoxSize(opt.count)}
                        className="cursor-pointer px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors"
                        style={{
                          backgroundColor: active ? p.accentSoft : palette.elevated,
                          border: `1px solid ${active ? palette.accent : palette.border}`,
                          borderRadius: `${p.ctrlRadiusPx}px`
                        }}
                      >
                        {isZh ? opt.zh : opt.en}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[24px] font-semibold tabular-nums">
                      {isZh ? `¥${boxPriceCny}` : `$${boxPriceUsd}`}
                    </span>
                    <span className="text-[12px]" style={{ color: palette.muted }}>
                      {isZh ? `共 ${boxSize * 18} 泡整叶茶罐` : `${boxSize * 18} whole-leaf steeps`}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSavedPantry((v) => !v)}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 px-5 text-[13.5px] font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: p.actionBg,
                      color: p.actionFg,
                      borderRadius: "999px"
                    }}
                  >
                    {savedPantry ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>{isZh ? "已加入茶席清单" : "Added to Tea Pantry"}</span>
                      </>
                    ) : (
                      <>
                        <Heart className="h-3.5 w-3.5" />
                        <span>{isZh ? "定制本季草木茶匣" : "Build My Steep Box"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div
              className="flex flex-col justify-between gap-4 overflow-hidden border-t p-6 @3xl:border-t-0 @3xl:border-l @3xl:p-7"
              style={{
                borderColor: palette.border,
                backgroundColor: isDark ? "#161D18" : "#F0EFE8"
              }}
            >
              <div className="flex items-center justify-between text-[12px]" style={{ color: palette.muted }}>
                <span>{activeBlend.botanicalLatin}</span>
                <span>{isZh ? activeBlend.steepTime.zh : activeBlend.steepTime.en}</span>
              </div>

              <div
                className="overflow-hidden"
                style={{ borderRadius: `${Math.max(4, p.cardRadiusPx - 2)}px` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    isDark
                      ? "/styles/sage-wellness/hero-sage-steep-dark.png"
                      : "/styles/sage-wellness/hero-sage-steep.png"
                  }
                  alt={isZh ? "鼠尾草绿粗陶茶壶与洋甘菊茶汤" : "Sage stoneware teapot beside golden herbal carafe"}
                  className="block aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {activeBlend.ingredients.map((ing) => (
                  <div
                    key={ing.share}
                    className="px-3 py-2 text-[12px]"
                    style={{
                      backgroundColor: palette.surface,
                      border: `1px solid ${palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    <div className="font-mono text-[13px] font-semibold" style={{ color: p.accentText }}>
                      {ing.share}
                    </div>
                    <div className="mt-0.5 truncate" style={{ color: palette.muted }}>
                      {isZh ? ing.herb.zh : ing.herb.en}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2
                className="text-[21px] font-semibold tracking-[-0.015em]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {isZh ? "一日三时 · 草木拼配处方" : "Three Circadian Botanical Infusions"}
              </h2>
              <p className="text-[13px]" style={{ color: palette.muted }}>
                {isZh
                  ? "点击切换早、午、晚三款草本配比与风味手记"
                  : "Select any circadian blend to inspect its herbal proportions and tasting profile"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 @3xl:grid-cols-3">
            {HERBAL_BLENDS.map((b) => {
              const selected = b.id === blendId;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBlendId(b.id)}
                  className="flex cursor-pointer flex-col justify-between gap-4 overflow-hidden p-5 text-left transition-colors"
                  style={{
                    ...linenCardStyle,
                    borderColor: selected ? palette.accent : palette.border,
                    backgroundColor: selected ? palette.surface : palette.canvas
                  }}
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span
                        className="px-2.5 py-0.5 font-medium"
                        style={{
                          backgroundColor: selected ? p.signalBg : palette.elevated,
                          color: selected ? p.signalFg : palette.muted,
                          borderRadius: "999px"
                        }}
                      >
                        {isZh ? b.moodTag.zh : b.moodTag.en}
                      </span>
                      <span className="font-mono tabular-nums" style={{ color: palette.muted }}>
                        {b.waterTemp}
                      </span>
                    </div>

                    <div
                      className="text-[17px] leading-[1.32] font-semibold"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {isZh ? b.name.zh : b.name.en}
                    </div>

                    <p className="text-[13px] leading-[1.62]" style={{ color: palette.muted }}>
                      {isZh ? b.tastingNotes.zh : b.tastingNotes.en}
                    </p>
                  </div>

                  <div
                    className="flex items-center justify-between border-t pt-3 text-[12.5px]"
                    style={{ borderColor: palette.border }}
                  >
                    <span style={{ color: palette.muted }}>
                      {isZh ? b.steepTime.zh : b.steepTime.en}
                    </span>
                    <span className="font-semibold tabular-nums" style={{ color: p.accentText }}>
                      {isZh ? `¥${b.priceCny} / 罐` : `$${b.priceUsd} / tin`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 @3xl:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-between gap-5 overflow-hidden p-6" style={linenCardStyle}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" style={{ color: p.accentText }} />
                <h3
                  className="text-[18px] font-semibold"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {isZh ? "慢泡注水节律指南" : "Mindful Steep Cadence"}
                </h3>
              </div>
              <span className="font-mono text-[12px] tabular-nums" style={{ color: p.accentText }}>
                {activeRitual.seconds}s
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {STEEP_RITUALS.map((r) => {
                const active = r.id === ritualId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRitualId(r.id)}
                    className="flex cursor-pointer flex-col gap-1 p-3.5 text-left transition-colors"
                    style={{
                      backgroundColor: active ? p.accentSoft : palette.elevated,
                      border: `1px solid ${active ? palette.accent : palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    <div className="flex items-center justify-between text-[13.5px] font-semibold">
                      <span>{isZh ? r.title.zh : r.title.en}</span>
                      <span className="font-mono text-[12px]" style={{ color: p.accentText }}>
                        {Math.round(r.seconds / 60)} min
                      </span>
                    </div>
                    <p className="text-[12.5px] leading-[1.55]" style={{ color: palette.muted }}>
                      {isZh ? r.note.zh : r.note.en}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 overflow-hidden p-6" style={linenCardStyle}>
            <div className="flex items-center justify-between">
              <span
                className="text-[17px] font-semibold"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {isZh ? "白蜡木茶盘与原叶标本" : "Ash-Wood Tasting Tray & Whole Flora"}
              </span>
              <span className="text-[12px]" style={{ color: palette.muted }}>
                {isZh ? "零碎末原朵采收" : "100% Whole Blossoms"}
              </span>
            </div>

            <div
              className="overflow-hidden"
              style={{ borderRadius: `${Math.max(4, p.cardRadiusPx - 2)}px` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/styles/sage-wellness/tray-chamomile-cups.png"
                alt={isZh ? "白蜡木茶盘上的洋甘菊与鼠尾草叶" : "Ash-wood tray with chamomile blossoms and sage"}
                className="block aspect-[4/3] w-full object-cover"
              />
            </div>

            <p className="text-[12.5px] leading-[1.6]" style={{ color: palette.muted }}>
              {isZh
                ? "每一批草本均附产地土壤检测与当季采摘批次卡，装入可循环遮光马口铁罐锁鲜。"
                : "Every harvest ships in recyclable UV-shielded apothecary tins with single-origin soil and harvest lot cards."}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
