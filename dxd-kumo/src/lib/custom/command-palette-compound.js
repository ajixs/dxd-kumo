// CommandPalette compound namespace untuk import granular.
import CommandPaletteRoot from './CommandPalette.svelte';
import CommandPaletteDialog from './CommandPaletteDialog.svelte';
import CommandPalettePanel from './CommandPalettePanel.svelte';
import CommandPaletteInput from './CommandPaletteInput.svelte';
import CommandPaletteList from './CommandPaletteList.svelte';
import CommandPaletteResults from './CommandPaletteResults.svelte';
import CommandPaletteItems from './CommandPaletteItems.svelte';
import CommandPaletteGroup from './CommandPaletteGroup.svelte';
import CommandPaletteGroupLabel from './CommandPaletteGroupLabel.svelte';
import CommandPaletteItem from './CommandPaletteItem.svelte';
import CommandPaletteResultItem from './CommandPaletteResultItem.svelte';
import CommandPaletteHighlightedText from './CommandPaletteHighlightedText.svelte';
import CommandPaletteEmpty from './CommandPaletteEmpty.svelte';
import CommandPaletteLoading from './CommandPaletteLoading.svelte';
import CommandPaletteFooter from './CommandPaletteFooter.svelte';

/** CommandPalette variant definitions (no user-facing variants; structure reserved). */
export const KUMO_COMMAND_PALETTE_VARIANTS = {};
export const KUMO_COMMAND_PALETTE_DEFAULT_VARIANTS = {};

const CommandPalette = Object.assign(CommandPaletteRoot, {
  Dialog: CommandPaletteDialog,
  Root: CommandPaletteRoot,
  Panel: CommandPalettePanel,
  Input: CommandPaletteInput,
  List: CommandPaletteList,
  Results: CommandPaletteResults,
  Items: CommandPaletteItems,
  Group: CommandPaletteGroup,
  GroupLabel: CommandPaletteGroupLabel,
  Item: CommandPaletteItem,
  ResultItem: CommandPaletteResultItem,
  HighlightedText: CommandPaletteHighlightedText,
  Empty: CommandPaletteEmpty,
  Loading: CommandPaletteLoading,
  Footer: CommandPaletteFooter,
});

export { CommandPalette, CommandPaletteHighlightedText };
export default CommandPalette;
