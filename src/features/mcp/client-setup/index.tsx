"use client";

import { useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import { GRID_CLASS, SectionFrame } from "../section-frame";
import { ClientDetail } from "./client-detail";
import { ClientList } from "./client-list";
import { ClientSelect } from "./client-select";
import { DEFAULT_CLIENT_ID, findClient } from "./client-groups";

export function ClientSetup() {
  const t = useTranslations("mcp.setup");
  const [clientId, setClientId] = useQueryState(
    "client",
    parseAsString.withDefault(DEFAULT_CLIENT_ID)
  );
  const client = findClient(clientId);
  if (!client) return null;

  const select = (id: string) => void setClientId(id === DEFAULT_CLIENT_ID ? null : id);

  return (
    <SectionFrame title={t("title")}>
      <div className={`${GRID_CLASS} lg:grid-cols-[248px_minmax(0,1fr)]`}>
        <div className="bg-canvas min-w-0 px-5 py-4 sm:px-9 lg:hidden">
          <ClientSelect selectedId={client.id} onSelect={select} />
        </div>
        <div className="bg-canvas hidden min-w-0 lg:block">
          <ClientList selectedId={client.id} onSelect={select} />
        </div>
        <div className="bg-canvas min-w-0 px-5 py-5 sm:px-9 sm:py-6">
          <ClientDetail client={client} />
        </div>
      </div>
    </SectionFrame>
  );
}
