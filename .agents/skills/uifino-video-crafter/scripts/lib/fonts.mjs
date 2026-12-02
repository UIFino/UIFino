// Font subsetting step shared by vgate and vpublish; runs inside the toolchain of the chosen runner.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SCRIPTS_DIR } from './paths.mjs';
import { runner } from './runner/index.mjs';

const SOURCE = readFileSync(join(SCRIPTS_DIR, 'lib', 'toolchain', 'subset-fonts.mjs'), 'utf8');

/** Shell snippet: install the subset script into the toolchain dir and run it on the project (cwd). */
export function fontStepScript(logFile) {
  const T = `${runner.root}/toolchain`;
  return `cat > ${T}/subset-fonts.mjs <<'SUBSET_FONTS_EOF'
${SOURCE}
SUBSET_FONTS_EOF
node ${T}/subset-fonts.mjs "$PWD" < /dev/null > ${logFile} || { echo "font subset failed" >&2; cat ${logFile}; exit 60; }
`;
}
