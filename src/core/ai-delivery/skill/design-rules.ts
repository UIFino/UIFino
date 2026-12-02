/**
 * The design rule set behind the skill, the `get_design_rules` tool and the
 * `/md/guides/design-rules.md` page. Rules are written as checks with a reason
 * and an escape hatch, so an agent can verify them and a project's own
 * DESIGN.md can overrule them.
 */

export interface DesignRule {
  readonly id: string;
  /** One imperative line, used verbatim in the short skill body. */
  readonly rule: string;
  readonly why: string;
  /** How to verify it in the finished work. */
  readonly check: string;
  readonly exception?: string;
}

export const DESIGN_RULES: readonly DesignRule[] = [
  {
    id: "contract",
    rule: "Follow the project's `DESIGN.md`. Colors, radii, spacing and type sizes come from its tokens.",
    why: "A page built from one token set reads as one product. Stray hex values and one-off sizes are what make generated UI look assembled from parts.",
    check: "Search the diff for raw hex colors and arbitrary pixel values outside the token files. There should be none in components.",
    exception: "Third-party brand marks keep their own colors."
  },
  {
    id: "radius",
    rule: "Use one radius scale. A nested element's radius is the outer radius minus the padding between them, never below zero.",
    why: "Mismatched corners are the fastest tell of machine-made UI: a 16px card holding a 16px button with 8px padding has visibly uneven gaps at every corner.",
    check: "List every `rounded-*` or `border-radius` value. Each one maps to a token, and nested pairs follow outer minus padding."
  },
  {
    id: "neutral",
    rule: "Keep at least 90% of every screen neutral. The accent color marks the primary action and the active state, nothing else.",
    why: "Accent color is a pointer. Spread across borders, icons, headings and backgrounds it stops pointing at anything.",
    check: "Squint at each screen: one primary action stands out, and removing the accent would not remove structure.",
    exception: "A style whose DESIGN.md is built on color blocks (neo-brutalism, bento) follows its own ratio."
  },
  {
    id: "contrast",
    rule: "Body text and controls reach 4.5:1 contrast in both themes, large headings 3:1. Measure muted text on the surface it actually sits on.",
    why: "Muted-on-muted text is the most common accessibility failure in dark themes and in cards placed on tinted sections.",
    check: "Compute the ratio for body, muted, placeholder and disabled text against their real backgrounds, in light and in dark."
  },
  {
    id: "decoration",
    rule: "No decoration that carries no information: gradient text, glow shadows, a pill badge above every headline, numbered eyebrows such as \"01 / Features\", fake browser chrome around screenshots, marquee logo strips, blinking status dots, cards inside cards.",
    why: "Each of these is a default that models reach for when they have nothing specific to say. Readers have learned to read them as filler.",
    check: "For every ornament ask what a user learns from it. If the answer is nothing, delete it and let the content sit on the grid.",
    exception: "Show a product screenshot by cropping it, bleeding it off an edge or fading it out, or show one key panel on its own."
  },
  {
    id: "content",
    rule: "Use real content. No invented metrics, customer logos, testimonials or star counts.",
    why: "Fabricated proof is a liability the user has to find and remove before shipping.",
    check: "Every number, name and quote traces back to the user's material. Where none exists the slot holds an obviously neutral placeholder and the hand-over note says so."
  },
  {
    id: "controls",
    rule: "Interactive elements are real controls (`button`, `a`, `input`) with a visible `:focus-visible` state and full keyboard access.",
    why: "A clickable `div` is invisible to keyboards and screen readers, and a missing focus ring strands keyboard users.",
    check: "Tab through the page: every action is reachable, the focus ring is always visible, Escape closes overlays."
  },
  {
    id: "states",
    rule: "Every view that loads data handles empty, loading and error, and survives long text.",
    why: "The happy path is a fraction of what users see. Layouts that only fit the demo data break on the first real record.",
    check: "Feed each list zero items, a slow response, a failed response and a 200-character name. Use `min-w-0`, truncation or wrapping where it breaks."
  },
  {
    id: "motion",
    rule: "Motion needs a job: a state change or spatial continuity. Never `transition: all`. Honor `prefers-reduced-motion`.",
    why: "Fade-and-slide on every section and a hover transition on every card are the generic default, and they cost attention without explaining anything.",
    check: "Name what each animation communicates. Keep durations in the 130-220 ms range for UI feedback and list the animated properties explicitly.",
    exception: "One deliberate signature moment per page is fine. Spend the boldness in one place."
  },
  {
    id: "numbers",
    rule: "Numbers that are compared (prices, metrics, table columns, timers) use `tabular-nums`.",
    why: "Proportional digits make columns jitter and counters shake as values change.",
    check: "Look at every table column and stat row with changing or aligned numbers."
  },
  {
    id: "icons",
    rule: "Icons are SVG from one icon set at one stroke weight. No emoji as icons.",
    why: "Emoji render differently per platform and mixed icon sets break rhythm.",
    check: "All icons import from the same library and share size and stroke tokens."
  },
  {
    id: "responsive",
    rule: "The layout works at 360px wide without horizontal scrolling, and zoom is never disabled.",
    why: "A third of visits are narrow screens, and blocked zoom locks out low-vision users.",
    check: "Resize to 360px, 768px and 1440px. No clipped content, no `user-scalable=no`, tap targets at least 40px."
  },
  {
    id: "comments",
    rule: "Delivered code carries no explanatory comments. Names do the explaining.",
    why: "Narrating comments are noise the user deletes by hand, and they date the code as generated.",
    check: "Remove comments that restate the line below them. Keep only the ones that record a non-obvious reason."
  }
];

function renderRule(rule: DesignRule, index: number): string {
  const lines = [
    `## ${index + 1}. ${rule.rule}`,
    "",
    `**Why.** ${rule.why}`,
    "",
    `**Check.** ${rule.check}`
  ];
  if (rule.exception) {
    lines.push("", `**Exception.** ${rule.exception}`);
  }
  return lines.join("\n");
}

/** Long form served at `/md/guides/design-rules.md` and by `get_design_rules`. */
export function buildDesignRulesMarkdown(): string {
  return [
    "# UIFino design rules",
    "",
    "Thirteen checks that separate designed UI from generated UI. A project's own `DESIGN.md` wins whenever it disagrees with a rule here. Treat the list as checks to run on finished work, not as a recipe: following all of it mechanically produces its own kind of sameness.",
    "",
    ...DESIGN_RULES.map((rule, index) => `${renderRule(rule, index)}\n`)
  ].join("\n");
}

/** Short form embedded in SKILL.md and the AGENTS.md snippet. */
export function buildDesignRulesList(): string {
  return DESIGN_RULES.map((rule) => `- ${rule.rule}`).join("\n");
}
