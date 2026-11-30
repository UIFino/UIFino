"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Command, Minus, Plus, Search, X } from "lucide-react";
import { SectionBandHeader, type KitchenSinkSectionProps } from "./section-foundation";
import { tLoc } from "./style-chrome";

export function KitchenSinkFormsNavSection({
  physics: p,
  universe: u,
  chrome: c,
  isZh
}: KitchenSinkSectionProps) {
  const { palette } = p;
  const [inputVal, setInputVal] = useState(u.inputDefaultValue);
  const [noteVal, setNoteVal] = useState("");
  const [selectedOpt, setSelectedOpt] = useState(0);
  const [sliderVal, setSliderVal] = useState(68);
  const [stepCount, setStepCount] = useState(2);
  const [checks, setChecks] = useState<readonly [boolean, boolean]>([true, false]);
  const [switches, setSwitches] = useState<readonly [boolean, boolean]>([true, false]);
  const [radioIdx, setRadioIdx] = useState(0);

  const [activeTab, setActiveTab] = useState(0);
  const [segVal, setSegVal] = useState<"day" | "week" | "month">("week");
  const [pageNum, setPageNum] = useState(2);
  const [activeCmd, setActiveCmd] = useState(0);
  const [activeChips, setActiveChips] = useState<readonly number[]>(() =>
    u.filterChips.map((_, i) => i)
  );

  const inputValid = inputVal.trim().length >= 4;
  const resolvedSliderUnit =
    typeof u.sliderUnit === "string" ? u.sliderUnit : tLoc(u.sliderUnit, isZh);
  const resolvedTextareaPlaceholder = u.textareaPlaceholder
    ? tLoc(u.textareaPlaceholder, isZh)
    : isZh
      ? "填写补充说明或变更备注…"
      : "Add optional notes or context…";

  return (
    <>
      {/* Band 3 · Complete Form Controls (Spacious Full-Width Flow) */}
      <section id="ks-forms" className="grid gap-6">
        <SectionBandHeader
          title={isZh ? "完整表单与输入控件" : "Form Controls & Inputs"}
          meta={isZh ? "实时校验 · 滑动调节 · 多态选择" : "Validation · Sliders · Selection"}
          physics={p}
          chrome={c}
        />

        <div className="grid grid-cols-1 gap-x-6 gap-y-5 @2xl:grid-cols-2">
          {/* Validated Input */}
          <div className="grid min-w-0 gap-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label htmlFor="ks-main-input" className="font-medium">
                {tLoc(u.inputLabel, isZh)}
              </label>
              <span
                className="font-mono text-[11px]"
                style={{ color: inputValid ? c.semantic.successText : c.semantic.dangerText }}
              >
                {inputValid ? tLoc(u.inputValidText, isZh) : tLoc(u.inputInvalidText, isZh)}
              </span>
            </div>
            <input
              id="ks-main-input"
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="h-10 w-full px-3.5 font-mono text-xs outline-none"
              style={{
                ...c.input,
                borderColor: inputValid ? palette.border : c.semantic.dangerText
              }}
            />
          </div>

          {/* Select Dropdown */}
          <div className="grid min-w-0 gap-1.5">
            <label htmlFor="ks-select" className="text-xs font-medium">
              {tLoc(u.selectLabel, isZh)}
            </label>
            <div className="relative">
              <select
                id="ks-select"
                value={selectedOpt}
                onChange={(e) => setSelectedOpt(Number(e.target.value))}
                className="h-10 w-full cursor-pointer appearance-none truncate pr-9 pl-3.5 text-xs outline-none"
                style={c.input}
              >
                {u.selectOptions.map((opt, idx) => (
                  <option key={opt.en} value={idx}>
                    {tLoc(opt, isZh)}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2"
                style={{ color: palette.muted }}
              />
            </div>
          </div>

          {/* Full-Width Textarea */}
          <div className="grid min-w-0 gap-1.5 @2xl:col-span-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="ks-textarea" className="font-medium">
                {isZh ? "备注说明（多行文本域）" : "Notes (Textarea)"}
              </label>
              <span className="font-mono text-[10.5px] tabular-nums" style={{ color: palette.muted }}>
                {noteVal.length} / 160
              </span>
            </div>
            <textarea
              id="ks-textarea"
              rows={2}
              maxLength={160}
              value={noteVal}
              onChange={(e) => setNoteVal(e.target.value)}
              placeholder={resolvedTextareaPlaceholder}
              className="w-full resize-none px-3.5 py-2.5 text-xs outline-none"
              style={c.input}
            />
          </div>

          {/* Slider */}
          <div className="grid min-w-0 gap-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-medium">{tLoc(u.sliderLabel, isZh)}</span>
              <span className="font-mono text-xs font-semibold tabular-nums">
                {sliderVal}
                {resolvedSliderUnit}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              aria-label={tLoc(u.sliderLabel, isZh)}
              className="h-2 w-full cursor-pointer"
              style={{ accentColor: c.isBrutal ? palette.accent : p.actionBg }}
            />
          </div>

          {/* Numeric Stepper */}
          <div className="grid min-w-0 gap-2">
            <span className="text-xs font-medium">{tLoc(u.stepperLabel, isZh)}</span>
            <div className="inline-flex h-9 w-full max-w-[200px] items-stretch" style={c.input}>
              <button
                type="button"
                aria-label="Decrease"
                onClick={() => setStepCount((n) => Math.max(1, n - 1))}
                className="inline-flex w-10 cursor-pointer items-center justify-center border-r"
                style={{ borderColor: palette.border }}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="flex flex-1 items-center justify-center font-mono text-xs font-semibold tabular-nums">
                {stepCount}
              </span>
              <button
                type="button"
                aria-label="Increase"
                onClick={() => setStepCount((n) => Math.min(20, n + 1))}
                className="inline-flex w-10 cursor-pointer items-center justify-center border-l"
                style={{ borderColor: palette.border }}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Radio Selection Cards */}
          <div className="grid grid-cols-1 gap-3 @xl:grid-cols-2 @2xl:col-span-2">
            {u.radioOptions.map((opt, idx) => {
              const active = radioIdx === idx;
              return (
                <button
                  key={opt.title.en}
                  type="button"
                  onClick={() => setRadioIdx(idx)}
                  className="grid cursor-pointer gap-1 px-4 py-3 text-left transition-colors"
                  style={{
                    backgroundColor: active
                      ? c.isBrutal
                        ? c.posterTints[1]
                        : p.elevatedAlphaBg
                      : p.surfaceAlphaBg,
                    color: active && c.isBrutal ? "#111111" : palette.ink,
                    border: `${p.borderWidthPx}px solid ${active ? palette.ink : palette.border}`,
                    borderRadius: `${p.ctrlRadiusPx}px`,
                    boxShadow: active && c.isBrutal ? p.buttonShadow : "none"
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span>{tLoc(opt.title, isZh)}</span>
                    <span
                      className="h-3 w-3 shrink-0"
                      style={{
                        backgroundColor: active ? p.signalBg : "transparent",
                        border: `${p.borderWidthPx}px solid ${active ? palette.ink : palette.border}`,
                        borderRadius: p.ctrlRadiusPx === 0 ? "0px" : "999px"
                      }}
                    />
                  </div>
                  <span
                    className="text-[11.5px]"
                    style={{ color: active && c.isBrutal ? "#111111" : palette.muted }}
                  >
                    {tLoc(opt.meta, isZh)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Checkboxes (Left) & Switches (Right) — Generous Room, Zero Overlap */}
          <div className="grid min-w-0 gap-3 pt-1">
            {u.checkboxes.slice(0, 2).map((label, idx) => {
              const checked = checks[idx] ?? false;
              return (
                <button
                  key={label.en}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() =>
                    setChecks((prev) =>
                      idx === 0 ? [!prev[0], prev[1]] : [prev[0], !prev[1]]
                    )
                  }
                  className="flex cursor-pointer items-center gap-2.5 text-left text-xs"
                >
                  <span
                    className="inline-flex h-4 w-4 shrink-0 items-center justify-center"
                    style={{
                      backgroundColor: checked ? p.actionBg : p.surfaceAlphaBg,
                      color: p.actionFg,
                      border: `${p.borderWidthPx}px solid ${checked ? (c.isBrutal ? palette.border : p.actionBg) : palette.border}`,
                      borderRadius: `${Math.min(4, p.ctrlRadiusPx)}px`
                    }}
                  >
                    {checked ? <Check className="h-3 w-3" /> : null}
                  </span>
                  <span className="leading-snug" style={{ color: checked ? palette.ink : palette.muted }}>
                    {tLoc(label, isZh)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid min-w-0 gap-3 pt-1">
            {u.switches.slice(0, 2).map((label, idx) => {
              const on = switches[idx] ?? false;
              return (
                <button
                  key={label.en}
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() =>
                    setSwitches((prev) =>
                      idx === 0 ? [!prev[0], prev[1]] : [prev[0], !prev[1]]
                    )
                  }
                  className="flex cursor-pointer items-center justify-between gap-4 text-left text-xs"
                >
                  <span className="leading-snug" style={{ color: on ? palette.ink : palette.muted }}>
                    {tLoc(label, isZh)}
                  </span>
                  <span
                    className="relative inline-flex h-5 w-9 shrink-0 items-center px-0.5 transition-colors"
                    style={{
                      backgroundColor: on
                        ? c.isBrutal
                          ? c.posterTints[0]
                          : p.actionBg
                        : p.elevatedAlphaBg,
                      border: `${p.borderWidthPx}px solid ${on ? (c.isBrutal ? palette.border : p.actionBg) : palette.border}`,
                      borderRadius: p.ctrlRadiusPx === 0 ? "0px" : "999px"
                    }}
                  >
                    <span
                      className="block h-3 w-3 transition-transform"
                      style={{
                        backgroundColor: on
                          ? c.isBrutal
                            ? "#111111"
                            : p.actionFg
                          : palette.muted,
                        borderRadius: p.ctrlRadiusPx === 0 ? "0px" : "999px",
                        transform: on ? "translateX(15px)" : "translateX(0px)"
                      }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4 · Navigation, Badges, Chips, Avatars & Command Palette */}
      <section id="ks-navigation" className="grid gap-6">
        <SectionBandHeader
          title={isZh ? "导航、页签、徽章与命令面板" : "Navigation, Badges, Chips & Command"}
          physics={p}
          chrome={c}
        />

        {/* Row 1: Breadcrumb + Segmented + Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs"
            style={{ color: palette.muted }}
          >
            {u.breadcrumbs.map((crumb, idx) => (
              <span key={crumb.en} className="inline-flex items-center gap-1.5">
                {idx > 0 ? <span className="opacity-50">/</span> : null}
                <span
                  style={{
                    color: idx === u.breadcrumbs.length - 1 ? palette.ink : palette.muted,
                    fontWeight: idx === u.breadcrumbs.length - 1 ? 600 : 400
                  }}
                >
                  {tLoc(crumb, isZh)}
                </span>
              </span>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex p-0.5"
              style={{
                backgroundColor: p.elevatedAlphaBg,
                border: `${p.borderWidthPx}px solid ${palette.border}`,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              {(
                [
                  { id: "day", zh: "日", en: "Day" },
                  { id: "week", zh: "周", en: "Week" },
                  { id: "month", zh: "月", en: "Month" }
                ] as const
              ).map((item) => {
                const active = segVal === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSegVal(item.id)}
                    className="h-7 cursor-pointer px-3 text-[11.5px] font-medium"
                    style={{
                      backgroundColor: active ? p.surfaceAlphaBg : "transparent",
                      color: active ? palette.ink : palette.muted,
                      borderRadius: `${Math.max(0, p.ctrlRadiusPx - 2)}px`,
                      boxShadow: active ? `0 0 0 1px ${palette.border}` : "none"
                    }}
                  >
                    {isZh ? item.zh : item.en}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Prev page"
                onClick={() => setPageNum((n) => Math.max(1, n - 1))}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                style={c.btnOutline}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              {[1, 2, 3, 12].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPageNum(num)}
                  className="inline-flex h-8 min-w-8 cursor-pointer items-center justify-center px-2 font-mono text-xs font-semibold tabular-nums"
                  style={pageNum === num ? c.btnPrimary : c.btnOutline}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                aria-label="Next page"
                onClick={() => setPageNum((n) => Math.min(12, n + 1))}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                style={c.btnOutline}
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Underline Tabs + Content */}
        <div className="grid gap-3">
          <div className="flex items-center gap-1 border-b" style={{ borderColor: palette.border }}>
            {u.tabs.map((tab, idx) => {
              const active = activeTab === idx;
              return (
                <button
                  key={tab.label.en}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className="relative cursor-pointer px-3.5 py-2 text-xs transition-colors"
                  style={{
                    color: active ? palette.ink : palette.muted,
                    fontWeight: active ? 600 : 400
                  }}
                >
                  {tLoc(tab.label, isZh)}
                  {active ? (
                    <span
                      className="absolute inset-x-0 bottom-[-1px] h-[2px]"
                      style={{ backgroundColor: c.isBrutal ? palette.accent : p.actionBg }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
          <p className="m-0 max-w-[66ch] text-xs leading-[1.65]" style={{ color: palette.muted }}>
            {tLoc(u.tabs[activeTab]?.summary ?? u.tabs[0]!.summary, isZh)}
          </p>
        </div>

        {/* Row 3: Badges, Removable Filter Chips & Avatars */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="px-2.5 py-1 font-bold" style={c.pillSignal}>
              {tLoc(u.statusTags[0]!, isZh)}
            </span>
            <span className="px-2.5 py-1 font-medium" style={c.pillSoft}>
              {tLoc(u.statusTags[1]!, isZh)}
            </span>
            <span className="px-2.5 py-1 font-medium" style={c.pillNeutral}>
              {tLoc(u.statusTags[2]!, isZh)}
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 font-medium"
              style={{
                backgroundColor: c.semantic.successBg,
                color: c.semantic.successText,
                border: `1px solid ${c.semantic.successBorder}`,
                borderRadius: `${p.badgeRadiusPx}px`
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              <span>{isZh ? "在线" : "Live"}</span>
            </span>

            {activeChips.map((chipIdx, order) => {
              const chip = u.filterChips[chipIdx];
              if (!chip) return null;
              return (
                <span
                  key={chip.en}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 font-sans text-xs font-medium"
                  style={
                    c.isBrutal
                      ? {
                          backgroundColor: c.posterTints[order % c.posterTints.length],
                          color: "#111111",
                          border: `2px solid ${palette.border}`,
                          borderRadius: `${p.badgeRadiusPx}px`
                        }
                      : c.pillNeutral
                  }
                >
                  <span>{tLoc(chip, isZh)}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${chip.en}`}
                    onClick={() => setActiveChips((prev) => prev.filter((id) => id !== chipIdx))}
                    className="cursor-pointer opacity-70 hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              );
            })}
            {activeChips.length < u.filterChips.length ? (
              <button
                type="button"
                onClick={() => setActiveChips(u.filterChips.map((_, i) => i))}
                className="cursor-pointer font-mono text-[11px] underline"
                style={{ color: palette.ink }}
              >
                {isZh ? "恢复标签" : "Reset"}
              </button>
            ) : null}
          </div>

          {/* Avatar Group */}
          <div className="flex items-center">
            {u.avatars.map((initials, idx) => (
              <span
                key={initials}
                className="inline-flex h-8 w-8 items-center justify-center font-mono text-[11px] font-bold"
                style={{
                  marginLeft: idx === 0 ? "0px" : p.ctrlRadiusPx === 0 ? "4px" : "-6px",
                  backgroundColor: c.isBrutal
                    ? c.posterTints[idx % c.posterTints.length]
                    : idx === 0
                      ? p.actionBg
                      : p.elevatedAlphaBg,
                  color: c.isBrutal
                    ? "#111111"
                    : idx === 0
                      ? p.actionFg
                      : palette.ink,
                  border: `${p.borderWidthPx}px solid ${palette.border}`,
                  borderRadius: p.ctrlRadiusPx === 0 ? "0px" : "999px"
                }}
              >
                {initials}
              </span>
            ))}
            <span className="ml-2.5 font-mono text-[11px]" style={{ color: palette.muted }}>
              +14
            </span>
          </div>
        </div>

        {/* Row 4: Command Palette Panel */}
        <div
          className="max-w-[640px] overflow-hidden"
          style={{
            backgroundColor: p.surfaceAlphaBg,
            border: `${p.borderWidthPx}px solid ${palette.border}`,
            borderRadius: `${p.ctrlRadiusPx}px`,
            boxShadow: c.isBrutal ? p.cardShadow : p.cardShadow
          }}
        >
          <div
            className="flex items-center gap-2.5 border-b px-3.5 py-2.5 text-xs"
            style={{ borderColor: palette.border, color: palette.muted }}
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{tLoc(u.searchPlaceholder, isZh)}</span>
            <span
              className="ml-auto inline-flex items-center gap-0.5 px-1.5 py-0.5 font-mono text-[10px]"
              style={c.pillNeutral}
            >
              <Command className="h-2.5 w-2.5" />K
            </span>
          </div>
          <div className="grid p-1.5">
            {u.commandItems.map((cmd, idx) => {
              const active = activeCmd === idx;
              return (
                <button
                  key={cmd.label.en}
                  type="button"
                  onMouseEnter={() => setActiveCmd(idx)}
                  onClick={() => setActiveCmd(idx)}
                  className="flex cursor-pointer items-center justify-between px-3 py-2 text-left text-xs"
                  style={{
                    backgroundColor: active
                      ? c.isBrutal
                        ? c.posterTints[0]
                        : p.elevatedAlphaBg
                      : "transparent",
                    color: active && c.isBrutal ? "#111111" : palette.ink,
                    borderRadius: `${Math.max(0, p.ctrlRadiusPx - 2)}px`
                  }}
                >
                  <span className="font-medium">{tLoc(cmd.label, isZh)}</span>
                  <span
                    className="font-mono text-[10.5px]"
                    style={{ color: active && c.isBrutal ? "#111111" : palette.muted }}
                  >
                    {cmd.shortcut}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
