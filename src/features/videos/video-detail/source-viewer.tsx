"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FileCode2, Folder } from "lucide-react";
import { useTranslations } from "next-intl";
import { CodeViewer } from "@/components/patterns/code-viewer";
import { ErrorState } from "@/components/patterns/state-views";
import { cn } from "@/lib/cn";
import type { SupportedCodeLang } from "@/lib/shiki";
import type { VideoSourceFile } from "@/registry/videos";
import { formatFileSize } from "../shared/format";

/** Files above this size are not fetched into the page; the zip has them. */
const MAX_INLINE_BYTES = 400_000;

function langOf(path: string): SupportedCodeLang {
  const p = path.toLowerCase();
  if (p.endsWith(".html")) return "html";
  if (p.endsWith(".css")) return "css";
  if (p.endsWith(".json")) return "json";
  if (p.endsWith(".md")) return "markdown";
  if (p.endsWith(".js") || p.endsWith(".mjs")) return "javascript";
  if (p.endsWith(".ts")) return "tsx";
  return "html";
}

type Load =
  | { readonly state: "loading" }
  | { readonly state: "error" }
  | { readonly state: "ready"; readonly text: string };

interface DirGroup {
  readonly dir: string;
  readonly files: readonly VideoSourceFile[];
}

/** Root documents first, then one group per folder; keeps the tree flat and easy to scan. */
function groupFiles(files: readonly VideoSourceFile[]): DirGroup[] {
  const map = new Map<string, VideoSourceFile[]>();
  for (const f of files) {
    const slash = f.path.lastIndexOf("/");
    const dir = slash < 0 ? "" : f.path.slice(0, slash);
    map.set(dir, [...(map.get(dir) ?? []), f]);
  }
  return [...map.entries()]
    .sort(([a], [b]) => (a === "" ? -1 : b === "" ? 1 : a.localeCompare(b)))
    .map(([dir, list]) => ({ dir, files: list }));
}

export interface SourceViewerProps {
  readonly sourceBase: string;
  readonly files: readonly VideoSourceFile[];
}

export function SourceViewer({ sourceBase, files }: SourceViewerProps) {
  const t = useTranslations("videos");
  const groups = useMemo(() => groupFiles(files), [files]);
  const initial =
    files.find((f) => f.path === "project/index.html")?.path ?? files[0]?.path ?? "";
  const [selected, setSelected] = useState(initial);
  const [load, setLoad] = useState<Load>({ state: "loading" });
  const [attempt, setAttempt] = useState(0);
  const cache = useRef(new Map<string, string>());

  const selectedFile = files.find((f) => f.path === selected);
  const tooLarge = (selectedFile?.size ?? 0) > MAX_INLINE_BYTES;

  useEffect(() => {
    if (!selected || tooLarge) return;
    const cached = cache.current.get(selected);
    if (cached !== undefined) {
      setLoad({ state: "ready", text: cached });
      return;
    }
    const ctrl = new AbortController();
    setLoad({ state: "loading" });
    fetch(`${sourceBase}/${selected}`, { signal: ctrl.signal })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then((text) => {
        cache.current.set(selected, text);
        setLoad({ state: "ready", text });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setLoad({ state: "error" });
      });
    return () => ctrl.abort();
  }, [selected, sourceBase, tooLarge, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  if (files.length === 0) return null;

  return (
    <div className="grid min-w-0 grid-cols-1 border border-hairline md:grid-cols-[240px_minmax(0,1fr)]">
      <nav
        aria-label={t("source")}
        className="max-h-[220px] overflow-y-auto border-b border-hairline bg-surface md:max-h-[560px] md:border-r md:border-b-0"
      >
        {groups.map((g) => (
          <div key={g.dir || "root"} className="py-1.5">
            {g.dir ? (
              <div className="flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] text-subtle">
                <Folder className="h-3 w-3 shrink-0" />
                <span className="truncate">{g.dir}</span>
              </div>
            ) : null}
            {g.files.map((f) => {
              const name = f.path.slice(f.path.lastIndexOf("/") + 1);
              const active = f.path === selected;
              return (
                <button
                  key={f.path}
                  type="button"
                  onClick={() => setSelected(f.path)}
                  title={f.path}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-1.5 border-l-2 py-1.5 pr-3 text-left font-mono text-[11.5px] transition-colors",
                    g.dir ? "pl-6" : "pl-3",
                    active
                      ? "border-accent-text bg-surface-hover font-semibold text-ink"
                      : "border-transparent text-muted hover:bg-surface-hover hover:text-ink"
                  )}
                >
                  <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  <span className="min-w-0 flex-1 truncate">{name}</span>
                  <span className="shrink-0 text-[10px] text-subtle tabular-nums">
                    {formatFileSize(f.size)}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="min-w-0">
        {tooLarge ? (
          <div className="px-6 py-14 text-center text-sm text-muted">{t("fileTooLarge")}</div>
        ) : load.state === "error" ? (
          <ErrorState title={t("fileFailed")} actionLabel={t("retry")} onRetry={retry} />
        ) : load.state === "loading" ? (
          <div className="grid gap-2 p-5" aria-busy="true">
            {[88, 64, 76, 52, 70].map((w, i) => (
              <div key={i} className="h-3 animate-pulse bg-surface" style={{ width: `${w}%` }} />
            ))}
          </div>
        ) : (
          <CodeViewer
            code={load.text}
            lang={langOf(selected)}
            title={selected}
            copyLabel={t("copy")}
            maxHeightClassName="max-h-[520px]"
            className="border-0"
          />
        )}
      </div>
    </div>
  );
}
