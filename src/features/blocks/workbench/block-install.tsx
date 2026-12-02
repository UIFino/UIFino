"use client";

import { useEffect, useState } from "react";
import { Copy } from "lucide-react";
import { SegmentedControl } from "@/components/primitives/segmented";
import type { RadiusStop } from "@/core/tokens";
import { SITE_ORIGIN } from "@/core/site";
import { useClipboard } from "@/hooks/use-clipboard";

type PackageManager = "pnpm" | "npm" | "bun";

const RUNNER: Record<PackageManager, string> = { pnpm: "pnpm dlx", npm: "npx", bun: "bunx --bun" };

export interface BlockInstallProps {
  readonly name: string;
  readonly skin: string;
  readonly skinName: string;
  readonly radius: RadiusStop;
  readonly isZh: boolean;
}

export function BlockInstall({ name, skin, skinName, radius, isZh }: BlockInstallProps) {
  const { copy } = useClipboard();
  const [pm, setPm] = useState<PackageManager>("pnpm");
  const [origin, setOrigin] = useState(SITE_ORIGIN);

  useEffect(() => setOrigin(window.location.origin), []);

  const commands = [
    {
      key: "block",
      label: isZh ? "装区块" : "Add the block",
      command: `${RUNNER[pm]} shadcn@latest add ${origin}/r/blocks/${name}.json`
    },
    {
      key: "theme",
      label: isZh ? `换成 ${skinName} 皮肤（可选，会改写你的 shadcn 颜色变量）` : `Use the ${skinName} skin (optional, rewrites your shadcn colour variables)`,
      command: `${RUNNER[pm]} shadcn@latest add "${origin}/r/themes/${skin}.json?radius=${radius}"`
    }
  ];

  return (
    <section className="border-hairline bg-surface grid gap-4 border p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-ink text-sm font-medium">{isZh ? "安装" : "Install"}</h2>
        <SegmentedControl
          ariaLabel={isZh ? "包管理器" : "Package manager"}
          value={pm}
          onChange={setPm}
          options={[
            { value: "pnpm", label: "pnpm" },
            { value: "npm", label: "npm" },
            { value: "bun", label: "bun" }
          ]}
        />
      </div>
      {commands.map((item) => (
        <div key={item.key} className="grid gap-2">
          <p className="text-muted text-xs">{item.label}</p>
          <div className="border-hairline bg-canvas flex items-center gap-3 border px-3 py-2">
            <code className="text-body min-w-0 flex-1 truncate font-mono text-xs">{item.command}</code>
            <button
              type="button"
              onClick={() => void copy(item.command, isZh ? "已复制命令" : "Command copied")}
              className="text-muted hover:text-ink shrink-0 cursor-pointer"
              aria-label={isZh ? "复制命令" : "Copy command"}
            >
              <Copy className="size-4" />
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
