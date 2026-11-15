// Granular entry point for Empty, mirroring the upstream
// `@cloudflare/kumo/components/empty` export shape (named exports).
import Empty from '../custom/Empty.svelte';

export { Empty };
export {
  emptyVariants,
  KUMO_EMPTY_VARIANTS,
  KUMO_EMPTY_DEFAULT_VARIANTS,
} from '../custom/empty-variants.js';
