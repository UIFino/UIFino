"use client";

import { useEffect, useState } from "react";
import { CodeViewer } from "@/components/patterns/code-viewer";
import { Badge } from "@/components/primitives/badge";
import { cn } from "@/lib/cn";

interface RegistryFile {
  readonly path: string;
  readonly target: string;
  readonly content: string;
}

export interface BlockCodeProps {
  readonly name: string;
  readonly activeFile: string;
  readonly isZh: boolean;
  readonly onSelectFile: (file: string) => void;
}

/** Shows exactly what `npx shadcn add` installs: the files of /r/blocks/<name>.json. */
export function BlockCode({ name, activeFile, isZh, onSelectFile }: BlockCodeProps) {
  const [files, setFiles] = useState<readonly RegistryFile[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setFiles(null);
    setFailed(false);
    fetch(`/r/blocks/${encodeURIComponent(name)}.json`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((item: { files: RegistryFile[] }) => {
        if (!cancelled) setFiles(item.files);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [name]);

  if (failed) {
    return <p className="text-muted border-hairline border p-6 text-sm">{isZh ? "源码加载失败，刷新重试。" : "Source failed to load. Refresh to retry."}</p>;
  }
  if (!files) {
    return <div className="border-hairline bg-surface h-96 animate-pulse border" />;
  }

  const prefix = `components/blocks/${name}/`;
  const label = (file: RegistryFile) => file.target.replace(prefix, "");
  const current = files.find((f) => label(f) === activeFile) ?? files.find((f) => label(f) === `${name}.tsx`) ?? files[0];
  if (!current) return null;

  return (
    <CodeViewer
      code={current.content}
      lang="tsx"
      title={label(current)}
      copyLabel={isZh ? `复制 ${label(current)}` : `Copy ${label(current)}`}
      collapsible
      headerRight={
        <div className="flex flex-wrap gap-1.5">
          {files.map((file) => (
            <button key={file.target} type="button" onClick={() => onSelectFile(label(file))} className="cursor-pointer">
              <Badge className={cn("h-6", file === current && "border-accent-border text-accent-text")}>{label(file)}</Badge>
            </button>
          ))}
        </div>
      }
    />
  );
}
