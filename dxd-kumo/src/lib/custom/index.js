// --- Banner ---
import Banner from './banner-compound.js';
import Breadcrumbs from './breadcrumbs-compound.js';
import BreadcrumbsLink from './BreadcrumbsLink.svelte';
import BreadcrumbsCurrent from './BreadcrumbsCurrent.svelte';
import BreadcrumbsSeparator from './BreadcrumbsSeparator.svelte';
import BreadcrumbsClipboard from './BreadcrumbsClipboard.svelte';
import Pagination from './pagination-compound.js';
import Toolbar from './toolbar-compound.js';
import ToolbarButton from './ToolbarButton.svelte';
import ToolbarLink from './ToolbarLink.svelte';
import ToolbarInput from './ToolbarInput.svelte';
import ToolbarInputGroup from './ToolbarInputGroup.svelte';
import LayerDialog from './layer-dialog-compound.js';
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
import Toasty from './Toasty.svelte';
import { useKumoToastManager, createKumoToastManager } from './toast-manager.svelte.js';
import PaginationInfo from './PaginationInfo.svelte';
import PaginationPageSize from './PaginationPageSize.svelte';
import PaginationControls from './PaginationControls.svelte';
import PaginationSeparator from './PaginationSeparator.svelte';
import BannerAction from './BannerAction.svelte';
export { Banner, BannerAction };
export { Breadcrumbs, BreadcrumbsLink, BreadcrumbsCurrent, BreadcrumbsSeparator, BreadcrumbsClipboard };
export { breadcrumbsVariants, KUMO_BREADCRUMBS_VARIANTS, KUMO_BREADCRUMBS_DEFAULT_VARIANTS } from './breadcrumbs-variants.js';
export { Pagination, PaginationInfo, PaginationPageSize, PaginationControls, PaginationSeparator };
export { Toolbar, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarInputGroup };
export { KUMO_TOOLBAR_VARIANTS, KUMO_TOOLBAR_DEFAULT_VARIANTS, TOOLBAR_CONTROL_STYLES } from './toolbar-variants.js';
export {
  LayerDialog,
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
export {
  layerDialogViewportClasses,
  layerDialogPopupClasses,
  KUMO_LAYER_DIALOG_VARIANTS,
  KUMO_LAYER_DIALOG_DEFAULT_VARIANTS,
} from './layer-dialog-variants.js';
export { Toasty, Toasty as ToastProvider, useKumoToastManager, createKumoToastManager };
export {
  toastVariants,
  KUMO_TOAST_VARIANTS,
  KUMO_TOAST_DEFAULT_VARIANTS,
  KUMO_TOAST_STYLING,
} from './toast-variants.js';
export {
  bannerVariants,
  KUMO_BANNER_VARIANTS,
  KUMO_BANNER_DEFAULT_VARIANTS,
  KUMO_BANNER_BASE_STYLES,
} from './banner-variants.js';

export { default as Icon } from './Icon.svelte';
export { ICON_PATHS } from './icon-paths.js';
export { default as Loader } from './Loader.svelte';
export { default as SkeletonLine } from './SkeletonLine.svelte';
export { loaderVariants, KUMO_LOADER_VARIANTS, KUMO_LOADER_DEFAULT_VARIANTS } from './loader-variants.js';
export { default as Tooltip } from './Tooltip.svelte';
export { default as TooltipProvider } from './TooltipProvider.svelte';
export { tooltipVariants, KUMO_TOOLTIP_VARIANTS, KUMO_TOOLTIP_DEFAULT_VARIANTS } from './tooltip-variants.js';
export { default as Button } from './Button.svelte';
export { buttonVariants, KUMO_BUTTON_VARIANTS, KUMO_BUTTON_DEFAULT_VARIANTS } from './button-variants.js';
export { default as ButtonGroup } from './ButtonGroup.svelte';
export { KUMO_BUTTON_GROUP_VARIANTS, KUMO_BUTTON_GROUP_DEFAULT_VARIANTS, KUMO_BUTTON_GROUP_STYLING } from './button-group-variants.js';
export { default as LinkButton } from './LinkButton.svelte';
// Compound (namespace) export: `<Link.ExternalIcon>`.
import Link from './link-compound.js';
import LinkExternalIcon from './LinkExternalIcon.svelte';
import LinkProvider from './LinkProvider.svelte';
export { Link, LinkExternalIcon, LinkProvider };
export { linkVariants, KUMO_LINK_VARIANTS, KUMO_LINK_DEFAULT_VARIANTS } from './link-variants.js';
export { default as Label } from './Label.svelte';
export { labelVariants, KUMO_LABEL_VARIANTS, KUMO_LABEL_DEFAULT_VARIANTS } from './label-variants.js';
export { default as KumoLocaleProvider } from './KumoLocaleProvider.svelte';
export { default as Field } from './Field.svelte';
export { fieldVariants, KUMO_FIELD_VARIANTS, KUMO_FIELD_DEFAULT_VARIANTS, normalizeFieldError, uniqueId } from './field-variants.js';
export { default as Input } from './Input.svelte';
export { default as InputArea } from './InputArea.svelte';
export { default as Textarea } from './InputArea.svelte';
export { inputVariants, KUMO_INPUT_VARIANTS, KUMO_INPUT_DEFAULT_VARIANTS } from './input-variants.js';
export { default as InputGroup } from './InputGroup.svelte';
export { default as InputGroupAddon } from './InputGroupAddon.svelte';
export { default as InputGroupButton } from './InputGroupButton.svelte';
export { default as InputGroupInput } from './InputGroupInput.svelte';
export { default as InputGroupSuffix } from './InputGroupSuffix.svelte';
export { INPUT_GROUP_SIZE, INPUT_GROUP_HAS_CLASSES, COMPACT_BUTTON_SIZE } from './input-group-variants.js';
export { default as Text } from './Text.svelte';
export { textVariants, KUMO_TEXT_VARIANTS, KUMO_TEXT_DEFAULT_VARIANTS, resolveTextElement, resolveTextSizeClasses, isCopyVariant } from './text-variants.js';
export { default as LayerCard } from './layer-card-compound.js';
export { default as LayerCardPrimary } from './LayerCardPrimary.svelte';
export { default as LayerCardSecondary } from './LayerCardSecondary.svelte';
export { layerCardVariants, KUMO_LAYER_CARD_VARIANTS, KUMO_LAYER_CARD_DEFAULT_VARIANTS } from './layer-card-variants.js';
export { default as Badge } from './Badge.svelte';
export { default as Grid } from './Grid.svelte';
export { default as GridItem } from './GridItem.svelte';
export { default as Meter } from './Meter.svelte';
// Compound (namespace) export: `<Collapsible.Root|Trigger|Panel|DefaultTrigger|DefaultPanel>`.
// The same imports keep the flat named exports below intact.
import Collapsible from './collapsible-compound.js';
import CollapsibleTrigger from './CollapsibleTrigger.svelte';
import CollapsiblePanel from './CollapsiblePanel.svelte';
import CollapsibleDefaultTrigger from './CollapsibleDefaultTrigger.svelte';
import CollapsibleDefaultPanel from './CollapsibleDefaultPanel.svelte';

export {
  Collapsible,
  CollapsibleTrigger,
  CollapsiblePanel,
  CollapsibleDefaultTrigger,
  CollapsibleDefaultPanel,
};
// Backwards-compatible alias for the raw panel part.
export { default as CollapsibleContent } from './CollapsiblePanel.svelte';
import Code from './code-compound.js';
export { Code };
export { KUMO_CODE_STYLING, KUMO_CODEBLOCK_STYLING } from './code-variants.js';
export { default as CodeBlock } from './CodeBlock.svelte';
export { default as CodeHighlighted } from './CodeHighlighted.svelte';
export { default as CloudflareLogo } from './CloudflareLogo.svelte';
export { default as PoweredByCloudflare } from './PoweredByCloudflare.svelte';
export { generateCloudflareLogoSvg } from './cloudflare-logo.js';
export { default as Surface } from './Surface.svelte';
export { surfaceVariants, KUMO_SURFACE_VARIANTS, KUMO_SURFACE_DEFAULT_VARIANTS } from './surface-variants.js';
import DropdownMenu from './dropdown-compound.js';
export { DropdownMenu };
export { dropdownVariants, KUMO_DROPDOWN_VARIANTS, KUMO_DROPDOWN_DEFAULT_VARIANTS } from './dropdown-variants.js';
import Popover from './popover-compound.js';
export { Popover };
export { popoverVariants, KUMO_POPOVER_VARIANTS, KUMO_POPOVER_DEFAULT_VARIANTS } from './popover-variants.js';
import Tabs from './tabs-compound.js';
export { Tabs };
export { tabsVariants, KUMO_TABS_VARIANTS, KUMO_TABS_DEFAULT_VARIANTS } from './tabs-variants.js';
import TableOfContents from './table-of-contents-compound.js';
export { TableOfContents };
export { useTableOfContentsActiveId } from './use-table-of-contents-active-id.svelte.js';
import Table from './table-compound.js';
export { Table };
export {
  KUMO_TABLE_VARIANTS,
  KUMO_TABLE_DEFAULT_VARIANTS,
  stickyColumnClasses,
} from './table-variants.js';
import InlineCopyText from './InlineCopyText.svelte';
export { InlineCopyText };
import Empty from './Empty.svelte';
export { Empty };
import ClipboardText from './ClipboardText.svelte';
export { ClipboardText };
import Flow from './flow-compound.js';
export { Flow };
export { flowVariants, KUMO_FLOW_VARIANTS, KUMO_FLOW_DEFAULT_VARIANTS } from './flow-variants.js';
export {
  FlowDiagram as FlowRoot,
  FlowNode as FlowNodePart,
  FlowParallel as FlowParallelPart,
  FlowList as FlowListPart,
  FlowAnchor as FlowAnchorPart,
} from './flow-compound.js';
export { default as Radio } from './radio-compound.js';
export {
  radioVariants,
  KUMO_RADIO_VARIANTS,
  KUMO_RADIO_DEFAULT_VARIANTS,
} from './radio-variants.js';
import Switch from './switch-compound.js';
export { Switch };
export {
  switchVariants,
  KUMO_SWITCH_VARIANTS,
  KUMO_SWITCH_DEFAULT_VARIANTS,
} from './switch-variants.js';
import Checkbox from './checkbox-compound.js';
export { Checkbox };
export {
  checkboxVariants,
  KUMO_CHECKBOX_VARIANTS,
  KUMO_CHECKBOX_DEFAULT_VARIANTS,
} from './checkbox-variants.js';
import Slider from './Slider.svelte';
export { Slider };
export {
  sliderVariants,
  KUMO_SLIDER_VARIANTS,
  KUMO_SLIDER_DEFAULT_VARIANTS,
} from './slider-variants.js';
import SelectRoot from './Select.svelte';
import SelectOption from './SelectOption.svelte';
import SelectGroup from './SelectGroup.svelte';
import SelectGroupLabel from './SelectGroupLabel.svelte';
import SelectSeparator from './SelectSeparator.svelte';

const Select = Object.assign(SelectRoot, {
  Option: SelectOption,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
});
export { Select, SelectOption, SelectGroup, SelectGroupLabel, SelectSeparator };
export {
  selectVariants,
  KUMO_SELECT_VARIANTS,
  KUMO_SELECT_DEFAULT_VARIANTS,
  KUMO_SELECT_TRIGGER_ICONS,
} from './select-variants.js';
export {
  tocVariants,
  KUMO_TABLE_OF_CONTENTS_VARIANTS,
  KUMO_TABLE_OF_CONTENTS_DEFAULT_VARIANTS,
  KUMO_TABLE_OF_CONTENTS_ITEM_BASE,
  KUMO_TABLE_OF_CONTENTS_NESTED_LIST_CLASSES,
} from './table-of-contents-variants.js';
import TagInput from './TagInput.svelte';
export { TagInput };
export {
  KUMO_TAG_INPUT_VARIANTS,
  KUMO_TAG_INPUT_DEFAULT_VARIANTS,
  KUMO_TAG_INPUT_STYLING,
} from './tag-input-variants.js';

import ComboboxRoot from './Combobox.svelte';
import ComboboxTriggerInput from './ComboboxTriggerInput.svelte';
import ComboboxTriggerValue from './ComboboxTriggerValue.svelte';
import ComboboxTriggerMultipleWithInput from './ComboboxTriggerMultipleWithInput.svelte';
import ComboboxContent from './ComboboxContent.svelte';
import ComboboxItem from './ComboboxItem.svelte';
import ComboboxEmpty from './ComboboxEmpty.svelte';
import ComboboxChip from './ComboboxChip.svelte';
import ComboboxList from './ComboboxList.svelte';
import ComboboxGroup from './ComboboxGroup.svelte';
import ComboboxGroupLabel from './ComboboxGroupLabel.svelte';
import ComboboxInput from './ComboboxInput.svelte';
import ComboboxValue from './ComboboxValue.svelte';
import ComboboxIcon from './ComboboxIcon.svelte';
import ComboboxTrigger from './ComboboxTrigger.svelte';
import ComboboxCollection from './ComboboxCollection.svelte';
import { createItems as comboboxCreateItems } from './combobox-items.js';
import { useFilter as comboboxUseFilter } from './combobox-filter.js';

const Combobox = Object.assign(ComboboxRoot, {
  TriggerInput: ComboboxTriggerInput,
  TriggerValue: ComboboxTriggerValue,
  TriggerMultipleWithInput: ComboboxTriggerMultipleWithInput,
  Content: ComboboxContent,
  Item: ComboboxItem,
  Empty: ComboboxEmpty,
  Chip: ComboboxChip,
  List: ComboboxList,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  Input: ComboboxInput,
  Collection: ComboboxCollection,
  Trigger: ComboboxTrigger,
  Value: ComboboxValue,
  Icon: ComboboxIcon,
  // Parity upstream: Combobox.createItems() / Combobox.useFilter()
  createItems: comboboxCreateItems,
  useFilter: comboboxUseFilter,
});
export {
  Combobox,
  ComboboxTriggerInput,
  ComboboxTriggerValue,
  ComboboxTriggerMultipleWithInput,
  ComboboxContent,
  ComboboxItem,
  ComboboxEmpty,
  ComboboxChip,
  ComboboxList,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxCollection,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxIcon,
};
export {
  KUMO_COMBOBOX_VARIANTS,
  KUMO_COMBOBOX_DEFAULT_VARIANTS,
  KUMO_COMBOBOX_TRIGGER_VALUE_ICONS,
  KUMO_COMBOBOX_TRIGGER_INPUT_ICONS,
  KUMO_COMBOBOX_SIZE_MIN_HEIGHT,
  KUMO_COMBOBOX_CHIP,
} from './combobox-variants.js';

import SensitiveInput from './SensitiveInput.svelte';
export { SensitiveInput };
export {
  KUMO_SENSITIVE_INPUT_VARIANTS,
  KUMO_SENSITIVE_INPUT_DEFAULT_VARIANTS,
} from './sensitive-input-variants.js';
export { useCopyFeedback } from './use-copy-feedback.svelte.js';

// --- Autocomplete ---
import AutocompleteRoot from './Autocomplete.svelte';
import AutocompleteInputGroup from './AutocompleteInputGroup.svelte';
import AutocompleteContent from './AutocompleteContent.svelte';
import AutocompleteList from './AutocompleteList.svelte';
import AutocompleteItem from './AutocompleteItem.svelte';
import AutocompleteGroupLabel from './AutocompleteGroupLabel.svelte';
import AutocompleteGroup from './AutocompleteGroup.svelte';
import AutocompleteSeparator from './AutocompleteSeparator.svelte';
import AutocompleteEmpty from './AutocompleteEmpty.svelte';
import AutocompleteCollection from './AutocompleteCollection.svelte';

const Autocomplete = Object.assign(AutocompleteRoot, {
  InputGroup: AutocompleteInputGroup,
  Content: AutocompleteContent,
  List: AutocompleteList,
  Item: AutocompleteItem,
  GroupLabel: AutocompleteGroupLabel,
  Group: AutocompleteGroup,
  Separator: AutocompleteSeparator,
  Empty: AutocompleteEmpty,
  // Parity upstream `Collection: AutocompleteBase.Collection`.
  Collection: AutocompleteCollection,
  // Parity upstream `useFilter: AutocompleteBase.useFilter`.
  useFilter: comboboxUseFilter,
});
export {
  Autocomplete,
  AutocompleteInputGroup,
  AutocompleteContent,
  AutocompleteList,
  AutocompleteItem,
  AutocompleteGroupLabel,
  AutocompleteGroup,
  AutocompleteSeparator,
  AutocompleteEmpty,
  AutocompleteCollection,
};
export {
  autocompleteVariants,
  KUMO_AUTOCOMPLETE_VARIANTS,
  KUMO_AUTOCOMPLETE_DEFAULT_VARIANTS,
  KUMO_AC_DEFAULT_VARIANTS,
} from './autocomplete-variants.js';
import DatePicker from './DatePicker.svelte';
export { DatePicker };
// Deprecated alias (upstream parity) — no docs page.
import DateRangePicker from './DateRangePicker.svelte';
export { DateRangePicker };
export {
  isDateDisabled,
  getMonthMatrix,
  addMonths,
  addDays,
  diffInDays,
  isSameDay,
  isBetweenDays,
} from './date-utils.js';

// --- CommandPalette ---
export {
  CommandPalette,
  CommandPaletteHighlightedText,
  KUMO_COMMAND_PALETTE_VARIANTS,
  KUMO_COMMAND_PALETTE_DEFAULT_VARIANTS,
} from './command-palette-compound.js';

// --- Dialog ---
import Dialog from './dialog-compound.js';
import DialogContent from './Dialog.svelte';
import DialogRoot from './DialogRoot.svelte';
import DialogTrigger from './DialogTrigger.svelte';
import DialogTitle from './DialogTitle.svelte';
import DialogDescription from './DialogDescription.svelte';
import DialogClose from './DialogClose.svelte';
export { Dialog, DialogContent, DialogRoot, DialogTrigger, DialogTitle, DialogDescription, DialogClose };
export {
  dialogVariants,
  KUMO_DIALOG_VARIANTS,
  KUMO_DIALOG_DEFAULT_VARIANTS,
  KUMO_DIALOG_STYLING,
} from './dialog-variants.js';

// --- Charts ---
export { ChartPalette, CHART_LIGHT_COLORS, CHART_DARK_COLORS, defaultValueFormat, escapeHtml } from './Color.js';
export { default as Chart } from './EChart.svelte';
export { default as ChartLegend } from './ChartLegend.svelte';
export { default as TimeseriesChart } from './TimeseriesChart.svelte';
export { default as SankeyChart } from './SankeyChart.svelte';
export { BubbleMap, ChoroplethMap } from './Maps.svelte';
export { default as GlobeMap } from './GlobeMap.svelte';

export { default as PageHeader } from './PageHeader.svelte';
export { default as DeleteResource } from './DeleteResource.svelte';
export {
  KUMO_DELETE_RESOURCE_VARIANTS,
  KUMO_DELETE_RESOURCE_DEFAULT_VARIANTS,
} from './delete-resource-variants.js';
export { default as ResourceList } from './ResourceList.svelte';

// Compound (namespace) export: `<Sidebar.Provider|Root|Header|Content|Footer|…>`.
import Sidebar from './sidebar-compound.js';
export { Sidebar };
export {
  SidebarRoot,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarLoading,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarSeparator,
  SidebarTrigger,
  SidebarClose,
  SidebarRail,
  SidebarResizeHandle,
  SidebarPanelIcon,
  SidebarMenuChevron,
  SidebarCollapsible,
  SidebarCollapsibleTrigger,
  SidebarCollapsibleContent,
  SidebarSlidingViews,
  SidebarSlidingView,
  useSidebar,
} from './sidebar-compound.js';
export {
  KUMO_SIDEBAR_VARIANTS,
  KUMO_SIDEBAR_DEFAULT_VARIANTS,
  KUMO_SIDEBAR_STYLING,
} from './sidebar-variants.js';

// Utility exports (upstream index.ts: `export { cn, safeRandomId } from "./utils/cn"`).
export { cn, safeRandomId } from '../../utils/cn.js';
