import { cn } from "@/lib/cn";

export interface BeatStripProps {
  readonly beats: readonly { readonly start: number; readonly duration: number }[];
  readonly className?: string;
  /** Segment height class; defaults to a thin bar. */
  readonly heightClassName?: string;
}

/** One segment per beat, width proportional to its duration. Decorative: the beats table carries the facts. */
export function BeatStrip({ beats, className, heightClassName = "h-1" }: BeatStripProps) {
  if (beats.length === 0) return null;
  return (
    <div aria-hidden="true" className={cn("flex w-full gap-px", className)}>
      {beats.map((beat) => (
        <span
          key={beat.start}
          style={{ flexGrow: Math.max(beat.duration, 0.01), flexBasis: 0 }}
          className={cn("min-w-px bg-gray-400", heightClassName)}
        />
      ))}
    </div>
  );
}
