"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Plus, ShoppingBag, Sparkles, Volume2 } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import { KLAXON_PRODUCTS, SWITCH_FEELS } from "./data";

const SHORTCUT_KEYS = [
  { id: "cut", zh: "剪切", en: "CUT", combo: "⌘ + X", fill: "#FF6B1A" },
  { id: "undo", zh: "撤回", en: "UNDO", combo: "⌘ + Z", fill: "#FFD600" },
  { id: "mute", zh: "闭麦", en: "MUTE", combo: "⌘ + M", fill: "#FFFFFF" },
  { id: "snap", zh: "快照", en: "SNAP", combo: "⌘ + S", fill: "#BAE6FD" }
] as const;

export function NeoBrutalismShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";
  const hardColor = isDark ? palette.accent : "#111111";
  const borderW = Math.max(2, p.borderWidthPx);

  const [switchFeel, setSwitchFeel] = useState<"tactile" | "clicky" | "silent">("tactile");
  const [bagIds, setBagIds] = useState<readonly string[]>(["hero-deck"]);
  const [bagOpen, setBagOpen] = useState<boolean>(false);
  const [pressedPadKey, setPressedPadKey] = useState<string>("cut");
  const bundleSectionRef = useRef<HTMLElement | null>(null);
  const [bundleSet, setBundleSet] = useState<Record<string, boolean>>({
    "hero-deck": true,
    "dial-dock": true,
    "clear-ears": false
  });

  const activeSwitch =
    SWITCH_FEELS.find((s) => s.id === switchFeel) ?? SWITCH_FEELS[0]!;
  const activePadKey =
    SHORTCUT_KEYS.find((k) => k.id === pressedPadKey) ?? SHORTCUT_KEYS[0]!;

  const toggleBagItem = (id: string) => {
    setBagIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleBundleItem = (id: string) => {
    setBundleSet((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const priceLookup: Record<string, { cny: number; usd: number }> = {
    "hero-deck": { cny: 1699, usd: 239 },
    "dial-dock": { cny: 649, usd: 89 },
    "clear-ears": { cny: 899, usd: 129 },
    "snap-pad": { cny: 329, usd: 45 }
  };

  const bagTotalCny = bagIds.reduce((sum, id) => sum + (priceLookup[id]?.cny ?? 0), 0);
  const bagTotalUsd = bagIds.reduce((sum, id) => sum + (priceLookup[id]?.usd ?? 0), 0);

  const selectedBundleIds = Object.entries(bundleSet)
    .filter(([, on]) => on)
    .map(([id]) => id);
  const rawBundleCny = selectedBundleIds.reduce(
    (sum, id) => sum + (priceLookup[id]?.cny ?? 0),
    0
  );
  const rawBundleUsd = selectedBundleIds.reduce(
    (sum, id) => sum + (priceLookup[id]?.usd ?? 0),
    0
  );
  const hasBundleDiscount = selectedBundleIds.length >= 2;
  const finalBundleCny = hasBundleDiscount ? rawBundleCny - 280 : rawBundleCny;
  const finalBundleUsd = hasBundleDiscount ? rawBundleUsd - 38 : rawBundleUsd;

  const cardFrameStyle: CSSProperties = {
    backgroundColor: palette.surface,
    border: `${borderW}px solid ${palette.border}`,
    borderRadius: `${p.cardRadiusPx}px`,
    boxShadow: p.cardShadow
  };

  const primaryActionStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    border: `${borderW}px solid ${palette.border}`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.buttonShadow
  };

  const yellowStickerStyle: CSSProperties = {
    backgroundColor: "#FFD600",
    color: "#111111",
    border: `2px solid #111111`,
    borderRadius: `${p.badgeRadiusPx}px`,
    boxShadow: "3px 3px 0px #111111"
  };

  return (
    <div
      className="flex min-h-full w-full shrink-0 flex-1 flex-col"
      style={{ backgroundColor: palette.canvas, color: palette.ink }}
    >
      {/* Subtle Halftone Dot Texture Layer */}
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col gap-7 px-4 py-5 @3xl:gap-9 @3xl:px-8 @3xl:py-7">
        {/* Top Storefront Navigation Bar */}
        <header
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 @3xl:px-6"
          style={cardFrameStyle}
        >
          <div className="flex items-center gap-4 @2xl:gap-7">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-8 items-center px-2.5 font-mono text-[13px] font-black tracking-[0.08em]"
                style={{
                  backgroundColor: palette.ink,
                  color: palette.canvas,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                KLAXON!
              </span>
              <span className="hidden text-[12.5px] font-bold @sm:inline">
                {isZh ? "克拉克森造物局" : "Tactile Desk Gear"}
              </span>
            </div>

            <nav className="hidden items-center gap-5 text-[13px] font-bold @3xl:flex">
              <span>{isZh ? "商店" : "Shop"}</span>
              <span>{isZh ? "配件" : "Accessories"}</span>
              <span>{isZh ? "固件下载" : "Downloads"}</span>
              <span>{isZh ? "售后支持" : "Support"}</span>
            </nav>
          </div>

          {/* Live Shopping Bag Pill */}
          <button
            type="button"
            onClick={() => setBagOpen((v) => !v)}
            className="inline-flex h-9 cursor-pointer items-center gap-2 px-3.5 text-[12.5px] font-extrabold transition-transform hover:translate-x-[1.5px] hover:translate-y-[1.5px]"
            style={{
              backgroundColor: "#FFD600",
              color: "#111111",
              border: `2px solid ${isDark ? palette.border : "#111111"}`,
              borderRadius: `${p.ctrlRadiusPx}px`,
              boxShadow: `3px 3px 0px ${hardColor}`
            }}
          >
            <ShoppingBag className="h-4 w-4 stroke-[2.4]" />
            <span className="font-mono tabular-nums">
              {isZh
                ? `购物袋 (${bagIds.length}) · ¥${bagTotalCny.toLocaleString()}`
                : `Bag (${bagIds.length}) · $${bagTotalUsd}`}
            </span>
          </button>
        </header>

        {bagOpen ? (
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-[12.5px] font-bold"
            style={{
              backgroundColor: palette.elevated,
              border: `${borderW}px solid ${palette.border}`,
              borderRadius: `${p.cardRadiusPx}px`,
              boxShadow: p.cardShadow
            }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-extrabold">
                {isZh ? "当前袋内清单：" : "Items in Bag:"}
              </span>
              {bagIds.length === 0 ? (
                <span style={{ color: palette.muted }}>
                  {isZh ? "暂未选购单品" : "Your bag is empty"}
                </span>
              ) : (
                bagIds.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleBagItem(id)}
                    className="cursor-pointer px-2 py-0.5 font-mono text-[11px] font-black text-[#111111]"
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1.5px solid #111111",
                      borderRadius: `${p.badgeRadiusPx}px`
                    }}
                  >
                    {id.toUpperCase()} ×
                  </button>
                ))
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setBagOpen(false);
                bundleSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="cursor-pointer underline font-extrabold"
            >
              {isZh ? "前往桌搭拼单区凑满减 ↓" : "Jump to Bundle Builder ↓"}
            </button>
          </div>
        ) : null}

        {/* Poster-Collision Asymmetric Hero */}
        <section className="grid grid-cols-1 items-stretch gap-6 @3xl:grid-cols-[1.04fr_0.96fr] @3xl:gap-7">
          {/* Left Poster Card */}
          <div
            className="flex flex-col justify-between gap-6 p-6 @3xl:p-8 @4xl:p-9"
            style={cardFrameStyle}
          >
            <div className="grid gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex -rotate-1 items-center gap-1.5 px-2.5 py-1 text-[11.5px] font-extrabold"
                  style={yellowStickerStyle}
                >
                  <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>{isZh ? "第四批现货 · 顺丰今日发" : "BATCH 4 · SHIPS TODAY"}</span>
                </span>
                <span
                  className="px-2 py-0.5 font-mono text-[11px] font-bold"
                  style={{
                    backgroundColor: palette.elevated,
                    border: `1.5px solid ${palette.border}`,
                    borderRadius: `${p.badgeRadiusPx}px`
                  }}
                >
                  {isZh ? "全铝整块铣削机身" : "CNC Billet Aluminum"}
                </span>
              </div>

              <h1
                className="m-0 text-[26px] leading-[1.14] font-black @2xl:text-[30px] @4xl:text-[40px]"
                style={{
                  fontFamily: p.fontDisplayCss,
                  letterSpacing: isZh ? "-0.025em" : "-0.035em"
                }}
              >
                {isZh ? (
                  <>
                    <span className="block">把枯燥的日常敲击，</span>
                    <span className="block">变成上瘾的桌面把玩。</span>
                  </>
                ) : (
                  <>
                    <span className="block">Turn daily desk work</span>
                    <span className="block">into pure tactile play.</span>
                  </>
                )}
              </h1>

              <p
                className="m-0 max-w-[48ch] text-[14px] leading-[1.65] font-medium @3xl:text-[15px]"
                style={{ color: palette.muted }}
              >
                {isZh
                  ? "集成 32 颗热插拔机械键与双阻尼金属大旋钮，免装臃肿驱动，插上电脑就能直接剪片拉时间轴、调音色或盲打输入。"
                  : "Thirty-two hot-swap mechanical keys paired with dual weighted aluminum rotary encoders. Plug in and scrub timelines, tweak synths, or type loud."}
              </p>
            </div>

            {/* Interactive Mechanical Switch Feel Selector */}
            <div
              className="grid gap-2.5 p-3.5"
              style={{
                backgroundColor: palette.canvas,
                border: `2px solid ${palette.border}`,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              <div className="flex items-center justify-between gap-2 text-[12px] font-bold">
                <span>{isZh ? "出厂预装轴体手感：" : "Select Factory Switch Feel:"}</span>
                <span className="font-mono text-[11.5px]" style={{ color: palette.muted }}>
                  {isZh ? activeSwitch.noteZh : activeSwitch.noteEn}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {SWITCH_FEELS.map((sw) => {
                  const active = sw.id === switchFeel;
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setSwitchFeel(sw.id)}
                      className="flex cursor-pointer flex-col items-start gap-0.5 px-2.5 py-2 text-left transition-transform"
                      style={{
                        backgroundColor: active ? sw.swatch : palette.surface,
                        color: active ? "#111111" : palette.ink,
                        border: `2px solid ${active ? "#111111" : palette.border}`,
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        boxShadow: active ? "none" : `2px 2px 0px ${hardColor}`,
                        transform: active ? "translate(2px, 2px)" : "none"
                      }}
                    >
                      <span className="text-[12px] leading-tight font-extrabold">
                        {isZh ? sw.labelZh : sw.labelEn}
                      </span>
                      <span className="font-mono text-[10.5px] font-bold opacity-80">
                        {sw.force}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!bagIds.includes("hero-deck")) {
                    setBagIds((prev) => [...prev, "hero-deck"]);
                  }
                }}
                className="inline-flex h-12 cursor-pointer items-center gap-2 px-6 text-[14px] font-black transition-transform hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[3px] active:translate-y-[3px]"
                style={primaryActionStyle}
              >
                <span>
                  {bagIds.includes("hero-deck")
                    ? isZh
                      ? "已在购物袋 · DECK-01 (¥1,699)"
                      : "In Bag · DECK-01 ($239)"
                    : isZh
                      ? "立即收入囊中 · ¥1,699"
                      : "Add DECK-01 to Bag · $239"}
                </span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.6]" />
              </button>

              <span className="font-mono text-[12px] font-bold" style={{ color: palette.muted }}>
                {isZh ? "附赠橙白航插弹簧线" : "Includes coiled aviator cable"}
              </span>
            </div>
          </div>

          {/* Right Cyber-Yellow Poster Window */}
          <div
            className="relative flex min-h-[300px] flex-col justify-between overflow-hidden"
            style={{
              backgroundColor: "#FDD50A",
              border: `${borderW}px solid ${palette.border}`,
              borderRadius: `${p.cardRadiusPx}px`,
              boxShadow: `6px 6px 0px ${hardColor}`
            }}
          >
            {/* Top Floating Die-Cut Price & Model Tags */}
            <div className="relative z-20 flex items-start justify-between gap-2 p-4 @3xl:p-5">
              <span
                className="px-3 py-1 font-mono text-[11.5px] font-black text-[#111111]"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "2px solid #111111",
                  borderRadius: `${p.badgeRadiusPx}px`,
                  boxShadow: "3px 3px 0px #111111"
                }}
              >
                DECK-01 {isZh ? "口袋合成键盘" : "SYNTH KEYPAD"}
              </span>

              <span
                className="rotate-2 px-3 py-1 font-mono text-[14px] font-black text-[#FFFFFF]"
                style={{
                  backgroundColor: "#111111",
                  border: "2px solid #111111",
                  borderRadius: `${p.badgeRadiusPx}px`
                }}
              >
                {isZh ? "¥1,699" : "$239"}
              </span>
            </div>

            {/* Full-Bleed Studio Photograph on #FDD50A Backdrop */}
            <div className="relative my-auto flex flex-1 items-center justify-center px-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/styles/neo-brutalism/hero-synth-deck.png"
                alt={isZh ? "DECK-01 模块化机械合成键盘" : "DECK-01 Modular Mechanical Synth Keypad"}
                className="max-h-[290px] w-full object-contain select-none @4xl:max-h-[330px]"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 92% 90% at 50% 50%, black 72%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 92% 90% at 50% 50%, black 72%, transparent 100%)"
                }}
              />
            </div>

            {/* Bottom Crisp Spec Strip */}
            <div
              className="relative z-20 grid grid-cols-3 border-t-2 border-[#111111] bg-white font-mono text-[11px] font-extrabold text-[#111111]"
            >
              <div className="border-r-2 border-[#111111] px-3 py-2">
                {isZh ? "双金属编码器" : "DUAL KNOBS"}
              </div>
              <div className="border-r-2 border-[#111111] px-3 py-2">
                {isZh ? "全键热插拔" : "HOT-SWAP"}
              </div>
              <div className="px-3 py-2">USB-C / MIDI</div>
            </div>
          </div>
        </section>

        {/* Bold High-Contrast Screen-Print Promise Ribbon */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-[12.5px] font-black tracking-[0.01em]"
          style={{
            backgroundColor: isDark ? "#FFD600" : "#111111",
            color: isDark ? "#111111" : "#FFFDF5",
            border: `${borderW}px solid ${palette.border}`,
            borderRadius: `${p.cardRadiusPx}px`,
            boxShadow: p.buttonShadow
          }}
        >
          <span>✦ {isZh ? "30 天桌面把玩无理由退换" : "30-Day Desk Trial"}</span>
          <span>✦ {isZh ? "打开浏览器即插即改键" : "Browser Key Remapping"}</span>
          <span>✦ {isZh ? "整机开源外壳 3D 图纸可打印" : "Open-Source CAD Shells"}</span>
          <span>✦ {isZh ? "轴座与编码器三年免费换新" : "3-Year Encoder Warranty"}</span>
        </div>

        {/* 3-Column Color-Blocked Hardware Drop Shelf */}
        <section className="grid gap-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2
              className="m-0 text-[22px] font-black @3xl:text-[26px]"
              style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.025em" }}
            >
              {isZh ? "当季热卖桌面搭档" : "Studio Desk Companions"}
            </h2>
            <span className="font-mono text-[12px] font-bold" style={{ color: palette.muted }}>
              {isZh ? "全系现货 · 顺丰包邮" : "In stock · Free express shipping"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 @2xl:grid-cols-3">
            {KLAXON_PRODUCTS.map((item) => {
              const inBag = bagIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden"
                  style={cardFrameStyle}
                >
                  <div>
                    {/* Saturated Poster Media Window */}
                    <div
                      className="relative flex h-[210px] flex-col justify-between overflow-hidden border-b-2 p-3.5"
                      style={{
                        backgroundColor: item.posterBg,
                        borderColor: palette.border
                      }}
                    >
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span
                          className="px-2 py-0.5 font-mono text-[10.5px] font-black text-[#111111]"
                          style={{
                            backgroundColor: "#FFFFFF",
                            border: "2px solid #111111",
                            borderRadius: `${p.badgeRadiusPx}px`
                          }}
                        >
                          {isZh ? item.tagZh : item.tagEn}
                        </span>
                        <span
                          className="px-2 py-0.5 font-mono text-[12px] font-black text-[#111111]"
                          style={{
                            backgroundColor: "#FFD600",
                            border: "2px solid #111111",
                            boxShadow: "2px 2px 0px #111111",
                            borderRadius: `${p.badgeRadiusPx}px`
                          }}
                        >
                          {isZh ? `¥${item.priceCny}` : `$${item.priceUsd}`}
                        </span>
                      </div>

                      {item.imageSrc ? (
                        <div className="relative my-auto flex h-[152px] items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.imageSrc}
                            alt={isZh ? item.nameZh : item.nameEn}
                            className="h-full w-auto object-contain select-none"
                            style={{
                              maskImage:
                                "radial-gradient(ellipse 76% 86% at 50% 50%, black 56%, transparent 94%)",
                              WebkitMaskImage:
                                "radial-gradient(ellipse 76% 86% at 50% 50%, black 56%, transparent 94%)"
                            }}
                          />
                        </div>
                      ) : (
                        /* Interactive 4-Key Mechanical Shortcut Tester on Card 3 */
                        <div className="my-auto grid gap-2.5 pt-1">
                          <div className="flex items-center justify-between border-2 border-[#111111] bg-[#111111] px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#FFD600]">
                            <span className="flex items-center gap-1.5">
                              <Volume2 className="h-3.5 w-3.5" />
                              <span>
                                {isZh ? `触发：${activePadKey.zh}` : `SENT: ${activePadKey.en}`}
                              </span>
                            </span>
                            <span>{activePadKey.combo}</span>
                          </div>

                          <div className="grid grid-cols-4 gap-2">
                            {SHORTCUT_KEYS.map((k) => {
                              const pressed = k.id === pressedPadKey;
                              return (
                                <button
                                  key={k.id}
                                  type="button"
                                  onClick={() => setPressedPadKey(k.id)}
                                  className="flex h-14 cursor-pointer flex-col items-center justify-center border-2 border-[#111111] font-mono text-[11px] font-black text-[#111111] transition-transform"
                                  style={{
                                    backgroundColor: k.fill,
                                    borderRadius: `${Math.max(4, p.ctrlRadiusPx)}px`,
                                    boxShadow: pressed ? "1px 1px 0px #111111" : "4px 4px 0px #111111",
                                    transform: pressed ? "translate(3px, 3px)" : "none"
                                  }}
                                >
                                  <span>{isZh ? k.zh : k.en}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Product Copy */}
                    <div className="grid gap-1.5 p-4.5">
                      <h3
                        className="m-0 text-[16.5px] font-black"
                        style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.02em" }}
                      >
                        {isZh ? item.nameZh : item.nameEn}
                      </h3>
                      <p
                        className="m-0 text-[13px] leading-[1.6] font-medium"
                        style={{ color: palette.muted }}
                      >
                        {isZh ? item.specZh : item.specEn}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="px-4.5 pb-4.5">
                    <button
                      type="button"
                      onClick={() => toggleBagItem(item.id)}
                      className="flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 text-[12.5px] font-extrabold transition-transform hover:translate-x-[1.5px] hover:translate-y-[1.5px]"
                      style={{
                        backgroundColor: inBag ? "#D9F99D" : palette.elevated,
                        color: inBag ? "#111111" : palette.ink,
                        border: `2px solid ${inBag ? "#111111" : palette.border}`,
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        boxShadow: `3px 3px 0px ${hardColor}`
                      }}
                    >
                      {inBag ? (
                        <>
                          <Check className="h-4 w-4 stroke-[2.8]" />
                          <span>{isZh ? "已加入购物袋（点击移除）" : "Added to Bag"}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4 stroke-[2.8]" />
                          <span>
                            {isZh
                              ? `加入购物袋 · ¥${item.priceCny}`
                              : `Add to Bag · $${item.priceUsd}`}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom Split: Interactive Desk Bundle Builder + Creator Reviews */}
        <section
          ref={bundleSectionRef}
          className="grid grid-cols-1 gap-6 @3xl:grid-cols-[1.12fr_0.88fr]"
        >
          {/* Left: Bundle Builder */}
          <div className="flex flex-col justify-between gap-5 p-6 @3xl:p-7" style={cardFrameStyle}>
            <div className="grid gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  className="m-0 text-[20px] font-black @3xl:text-[23px]"
                  style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.02em" }}
                >
                  {isZh ? "桌搭全家桶自由拼单" : "Build Your Studio Desk Bundle"}
                </h2>
                <span
                  className="-rotate-1 px-2.5 py-0.5 font-mono text-[11px] font-black"
                  style={yellowStickerStyle}
                >
                  {isZh ? "满 2 件立减 ¥280" : "2+ ITEMS SAVE $38"}
                </span>
              </div>

              <div className="grid gap-2.5">
                {[
                  {
                    id: "hero-deck",
                    zh: "DECK-01 口袋合成机械键盘",
                    en: "DECK-01 Modular Synth Keypad",
                    cny: 1699,
                    usd: 239
                  },
                  {
                    id: "dial-dock",
                    zh: "KNOB-XL 桌面巨型旋钮座",
                    en: "KNOB-XL Rotary Macro Dock",
                    cny: 649,
                    usd: 89
                  },
                  {
                    id: "clear-ears",
                    zh: "MON-02 透明腔体监听耳机",
                    en: "MON-02 Clear Frame Monitors",
                    cny: 899,
                    usd: 129
                  }
                ].map((b) => {
                  const checked = Boolean(bundleSet[b.id]);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => toggleBundleItem(b.id)}
                      className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors"
                      style={{
                        backgroundColor: checked ? palette.elevated : palette.canvas,
                        border: `2px solid ${palette.border}`,
                        borderRadius: `${p.ctrlRadiusPx}px`
                      }}
                    >
                      <span className="flex items-center gap-3 text-[13.5px] font-extrabold">
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center border-2 border-[#111111]"
                          style={{
                            backgroundColor: checked ? "#FF6B1A" : "#FFFFFF",
                            color: "#111111"
                          }}
                        >
                          {checked ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : null}
                        </span>
                        <span>{isZh ? b.zh : b.en}</span>
                      </span>
                      <span className="font-mono text-[13px] font-black tabular-nums">
                        {isZh ? `¥${b.cny}` : `$${b.usd}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t-2 pt-4"
              style={{ borderColor: palette.border }}
            >
              <div>
                <div className="text-[12px] font-bold" style={{ color: palette.muted }}>
                  {hasBundleDiscount
                    ? isZh
                      ? "已激活组合立减优惠 (-¥280)"
                      : "Bundle discount applied (-$38)"
                    : isZh
                      ? "再勾选 1 件即可立减 ¥280"
                      : "Select 1 more item to save $38"}
                </div>
                <div className="font-mono text-[24px] font-black tabular-nums">
                  {isZh ? `¥${finalBundleCny.toLocaleString()}` : `$${finalBundleUsd}`}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBagIds(selectedBundleIds.length > 0 ? selectedBundleIds : ["hero-deck"])}
                className="inline-flex h-11 cursor-pointer items-center gap-2 px-5 text-[13px] font-black transition-transform hover:translate-x-[2px] hover:translate-y-[2px]"
                style={primaryActionStyle}
              >
                <span>{isZh ? "一键同步至购物袋" : "Load Bundle into Bag"}</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.6]" />
              </button>
            </div>
          </div>

          {/* Right: Creator Sticker Reviews */}
          <div className="grid gap-4">
            {[
              {
                quoteZh:
                  "“大旋钮逐帧拉达芬奇时间轴的刻度阻尼太爽了，桌面上再也不用记十几组反人类组合键。”",
                quoteEn:
                  "“Scrubbing timelines on that heavy knurled orange knob completely replaced half my keyboard shortcuts.”",
                authorZh: "林泽 · 独立广告调色师",
                authorEn: "J. Lin · Commercial Colorist",
                bg: isDark ? "#282621" : "#FFF3B0"
              },
              {
                quoteZh:
                  "“透明耳机的橙色海绵耳罩拍照极出片，接在合成键盘上写曲子一下午都不夹耳朵。”",
                quoteEn:
                  "“The smoky polycarbonate monitors weigh almost nothing and look incredible plugged straight into the synth deck.”",
                authorZh: "Mira · 硬件合成器创作者",
                authorEn: "Mira · Modular Synth Artist",
                bg: isDark ? "#1C1B18" : "#FFFFFF"
              }
            ].map((rev) => (
              <div
                key={rev.authorEn}
                className="flex flex-col justify-between gap-3 p-5"
                style={{
                  backgroundColor: rev.bg,
                  border: `${borderW}px solid ${palette.border}`,
                  borderRadius: `${p.cardRadiusPx}px`,
                  boxShadow: p.cardShadow
                }}
              >
                <p className="m-0 text-[14px] leading-[1.6] font-bold">
                  {isZh ? rev.quoteZh : rev.quoteEn}
                </p>
                <div className="flex items-center justify-between font-mono text-[11.5px] font-bold">
                  <span style={{ color: palette.muted }}>
                    {isZh ? rev.authorZh : rev.authorEn}
                  </span>
                  <span>★★★★★</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bold Framed Poster Footer */}
        <footer
          className="mt-auto flex flex-wrap items-center justify-between gap-3 px-5 py-4 font-mono text-[11.5px] font-bold"
          style={cardFrameStyle}
        >
          <span>KLAXON LABS · SHENZHEN / STOCKHOLM</span>
          <div className="flex flex-wrap items-center gap-5">
            <span>{isZh ? "网页改键器" : "WEB REMAPPER"}</span>
            <span>{isZh ? "开源外壳图纸" : "STEP FILES"}</span>
            <span>{isZh ? "三年保修条款" : "WARRANTY"}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
