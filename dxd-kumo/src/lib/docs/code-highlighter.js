import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

let highlighterPromise;
const loadedLangs = new Map();

const LANG_LOADERS = {
  svelte: () => import('shiki/langs/svelte.mjs'),
  javascript: () => import('shiki/langs/javascript.mjs'),
  typescript: () => import('shiki/langs/typescript.mjs'),
  tsx: () => import('shiki/langs/tsx.mjs'),
  bash: () => import('shiki/langs/bash.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  json: () => import('shiki/langs/json.mjs'),
};

export async function getCodeHighlighter(lang = 'svelte') {
  if (!highlighterPromise) {
    highlighterPromise = (async () => {
      const [githubLight, vesper] = await Promise.all([
        import('shiki/themes/github-light.mjs'),
        import('shiki/themes/vesper.mjs'),
      ]);
      return createHighlighterCore({
        themes: [githubLight.default, vesper.default],
        langs: [],
        engine: createJavaScriptRegexEngine(),
      });
    })();
  }
  const highlighter = await highlighterPromise;
  const normalized = LANG_LOADERS[lang] ? lang : 'svelte';
  if (!loadedLangs.has(normalized)) {
    loadedLangs.set(
      normalized,
      (async () => {
        const mod = await LANG_LOADERS[normalized]();
        await highlighter.loadLanguage(mod.default);
      })(),
    );
  }
  await loadedLangs.get(normalized);
  return highlighter;
}

export const CODE_LANG_MAP = { svelte: 'svelte', js: 'javascript', ts: 'typescript', tsx: 'tsx', bash: 'bash', css: 'css', json: 'json', jsonc: 'json' };
