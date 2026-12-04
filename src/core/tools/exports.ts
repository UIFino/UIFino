import type { CssDeclaration, ToolExport, ToolRender } from "./types";

function block(selector: string, declarations: readonly CssDeclaration[]): string {
  const body = declarations.map(([prop, value]) => `  ${prop}: ${value};`).join("\n");
  return `${selector} {\n${body}\n}`;
}

/** The part users paste: the subject when the tool styles an element, otherwise the stage. */
function copyTarget(render: ToolRender): readonly CssDeclaration[] {
  return render.subject?.declarations ?? render.stage;
}

/**
 * Code exports shared by every generator: a plain CSS class, a Tailwind v4 utility with the same
 * declarations, and the SVG file when the engine draws one.
 */
export function buildToolExports(className: string, render: ToolRender): readonly ToolExport[] {
  const declarations = copyTarget(render);
  const exports: ToolExport[] = [
    {
      id: "css",
      label: "CSS",
      language: "css",
      code: block(`.${className}`, declarations)
    },
    {
      id: "tailwind",
      label: "Tailwind",
      language: "css",
      code: `/* Tailwind v4: add to your CSS, then use class="${className}" */\n${block(
        `@utility ${className}`,
        declarations
      )}`
    }
  ];
  if (render.svg) {
    exports.push({
      id: "svg",
      label: "SVG",
      language: "xml",
      code: render.svg,
      filename: `${className}.svg`
    });
  }
  return exports;
}

/** Inline `style` object for React from kebab-case declarations. */
export function declarationsToStyle(
  declarations: readonly CssDeclaration[]
): Record<string, string> {
  const style: Record<string, string> = {};
  for (const [prop, value] of declarations) {
    const key = prop.startsWith("--")
      ? prop
      : prop
          .replace(/^-(webkit|moz|ms)-/, (_, vendor: string) =>
            vendor === "ms" ? "ms-" : `${vendor[0]?.toUpperCase()}${vendor.slice(1)}-`
          )
          .replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    style[key] = value;
  }
  return style;
}
