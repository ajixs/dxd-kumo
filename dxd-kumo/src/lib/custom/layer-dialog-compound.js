// Compound (namespace) surface for the LayerDialog family:
//
//   <LayerDialog.Root>
//     <LayerDialog.Trigger>...</LayerDialog.Trigger>
//     <LayerDialog.Content>
//       <LayerDialog.Title>Title</LayerDialog.Title>
//       <LayerDialog.Body>...</LayerDialog.Body>
//     </LayerDialog.Content>
//   </LayerDialog.Root>
//
// `Object.assign` onto the root component is the compiler-safe way to build a
// member namespace in Svelte 5 — the same object stays renderable, with the
// parts attached as static members.
import LayerDialogRoot from './LayerDialogRoot.svelte';
import LayerDialogAlert from './LayerDialogAlert.svelte';
import LayerDialogTrigger from './LayerDialogTrigger.svelte';
import LayerDialogContent from './LayerDialogContent.svelte';
import LayerDialogTitle from './LayerDialogTitle.svelte';
import LayerDialogDescription from './LayerDialogDescription.svelte';
import LayerDialogBody from './LayerDialogBody.svelte';
import LayerDialogSeparator from './LayerDialogSeparator.svelte';
import LayerDialogAction from './LayerDialogAction.svelte';
import LayerDialogActions from './LayerDialogActions.svelte';

const LayerDialog = Object.assign(LayerDialogRoot, {
  Root: LayerDialogRoot,
  Alert: LayerDialogAlert,
  Trigger: LayerDialogTrigger,
  Content: LayerDialogContent,
  Title: LayerDialogTitle,
  Description: LayerDialogDescription,
  Body: LayerDialogBody,
  Separator: LayerDialogSeparator,
  Action: LayerDialogAction,
  Actions: LayerDialogActions,
});

export default LayerDialog;
export {
  LayerDialogRoot,
  LayerDialogAlert,
  LayerDialogTrigger,
  LayerDialogContent,
  LayerDialogTitle,
  LayerDialogDescription,
  LayerDialogBody,
  LayerDialogSeparator,
  LayerDialogAction,
  LayerDialogActions,
};
