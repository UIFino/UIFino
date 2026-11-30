"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, ChevronDown, Info } from "lucide-react";
import { SectionBandHeader, type KitchenSinkSectionProps } from "./section-foundation";
import { tLoc } from "./style-chrome";

const CALENDAR_DAYS = [
  "", "", 1, 2, 3, 4, 5,
  6, 7, 8, 9, 10, 11, 12,
  13, 14, 15, 16, 17, 18, 19,
  20, 21, 22, 23, 24, 25, 26,
  27, 28, 29, 30, 31, "", ""
] as const;

export function KitchenSinkDataOverlaysSection({
  physics: p,
  universe: u,
  chrome: c,
  isZh
}: KitchenSinkSectionProps) {
  const { palette } = p;
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "pending" | "warning">("all");
  const [selectedCode, setSelectedCode] = useState<string>(u.tableRows[0]?.code ?? "");
  const [openAcc, setOpenAcc] = useState<number>(0);
  const [selectedDay, setSelectedDay] = useState<number>(14);
  const [dialogConfirmed, setDialogConfirmed] = useState(false);

  const visibleRows = u.tableRows.filter(
    (row) => statusFilter === "all" || row.status === statusFilter
  );

  const heroImg =
    p.mode === "dark" ? (u.heroImgDark ?? u.heroImgLight) : (u.heroImgLight ?? u.heroImgDark);

  const weekdays = isZh
    ? ["一", "二", "三", "四", "五", "六", "日"]
    : ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  return (
    <>
      {/* Band 5 · Structured Data Table & Brand Media Card */}
      <section id="ks-table" className="grid gap-5">
        <SectionBandHeader
          title={isZh ? "数据表格与品牌展品卡" : "Data Table & Feature Card"}
          meta={`${visibleRows.length} / ${u.tableRows.length}`}
          physics={p}
          chrome={c}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", zh: "全部", en: "All" },
                { id: "active", zh: "正常", en: "Active" },
                { id: "pending", zh: "待核", en: "Pending" },
                { id: "warning", zh: "告警", en: "Alert" }
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className="h-7 cursor-pointer px-3 text-[11.5px] font-medium"
                style={statusFilter === opt.id ? c.btnPrimary : c.btnOutline}
              >
                {isZh ? opt.zh : opt.en}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px]" style={{ color: palette.muted }}>
            {isZh ? "点击任意行切换选中态" : "Click any row to select"}
          </span>
        </div>

        <div
          className="overflow-x-auto"
          style={{
            backgroundColor: p.surfaceAlphaBg,
            border: `${p.borderWidthPx}px solid ${palette.border}`,
            borderRadius: `${p.cardRadiusPx}px`,
            boxShadow: c.isBrutal ? p.cardShadow : "none"
          }}
        >
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr
                className="font-mono text-[11px]"
                style={{
                  backgroundColor: c.isBrutal ? c.posterTints[0] : p.elevatedAlphaBg,
                  color: c.isBrutal ? "#111111" : palette.muted,
                  borderBottom: `${p.borderWidthPx}px solid ${palette.border}`
                }}
              >
                <th className="px-4 py-3 font-semibold">{tLoc(u.tableHeaders.code, isZh)}</th>
                <th className="px-3 py-3 font-semibold">{tLoc(u.tableHeaders.item, isZh)}</th>
                <th className="px-3 py-3 font-semibold">{tLoc(u.tableHeaders.group, isZh)}</th>
                <th className="px-3 py-3 font-semibold">{tLoc(u.tableHeaders.status, isZh)}</th>
                <th className="px-4 py-3 text-right font-semibold">
                  {tLoc(u.tableHeaders.metric, isZh)}
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row, idx) => {
                const selected = row.code === selectedCode;
                const badgeStyle =
                  row.status === "active"
                    ? {
                        backgroundColor: c.semantic.successBg,
                        color: c.semantic.successText,
                        border: `1px solid ${c.semantic.successBorder}`,
                        borderRadius: `${p.badgeRadiusPx}px`
                      }
                    : row.status === "warning"
                      ? {
                          backgroundColor: c.semantic.warnBg,
                          color: c.semantic.warnText,
                          border: `1px solid ${c.semantic.warnBorder}`,
                          borderRadius: `${p.badgeRadiusPx}px`
                        }
                      : c.pillNeutral;

                return (
                  <tr
                    key={row.code}
                    onClick={() => setSelectedCode(row.code)}
                    className="cursor-pointer transition-colors"
                    style={{
                      backgroundColor: selected ? p.elevatedAlphaBg : "transparent",
                      borderTop: idx === 0 ? "none" : `1px solid ${palette.border}`
                    }}
                  >
                    <td className="px-4 py-3 font-mono text-[11.5px] font-semibold whitespace-nowrap">
                      {row.code}
                    </td>
                    <td className="px-3 py-3 font-medium">{tLoc(row.name, isZh)}</td>
                    <td className="px-3 py-3" style={{ color: palette.muted }}>
                      {tLoc(row.category, isZh)}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className="inline-flex px-2 py-0.5 font-mono text-[10.5px] font-semibold whitespace-nowrap"
                        style={badgeStyle}
                      >
                        {tLoc(row.statusLabel, isZh)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs font-semibold whitespace-nowrap tabular-nums">
                      {tLoc(row.metric, isZh)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Brand Product / Instrument Media Card */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 p-4"
          style={{
            backgroundColor: p.surfaceAlphaBg,
            border: `${p.borderWidthPx}px solid ${palette.border}`,
            borderRadius: `${p.cardRadiusPx}px`,
            boxShadow: c.isBrutal ? p.cardShadow : p.cardShadow
          }}
        >
          <div className="flex min-w-0 items-center gap-4">
            {heroImg ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={heroImg}
                alt={tLoc(u.heroCardTitle, isZh)}
                className="h-16 w-20 shrink-0 object-cover"
                style={{
                  backgroundColor: c.isBrutal ? c.posterTints[0] : palette.canvas,
                  border: `${p.borderWidthPx}px solid ${palette.border}`,
                  borderRadius: `${Math.max(0, p.ctrlRadiusPx - 2)}px`
                }}
              />
            ) : null}
            <div className="grid min-w-0 gap-1">
              <div className="truncate text-sm font-semibold">{tLoc(u.heroCardTitle, isZh)}</div>
              <div className="truncate text-xs" style={{ color: palette.muted }}>
                {tLoc(u.heroCardMeta, isZh)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-base font-bold tabular-nums">
              {tLoc(u.heroCardValue, isZh)}
            </span>
            <button
              type="button"
              className="inline-flex h-8 cursor-pointer items-center px-3.5 text-xs font-semibold"
              style={c.btnPrimary}
            >
              {tLoc(u.primaryCta, isZh)}
            </button>
          </div>
        </div>
      </section>

      {/* Band 6 · Dialog, Tooltip, Accordion & Mini Calendar */}
      <section id="ks-overlays" className="grid gap-6">
        <SectionBandHeader
          title={isZh ? "确认弹窗、气泡提示、折叠面板与月历" : "Dialog, Tooltip, Accordion & Calendar"}
          physics={p}
          chrome={c}
        />

        <div className="grid grid-cols-1 items-start gap-6 @2xl:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Confirmation Dialog + Tooltip + Accordion */}
          <div className="grid gap-5">
            <div
              className="grid gap-3.5 p-5"
              style={{
                backgroundColor: p.surfaceAlphaBg,
                border: `${p.borderWidthPx}px solid ${palette.border}`,
                borderRadius: `${p.cardRadiusPx}px`,
                boxShadow: c.isBrutal ? p.cardShadow : "0 10px 28px -12px rgba(0,0,0,0.22)"
              }}
            >
              <div className="grid gap-1">
                <div className="text-sm font-semibold">{tLoc(u.dialogTitle, isZh)}</div>
                <p className="m-0 text-xs leading-[1.65]" style={{ color: palette.muted }}>
                  {tLoc(u.dialogBody, isZh)}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDialogConfirmed(false)}
                  className="h-8 cursor-pointer px-3.5 text-xs font-medium"
                  style={c.btnOutline}
                >
                  {isZh ? "取消" : "Cancel"}
                </button>
                <button
                  type="button"
                  onClick={() => setDialogConfirmed(true)}
                  className="h-8 cursor-pointer px-4 text-xs font-semibold"
                  style={c.btnPrimary}
                >
                  {dialogConfirmed
                    ? isZh
                      ? "已确认 ✓"
                      : "Confirmed ✓"
                    : tLoc(u.dialogConfirm, isZh)}
                </button>
              </div>
            </div>

            {/* Tooltip Specimen */}
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium"
                style={c.btnOutline}
              >
                <Info className="h-3.5 w-3.5" style={{ color: palette.muted }} />
                <span>{tLoc(u.tooltipTrigger, isZh)}</span>
              </span>
              <span
                className="inline-flex items-center px-3 py-1.5 text-[11.5px] font-medium"
                style={{
                  backgroundColor: palette.ink,
                  color: palette.canvas,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                {tLoc(u.tooltipContent, isZh)}
              </span>
            </div>

            {/* Interactive Accordion */}
            <div className="grid border-t" style={{ borderColor: palette.border }}>
              {u.accordionItems.map((acc, idx) => {
                const expanded = openAcc === idx;
                return (
                  <div
                    key={acc.title.en}
                    className="border-b"
                    style={{ borderColor: palette.border }}
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setOpenAcc(expanded ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left text-xs font-semibold"
                    >
                      <span>{tLoc(acc.title, isZh)}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}
                        style={{ color: palette.muted }}
                      />
                    </button>
                    {expanded ? (
                      <p
                        className="m-0 pb-3.5 text-xs leading-[1.65]"
                        style={{ color: palette.muted }}
                      >
                        {tLoc(acc.body, isZh)}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Mini Calendar */}
          <div
            className="grid gap-3.5 p-5"
            style={{
              backgroundColor: p.surfaceAlphaBg,
              border: `${p.borderWidthPx}px solid ${palette.border}`,
              borderRadius: `${p.cardRadiusPx}px`,
              boxShadow: c.isBrutal ? p.cardShadow : "none"
            }}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="h-3.5 w-3.5" style={{ color: palette.muted }} />
                <span>{tLoc(u.calendarMonth, isZh)}</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums" style={{ color: palette.muted }}>
                {isZh
                  ? `${selectedDay}–${Math.min(31, selectedDay + 3)}日`
                  : `Dec ${selectedDay}–${Math.min(31, selectedDay + 3)}`}
              </span>
            </div>

            <div
              className="grid grid-cols-7 gap-1 text-center font-mono text-[11px] font-medium"
              style={{ color: palette.muted }}
            >
              {weekdays.map((wd) => (
                <span key={wd} className="py-1">
                  {wd}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs tabular-nums">
              {CALENDAR_DAYS.map((day, idx) => {
                if (day === "") {
                  return <span key={`empty-${idx}`} className="h-8" />;
                }
                const selected = day === selectedDay;
                const inRange = day > selectedDay && day <= Math.min(31, selectedDay + 3);
                const isToday = day === 10;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className="inline-flex h-8 cursor-pointer items-center justify-center font-medium transition-colors"
                    style={{
                      backgroundColor: selected
                        ? p.actionBg
                        : inRange
                          ? c.isBrutal
                            ? c.posterTints[0]
                            : p.accentSoft
                          : "transparent",
                      color: selected
                        ? p.actionFg
                        : inRange && c.isBrutal
                          ? "#111111"
                          : palette.ink,
                      border: selected
                        ? `${p.borderWidthPx}px solid ${c.isBrutal ? palette.border : p.actionBg}`
                        : isToday
                          ? `1px dashed ${palette.border}`
                          : "1px solid transparent",
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
