import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export interface Testimonial {
  readonly quote: string;
  readonly name: string;
  readonly role: string;
}

export interface TestimonialWallProps {
  readonly title: string;
  readonly description?: string;
  readonly featured: Testimonial;
  readonly items?: readonly Testimonial[];
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0] ?? "";
  const last = parts[parts.length - 1] ?? "";
  if (parts.length === 1) return Array.from(first).slice(-2).join("");
  return (Array.from(first)[0] ?? "") + (Array.from(last)[0] ?? "").toUpperCase();
}

function Person({ name, role, large }: { name: string; role: string; large?: boolean }) {
  return (
    <figcaption className="flex min-w-0 items-center gap-3 text-left">
      <Avatar className={cn(large ? "size-12" : "size-9")}>
        <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-medium">
          {initials(name)}
        </AvatarFallback>
      </Avatar>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium text-foreground">{name}</span>
        <span className="block truncate text-sm text-muted-foreground">{role}</span>
      </span>
    </figcaption>
  );
}

export function TestimonialWall({ title, description, featured, items = [] }: TestimonialWallProps) {
  const hasItems = items.length > 0;
  return (
    <section className="@container bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-4 py-16 @3xl:px-8 @3xl:py-24">
        <header className="mx-auto max-w-xl text-center">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-balance text-foreground @3xl:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-2 text-base text-balance text-muted-foreground @3xl:text-lg">{description}</p>
          ) : null}
        </header>

        <figure className={cn("mx-auto flex max-w-3xl flex-col items-center text-center", hasItems ? "mt-12 @3xl:mt-16" : "mt-10 @3xl:mt-14")}>
          <blockquote
            className={cn(
              "font-medium tracking-tight text-balance text-foreground",
              hasItems ? "text-xl leading-snug @3xl:text-3xl" : "text-2xl leading-snug @3xl:text-4xl"
            )}
          >
            {featured.quote}
          </blockquote>
          <div className="mt-8">
            <Person name={featured.name} role={featured.role} large />
          </div>
        </figure>

        {hasItems ? (
          <div className="mt-12 columns-1 gap-4 @2xl:columns-2 @4xl:columns-3 @3xl:mt-16">
            {items.map((item) => (
              <figure
                key={item.name}
                className="mb-4 flex break-inside-avoid flex-col gap-5 rounded-xl border border-border bg-card p-5 text-card-foreground"
              >
                <blockquote className="text-base leading-relaxed text-pretty">{item.quote}</blockquote>
                <Person name={item.name} role={item.role} />
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
