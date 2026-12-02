import { FaqSplit } from "../faq-split";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const { title, description, contact, entries } = content[lang];
  return (
    <FaqSplit
      title={title}
      description={description}
      contact={contact}
      groups={[{ id: "all", entries }]}
      defaultOpen="insurance"
    />
  );
}
