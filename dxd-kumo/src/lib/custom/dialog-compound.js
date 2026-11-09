// Compound (namespace) surface for the Dialog family:
//
//   <Dialog.Root>
//     <Dialog.Trigger render={({ props }) => <Button {...props}>Open</Button>} />
//     <Dialog>
//       <Dialog.Title>Title</Dialog.Title>
//     </Dialog>
//   </Dialog.Root>
//
// `Object.assign` onto the root component is the compiler-safe way to build a
// member namespace in Svelte 5 — the same object stays renderable, with the
// parts attached as static members.
import DialogContent from './Dialog.svelte';
import DialogRoot from './DialogRoot.svelte';
import DialogTrigger from './DialogTrigger.svelte';
import DialogTitle from './DialogTitle.svelte';
import DialogDescription from './DialogDescription.svelte';
import DialogClose from './DialogClose.svelte';

const Dialog = Object.assign(DialogContent, {
  Root: DialogRoot,
  Trigger: DialogTrigger,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: DialogClose,
});

export default Dialog;
export {
  DialogContent,
  DialogRoot,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogClose,
};
