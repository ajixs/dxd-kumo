// Granular barrel for the Dialog family (upstream: components/dialog).
import Dialog from '../custom/dialog-compound.js';
import DialogContent from '../custom/Dialog.svelte';
import DialogRoot from '../custom/DialogRoot.svelte';
import DialogTrigger from '../custom/DialogTrigger.svelte';
import DialogTitle from '../custom/DialogTitle.svelte';
import DialogDescription from '../custom/DialogDescription.svelte';
import DialogClose from '../custom/DialogClose.svelte';

export { Dialog, DialogContent, DialogRoot, DialogTrigger, DialogTitle, DialogDescription, DialogClose };
export {
  dialogVariants,
  KUMO_DIALOG_VARIANTS,
  KUMO_DIALOG_DEFAULT_VARIANTS,
  KUMO_DIALOG_STYLING,
} from '../custom/dialog-variants.js';
