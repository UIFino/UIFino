// vbrief [--wave=N] [id ...]: scaffold entries listed in content/videos/_plan/plan.json and
// write their BRIEF.md from the plan rows, so batches are planned as data instead of by hand.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { layerDir, parseArgs, isMain, REPO_ROOT } from './lib/paths.mjs';
import { scaffold } from './vnew.mjs';

const PLAN = join(REPO_ROOT, 'content', 'videos', '_plan', 'plan.json');

const list = (items) => items.map((x) => `  - ${x}`).join('\n');

export function briefMarkdown(row, palettes) {
  const p = palettes[row.palette];
  const palette = p
    ? `\`${row.palette}\`：底 ${p.bg}，字 ${p.ink}，次要字 ${p.muted}，线 ${p.line}，强调色 ${p.accent}`
    : '在 SPEC 里自定，写成具体色值';
  return `# BRIEF · ${row.id}

- **层**：${row.layer}
- **名称**：${row.title}
- **一句话**：${row.oneLiner}
- **要让 AI 学会**：${row.learn}
- **画布**：1920×1080，30 fps，${row.duration} 秒
- **目录起点**：${row.catalog.map((c) => `\`${c}\``).join('、')}。只取技法，不要它的演示文案和配色。
- **屏幕文案（逐字）**：中文「${row.copy.zh}」；英文「${row.copy.en}」。画面渲染中文版，英文写进变量默认值说明并保证代码能正确处理。
- **配色**：${palette}
- **字体**：${row.font}（本地 @font-face，见手册规则 6）
- **产品界面**：${row.needsProductUI ? '需要，见附加说明' : '不需要，不放任何产品截图'}
- **必须**：
${list(row.must)}
- **不许**：
${list(row.mustNot)}
`;
}

export function writeBriefs({ wave, ids }) {
  const plan = JSON.parse(readFileSync(PLAN, 'utf8'));
  const rows = plan.rows.filter((r) => (ids.length ? ids.includes(r.id) : wave === undefined || r.wave === wave));
  const done = [];
  for (const row of rows) {
    const dir = join(layerDir(row.layer), row.id);
    if (!existsSync(dir)) scaffold(row.layer, row.id, { duration: row.duration, palette: plan.palettes[row.palette] });
    writeFileSync(join(dir, 'BRIEF.md'), briefMarkdown(row, plan.palettes));
    done.push(dir);
  }
  return done;
}

if (isMain(import.meta.url)) {
  const { pos, flags } = parseArgs(process.argv.slice(2));
  const waveFlag = [...flags].find((f) => f.startsWith('wave='));
  const wave = waveFlag ? Number(waveFlag.slice(5)) : undefined;
  const done = writeBriefs({ wave, ids: pos });
  for (const d of done) console.log(`brief written: ${d}`);
  console.log(`${done.length} entr${done.length === 1 ? 'y' : 'ies'} ready for writers`);
}
