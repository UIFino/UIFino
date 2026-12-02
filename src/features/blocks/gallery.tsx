import type { BlockMeta } from "@/registry/blocks";
import { BlockCard } from "./block-card";

export function BlockGallery({ blocks }: { readonly blocks: readonly BlockMeta[] }) {
  if (!blocks.length) return null;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {blocks.map((meta) => (
        <BlockCard key={meta.name} meta={meta} />
      ))}
    </div>
  );
}
