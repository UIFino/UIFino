"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Download, FileCode2, Folder, FolderOpen } from "lucide-react";
import { CodeViewer } from "@/components/patterns/code-viewer";
import { Badge } from "@/components/primitives/badge";
import { getDefaultVideoSourceFilePath } from "@/core/video-delivery";
import type { VideoExportFormat } from "@/core/video-engine";
import { cn } from "@/lib/cn";
import type { SupportedCodeLang } from "@/lib/shiki";
import type { VideoTemplateSpec } from "@/registry/videos";

export interface VideoSourceCodeViewProps {
  readonly video: VideoTemplateSpec;
  readonly files: Readonly<Record<string, string>>;
  readonly format: VideoExportFormat;
  readonly downloadHref: string;
  readonly activeSkinLabel: string;
  readonly isZh: boolean;
}

interface TreeEntry {
  readonly name: string;
  readonly path: string;
  readonly children: Map<string, TreeEntry>;
  isFile: boolean;
}

function buildTree(paths: readonly string[]): TreeEntry {
  const root: TreeEntry = { name: "", path: "", children: new Map(), isFile: false };
  for (const rawPath of paths) {
    const parts = rawPath.split("/").filter(Boolean);
    let cursor = root;
    let accum = "";
    parts.forEach((part, idx) => {
      accum = accum ? `${accum}/${part}` : part;
      let next = cursor.children.get(part);
      if (!next) {
        next = { name: part, path: accum, children: new Map(), isFile: false };
        cursor.children.set(part, next);
      }
      if (idx === parts.length - 1) {
        next.isFile = true;
      }
      cursor = next;
    });
  }
  return root;
}

function resolveLang(filePath: string): SupportedCodeLang {
  if (filePath.endsWith(".css")) return "css";
  if (filePath.endsWith(".json")) return "json";
  if (filePath.endsWith(".html")) return "vue";
  if (filePath.endsWith(".md") || filePath === "LICENSE") return "markdown";
  if (filePath.endsWith(".sh") || filePath.endsWith(".bash")) return "bash";
  return "tsx";
}

function sortChildren(children: Map<string, TreeEntry>): TreeEntry[] {
  return Array.from(children.values()).sort((a, b) => {
    const aDir = a.children.size > 0;
    const bDir = b.children.size > 0;
    if (aDir !== bDir) return aDir ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

function TreeBranch({
  node,
  depth,
  selectedPath,
  collapsedDirs,
  onToggleDir,
  onSelectFile
}: {
  readonly node: TreeEntry;
  readonly depth: number;
  readonly selectedPath: string;
  readonly collapsedDirs: ReadonlySet<string>;
  readonly onToggleDir: (dirPath: string) => void;
  readonly onSelectFile: (filePath: string) => void;
}) {
  const entries = sortChildren(node.children);

  return (
    <div className="grid">
      {entries.map((entry) => {
        const isDir = entry.children.size > 0;
        const isCollapsed = collapsedDirs.has(entry.path);
        const isSelected = entry.isFile && entry.path === selectedPath;

        if (isDir) {
          return (
            <div key={entry.path}>
              <button
                type="button"
                onClick={() => onToggleDir(entry.path)}
                className="text-muted hover:text-ink flex w-full cursor-pointer items-center gap-1.5 py-1.5 pr-2 font-mono text-[11.5px] transition-colors"
                style={{ paddingLeft: `${depth * 12 + 10}px` }}
              >
                {isCollapsed ? (
                  <ChevronRight className="h-3 w-3 shrink-0 opacity-70" />
                ) : (
                  <ChevronDown className="h-3 w-3 shrink-0 opacity-70" />
                )}
                {isCollapsed ? (
                  <Folder className="h-3.5 w-3.5 shrink-0 opacity-75" />
                ) : (
                  <FolderOpen className="text-accent-text h-3.5 w-3.5 shrink-0 opacity-85" />
                )}
                <span className="truncate font-medium">{entry.name}</span>
              </button>
              {!isCollapsed ? (
                <div className="border-hairline ml-3 border-l">
                  <TreeBranch
                    node={entry}
                    depth={Math.max(0, depth)}
                    selectedPath={selectedPath}
                    collapsedDirs={collapsedDirs}
                    onToggleDir={onToggleDir}
                    onSelectFile={onSelectFile}
                  />
                </div>
              ) : null}
            </div>
          );
        }

        return (
          <button
            key={entry.path}
            type="button"
            onClick={() => onSelectFile(entry.path)}
            className={cn(
              "flex w-full cursor-pointer items-center gap-1.5 border-r-2 py-1.5 pr-2.5 text-left font-mono text-[11.5px] transition-colors",
              isSelected
                ? "border-accent-text bg-surface-hover text-ink font-semibold"
                : "border-transparent text-muted hover:bg-surface-hover/50 hover:text-ink"
            )}
            style={{ paddingLeft: `${depth * 12 + 16}px` }}
          >
            <FileCode2
              className={cn(
                "h-3.5 w-3.5 shrink-0",
                isSelected ? "text-accent-text" : "opacity-65"
              )}
            />
            <span className="truncate">{entry.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export function VideoSourceCodeView({
  video,
  files,
  format,
  downloadHref,
  activeSkinLabel,
  isZh
}: VideoSourceCodeViewProps) {
  const filePaths = useMemo(
    () => Object.keys(files).sort((a, b) => a.localeCompare(b)),
    [files]
  );
  const defaultPath = useMemo(() => getDefaultVideoSourceFilePath(files), [files]);

  const [selectedPath, setSelectedPath] = useState<string>(defaultPath);
  const [collapsedDirs, setCollapsedDirs] = useState<ReadonlySet<string>>(() => new Set());

  const activePath = selectedPath in files ? selectedPath : defaultPath;
  const activeCode = files[activePath] ?? "";
  const rootTree = useMemo(() => buildTree(filePaths), [filePaths]);

  const toggleDir = (dirPath: string) => {
    setCollapsedDirs((prev) => {
      const next = new Set(prev);
      if (next.has(dirPath)) next.delete(dirPath);
      else next.add(dirPath);
      return next;
    });
  };

  return (
    <div className="border-hairline bg-surface grid grid-cols-1 overflow-hidden border lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="border-hairline bg-canvas flex flex-col border-b lg:border-r lg:border-b-0">
        <div className="border-hairline flex items-center justify-between gap-2 border-b px-3.5 py-2.5 font-mono text-[11px]">
          <span className="text-ink truncate font-semibold">{video.id}/</span>
          <Badge>{isZh ? `${filePaths.length} 文件` : `${filePaths.length} files`}</Badge>
        </div>

        <div className="max-h-[300px] overflow-y-auto py-1.5 lg:max-h-[calc(100dvh-var(--header-h)-140px)]">
          <TreeBranch
            node={rootTree}
            depth={0}
            selectedPath={activePath}
            collapsedDirs={collapsedDirs}
            onToggleDir={toggleDir}
            onSelectFile={setSelectedPath}
          />
        </div>
      </aside>

      <div className="min-w-0">
        <CodeViewer
          code={activeCode}
          lang={resolveLang(activePath)}
          title={activePath}
          copyLabel={isZh ? "复制当前文件" : "Copy File"}
          maxHeightClassName="max-h-[calc(100dvh-var(--header-h)-140px)]"
          className="border-0"
          headerRight={
            <div className="flex items-center gap-2">
              <Badge variant="accent" className="hidden font-mono text-[10px] sm:inline-flex">
                {format === "hyperframes"
                  ? "HyperFrames Apache-2.0"
                  : format === "remotion"
                    ? "Remotion"
                    : "Native MIT"}
              </Badge>
              <Badge className="hidden font-mono text-[10px] md:inline-flex">
                {activeSkinLabel}
              </Badge>
              <a
                href={downloadHref}
                download
                className="border-hairline bg-surface text-ink hover:border-accent-border inline-flex h-6 items-center gap-1 border px-2 font-mono text-[11px] transition-colors"
              >
                <Download className="h-3 w-3" />
                <span>{isZh ? "下载 .zip" : "Download .zip"}</span>
              </a>
            </div>
          }
        />
      </div>
    </div>
  );
}
