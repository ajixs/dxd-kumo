// Granular entry point — parity upstream
// `packages/kumo/src/components/badge/index.ts`, which exports:
//   export { Badge, KUMO_BADGE_BASE_STYLES, type BadgeVariant } from "./badge";
//
// NOTE: this is a NAMED export, not a default. The docs used to teach
// `import Badge from '@dxd/kumo/components/badge'`, which resolves to undefined.
export { default as Badge } from '../custom/Badge.svelte';
export {
  KUMO_BADGE_BASE_STYLES,
  KUMO_BADGE_VARIANTS,
  KUMO_BADGE_DOT_COLORS,
  KUMO_BADGE_DEFAULT_VARIANTS,
} from '../custom/badge-variants.js';
