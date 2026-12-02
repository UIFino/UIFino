import { Clock, Mail, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export interface FaqEntry {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface FaqGroup {
  readonly id: string;
  readonly label?: string;
  readonly entries: readonly FaqEntry[];
}

export interface FaqContact {
  readonly title: string;
  readonly phone: string;
  readonly email: string;
  readonly hours: string;
  readonly actionLabel: string;
  readonly href: string;
}

export interface FaqSplitProps {
  readonly title: string;
  readonly description?: string;
  readonly groups: readonly FaqGroup[];
  readonly contact: FaqContact;
  readonly defaultOpen?: string;
}

const linkClass =
  "min-w-0 truncate rounded-sm text-foreground outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50";

export function FaqSplit({ title, description, groups, contact, defaultOpen }: FaqSplitProps) {
  return (
    <section className="@container bg-background text-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 @3xl:px-8 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @3xl:gap-16 @3xl:py-24">
        <div className="flex flex-col gap-8 @3xl:sticky @3xl:top-24 @3xl:self-start">
          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance @3xl:text-4xl">{title}</h2>
            {description ? (
              <p className="max-w-md text-base text-pretty text-muted-foreground">{description}</p>
            ) : null}
          </div>
          <div className="flex max-w-md flex-col gap-4 rounded-xl border bg-card p-5 text-card-foreground">
            <p className="font-medium">{contact.title}</p>
            <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={linkClass}>
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="size-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0">{contact.hours}</span>
              </li>
            </ul>
            <Separator />
            <Button asChild className="w-full">
              <a href={contact.href}>{contact.actionLabel}</a>
            </Button>
          </div>
        </div>
        <Accordion type="single" collapsible defaultValue={defaultOpen} className="min-w-0">
          {groups.map((group) => (
            <div key={group.id} className="flex flex-col gap-2 not-first:mt-10">
              {group.label ? <h3 className="text-sm font-medium text-muted-foreground">{group.label}</h3> : null}
              <div className="border-t">
                {group.entries.map((entry) => (
                  <AccordionItem key={entry.id} value={entry.id}>
                    <AccordionTrigger className="py-5 text-base font-medium text-balance hover:no-underline">
                      {entry.question}
                    </AccordionTrigger>
                    <AccordionContent className="max-w-prose text-base text-muted-foreground">
                      {entry.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </div>
            </div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
