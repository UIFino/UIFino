"use client";

import { useState, type CSSProperties } from "react";
import { BookMarked, Check, Compass, Feather, Library, Sparkles } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import { BINDING_TIERS, FOLIO_VOLUMES, type FolioVolume } from "./data";

export function ClassicFolioShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [activeVolId, setActiveVolId] = useState<FolioVolume["id"]>("sidereus");
  const [bindingId, setBindingId] = useState<(typeof BINDING_TIERS)[number]["id"]>("slipcase");
  const [crateIds, setCrateIds] = useState<readonly FolioVolume["id"][]>(["sidereus", "horologium"]);
  const [showMarginalia, setShowMarginalia] = useState<boolean>(true);
  const [wideMeasure, setWideMeasure] = useState<boolean>(false);

  const activeVol = FOLIO_VOLUMES.find((v) => v.id === activeVolId) ?? FOLIO_VOLUMES[0]!;
  const activeBinding = BINDING_TIERS.find((b) => b.id === bindingId) ?? BINDING_TIERS[1]!;

  const toggleCrate = (id: FolioVolume["id"]) => {
    setCrateIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const unitCny = activeVol.priceCny + activeBinding.deltaCny;
  const unitUsd = activeVol.priceUsd + activeBinding.deltaUsd;

  const crateTotalCny = crateIds.reduce((sum, id) => {
    const v = FOLIO_VOLUMES.find((item) => item.id === id);
    return sum + (v ? v.priceCny + activeBinding.deltaCny : 0);
  }, 0);
  const crateTotalUsd = crateIds.reduce((sum, id) => {
    const v = FOLIO_VOLUMES.find((item) => item.id === id);
    return sum + (v ? v.priceUsd + activeBinding.deltaUsd : 0);
  }, 0);

  const giltRuleColor = isDark ? "rgba(224, 186, 106, 0.42)" : "rgba(138, 94, 29, 0.36)";

  const folioCardStyle: CSSProperties = {
    backgroundColor: palette.surface,
    border: `1px solid ${palette.border}`,
    borderRadius: `${p.cardRadiusPx}px`,
    boxShadow: p.cardShadow
  };

  const primaryCtaStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    border: `1px solid ${p.actionBg}`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.buttonShadow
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
      <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col gap-8 px-4 py-5 @3xl:gap-10 @3xl:px-8 @3xl:py-8">
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-4"
          style={{ borderColor: palette.border }}
        >
          <div className="flex items-center gap-6">
            <div className="flex items-baseline gap-2.5">
              <span
                className="text-[19px] font-semibold tracking-[0.06em]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                ALDINE FOLIO
              </span>
              <span className="hidden text-[12px] @sm:inline" style={{ color: palette.muted }}>
                {isZh ? "阿尔丁科学原典书局" : "Natural Philosophy Editions"}
              </span>
            </div>

            <nav
              className="hidden items-center gap-6 text-[13px] @3xl:flex"
              style={{ color: palette.muted }}
            >
              <span style={{ color: palette.ink, fontWeight: 600 }}>
                {isZh ? "书目" : "Catalogue"}
              </span>
              <span>{isZh ? "丛书" : "Series"}</span>
              <span>{isZh ? "印艺" : "Bindery"}</span>
              <span>{isZh ? "订阅" : "Patronage"}</span>
            </nav>
          </div>

          <div
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 text-[12.5px]"
            style={{
              backgroundColor: palette.elevated,
              border: `1px solid ${palette.border}`,
              borderRadius: `${p.ctrlRadiusPx}px`
            }}
          >
            <BookMarked className="h-3.5 w-3.5" style={{ color: p.accentText }} />
            <span className="tabular-nums" style={{ fontFamily: "var(--font-serif)" }}>
              {isZh
                ? `藏书匣 (${crateIds.length} 册) · ¥${crateTotalCny.toLocaleString()}`
                : `Folio Crate (${crateIds.length}) · $${crateTotalUsd}`}
            </span>
          </div>
        </header>

        <section
          className="overflow-hidden"
          style={{
            ...folioCardStyle,
            borderTop: `2px solid ${palette.accent}`
          }}
        >
          <div className="grid grid-cols-1 @3xl:grid-cols-[1.08fr_0.92fr]">
            <div className="flex flex-col justify-between gap-6 p-5 @3xl:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-medium"
                    style={{
                      backgroundColor: p.signalBg,
                      color: p.signalFg,
                      borderRadius: `${p.badgeRadiusPx}px`
                    }}
                  >
                    <Sparkles className="h-3 w-3" />
                    {isZh ? "冬季重印典藏辑" : "Winter Archival Printing"}
                  </span>
                  <span
                    className="text-[12.5px] italic"
                    style={{ fontFamily: "var(--font-serif)", color: palette.muted }}
                  >
                    {isZh ? "纯棉无酸纸锁线印制 · 威尼斯与海牙善本底本" : "Smyth-sewn on mould-made cotton rag"}
                  </span>
                </div>

                <h1
                  className="text-[27px] leading-[1.2] font-medium tracking-[-0.02em] text-balance @3xl:text-[38px]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {isZh
                    ? "重印跨越世纪的科学原典，留给书案前平摊慢读的时光。"
                    : "Foundational treatises of natural philosophy, newly bound in linen and gilt."}
                </h1>

                <div className="flex items-center gap-3">
                  <span className="h-px w-10 shrink-0" style={{ backgroundColor: giltRuleColor }} />
                  <p className="text-[14px] leading-[1.68]" style={{ color: palette.muted }}>
                    {isZh
                      ? "每一卷均依据十七世纪初印善本逐页校勘重排，保留铜版蚀刻星图与几何折页，摒弃一切浮躁装饰。"
                      : "Newly typeset from seventeenth-century first printings with restored copperplate figures, generous margins, and three-edge matte gold leaf."}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 border-t pt-5" style={{ borderColor: palette.border }}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[12.5px] italic"
                    style={{ fontFamily: "var(--font-serif)", color: palette.muted }}
                  >
                    {isZh ? "选择装帧规制" : "Select Binding Specification"}
                  </span>
                  <span className="text-[12px]" style={{ color: p.accentText }}>
                    {isZh ? activeBinding.spec.zh : activeBinding.spec.en}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 @2xl:grid-cols-3">
                  {BINDING_TIERS.map((tier) => {
                    const selected = tier.id === bindingId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setBindingId(tier.id)}
                        className="flex cursor-pointer flex-col items-start gap-0.5 px-3 py-2.5 text-left transition-colors"
                        style={{
                          backgroundColor: selected ? p.accentSoft : palette.elevated,
                          border: `1px solid ${selected ? palette.accent : palette.border}`,
                          borderRadius: `${p.ctrlRadiusPx}px`
                        }}
                      >
                        <span
                          className="text-[13px] font-medium"
                          style={{ fontFamily: "var(--font-serif)", color: palette.ink }}
                        >
                          {isZh ? tier.label.zh : tier.label.en}
                        </span>
                        <span className="font-mono text-[11px]" style={{ color: palette.muted }}>
                          {tier.deltaCny === 0
                            ? isZh
                              ? "基准规制"
                              : "Standard"
                            : isZh
                              ? `+¥${tier.deltaCny}`
                              : `+$${tier.deltaUsd}`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className="text-[24px] font-semibold tabular-nums"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {isZh ? `¥${unitCny}` : `$${unitUsd}`}
                    </span>
                    <span className="text-[12px]" style={{ color: palette.muted }}>
                      {isZh ? `当前卷：${activeVol.latinTitle}` : `Selected: ${activeVol.latinTitle}`}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleCrate(activeVol.id)}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 px-4 text-[13.5px] font-medium transition-opacity hover:opacity-90"
                      style={{
                        ...primaryCtaStyle,
                        fontFamily: "var(--font-serif)"
                      }}
                    >
                      {crateIds.includes(activeVol.id) ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>{isZh ? "已收入藏书匣" : "Reserved in Crate"}</span>
                        </>
                      ) : (
                        <span>{isZh ? "收入藏书匣" : "Add to Folio Crate"}</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="relative flex flex-col justify-between overflow-hidden border-t p-5 @3xl:border-t-0 @3xl:border-l @3xl:p-7"
              style={{
                borderColor: palette.border,
                backgroundColor: isDark ? "#181511" : "#F5EFE3"
              }}
            >
              <div className="flex items-center justify-between text-[12px]" style={{ color: palette.muted }}>
                <span className="italic" style={{ fontFamily: "var(--font-serif)" }}>
                  {isZh ? "比利时亚麻布面与三面金口实拍" : "Belgian Bookcloth & 22k Gilt Fore-Edge"}
                </span>
                <span className="font-mono text-[11px]">EX LIBRIS · MMXXVI</span>
              </div>

              <div
                className="relative my-4 overflow-hidden"
                style={{
                  borderRadius: `${Math.max(0, p.cardRadiusPx - 2)}px`,
                  backgroundColor: isDark ? "#181511" : "#F5EFE3"
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    isDark
                      ? "/styles/classic-folio/hero-gilt-volumes-dark.png"
                      : "/styles/classic-folio/hero-gilt-volumes.png"
                  }
                  alt={isZh ? "精装科学典籍三卷本" : "Three clothbound gilt-edged scientific folios"}
                  className="block aspect-[16/9] w-full object-cover"
                />
              </div>

              <div
                className="grid grid-cols-3 gap-3 border-t pt-3.5 text-[12px]"
                style={{ borderColor: giltRuleColor }}
              >
                <div>
                  <div style={{ color: palette.muted }}>{isZh ? "内文纸张" : "Paper Stock"}</div>
                  <div className="mt-0.5 font-medium" style={{ fontFamily: "var(--font-serif)" }}>
                    {isZh ? "120g 纯棉道林" : "120gsm Cotton Rag"}
                  </div>
                </div>
                <div>
                  <div style={{ color: palette.muted }}>{isZh ? "切口工艺" : "Edge Finish"}</div>
                  <div className="mt-0.5 font-medium" style={{ fontFamily: "var(--font-serif)" }}>
                    {isZh ? "22K 哑光烫金" : "22k Matte Gilt"}
                  </div>
                </div>
                <div>
                  <div style={{ color: palette.muted }}>{isZh ? "书脊开合" : "Spine Lay"}</div>
                  <div className="mt-0.5 font-medium" style={{ fontFamily: "var(--font-serif)" }}>
                    {isZh ? "锁线平摊 180°" : "Smyth-Sewn 180°"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2
                className="text-[22px] font-medium tracking-[-0.015em]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {isZh ? "本季重印典籍三卷" : "Current Three-Volume Facsimile Series"}
              </h2>
              <p className="text-[13px]" style={{ color: palette.muted }}>
                {isZh
                  ? "点击任一书卷切换下方对开内页试读与校勘边注"
                  : "Select any volume below to inspect its open folio spread and translator marginalia"}
              </p>
            </div>
            <span
              className="text-[12.5px] italic"
              style={{ fontFamily: "var(--font-serif)", color: p.accentText }}
            >
              {isZh ? "全套三卷合订立减 ¥120" : "Complete three-volume trilogy saves $20"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 @3xl:grid-cols-3">
            {FOLIO_VOLUMES.map((vol) => {
              const active = vol.id === activeVolId;
              const inCrate = crateIds.includes(vol.id);
              return (
                <div
                  key={vol.id}
                  onClick={() => setActiveVolId(vol.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveVolId(vol.id);
                    }
                  }}
                  className="flex cursor-pointer flex-col justify-between gap-4 overflow-hidden p-5 transition-colors"
                  style={{
                    ...folioCardStyle,
                    borderColor: active ? palette.accent : palette.border,
                    backgroundColor: active ? palette.surface : palette.canvas
                  }}
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-2 px-2.5 py-1 font-mono text-[10.5px] tracking-wider text-white"
                        style={{
                          backgroundColor: vol.clothTone,
                          borderRadius: `${Math.max(2, p.badgeRadiusPx)}px`
                        }}
                      >
                        <span className="h-2 w-2 rounded-full bg-[#E0BA6A]" />
                        {vol.spineLabel}
                      </span>
                      <span className="font-mono text-[11.5px]" style={{ color: palette.muted }}>
                        {vol.year}
                      </span>
                    </div>

                    <div>
                      <div
                        className="text-[19px] leading-[1.28] font-medium"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {isZh ? vol.title.zh : vol.title.en}
                      </div>
                      <div
                        className="mt-1 text-[13px] italic"
                        style={{ fontFamily: "var(--font-serif)", color: p.accentText }}
                      >
                        {isZh ? vol.author.zh : vol.author.en}
                      </div>
                    </div>

                    <p className="text-[13px] leading-[1.6]" style={{ color: palette.muted }}>
                      {isZh ? vol.synopsis.zh : vol.synopsis.en}
                    </p>
                  </div>

                  <div
                    className="flex items-center justify-between border-t pt-3 text-[12.5px]"
                    style={{ borderColor: palette.border }}
                  >
                    <span style={{ color: palette.muted }}>{isZh ? vol.pages.zh : vol.pages.en}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCrate(vol.id);
                      }}
                      className="cursor-pointer px-2.5 py-1 text-[12px] font-medium"
                      style={{
                        backgroundColor: inCrate ? p.accentSoft : palette.elevated,
                        color: inCrate ? p.accentText : palette.ink,
                        border: `1px solid ${inCrate ? palette.accent : palette.border}`,
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        fontFamily: "var(--font-serif)"
                      }}
                    >
                      {inCrate
                        ? isZh
                          ? "已在匣中"
                          : "In Crate"
                        : isZh
                          ? `+ ¥${vol.priceCny}`
                          : `+ $${vol.priceUsd}`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="overflow-hidden" style={folioCardStyle}>
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 @3xl:px-7"
            style={{ borderColor: palette.border, backgroundColor: palette.elevated }}
          >
            <div className="flex items-center gap-2.5">
              <Feather className="h-4 w-4" style={{ color: p.accentText }} />
              <span
                className="text-[14px] font-medium"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {isZh
                  ? `内页对开试读 ·《${activeVol.latinTitle}》`
                  : `Open Folio Spread · ${activeVol.latinTitle}`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setWideMeasure((v) => !v)}
                className="cursor-pointer px-2.5 py-1 text-[12px]"
                style={{
                  backgroundColor: palette.surface,
                  color: palette.ink,
                  border: `1px solid ${palette.border}`,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                {wideMeasure
                  ? isZh
                    ? "行宽：画册宽栏"
                    : "Measure: Wide Folio"
                  : isZh
                    ? "行宽：典籍 62 字"
                    : "Measure: Classic 62ch"}
              </button>
              <button
                type="button"
                onClick={() => setShowMarginalia((v) => !v)}
                className="cursor-pointer px-2.5 py-1 text-[12px]"
                style={{
                  backgroundColor: showMarginalia ? p.accentSoft : palette.surface,
                  color: showMarginalia ? p.accentText : palette.muted,
                  border: `1px solid ${showMarginalia ? palette.accent : palette.border}`,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                {showMarginalia
                  ? isZh
                    ? "校勘边注：开启"
                    : "Marginalia: Visible"
                  : isZh
                    ? "校勘边注：收起"
                    : "Marginalia: Hidden"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 @3xl:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col justify-between gap-6 p-6 @3xl:p-8">
              <div className={wideMeasure ? "max-w-none" : "max-w-[58ch]"}>
                <div
                  className="mb-3 text-[12px] tracking-[0.14em] uppercase"
                  style={{ color: p.accentText, fontFamily: "var(--font-serif)" }}
                >
                  {activeVol.latinTitle} · {activeVol.year}
                </div>

                <p
                  className="text-[16.5px] leading-[1.88]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  <span
                    className="float-left mr-3 pt-1 text-[44px] leading-[0.88] font-semibold"
                    style={{ color: p.accentText, fontFamily: "var(--font-serif)" }}
                  >
                    {isZh ? activeVol.dropCap : activeVol.excerpt.en.slice(0, 1)}
                  </span>
                  {isZh ? activeVol.excerpt.zh.slice(1) : activeVol.excerpt.en.slice(1)}
                </p>
              </div>

              {showMarginalia ? (
                <div
                  className="grid grid-cols-1 gap-3 border-t pt-4 @2xl:grid-cols-2"
                  style={{ borderColor: giltRuleColor }}
                >
                  {activeVol.marginalia.map((m) => (
                    <div key={m.marker} className="flex gap-2 text-[12.5px] leading-[1.55]">
                      <span
                        className="font-semibold"
                        style={{ color: p.accentText, fontFamily: "var(--font-serif)" }}
                      >
                        {m.marker}
                      </span>
                      <span style={{ color: palette.muted }}>
                        {isZh ? m.note.zh : m.note.en}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div
              className="flex flex-col justify-between gap-4 border-t p-6 @3xl:border-t-0 @3xl:border-l @3xl:p-7"
              style={{
                borderColor: palette.border,
                backgroundColor: isDark ? "#191612" : "#EFE9DC"
              }}
            >
              <div
                className="overflow-hidden"
                style={{ borderRadius: `${Math.max(0, p.cardRadiusPx - 2)}px` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/classic-folio/plate-brass-astrolabe.png"
                  alt={isZh ? "黄铜浑天仪与纯棉毛边书页" : "Brass armillary sphere beside cotton rag folio"}
                  className="block aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="flex items-start gap-2.5 text-[12.5px]" style={{ color: palette.muted }}>
                <Compass className="mt-0.5 h-4 w-4 shrink-0" style={{ color: p.accentText }} />
                <p className="italic" style={{ fontFamily: "var(--font-serif)" }}>
                  {isZh
                    ? "图版取自佛罗伦萨科学史馆藏黄铜浑天仪与纯棉手工毛边纸样张。"
                    : "Plate study featuring brass armillary rings beside deckle-edged cotton signatures."}
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer
          className="flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-[12.5px]"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          <div className="flex items-center gap-2">
            <Library className="h-4 w-4" style={{ color: p.accentText }} />
            <span style={{ fontFamily: "var(--font-serif)" }}>
              {isZh
                ? "阿尔丁典籍社 · 为大学善本馆与私人书房提供长期馆藏配书"
                : "Aldine Folio Press · Standing library orders for rare-book rooms & private studies"}
            </span>
          </div>
          <span className="italic" style={{ fontFamily: "var(--font-serif)" }}>
            {isZh ? "威尼斯 · 海牙 · 巴塞尔联合印制" : "Printed in Venice, The Hague & Basel"}
          </span>
        </footer>
      </div>
    </div>
  );
}
