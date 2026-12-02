import { runner } from './runner/index.mjs';

const DETECT = `${runner.root}/toolchain/impeccable/scripts/detect.mjs`;

export const impeccableStep = `if [ -f ${DETECT} ]; then
  rm -rf ../imp && cp -R . ../imp
  find ../imp -name '*.html' -not -path '*/assets/vendor/*' -exec perl -0pi -e 's{</?template[^>]*>}{}gi' {} +
  st impeccable bash -c 'cd ../imp && node ${DETECT} --json .'
else
  echo "missing 0" > ../out/raw/impeccable.stat
fi
`;

export function impeccableFindings(json) {
  const list = Array.isArray(json) ? json : json?.findings ?? [];
  const seen = new Set();
  const out = [];
  for (const f of list) {
    const file = String(f.file || '').replace(/\\/g, '/').replace(/^.*\/work\/[^/]+\/imp\//, '').replace(/^\.\//, '');
    const key = `${f.antipattern}|${file}|${f.line}|${f.snippet}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      code: f.antipattern || 'impeccable',
      severity: f.severity === 'error' ? 'error' : 'warning',
      message: `${f.name ? f.name + ': ' : ''}${f.snippet ? `"${String(f.snippet).slice(0, 80)}" ` : ''}${f.description || ''}`.trim(),
      where: `${file}:${f.line ?? 0}`,
    });
  }
  return out;
}
