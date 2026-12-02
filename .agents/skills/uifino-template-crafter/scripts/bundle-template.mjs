#!/usr/bin/env node
// UIFino Verbatim Multi-File Template Project Bundler (v2.0)
// Reads real modular files under src/registry/templates/<slug>/project/
// (synthesizing zero-lock-in Next.js 15 starter config OR single-page drop-in README),
// then writes src/registry/templates/<slug>/source.ts exporting filesSource.

import fs from "node:fs";
import path from "node:path";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node .agents/skills/uifino-template-crafter/scripts/bundle-template.mjs <template-slug>");
  process.exit(1);
}

const tplDir = path.resolve("src", "registry", "templates", slug);
const metaFile = path.join(tplDir, "meta.ts");
const projectDir = path.join(tplDir, "project");

if (!fs.existsSync(metaFile)) {
  console.error(`[FAIL] Missing meta.ts in ${tplDir}`);
  process.exit(1);
}
if (!fs.existsSync(projectDir)) {
  console.error(`[FAIL] Missing project/ directory in ${tplDir}`);
  process.exit(1);
}

const metaSrc = fs.readFileSync(metaFile, "utf8");
const kindMatch = metaSrc.match(/kind\s*:\s*["'](starter|page)["']/);
const nameMatch = metaSrc.match(/name\s*:\s*["']([^"']+)["']/);
const nameZhMatch = metaSrc.match(/nameZh\s*:\s*["']([^"']+)["']/);
const descEnMatch = metaSrc.match(/descEn\s*:\s*["']([^"']+)["']/);
const descZhMatch = metaSrc.match(/descZh\s*:\s*["']([^"']+)["']/);
const defaultModeMatch = metaSrc.match(/defaultMode\s*:\s*["'](dark|light)["']/);
const depsBlockMatch = metaSrc.match(/dependencies\s*:\s*\[([^\]]*)\]/);

const kind = kindMatch ? kindMatch[1] : "starter";
const titleEn = nameMatch ? nameMatch[1] : slug;
const titleZh = nameZhMatch ? nameZhMatch[1] : slug;
const descEn = descEnMatch ? descEnMatch[1] : "Clean multi-file frontend template.";
const descZh = descZhMatch ? descZhMatch[1] : "零黑盒绑定的纯净多文件前端工程模板。";
const defaultMode = defaultModeMatch ? defaultModeMatch[1] : "dark";

const extraDeps = depsBlockMatch
  ? [...depsBlockMatch[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1])
  : ["lucide-react"];

function collectFiles(dir, baseDir, acc = {}) {
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(fullPath, baseDir, acc);
    } else if (entry.isFile()) {
      const relPath = path.relative(baseDir, fullPath).split(path.sep).join("/");
      const raw = fs.readFileSync(fullPath, "utf8").replace(/\r\n/g, "\n").trim() + "\n";
      acc[relPath] = raw;
    }
  }
  return acc;
}

const collected = collectFiles(projectDir, projectDir);
const files = {};

if (kind === "starter") {
  const depMap = {
    next: "^15.2.0",
    react: "^19.0.0",
    "react-dom": "^19.0.0"
  };
  const PINNED_VERSIONS = {
    "lucide-react": "^0.511.0",
    motion: "^14.14.0",
    clsx: "^2.1.1",
    "tailwind-merge": "^3.3.0"
  };
  for (const dep of extraDeps) {
    if (!(dep in depMap)) {
      depMap[dep] = PINNED_VERSIONS[dep] ?? "latest";
    }
  }
  const sortedDeps = Object.fromEntries(
    Object.entries(depMap).sort(([a], [b]) => a.localeCompare(b))
  );

  files["package.json"] =
    collected["package.json"] ??
    JSON.stringify(
      {
        name: slug,
        version: "0.1.0",
        private: true,
        scripts: {
          dev: "next dev",
          build: "next build",
          start: "next start",
          typecheck: "tsc --noEmit"
        },
        dependencies: sortedDeps,
        devDependencies: {
          "@tailwindcss/postcss": "^4.0.9",
          "@types/node": "^22.13.0",
          "@types/react": "^19.0.10",
          "@types/react-dom": "^19.0.4",
          tailwindcss: "^4.0.9",
          typescript: "^5.8.2"
        }
      },
      null,
      2
    ) + "\n";

  files["tsconfig.json"] =
    collected["tsconfig.json"] ??
    JSON.stringify(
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
          plugins: [{ name: "next" }],
          paths: {
            "@/*": ["./src/*"]
          }
        },
        include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
        exclude: ["node_modules"]
      },
      null,
      2
    ) + "\n";

  files["postcss.config.mjs"] =
    collected["postcss.config.mjs"] ??
    `const config = {\n  plugins: {\n    "@tailwindcss/postcss": {}\n  }\n};\n\nexport default config;\n`;

  files["next.config.ts"] =
    collected["next.config.ts"] ??
    `import type { NextConfig } from "next";\n\nconst nextConfig: NextConfig = {\n  reactStrictMode: true\n};\n\nexport default nextConfig;\n`;

  files["README.md"] =
    collected["README.md"] ??
    `# ${titleEn} (${titleZh})\n\n${descZh}\n${descEn}\n\n## Quick Start\n\n\`\`\`bash\npnpm install\npnpm dev\n\`\`\`\n\n## Theme & AI Guardrails\n\n- Theme variables live in \`src/styles/tokens.css\` using unified \`--tpl-*\` tokens (\`data-theme="dark" | "light"\`).\n- Before adding new routes or components with Claude Code, Cursor, or Codex, ensure your agent reads \`./DESIGN.md\`.\n`;
} else {
  const depsCmd = extraDeps.length > 0 ? `pnpm add ${extraDeps.join(" ")}` : "# No extra packages required";
  files["README.md"] =
    collected["README.md"] ??
    `# ${titleEn} (${titleZh}) — Drop-In Single-Page Template\n\n${descZh}\n${descEn}\n\n## Drop Into an Existing Next.js + Tailwind v4 App (3 Steps)\n\n1. Install peer dependencies:\n   \`\`\`bash\n   ${depsCmd}\n   \`\`\`\n2. Import \`src/styles/tokens.css\` inside your app's \`globals.css\` (or map \`--tpl-*\` variables to your existing design tokens).\n3. Copy \`src/components/*\` and the page route under \`src/app/*/page.tsx\` into your project.\n\n## AI Guardrails\n\nRead \`DESIGN.md\` before extending or restyling this page with your AI coding tool.\n`;
}

if (collected["DESIGN.md"]) {
  files["DESIGN.md"] = collected["DESIGN.md"];
}

if (kind === "starter") {
  files["src/app/globals.css"] =
    collected["src/app/globals.css"] ??
    `@import "tailwindcss";\n@import "../styles/tokens.css";\n\nbody {\n  background: var(--tpl-canvas);\n  color: var(--tpl-ink);\n  font-family: var(--tpl-font-body, system-ui, sans-serif);\n  margin: 0;\n  -webkit-font-smoothing: antialiased;\n}\n`;

  files["src/app/layout.tsx"] =
    collected["src/app/layout.tsx"] ??
    `import type { Metadata } from "next";\nimport type { ReactNode } from "react";\nimport "./globals.css";\n\nexport const metadata: Metadata = {\n  title: ${JSON.stringify(`${titleEn} — ${titleZh}`)},\n  description: ${JSON.stringify(descEn)}\n};\n\nexport default function RootLayout({ children }: { readonly children: ReactNode }) {\n  return (\n    <html lang="en" data-theme="${defaultMode}">\n      <body>{children}</body>\n    </html>\n  );\n}\n`;
}

for (const [relPath, content] of Object.entries(collected)) {
  if (!(relPath in files)) {
    files[relPath] = content;
  }
}

const entriesCode = Object.entries(files)
  .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`)
  .join(",\n");

const out = `// Auto-generated by bundle-template.mjs — do not edit manually
export const filesSource: Readonly<Record<string, string>> = {
${entriesCode}
};
`;

const target = path.join(tplDir, "source.ts");
fs.writeFileSync(target, out, "utf8");
console.log(`[bundle-template] Generated ${target} (${Object.keys(files).length} files)`);
