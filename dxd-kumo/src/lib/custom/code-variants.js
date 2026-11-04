// Variants for Code component
// Simple code display without syntax highlighting (deprecated)

import { cn } from '../../utils/cn.js';
import { resolveVariant } from '../../utils/resolve-variant.js';

export const KUMO_CODE_VARIANTS = {
  lang: {
    ts: { classes: '', description: 'TypeScript code' },
    tsx: { classes: '', description: 'TypeScript JSX code' },
    jsonc: { classes: '', description: 'JSON with comments' },
    bash: { classes: '', description: 'Shell/Bash commands' },
    css: { classes: '', description: 'CSS styles' },
  },
};

export const KUMO_CODE_DEFAULT_VARIANTS = {
  lang: 'ts',
};

export function codeVariants({
  lang = KUMO_CODE_DEFAULT_VARIANTS.lang,
}) {
  return cn(
    // Base styles
    'm-0 w-auto rounded-none border-none bg-transparent p-0 font-mono text-sm leading-[20px] text-kumo-subtle',
    // Apply lang-specific styles (fallback to default if lang not in map)
    resolveVariant(
      KUMO_CODE_VARIANTS.lang,
      lang,
      KUMO_CODE_DEFAULT_VARIANTS.lang,
    ).classes,
  );
}
