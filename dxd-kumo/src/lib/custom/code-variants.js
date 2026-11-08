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

// Styling metadata for the Code component (for AI/Figma plugin consumption)
export const KUMO_CODE_STYLING = {
  // Base semantic tokens used
  baseTokens: ['text-kumo-subtle'],
  // Typography and layout
  typography: {
    fontFamily: 'font-mono',
    fontSize: 'text-sm',
    lineHeight: 'leading-[20px]',
  },
  // Container dimensions
  dimensions: {
    margin: 'm-0',
    padding: 'p-0',
    width: 'w-auto',
  },
  // Border and background
  appearance: {
    borderRadius: 'rounded-none',
    border: 'border-none',
    background: 'bg-transparent',
  },
};

// Styling metadata for the CodeBlock component (for AI/Figma plugin consumption)
export const KUMO_CODEBLOCK_STYLING = {
  // Base semantic tokens used
  baseTokens: ['bg-kumo-base', 'border-kumo-fill'],
  // Container styling
  container: {
    minWidth: 'min-w-0',
    borderRadius: 'rounded-md',
    border: 'border border-kumo-fill',
    background: 'bg-kumo-base',
  },
  // Inner code element padding
  innerPadding: '[&>pre]:p-2.5',
  // Parsed dimensions
  dimensions: {
    borderRadius: 6, // md = 6px
    padding: 10, // p-2.5 = 10px
  },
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
