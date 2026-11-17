// `Link` MUST be the compound namespace (`Link.ExternalIcon`), matching the
// barrel. Re-exporting `Link.svelte` directly made `Link.ExternalIcon`
// `undefined` through this path. Guarded by tests/granular-compound-parity.test.js.
import LinkCompound from '../custom/link-compound.js';

export { LinkCompound as Link };
export { default as LinkExternalIcon } from '../custom/LinkExternalIcon.svelte';
export { default as LinkProvider } from '../custom/LinkProvider.svelte';
export {
  linkVariants,
  KUMO_LINK_VARIANTS,
  KUMO_LINK_DEFAULT_VARIANTS,
} from '../custom/link-variants.js';
