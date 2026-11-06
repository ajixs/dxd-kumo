import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

let highlighterPromise;

export function getCodeHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = (async () => {
      const [svelteLang, jsLang, tsLang, tsxLang, bashLang, cssLang, jsonLang, githubLight, vesper] = await Promise.all([
        import('shiki/langs/svelte.mjs'), import('shiki/langs/javascript.mjs'), import('shiki/langs/typescript.mjs'),
        import('shiki/langs/tsx.mjs'), import('shiki/langs/bash.mjs'), import('shiki/langs/css.mjs'), import('shiki/langs/json.mjs'),
        import('shiki/themes/github-light.mjs'), import('shiki/themes/vesper.mjs'),
      ]);
      return createHighlighterCore({
        themes: [githubLight.default, vesper.default],
        langs: [svelteLang.default, jsLang.default, tsLang.default, tsxLang.default, bashLang.default, cssLang.default, jsonLang.default],
        engine: createJavaScriptRegexEngine(),
      });
    })();
  }
  return highlighterPromise;
}

export const CODE_LANG_MAP = { svelte: 'svelte', js: 'javascript', ts: 'typescript', tsx: 'tsx', bash: 'bash', css: 'css', json: 'json', jsonc: 'json' };
