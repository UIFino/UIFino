import { CliError } from "./errors.mjs";

/** Options the registry applies: `skin` re-skins a template, `radius` sets a style's corner radius. */
export const OPTION_FLAGS = ["skin", "radius"];

/** `prefix` is the registry name prefix; videos are not registry items and have none. */
const KINDS = {
  brand: { prefix: "design-", writesDesign: true },
  style: { prefix: "style-", writesDesign: true },
  component: { prefix: "", writesDesign: false },
  template: { prefix: "tpl-", writesDesign: false },
  video: { prefix: undefined, writesDesign: false }
};

const KIND_ALIASES = {
  design: "brand",
  catalog: "brand",
  styles: "style",
  components: "component",
  block: "component",
  blocks: "component",
  tpl: "template",
  templates: "template",
  vid: "video",
  videos: "video"
};

export function normalizeKind(kind) {
  const lower = String(kind).toLowerCase();
  const canonical = KIND_ALIASES[lower] ?? lower;
  return KINDS[canonical] ? canonical : undefined;
}

export function registryNameFor(kind, id) {
  const { prefix } = KINDS[kind];
  return prefix === undefined ? undefined : `${prefix}${id}`;
}

export function resolveRef(ref) {
  const slash = ref.indexOf("/");
  if (slash === -1) {
    return { name: ref, writesDesign: /^(design|style)-/.test(ref) };
  }
  const kind = normalizeKind(ref.slice(0, slash));
  const id = ref.slice(slash + 1);
  if (!kind || id === "") {
    throw new CliError(`Unknown asset reference "${ref}".`, {
      hint: "Use <kind>/<id> with kind brand, style, component, template or video, or a bare registry name."
    });
  }
  return { name: registryNameFor(kind, id), writesDesign: KINDS[kind].writesDesign, kind, id };
}

export function buildQuery(flags) {
  const params = new URLSearchParams();
  for (const name of OPTION_FLAGS) {
    if (flags[name] !== undefined) params.set(name, flags[name]);
  }
  const query = params.toString();
  return query === "" ? "" : `?${query}`;
}
