import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import langBash from "shiki/langs/bash.mjs";
import langCss from "shiki/langs/css.mjs";
import langHtml from "shiki/langs/html.mjs";
import langJavascript from "shiki/langs/javascript.mjs";
import langJson from "shiki/langs/json.mjs";
import langMarkdown from "shiki/langs/markdown.mjs";
import langSvelte from "shiki/langs/svelte.mjs";
import langToml from "shiki/langs/toml.mjs";
import langTsx from "shiki/langs/tsx.mjs";
import langVue from "shiki/langs/vue.mjs";
import themeDark from "shiki/themes/github-dark-default.mjs";
import themeLight from "shiki/themes/github-light-default.mjs";

export type SupportedCodeLang =
  | "tsx"
  | "html"
  | "javascript"
  | "vue"
  | "svelte"
  | "css"
  | "markdown"
  | "json"
  | "toml"
  | "bash";

let highlighterPromise: Promise<HighlighterCore> | null = null;

function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [themeDark, themeLight],
      langs: [langTsx, langHtml, langJavascript, langVue, langSvelte, langCss, langMarkdown, langJson, langToml, langBash],
      engine: createJavaScriptRegexEngine()
    });
  }
  return highlighterPromise;
}

export async function highlightCode(code: string, lang: SupportedCodeLang): Promise<string> {
  const highlighter = await getHighlighter();
  return highlighter.codeToHtml(code, {
    lang,
    themes: {
      dark: "github-dark-default",
      light: "github-light-default"
    },
    defaultColor: false
  });
}
