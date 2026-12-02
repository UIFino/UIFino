"use client";

import { useTranslations } from "next-intl";
import { NativeSelect } from "@/components/primitives/select";
import { CLIENT_GROUPS } from "./client-groups";

interface ClientSelectProps {
  readonly selectedId: string;
  readonly onSelect: (id: string) => void;
}

export function ClientSelect({ selectedId, onSelect }: ClientSelectProps) {
  const t = useTranslations("mcp.setup");

  return (
    <NativeSelect
      aria-label={t("clientLabel")}
      value={selectedId}
      onChange={(event) => onSelect(event.target.value)}
      className="w-full"
    >
      {CLIENT_GROUPS.map((group) => (
        <optgroup key={group.kind} label={t(`kinds.${group.kind}`)}>
          {group.clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.formerName
                ? `${client.name} (${t("formerName", { name: client.formerName })})`
                : client.name}
            </option>
          ))}
        </optgroup>
      ))}
    </NativeSelect>
  );
}
