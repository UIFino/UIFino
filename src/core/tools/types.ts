/**
 * Contract shared by every generator in the tools channel.
 *
 * A generator is an engine (pure function: parameter values in, CSS out) plus a list of presets
 * in the registry. The page renders its controls from `params`, paints the preview from
 * `render()`, and builds the copyable code from the same declarations, so the preview and the
 * exported code can never drift apart.
 */

export interface ToolLocaleText {
  readonly zh: string;
  readonly en: string;
}

interface ParamBase {
  /** Key in the values record and in the page URL (`?size=24`). Lower camel case. */
  readonly id: string;
  readonly label: ToolLocaleText;
}

export interface NumberParamDef extends ParamBase {
  readonly kind: "number";
  readonly min: number;
  readonly max: number;
  readonly step: number;
  /** Shown after the value in the control, e.g. "px", "%", "°". */
  readonly unit?: string;
  readonly default: number;
}

export interface ColorParamDef extends ParamBase {
  readonly kind: "color";
  /** Six-digit hex, e.g. "#1d1d20". */
  readonly default: string;
}

export interface SelectParamDef extends ParamBase {
  readonly kind: "select";
  readonly options: readonly { readonly value: string; readonly label: ToolLocaleText }[];
  readonly default: string;
}

export interface ToggleParamDef extends ParamBase {
  readonly kind: "toggle";
  readonly default: boolean;
}

/** Integer seed for shapes drawn from randomness (waves, blobs); the page offers a dice button. */
export interface SeedParamDef extends ParamBase {
  readonly kind: "seed";
  readonly default: number;
}

export type ToolParamDef =
  | NumberParamDef
  | ColorParamDef
  | SelectParamDef
  | ToggleParamDef
  | SeedParamDef;

export type ToolParamValue = number | string | boolean;
export type ToolParamValues = Readonly<Record<string, ToolParamValue>>;

/** One CSS declaration in kebab case, e.g. ["background-size", "24px 24px"]. */
export type CssDeclaration = readonly [property: string, value: string];

export interface ToolSubject {
  /** Declarations for an element centered on the stage (a card, a button, a line of text). */
  readonly declarations: readonly CssDeclaration[];
  /** Text drawn inside the subject; omit for an empty box. */
  readonly text?: string;
}

export interface ToolRender {
  /** Declarations for the stage element that fills the preview or the wall card. */
  readonly stage: readonly CssDeclaration[];
  /** Optional element on top of the stage: what the user copies for surface or text tools. */
  readonly subject?: ToolSubject;
  /** Raw SVG markup for engines that draw shapes; offered as a downloadable .svg file. */
  readonly svg?: string;
  /**
   * Page color painted behind the stage in previews and wall cards only; never exported. For
   * effects that are see-through or fade out (waves, blobs, masked patterns), it stands in for
   * the user's own page.
   */
  readonly backdrop?: string;
  /** Whether the preview reads as light or dark, so text laid over it picks a readable color. */
  readonly tone: "light" | "dark";
}

export type ToolExportId = "css" | "tailwind" | "svg" | "html";

export interface ToolExport {
  readonly id: ToolExportId;
  readonly label: string;
  readonly language: "css" | "html" | "xml";
  readonly code: string;
  /** Present when the export can be downloaded as a file. */
  readonly filename?: string;
}

export interface ToolEngine {
  readonly id: string;
  readonly params: readonly ToolParamDef[];
  /** Pure: same values always give the same render. Values arrive already resolved and clamped. */
  readonly render: (values: ToolParamValues) => ToolRender;
}
