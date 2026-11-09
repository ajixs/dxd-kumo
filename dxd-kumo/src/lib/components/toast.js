// Granular barrel for the Toast family (upstream: components/toast).
import Toasty from '../custom/Toasty.svelte';
import {
  useKumoToastManager,
  createKumoToastManager,
} from '../custom/toast-manager.svelte.js';

/** Alias for Toasty — provided for discoverability when migrating from other libraries. */
const ToastProvider = Toasty;

export { Toasty, ToastProvider, useKumoToastManager, createKumoToastManager };
export {
  toastVariants,
  KUMO_TOAST_VARIANTS,
  KUMO_TOAST_DEFAULT_VARIANTS,
  KUMO_TOAST_STYLING,
} from '../custom/toast-variants.js';
