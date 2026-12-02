// What vsetup.mjs puts into the toolchain. Font slugs are the names projects use in assets/fonts/<slug>.woff2
// and the curated list of SKILL.md rule 6; each source is the variable TTF in github.com/google/fonts.

export const PACKAGES = {
  hyperframes: '0.10.8',
  'subset-font': '^2.4.0',
  // used by the impeccable detector when it scans static HTML
  'css-select': '^7.0.0',
  'css-tree': '^3.2.1',
  domutils: '^4.0.2',
  htmlparser2: '^12.0.0',
};

export const FONT_REPO = 'https://raw.githubusercontent.com/google/fonts/main/ofl';

export const FONT_SOURCES = {
  'noto-sans-sc': 'notosanssc/NotoSansSC[wght].ttf',
  'noto-serif-sc': 'notoserifsc/NotoSerifSC[wght].ttf',
  'ibm-plex-sans': 'ibmplexsans/IBMPlexSans[wdth,wght].ttf',
  'hanken-grotesk': 'hankengrotesk/HankenGrotesk[wght].ttf',
  'instrument-sans': 'instrumentsans/InstrumentSans[wdth,wght].ttf',
  'schibsted-grotesk': 'schibstedgrotesk/SchibstedGrotesk[wght].ttf',
  inter: 'inter/Inter[opsz,wght].ttf',
};

/** Environment every step script gets, besides PATH and the tool paths vsetup detects. */
export const STATIC_ENV = {
  // CI=1 stops `hyperframes check` from leaving a warm server behind; on Windows its working
  // directory lock keeps the next gate from replacing the work copy.
  CI: '1',
  HYPERFRAMES_SKIP_SKILLS: '1',
  HYPERFRAMES_NO_TELEMETRY: '1',
  DO_NOT_TRACK: '1',
  HYPERFRAMES_NO_UPDATE_CHECK: '1',
};
