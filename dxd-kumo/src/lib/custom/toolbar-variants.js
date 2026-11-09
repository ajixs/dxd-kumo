// Toolbar variant tokens — 1:1 port of upstream
// packages/kumo/src/components/toolbar/toolbar.tsx (variant + style exports).
import { cn } from '../../utils/cn.js';

/** @deprecated Toolbar size customization is deprecated. Omit `size` to use the default base size. */
export const KUMO_TOOLBAR_VARIANTS = {
  size: {
    xs: {
      classes: 'text-xs',
      description: 'Extra small toolbar for compact UIs',
    },
    sm: {
      classes: 'text-xs',
      description: 'Small toolbar for secondary controls',
    },
    base: {
      classes: 'text-base',
      description: 'Default toolbar size',
    },
    lg: {
      classes: 'text-base',
      description: 'Large toolbar for prominent controls',
    },
  },
};

/** @deprecated Toolbar size customization is deprecated. Omit `size` to use the default base size. */
export const KUMO_TOOLBAR_DEFAULT_VARIANTS = {
  size: 'base',
};

// Shared presentation for every toolbar control: the control itself owns no
// border/shadow/ring — the Toolbar root is the one grouped card. Focus raises
// the control above the shared borders.
// (upstream toolbar.tsx: TOOLBAR_CONTROL_STYLES)
export const TOOLBAR_CONTROL_STYLES = cn(
  'relative min-w-0 rounded-none border-0 bg-transparent shadow-none ring-0',
  'focus-within:z-2 focus:z-2 focus-visible:z-2 has-[:focus-visible]:z-2',
);
