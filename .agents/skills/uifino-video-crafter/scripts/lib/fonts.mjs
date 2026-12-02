// Mac-side font subsetting step shared by vgate and vpublish.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SCRIPTS_DIR } from './paths.mjs';
import { REMOTE_ROOT } from './remote.mjs';

const SOURCE = readFileSync(join(SCRIPTS_DIR, 'lib', 'remote', 'subset-fonts.mjs'), 'utf8');

/** Shell snippet: install the subset script into the toolchain dir and run it on the project (cwd). */
export function fontStepScript(logFile) {
  return `cat > ${REMOTE_ROOT}/toolchain/subset-fonts.mjs <<'SUBSET_FONTS_EOF'
${SOURCE}
SUBSET_FONTS_EOF
node ${REMOTE_ROOT}/toolchain/subset-fonts.mjs "$PWD" < /dev/null > ${logFile} || { echo "font subset failed" >&2; cat ${logFile}; exit 60; }
`;
}
