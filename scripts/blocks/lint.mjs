#!/usr/bin/env node
/**
 * Static checks for shipped block code: theme-agnostic, density-aware, and free of the
 * patterns that make generated UI read as AI-made. Visual checks live in shoot.mjs.
 *
 * Usage: node scripts/blocks/lint.mjs [name...] [--json]
 * Exit code 1 when any error is found. Rule ids and messages are stable so agents can fix by id.
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { listBlocks, readBlockFiles, importsOf, ROOT } from "./lib.mjs";

const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const COLOR_UTIL =
  "bg|text|border|ring|fill|stroke|from|via|to|outline|shadow|decoration|divide|placeholder|caret|accent|ring-offset|border-[trblxy]";
const ALLOWED_PACKAGES = new Set(["react", "lucide-react", "motion", "cmdk", "recharts", "date-fns", "sonner"]);

/** Rules over raw source text. Each returns [{ line, message }]. */
const TEXT_RULES = [
  {
    id: "raw-color",
    level: "error",
    pattern: new RegExp(
      String.raw`#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(|\b(?:${COLOR_UTIL})-(?:${PALETTE})-\d{2,3}\b|\b(?:${COLOR_UTIL})-(?:white|black)\b|-\[(?:#|rgb|hsl|oklch)`,
      "g"
    ),
    message: "Hard-coded colour. Use shadcn tokens (bg-primary, text-muted-foreground, border-border…)."
  },
  {
    id: "dark-variant",
    level: "error",
    pattern: /\bdark:/g,
    message: "dark: variant in a block. Blocks must follow the theme variables, not branch on mode."
  },
  {
    id: "radius-arbitrary",
    level: "error",
    pattern: /\brounded(?:-[trblse]{1,2})?-(?:\[[^\]]+\]|2xl|3xl|4xl)/g,
    message: "Radius outside the --radius scale. Use rounded-sm / md / lg / xl / full."
  },
  {
    id: "spacing-arbitrary",
    level: "error",
    pattern: /\b-?(?:p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y|inset|inset-x|inset-y|top|right|bottom|left)-\[[0-9.]+(?:px|rem)\]/g,
    message: "Arbitrary spacing breaks density. Use the spacing scale (p-4, gap-3…)."
  },
  {
    id: "font-size-arbitrary",
    level: "error",
    pattern: /\btext-\[[0-9.]+(?:px|rem)\]/g,
    message: "Arbitrary font size. Use text-xs … text-7xl."
  },
  {
    id: "fake-chrome",
    level: "error",
    pattern: /traffic[-_ ]?light|window[-_ ]?controls?|browser[-_ ]?(?:frame|chrome|bar|window)|mac[-_ ]?window|address[-_ ]?bar/gi,
    message: "Fake browser/window chrome. Show the product UI itself: crop it, bleed it off the edge, or fade one side."
  },
  {
    id: "gradient-text",
    level: "error",
    pattern: /bg-clip-text[^"'`]*text-transparent|text-transparent[^"'`]*bg-clip-text/g,
    message: "Gradient text is an AI-slop tell."
  },
  {
    id: "font-family",
    level: "error",
    pattern: /\bfont-(?:serif|sans)\b|\bfont-\[|fontFamily/g,
    message: "Hard-coded font family. Use font-heading for headings; the skin decides serif or sans."
  },
  {
    id: "transition-all",
    level: "warn",
    pattern: /\btransition-all\b/g,
    message: "transition-all animates layout; name the properties (transition-colors, transition-opacity…)."
  },
  {
    id: "ornamental-motion",
    level: "warn",
    pattern: /\banimate-(?:pulse|ping|bounce)\b/g,
    message: "Looping animation on decoration. Only animate something that reflects real state."
  }
];

/** Rules over string literals and JSX text (what the user reads). */
const COPY_RULES = [
  {
    id: "numbered-label",
    level: "error",
    test: (s) => /^\s*(?:№|No\.)\s*\d/.test(s) || /^\s*0\d(?:\s*[/·—.-]|\s*$)/.test(s),
    message: "Decorative index label (01 / №3). Numbers only where the content is a real sequence."
  },
  {
    id: "placeholder-copy",
    level: "error",
    test: (s) => /lorem ipsum|\b(?:john|jane) doe\b|\bacme\b|techcorp|example\.com/i.test(s),
    message: "Placeholder copy. Write content that sounds like a real product."
  },
  {
    id: "emoji",
    level: "error",
    test: (s) => /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2728}]/u.test(s),
    message: "Emoji used as decoration or icon. Use lucide-react icons."
  },
  {
    id: "trailing-arrow",
    level: "warn",
    test: (s) => /(?:→|->|›|»)\s*$/.test(s),
    message: "Trailing arrow on link/button copy."
  },
  {
    id: "round-stat",
    level: "warn",
    test: (s) => /^\s*(?:10,?000\+|1M\+|99\.9+%|100%|24\/7)\s*$/.test(s),
    message: "Round vanity number. Use specific, plausible figures or drop the stat."
  }
];

function lineOf(text, index) {
  return text.slice(0, index).split("\n").length;
}

function scanComments(sf) {
  const text = sf.getFullText();
  const seen = new Set();
  const found = [];
  const collect = (ranges) => {
    for (const r of ranges ?? []) {
      if (seen.has(r.pos)) continue;
      seen.add(r.pos);
      found.push({ line: lineOf(text, r.pos), message: "Comment in shipped code. Name things clearly instead." });
    }
  };
  const visit = (node) => {
    collect(ts.getLeadingCommentRanges(text, node.pos));
    collect(ts.getTrailingCommentRanges(text, node.end));
    if (ts.isJsxExpression(node) && !node.expression) {
      const inner = text.slice(node.pos, node.end);
      if (/\/\*|\/\//.test(inner) && !seen.has(node.pos)) {
        seen.add(node.pos);
        found.push({ line: lineOf(text, node.pos), message: "JSX comment in shipped code." });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return found;
}

function scanCopy(sf) {
  const text = sf.getFullText();
  const strings = [];
  const visit = (node) => {
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      if (!ts.isImportDeclaration(node.parent) && !ts.isExportDeclaration(node.parent)) {
        strings.push({ value: node.text, pos: node.getStart(sf), isClass: looksLikeClassList(node.text) });
      }
    } else if (ts.isJsxText(node) && node.text.trim()) {
      strings.push({ value: node.text.trim(), pos: node.getStart(sf), isClass: false });
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  const issues = [];
  for (const s of strings) {
    if (s.isClass) {
      const cls = s.value.split(/\s+/);
      if (cls.includes("font-mono") && cls.includes("uppercase") && cls.some((c) => c.startsWith("tracking-"))) {
        issues.push({ id: "mono-caps-label", level: "error", line: lineOf(text, s.pos), message: "Tiny mono uppercase tracked label: the classic AI eyebrow. Drop it or use plain text." });
      }
      continue;
    }
    for (const rule of COPY_RULES) {
      if (rule.test(s.value)) issues.push({ id: rule.id, level: rule.level, line: lineOf(text, s.pos), message: `${rule.message} ("${s.value.slice(0, 40)}")` });
    }
  }
  return issues;
}

function looksLikeClassList(value) {
  return /(?:^|\s)(?:flex|grid|p[xy]?-|m[xy]?-|text-|bg-|rounded|border|gap-|w-|h-|items-|justify-)/.test(value);
}

function scanFakeChromeDots(text) {
  const dot = /rounded-full[^"'`]{0,60}?(?:size-(?:2|2\.5|3)|h-(?:2|2\.5|3) w-(?:2|2\.5|3))|(?:size-(?:2|2\.5|3)|h-(?:2|2\.5|3) w-(?:2|2\.5|3))[^"'`]{0,60}?rounded-full/g;
  const hits = [...text.matchAll(dot)].map((m) => m.index);
  for (let i = 0; i + 2 < hits.length; i += 1) {
    if (hits[i + 2] - hits[i] < 400) {
      return [{ id: "fake-chrome", level: "error", line: lineOf(text, hits[i]), message: "Three small dots in a row look like window traffic lights. Remove the fake chrome." }];
    }
  }
  return [];
}

function scanImports(text) {
  const issues = [];
  for (const spec of importsOf(text)) {
    if (spec.startsWith(".") || /^@\/components\/ui\/[a-z0-9-]+$/.test(spec) || spec === "@/lib/utils") continue;
    const pkg = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
    if (spec.startsWith("@/") || !ALLOWED_PACKAGES.has(pkg)) {
      issues.push({ id: "import", level: "error", line: 1, message: `Import "${spec}" is not allowed in a block. Use @/components/ui/*, @/lib/utils, relative files, or: ${[...ALLOWED_PACKAGES].join(", ")}.` });
    }
  }
  return issues;
}

function lintFile(file) {
  const text = file.content;
  const sf = ts.createSourceFile(file.rel, text, ts.ScriptTarget.Latest, true, file.rel.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const issues = (sf.parseDiagnostics ?? []).map((d) => ({
    id: "syntax",
    level: "error",
    line: lineOf(text, d.start ?? 0),
    message: `Syntax error: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}. This breaks the shared preview server for every block.`
  }));
  issues.push(...scanComments(sf).map((c) => ({ id: "comment", level: "error", ...c })));
  for (const rule of TEXT_RULES) {
    for (const m of text.matchAll(rule.pattern)) {
      issues.push({ id: rule.id, level: rule.level, line: lineOf(text, m.index), message: `${rule.message} (${m[0]})` });
    }
  }
  issues.push(...scanCopy(sf), ...scanFakeChromeDots(text), ...scanImports(text));
  return issues.map((i) => ({ ...i, file: file.rel }));
}

function lintBlock(block) {
  const files = readBlockFiles(block);
  const issues = files.flatMap(lintFile);
  if (!block.examples.includes("default")) {
    issues.push({ id: "structure", level: "error", file: "examples/", line: 0, message: "examples/default.tsx is required." });
  }
  if (!files.some((f) => f.rel === `${block.name}.tsx`)) {
    issues.push({ id: "structure", level: "error", file: `${block.name}.tsx`, line: 0, message: "Block entry file must be named after the folder." });
  }
  const radii = new Set();
  for (const f of files) for (const m of f.content.matchAll(/\brounded-(sm|md|lg|xl)\b/g)) radii.add(m[1]);
  if (radii.size > 3) {
    issues.push({ id: "radius-count", level: "warn", file: "*", line: 0, message: `${radii.size} radius steps (${[...radii].join(", ")}). One per role: container, control, pill.` });
  }
  return issues;
}

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const names = args.filter((a) => !a.startsWith("--"));
const blocks = listBlocks().filter((b) => names.length === 0 || names.includes(b.name));
if (names.length && blocks.length !== names.length) {
  console.error(`Unknown block: ${names.filter((n) => !blocks.some((b) => b.name === n)).join(", ")}`);
  process.exit(1);
}

const report = blocks.map((b) => ({ name: b.name, category: b.category, issues: lintBlock(b) }));
const errors = report.reduce((n, r) => n + r.issues.filter((i) => i.level === "error").length, 0);

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  for (const r of report) {
    if (!r.issues.length) continue;
    console.log(`\n${r.category}/${r.name}`);
    for (const i of r.issues) console.log(`  ${i.level === "error" ? "✗" : "!"} ${i.file}:${i.line} [${i.id}] ${i.message}`);
  }
  console.log(`\n${blocks.length} blocks, ${errors} errors`);
}
if (fs.existsSync(path.join(ROOT, "src/registry/blocks")) && errors > 0) process.exit(1);
