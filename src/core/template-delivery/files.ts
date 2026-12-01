import type { StarterTemplateSpec } from "@/registry/templates/_taxonomy";
import { applyTemplateSkinToFiles, type ResolvedTemplateSkin } from "./skins";

interface FallbackRouteDescriptor {
  readonly path: string;
  readonly labelEn: string;
  readonly summaryEn: string;
}

function toRouteSlug(routeName: string): string {
  return routeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function deriveFallbackRoutes(template: StarterTemplateSpec): readonly FallbackRouteDescriptor[] {
  if (template.detailOverride?.routePages?.length) {
    return template.detailOverride.routePages.map((rp) => ({
      path: rp.path,
      labelEn: rp.labelEn,
      summaryEn: rp.summaryEn
    }));
  }

  return template.routes.map((routeName, idx) => {
    if (idx === 0) {
      return {
        path: "/",
        labelEn: routeName,
        summaryEn: `${template.name} primary entry view`
      };
    }
    const slug = toRouteSlug(routeName) || `route-${idx}`;
    return {
      path: template.kind === "page" ? `/#${slug}` : `/${slug}`,
      labelEn: routeName,
      summaryEn: `${routeName} view for ${template.name}`
    };
  });
}

function buildFallbackTokensCss(template: StarterTemplateSpec): string {
  return `/* ${template.name} (${template.skinLabel}) Design Tokens */
:root,
[data-theme="dark"] {
  --tpl-canvas: ${template.canvas};
  --tpl-surface: ${template.surface};
  --tpl-elevated: #1a1b20;
  --tpl-border: ${template.border};
  --tpl-ink: #f4f4f6;
  --tpl-muted: #9ca0aa;
  --tpl-accent: ${template.accent};
  --tpl-accent-fg: #ffffff;
}

[data-theme="light"] {
  --tpl-canvas: #faf9f6;
  --tpl-surface: #ffffff;
  --tpl-elevated: #f2efe9;
  --tpl-border: #e2dfd7;
  --tpl-ink: #141413;
  --tpl-muted: #5c5b55;
  --tpl-accent: ${template.accent};
  --tpl-accent-fg: #ffffff;
}
`;
}

function buildFallbackDesignMd(template: StarterTemplateSpec): string {
  return `# ${template.name} DESIGN.md

- Visual Baseline: ${template.skinLabel}
- Accent Token: \`${template.accent}\`
- Canvas / Surface / Border (Dark): \`${template.canvas}\` / \`${template.surface}\` / \`${template.border}\`

## Guardrails
1. Bind every surface, border, and ink value to \`--tpl-*\` CSS custom properties in \`src/styles/tokens.css\`.
2. Preserve crisp 1px architectural borders and strict \`tabular-nums\` alignment for metrics and prices.
3. Support seamless Dark / Light switching via \`data-theme="dark" | "light"\` without raw color overrides.
`;
}

function buildDraftPageFile(template: StarterTemplateSpec, route: FallbackRouteDescriptor): string {
  const safeName = route.labelEn.replace(/[^a-zA-Z0-9]+/g, "") || "Template";
  const prefix = route.path === "/" ? "../components/shell" : "../../components/shell";

  return `import { TemplateShell } from "${prefix}";

export default function ${safeName}Page() {
  return (
    <TemplateShell activePath="${route.path}">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--tpl-accent)]">
          ${route.path}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--tpl-ink)]">
          ${template.name} — ${route.labelEn}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--tpl-muted)]">
          ${route.summaryEn}
        </p>
      </section>
    </TemplateShell>
  );
}
`;
}

function buildSynthesizedStarterFiles(
  template: StarterTemplateSpec,
  deps: readonly string[]
): Record<string, string> {
  const routes = deriveFallbackRoutes(template);
  const depRecord: Record<string, string> = {
    next: "^15.2.0",
    react: "^19.0.0",
    "react-dom": "^19.0.0"
  };
  for (const dep of deps) {
    if (!(dep in depRecord)) {
      depRecord[dep] = "latest";
    }
  }

  const pkg = {
    name: template.id,
    version: "0.1.0",
    private: true,
    scripts: {
      dev: "next dev",
      build: "next build",
      start: "next start",
      typecheck: "tsc --noEmit"
    },
    dependencies: depRecord,
    devDependencies: {
      "@tailwindcss/postcss": "^4.0.0",
      "@types/node": "^22.0.0",
      "@types/react": "^19.0.0",
      "@types/react-dom": "^19.0.0",
      tailwindcss: "^4.0.0",
      typescript: "^5.7.0"
    }
  };

  const files: Record<string, string> = {
    "DESIGN.md": buildFallbackDesignMd(template),
    "README.md": `# ${template.name}\n\n${template.descEn}\n\n## Run Locally\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n`,
    "package.json": `${JSON.stringify(pkg, null, 2)}\n`,
    "tsconfig.json": `${JSON.stringify(
      {
        compilerOptions: {
          target: "ES2022",
          lib: ["dom", "dom.iterable", "esnext"],
          allowJs: false,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: "esnext",
          moduleResolution: "bundler",
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: "preserve",
          incremental: true,
          plugins: [{ name: "next" }]
        },
        include: ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
        exclude: ["node_modules"]
      },
      null,
      2
    )}\n`,
    "postcss.config.mjs": `const config = {\n  plugins: {\n    "@tailwindcss/postcss": {}\n  }\n};\n\nexport default config;\n`,
    "next.config.ts": `import type { NextConfig } from "next";\n\nconst nextConfig: NextConfig = {};\n\nexport default nextConfig;\n`,
    "src/styles/tokens.css": buildFallbackTokensCss(template),
    "src/app/globals.css": `@import "tailwindcss";\n@import "../styles/tokens.css";\n\nbody {\n  background-color: var(--tpl-canvas);\n  color: var(--tpl-ink);\n  font-family: var(--font-sans, system-ui, sans-serif);\n}\n`,
    "src/app/layout.tsx": `import type { Metadata } from "next";\nimport type { ReactNode } from "react";\nimport "./globals.css";\n\nexport const metadata: Metadata = {\n  title: "${template.name}",\n  description: "${template.descEn.replace(/"/g, '\\"')}"\n};\n\nexport default function RootLayout({ children }: { children: ReactNode }) {\n  return (\n    <html lang="en" data-theme="dark">\n      <body>{children}</body>\n    </html>\n  );\n}\n`,
    "src/components/shell.tsx": `import type { ReactNode } from "react";\n\nconst NAV_ITEMS = ${JSON.stringify(
      routes.map((r) => ({ path: r.path, label: r.labelEn }))
    )};\n\nexport function TemplateShell({\n  activePath,\n  children\n}: {\n  readonly activePath: string;\n  readonly children: ReactNode;\n}) {\n  return (\n    <div className="min-h-screen bg-[var(--tpl-canvas)] text-[var(--tpl-ink)]">\n      <header className="border-b border-[var(--tpl-border)] bg-[var(--tpl-surface)]">\n        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">\n          <span className="text-sm font-semibold">${template.name}</span>\n          <nav className="flex items-center gap-4 text-xs">\n            {NAV_ITEMS.map((item) => (\n              <a\n                key={item.path}\n                href={item.path}\n                className={\n                  item.path === activePath\n                    ? "font-semibold text-[var(--tpl-accent)]"\n                    : "text-[var(--tpl-muted)] hover:text-[var(--tpl-ink)]"\n                }\n              >\n                {item.label}\n              </a>\n            ))}\n          </nav>\n        </div>\n      </header>\n      <main>{children}</main>\n    </div>\n  );\n}\n`
  };

  for (const route of routes) {
    if (route.path.includes("#")) continue;
    const rel =
      route.path === "/"
        ? "src/app/page.tsx"
        : `src/app/${route.path.replace(/^\/+/, "")}/page.tsx`;
    files[rel] = buildDraftPageFile(template, route);
  }

  return files;
}

function buildSynthesizedSinglePageFiles(template: StarterTemplateSpec): Record<string, string> {
  const componentName = `${template.scene.replace(/[^a-zA-Z0-9]+/g, "") || "Template"}Section`;
  const capitalized = componentName.charAt(0).toUpperCase() + componentName.slice(1);

  return {
    "DESIGN.md": buildFallbackDesignMd(template),
    "src/styles/tokens.css": buildFallbackTokensCss(template),
    [`src/components/${template.scene}-sections.tsx`]: `export function ${capitalized}() {\n  return (\n    <section className="mx-auto max-w-5xl px-6 py-16 text-[var(--tpl-ink)]">\n      <div className="border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-8">\n        <span className="font-mono text-xs uppercase tracking-widest text-[var(--tpl-accent)]">\n          ${template.skinLabel}\n        </span>\n        <h2 className="mt-2 text-2xl font-semibold">${template.name}</h2>\n        <p className="mt-2 text-sm text-[var(--tpl-muted)]">${template.descEn}</p>\n      </div>\n    </section>\n  );\n}\n`,
    [`src/app/${template.scene}/page.tsx`]: `import "../../styles/tokens.css";\nimport { ${capitalized} } from "../../components/${template.scene}-sections";\n\nexport default function Page() {\n  return (\n    <main className="min-h-screen bg-[var(--tpl-canvas)]">\n      <${capitalized} />\n    </main>\n  );\n}\n`
  };
}

export function getTemplateDependencies(template: StarterTemplateSpec): readonly string[] {
  return template.dependencies && template.dependencies.length > 0
    ? template.dependencies
    : ["lucide-react"];
}

export function getTemplateFiles(
  template: StarterTemplateSpec,
  activeSkin?: ResolvedTemplateSkin
): Readonly<Record<string, string>> {
  const baseFiles =
    template.filesSource && Object.keys(template.filesSource).length > 0
      ? template.filesSource
      : template.kind === "starter"
        ? buildSynthesizedStarterFiles(template, getTemplateDependencies(template))
        : buildSynthesizedSinglePageFiles(template);

  return applyTemplateSkinToFiles(template, baseFiles, activeSkin);
}

export function getDefaultSourceFilePath(files: Readonly<Record<string, string>>): string {
  const keys = Object.keys(files).sort((a, b) => a.localeCompare(b));
  if (keys.includes("src/app/page.tsx")) return "src/app/page.tsx";
  const pageMatch = keys.find((k) => /^src\/app\/.*\/page\.tsx$/.test(k));
  if (pageMatch) return pageMatch;
  const tsxMatch = keys.find((k) => k.endsWith(".tsx"));
  if (tsxMatch) return tsxMatch;
  if (keys.includes("DESIGN.md")) return "DESIGN.md";
  return keys[0] ?? "";
}

interface TreeNode {
  readonly children: Map<string, TreeNode>;
  isFile: boolean;
}

function createTreeNode(): TreeNode {
  return { children: new Map(), isFile: false };
}

function renderTreeBranch(node: TreeNode, prefix: string): string[] {
  const entries = Array.from(node.children.entries()).sort(([nameA, nodeA], [nameB, nodeB]) => {
    const dirA = nodeA.children.size > 0;
    const dirB = nodeB.children.size > 0;
    if (dirA !== dirB) return dirA ? -1 : 1;
    return nameA.localeCompare(nameB);
  });

  const lines: string[] = [];
  entries.forEach(([name, child], idx) => {
    const isLast = idx === entries.length - 1;
    const connector = isLast ? "└── " : "├── ";
    const isDir = child.children.size > 0;
    lines.push(`${prefix}${connector}${name}${isDir ? "/" : ""}`);
    if (isDir) {
      const nextPrefix = `${prefix}${isLast ? "    " : "│   "}`;
      lines.push(...renderTreeBranch(child, nextPrefix));
    }
  });
  return lines;
}

export function formatTemplateDirectoryTree(
  templateId: string,
  files: Readonly<Record<string, string>>
): string {
  const root = createTreeNode();
  for (const rawPath of Object.keys(files)) {
    const parts = rawPath.replace(/\\/g, "/").split("/").filter(Boolean);
    let cursor = root;
    parts.forEach((part, idx) => {
      let next = cursor.children.get(part);
      if (!next) {
        next = createTreeNode();
        cursor.children.set(part, next);
      }
      if (idx === parts.length - 1) {
        next.isFile = true;
      }
      cursor = next;
    });
  }

  return [`${templateId}/`, ...renderTreeBranch(root, "")].join("\n");
}
