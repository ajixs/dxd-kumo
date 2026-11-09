// Compound (namespace) surface for the Toolbar family:
//
//   <Toolbar size="base">
//     <Toolbar.Input ... />
//     <Toolbar.Button ... />
//   </Toolbar>
//
// `Object.assign` onto the root component is the compiler-safe way to build a
// member namespace in Svelte 5 — the same object stays renderable, with the
// parts attached as static members (mirrors upstream Object.assign in
// toolbar.tsx).
import ToolbarRoot from './Toolbar.svelte';
import ToolbarButton from './ToolbarButton.svelte';
import ToolbarLink from './ToolbarLink.svelte';
import ToolbarInput from './ToolbarInput.svelte';
import ToolbarInputGroup from './ToolbarInputGroup.svelte';

const Toolbar = Object.assign(ToolbarRoot, {
  Button: ToolbarButton,
  Link: ToolbarLink,
  Input: ToolbarInput,
  InputGroup: ToolbarInputGroup,
});

export default Toolbar;
export { ToolbarRoot, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarInputGroup };
