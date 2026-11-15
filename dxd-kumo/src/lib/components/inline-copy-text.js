// Granular entry point for InlineCopyText, mirroring the upstream
// `@cloudflare/kumo/components/inline-copy-text` export shape.
import InlineCopyText from '../custom/InlineCopyText.svelte';

export { InlineCopyText };
export {
  COPIED_FEEDBACK_MS,
  KUMO_INLINE_COPY_TEXT_VARIANTS,
  KUMO_INLINE_COPY_TEXT_DEFAULT_VARIANTS,
  KUMO_INLINE_COPY_TEXT_STYLING,
} from '../custom/inline-copy-text-variants.js';
