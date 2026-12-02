"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import { CLIENT_GROUPS } from "./client-groups";

interface ClientListProps {
  readonly selectedId: string;
  readonly onSelect: (id: string) => void;
}

export function ClientList({ selectedId, onSelect }: ClientListProps) {
  const t = useTranslations("mcp.setup");

  return (
    <nav aria-label={t("clientLabel")} className="flex flex-col py-2">
      {CLIENT_GROUPS.map((group) => (
        <div key={group.kind} className="flex flex-col pb-2">
          <div className="text-subtle px-5 pt-3 pb-1 text-xs">{t(`kinds.${group.kind}`)}</div>
          {group.clients.map((client) => {
            const selected = client.id === selectedId;
            return (
              <button
                key={client.id}
                type="button"
                aria-current={selected ? "true" : undefined}
                onClick={() => onSelect(client.id)}
                className={cn(
                  "flex min-w-0 cursor-pointer flex-col items-start gap-0.5 border-l-2 px-5 py-2 text-left text-[13px] transition-colors duration-140",
                  selected
                    ? "border-accent-text text-ink bg-gray-100 font-semibold"
                    : "text-muted hover:bg-surface-hover hover:text-ink border-transparent font-medium"
                )}
              >
                <span className="max-w-full break-words">{client.name}</span>
                {client.formerName ? (
                  <span className="text-subtle max-w-full text-[11.5px] font-normal break-words">
                    {t("formerName", { name: client.formerName })}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
