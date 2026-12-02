"use client";

import { useLocale } from "next-intl";
import { Badge } from "@/components/primitives/badge";
import { Link } from "@/i18n/navigation";
import { TOOL_STUDIOS } from "@/registry/tools";

export function ToolsOverviewView() {
  const locale = useLocale();
  const isZh = locale === "zh";

  const studios = TOOL_STUDIOS.map((studio) => ({
    num: studio.num,
    href: `/tools/${studio.id}`,
    title: isZh ? studio.nameZh : studio.nameEn,
    tag: studio.tag,
    desc: isZh ? studio.descZh : studio.descEn
  }));

  return (
    <div className="band-full">
      <section className="shell-wrap">
        <div className="grid grid-cols-1 gap-px bg-hairline md:grid-cols-2 xl:grid-cols-3">
          {studios.map((st) => (
            <div key={st.href} className="lined-cell">
              <Link
                href={st.href}
                className="group flex h-full flex-col justify-between gap-5 p-7 transition-colors hover:bg-surface"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow-mono text-accent-text">STUDIO {st.num}</span>
                    <Badge>{st.tag}</Badge>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-ink group-hover:text-accent-text">
                    {st.title}
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-[1.58] text-muted">{st.desc}</p>
                </div>

                <div className="font-mono-ui text-xs font-semibold text-ink">
                  {isZh ? "进入工作室 →" : "Open Studio →"}
                </div>
              </Link>
            </div>
          ))}

          <div className="lined-cell">
            <Link
              href="/mcp"
              className="group flex h-full flex-col justify-between gap-5 bg-surface/50 p-7 transition-colors hover:bg-surface"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow-mono text-accent-text">MCP + REGISTRY</span>
                  <Badge variant="accent">POST /api/mcp</Badge>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-ink group-hover:text-accent-text">
                  {isZh ? "接入到 AI 引擎" : "Connect AI Agents"}
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-muted">
                  {isZh
                    ? "五大工作室参数已通过 MCP 工具 compute_surface_tokens 与 shadcn 注册表实时向 AI 开放。"
                    : "All five studios are exposed live via MCP compute_surface_tokens and the shadcn registry."}
                </p>
              </div>
              <div className="font-mono-ui text-xs font-semibold text-accent-text">
                {isZh ? "前往接入到 AI →" : "Open Connect AI →"}
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
