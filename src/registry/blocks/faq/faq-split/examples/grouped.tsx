import { FaqSplit } from "../faq-split";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const { title, description, contact, groupLabels, entries } = content[lang];
  const byId = new Map<string, (typeof entries)[number]>(entries.map((entry) => [entry.id, entry]));
  const pick = (ids: readonly string[]) =>
    ids.flatMap((id) => {
      const entry = byId.get(id);
      return entry ? [entry] : [];
    });
  return (
    <FaqSplit
      title={title}
      description={description}
      contact={contact}
      defaultOpen="wires"
      groups={[
        { id: "safety", label: groupLabels.safety, entries: pick(["insurance", "approval", "closure"]) },
        { id: "payments", label: groupLabels.payments, entries: pick(["wires", "international", "ach"]) },
        { id: "cards", label: groupLabels.cards, entries: pick(["limits", "lost-card", "team-cards"]) }
      ]}
    />
  );
}
