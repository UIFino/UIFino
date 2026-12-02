import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/primitives/badge";
import { Link } from "@/i18n/navigation";
import {
  VIDEO_LAYER_LABELS,
  type I18nText,
  type VideoLibraryEntry
} from "@/registry/videos";
import { pickBilingual } from "@/registry/videos";
import { formatSeconds } from "../shared/format";

interface LocaleProps {
  readonly isZh: boolean;
}

/** The part of an entry a previous / next link needs; works for videos and breakdowns. */
export type NeighborEntry = Pick<VideoLibraryEntry, "id" | "title">;

const pick = (text: I18nText, isZh: boolean) => (isZh ? text.zh : text.en);

export function SectionBlock({
  title,
  children
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <section className="grid min-w-0 gap-3">
      <h2 className="heading-section">{title}</h2>
      {children}
    </section>
  );
}

/** Common camera / transition words, shown in Chinese on the zh page; anything else is shown as written. */
const CINEMA_TERMS_ZH: Readonly<Record<string, string>> = {
  static: "固定",
  none: "无",
  cut: "硬切",
  "hard cut": "硬切",
  "match cut": "匹配剪辑",
  "horizontal whip": "横向甩镜",
  whip: "甩镜",
  "push in": "推近",
  "pull out": "拉远",
  pan: "摇镜",
  dolly: "推轨",
  zoom: "变焦",
  dissolve: "叠化",
  fade: "淡入淡出",
  wipe: "划像"
};

export function localizeTerm(value: string | undefined, isZh: boolean): string {
  const text = pickBilingual(value, isZh);
  if (!text) return "—";
  if (!isZh) return text;
  return CINEMA_TERMS_ZH[text.trim().toLowerCase()] ?? text;
}

export const th = "border-b border-hairline px-3 py-2 text-left text-[11.5px] font-semibold whitespace-nowrap text-muted";
export const td = "border-b border-hairline px-3 py-2.5 align-top text-[12.5px] leading-[1.55] text-ink";

export async function BeatsTable({
  beats,
  isZh
}: { readonly beats: VideoLibraryEntry["beats"] } & LocaleProps) {
  const t = await getTranslations("videos");
  return (
    <div className="overflow-x-auto border border-hairline">
      <table className="w-full min-w-[720px] border-collapse">
        <thead className="bg-surface">
          <tr>
            <th className={th}>{t("colTime")}</th>
            <th className={th}>{t("colPurpose")}</th>
            <th className={th}>{t("colVisual")}</th>
            <th className={th}>{t("colCamera")}</th>
            <th className={th}>{t("colTransition")}</th>
            <th className={th}>{t("colCopy")}</th>
          </tr>
        </thead>
        <tbody>
          {beats.map((b) => (
            <tr key={b.id}>
              <td className={`${td} font-mono whitespace-nowrap tabular-nums`}>
                {formatSeconds(b.start)}–{formatSeconds(b.start + b.duration)}s
              </td>
              <td className={td}>{pick(b.purpose, isZh)}</td>
              <td className={td}>{pick(b.visual, isZh)}</td>
              <td className={`${td} text-muted`}>{localizeTerm(b.camera, isZh)}</td>
              <td className={`${td} text-muted`}>{localizeTerm(b.transition, isZh)}</td>
              <td className={td}>{b.copy ? pick(b.copy, isZh) : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export async function ParamsTable({
  params,
  isZh
}: { readonly params: VideoLibraryEntry["params"] } & LocaleProps) {
  const t = await getTranslations("videos");
  return (
    <div className="overflow-x-auto border border-hairline">
      <table className="w-full min-w-[560px] border-collapse">
        <thead className="bg-surface">
          <tr>
            <th className={th}>{t("colParam")}</th>
            <th className={th}>{t("colDefault")}</th>
            <th className={th}>{t("colRange")}</th>
            <th className={th}>{t("colRole")}</th>
          </tr>
        </thead>
        <tbody>
          {params.map((p) => (
            <tr key={p.id}>
              <td className={td}>
                <div className="font-medium">{pick(p.label, isZh)}</div>
                <div className="font-mono text-[11px] text-muted">{p.id}</div>
              </td>
              <td className={`${td} font-mono tabular-nums`}>
                {String(p.default)}
                {p.unit ?? ""}
              </td>
              <td className={`${td} font-mono text-muted tabular-nums`}>
                {p.min !== undefined && p.max !== undefined ? `${p.min} – ${p.max}${p.unit ?? ""}` : "—"}
              </td>
              <td className={`${td} text-muted`}>{p.role ? t(`role.${p.role}`) : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export async function FitLists({
  entry,
  isZh
}: { readonly entry: Pick<VideoLibraryEntry, "fit" | "notFit"> } & LocaleProps) {
  const t = await getTranslations("videos");
  const cols = [
    { key: "fit", title: t("fit"), items: isZh ? entry.fit.zh : entry.fit.en },
    { key: "notFit", title: t("notFit"), items: isZh ? entry.notFit.zh : entry.notFit.en }
  ];
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {cols.map((c) => (
        <div key={c.key} className="border border-hairline bg-surface p-4">
          <h3 className="m-0 text-[13px] font-semibold text-ink">{c.title}</h3>
          <ul className="mt-2.5 grid list-disc gap-1.5 pl-4 text-[13px] leading-[1.55] text-muted marker:text-subtle">
            {c.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function UsesList({
  found,
  missing,
  isZh
}: {
  readonly found: readonly VideoLibraryEntry[];
  readonly missing: readonly string[];
} & LocaleProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {found.map((e) => (
        <li key={e.id}>
          <Link
            href={`/videos/${e.id}`}
            className="inline-flex min-h-8 items-center gap-2 border border-hairline bg-surface px-3 py-1 text-[12.5px] text-ink transition-colors hover:border-accent-border hover:text-accent-text"
          >
            <Badge>{isZh ? VIDEO_LAYER_LABELS[e.layer].zh : VIDEO_LAYER_LABELS[e.layer].en}</Badge>
            <span className="min-w-0 truncate">{pick(e.title, isZh)}</span>
          </Link>
        </li>
      ))}
      {missing.map((id) => (
        <li
          key={id}
          className="inline-flex min-h-8 items-center border border-hairline px-3 py-1 font-mono text-[11.5px] text-subtle"
        >
          {id}
        </li>
      ))}
    </ul>
  );
}

export async function NeighborNav({
  prev,
  next,
  isZh
}: {
  readonly prev: NeighborEntry | undefined;
  readonly next: NeighborEntry | undefined;
} & LocaleProps) {
  const t = await getTranslations("videos");
  if (!prev && !next) return null;
  const cell =
    "group flex min-w-0 flex-col gap-1 border border-hairline bg-surface px-4 py-3 transition-colors hover:border-accent-border";
  return (
    <nav className="grid gap-3 sm:grid-cols-2" aria-label={`${t("prev")} / ${t("next")}`}>
      {prev ? (
        <Link href={`/videos/${prev.id}`} className={cell}>
          <span className="font-mono text-[11px] text-subtle">← {t("prev")}</span>
          <span className="truncate text-[14px] font-semibold text-ink group-hover:text-accent-text">
            {pick(prev.title, isZh)}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/videos/${next.id}`} className={`${cell} sm:text-right`}>
          <span className="font-mono text-[11px] text-subtle">{t("next")} →</span>
          <span className="truncate text-[14px] font-semibold text-ink group-hover:text-accent-text">
            {pick(next.title, isZh)}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
