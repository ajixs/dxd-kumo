// Manual component registry — 1:1 dari TSDoc source (button.tsx).
// Sementara sampai ada generator otomatis dari source.
export const COMPONENT_REGISTRY = {
  Badge: {
    description: 'Small status label for categorizing or highlighting content.',
    props: [
      { name: 'variant', type: '"primary" | "secondary" | "error" | "warning" | "success" | "info" | "red" | "green" | "neutral" | "orange" | "purple" | "teal" | "blue" | "outline" | "beta" | "destructive" | "teal-subtle"', default: '"primary"', description: 'Semantic or color variant.' },
      { name: 'appearance', type: '"filled" | "dot"', default: '"filled"', description: 'Filled badge or outlined status dot.' },
      { name: 'icon', type: 'Snippet', default: '—', description: 'Optional icon snippet for filled badges; omitted for dot appearance.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Badge content.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes merged via cn().' },
    ],
  },
  ButtonGroup: {
    description: 'Joins a small set of tightly-coupled buttons into a single control — most commonly a split button.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'The tightly-coupled buttons, usually two `Button`s joined side by side.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes merged via `cn()`.' },
      { name: 'aria-label', type: 'string', default: '—', description: 'Accessible name for the group, required for the children when they are only icons.' },
    ],
  },
  Grid: {
    description: 'Responsive CSS grid layout container with preset column configurations.',
    props: [
      { name: 'variant', type: '"2up" | "side-by-side" | "2-1" | "1-2" | "1-3up" | "3up" | "4up" | "6up" | "1-2-4up"', default: '"2up"', description: 'Responsive column layout.' },
      { name: 'gap', type: '"none" | "sm" | "base" | "lg"', default: '"base"', description: 'Space between grid items.' },
      { name: 'mobileDivider', type: 'boolean', default: 'false', description: 'Show dividers between items on mobile for 4up layouts.' },
      { name: 'item', type: 'boolean', default: 'false', description: 'Render a GridItem cell.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Grid items.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes.' },
    ],
  },
  Meter: {
    description: 'Progress bar showing a measured value within a known range.',
    props: [
      { name: 'label*', type: 'string', default: 'required', description: 'Accessible label displayed above the track.' },
      { name: 'variant', type: '"primary" | "success" | "warning" | "error" | "info" | "neutral"', default: '"primary"', description: 'Semantic color applied to the indicator.' },
      { name: 'icon', type: 'Snippet', default: '—', description: 'Optional icon displayed beside the label.' },
      { name: 'value', type: 'number', default: '0', description: 'Current value clamped between min and max.' },
      { name: 'min', type: 'number', default: '0', description: 'Minimum value.' },
      { name: 'max', type: 'number', default: '100', description: 'Maximum value.' },
      { name: 'customValue', type: 'string', default: '—', description: 'Custom formatted value text instead of percentage.' },
      { name: 'showValue', type: 'boolean', default: 'true', description: 'Display the percentage next to the label.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the meter root.' },
      { name: 'trackClass', type: 'string', default: '—', description: 'Additional CSS classes for the track.' },
      { name: 'indicatorClass', type: 'string', default: '—', description: 'Additional CSS classes for the indicator.' },
    ],
  },
  Button: {
    description: 'Displays a button or a component that looks like a button.',
    props: [
      { name: 'children', type: 'ReactNode', default: '—', description: 'Content rendered inside the button.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes merged via `cn()`.' },
      { name: 'icon', type: 'Icon | ReactNode', default: '—', description: 'Icon from `@phosphor-icons/react` or a React element. Rendered before children.' },
      { name: 'loading', type: 'boolean', default: '—', description: 'Shows a loading spinner and disables interaction.' },
      { name: 'title', type: 'ReactNode', default: '—', description: 'When set, wraps the button in a Tooltip with this content.' },
      { name: 'shape', type: '"base" | "square" | "circle"', default: '"base"', description: 'Button shape. `square`/`circle` for icon-only actions.' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: '"base"', description: 'Button size.' },
      { name: 'variant', type: '"primary" | "secondary" | "ghost" | "destructive" | "secondary-destructive" | "outline"', default: '"secondary"', description: 'Visual style of the button.' },
      { name: 'disabled', type: 'boolean', default: '—', description: 'Disables interaction.' },
      { name: 'type', type: '"submit" | "reset" | "button"', default: '"button"', description: 'Native button type.' },
    ],
  },
  Label: {
    description: 'Label for form fields.',
    props: [
      { name: 'children', type: 'ReactNode', default: '—', description: 'The label content.' },
      { name: 'showOptional', type: 'boolean', default: 'false', description: 'Shows gray "(optional)" text after the label.' },
      { name: 'optionalLabel', type: 'ReactNode', default: '"(optional)"', description: 'Content shown when showOptional is true.' },
      { name: 'tooltip', type: 'ReactNode', default: '—', description: 'Tooltip content displayed next to the label via an info icon.' },
      { name: 'tooltipAriaLabel', type: 'string', default: '"More information"', description: 'Accessible label for the tooltip button.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes merged via `cn()`.' },
      { name: 'htmlFor', type: 'string', default: '—', description: 'The id of the form element this label is associated with.' },
      { name: 'asContent', type: 'boolean', default: 'false', description: 'When true, renders the inline content without the outer label element.' },
    ],
  },
  LinkButton: {
    description: 'Anchor element styled as a button.',
    props: [
      { name: 'children', type: 'ReactNode', default: '—', description: 'Content rendered inside the link button.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes merged via `cn()`.' },
      { name: 'href', type: 'string', default: '—', description: 'Link destination.' },
      { name: 'external', type: 'boolean', default: '—', description: 'When `true`, opens in a new tab with `rel="noopener noreferrer"`.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'When `true`, renders a disabled button instead of an anchor.' },
      { name: 'icon', type: 'Icon | ReactNode', default: '—', description: 'Icon from `@phosphor-icons/react` or a React element. Rendered before children.' },
      { name: 'shape', type: '"base" | "square" | "circle"', default: '"base"', description: 'Button shape.' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: '"base"', description: 'Button size.' },
      { name: 'variant', type: '"primary" | "secondary" | "ghost" | "destructive" | "secondary-destructive" | "outline"', default: '"ghost"', description: 'Visual style of the button.' },
      { name: 'title', type: 'ReactNode', default: '—', description: 'When set, wraps the link in a Tooltip with this content.' },
    ],
  },
  Loader: {
    description: 'Animated circular spinner for indicating loading states.',
    props: [
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes merged via `cn()`.' },
      { name: 'size', type: '"sm" | "base" | "lg" | number', default: '"base"', description: 'Size of the spinner. `sm` — 16px for inline use, `base` — 24px default, `lg` — 32px for prominent loading states, or a custom pixel number.' },
      { name: 'aria-label', type: 'string', default: '"Loading"', description: 'Accessible label announced by screen readers. Pass a translated string for internationalization.' },
    ],
  },
  Tooltip: {
    description: 'Accessible popup that shows additional information on hover/focus.',
    props: [
      { name: 'content', type: 'ReactNode', default: '—', description: 'Content to display inside the tooltip popup.' },
      { name: 'children', type: 'ReactNode', default: '—', description: 'Trigger element the tooltip attaches to.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes merged via `cn()`.' },
      { name: 'side', type: '"top" | "bottom" | "left" | "right"', default: '"top"', description: 'Preferred side of the trigger to render the tooltip.' },
      { name: 'align', type: '"start" | "center" | "end"', default: '"center"', description: 'Alignment on the axis perpendicular to `side`.' },
      { name: 'delay', type: 'number', default: '600', description: 'How long to wait before opening the tooltip, in milliseconds.' },
      { name: 'closeDelay', type: 'number', default: '0', description: 'How long to wait before closing the tooltip, in milliseconds.' },
      { name: 'disabled', type: 'boolean', default: '—', description: 'When `true`, renders children without the tooltip.' },
    ],
  },
  RefreshButton: {
    description: 'Icon-only refresh button with spinning animation while loading.',
    props: [
      { name: 'aria-label', type: 'string', default: '"Refresh"', description: 'Accessible label.' },
      { name: 'loading', type: 'boolean', default: '—', description: 'When `true`, the icon spins (`animate-refresh`).' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: '"base"', description: 'Button size.' },
    ],
  },
  Field: {
    description: 'Form field wrapper with label, description, and error display around any control.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'The form control element(s) to wrap (Input, Select, Checkbox, etc.).' },
      { name: 'label', type: 'string | Snippet', default: '—', description: 'The label content.' },
      { name: 'required', type: 'boolean', default: '—', description: 'When `true`, no indicator. When explicitly `false`, shows gray "(optional)".' },
      { name: 'labelTooltip', type: 'string | Snippet', default: '—', description: 'Tooltip content displayed next to the label via an info icon.' },
      { name: 'error', type: 'string | { message: string | Snippet; match: boolean | keyof ValidityState }', default: '—', description: 'String convenience or structured validation error matched against the wrapped control.' },
      { name: 'description', type: 'string | Snippet', default: '—', description: 'Helper text displayed below the control when no error object is present.' },
      { name: 'controlFirst', type: 'boolean', default: 'false', description: 'When `true`, places the control before the label (for checkbox/switch layouts).' },
      { name: 'hideLabel', type: 'boolean', default: 'false', description: 'When `true`, renders layout/description/error but skips the label element.' },
      { name: 'fieldId', type: 'string', default: 'generated', description: 'ID shared by the label and a context-aware child control.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes merged via `cn()`.' },
    ],
  },
  Input: {
    description: 'Text input with optional Field wrapper (label, description, error).',
    props: [
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes merged via cn().' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: '"base"', description: 'Input size.' },
      { name: 'variant', type: '"default" | "error"', default: '"default" (auto "error" when error prop is set)', description: 'Visual variant. Deprecated in favour of the `error` prop.' },
      { name: 'label', type: 'string | Snippet', default: '—', description: 'Label for the input (enables Field wrapper with label/description/error).' },
      { name: 'labelTooltip', type: 'string | Snippet', default: '—', description: 'Tooltip content to display next to the label via an info icon.' },
      { name: 'description', type: 'string | Snippet', default: '—', description: 'Helper text displayed below the input.' },
      { name: 'error', type: 'string | { message: string | Snippet; match: string }', default: '—', description: 'Error message or validation error object. Auto-applies error styling.' },
      { name: 'passwordManagerIgnore', type: 'boolean', default: 'false', description: 'Suppress browser extension password manager overlays on non-credential inputs.' },
    ],
  },
  InputArea: {
    description: 'Multi-line text input with optional Field wrapper (label, description, error) and auto-resize.',
    props: [
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes merged via cn().' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: '"base"', description: 'Input size.' },
      { name: 'variant', type: '"default" | "error"', default: '"default" (auto "error" when error prop is set)', description: 'Visual variant. Deprecated in favour of the `error` prop.' },
      { name: 'label', type: 'string | Snippet', default: '—', description: 'Label for the input (enables Field wrapper with label/description/error).' },
      { name: 'labelTooltip', type: 'string | Snippet', default: '—', description: 'Tooltip content to display next to the label via an info icon.' },
      { name: 'description', type: 'string | Snippet', default: '—', description: 'Helper text displayed below the textarea.' },
      { name: 'error', type: 'string | { message: string | Snippet; match: string }', default: '—', description: 'Error message or validation error object. Auto-applies error styling.' },
      { name: 'autoResize', type: 'boolean', default: 'false', description: 'Automatically resize the textarea based on its content.' },
      { name: 'minRows', type: 'number', default: '1', description: 'Minimum number of rows to display when autoResize is enabled.' },
      { name: 'maxRows', type: 'number', default: '—', description: 'Maximum number of rows to grow to when autoResize is enabled; content beyond this scrolls.' },
      { name: 'rows', type: 'number', default: '—', description: 'Initial number of rows when autoResize is disabled.' },
    ],
  },
  InputValidationMatch: {
    description: 'When using `error` as an object, the `match` property corresponds to HTML5 ValidityState values.',
    props: [
      { name: 'valueMissing', type: 'match key', default: '—', description: 'Required field is empty.' },
      { name: 'typeMismatch', type: 'match key', default: '—', description: 'Value does not match type (e.g., invalid email).' },
      { name: 'patternMismatch', type: 'match key', default: '—', description: 'Value does not match pattern attribute.' },
      { name: 'tooShort', type: 'match key', default: '—', description: 'Value shorter than minLength.' },
      { name: 'tooLong', type: 'match key', default: '—', description: 'Value longer than maxLength.' },
      { name: 'rangeUnderflow', type: 'match key', default: '—', description: 'Value less than min.' },
      { name: 'rangeOverflow', type: 'match key', default: '—', description: 'Value greater than max.' },
      { name: 'stepMismatch', type: 'match key', default: '—', description: 'Value does not match step attribute.' },
      { name: 'badInput', type: 'match key', default: '—', description: 'Value cannot be converted (e.g., non-numeric in number input).' },
      { name: 'customError', type: 'match key', default: '—', description: 'Custom validity message set via setCustomValidity().' },
      { name: 'valid', type: 'match key', default: '—', description: 'Element meets all validation constraints.' },
      { name: 'true', type: 'match key', default: '—', description: 'Always show error (for server-side validation).' },
    ],
  },
  InputGroup: {
    description: 'Compound input component for building inputs with icons, addons, inline suffixes, and action buttons.',
    props: [
      { name: 'label', type: 'string | Snippet', default: '—', description: 'Visible Field label. Pass a string or a `label` snippet for rich content.' },
      { name: 'description', type: 'string | Snippet', default: '—', description: 'Helper text displayed below the control (hidden when `error` is present).' },
      { name: 'error', type: 'string | { message, match }', default: '—', description: 'Validation error. A string always shows; an object matches browser `ValidityState` keys.' },
      { name: 'required', type: 'boolean', default: '—', description: 'When explicitly `false`, shows gray "(optional)" text after the label.' },
      { name: 'labelTooltip', type: 'string | Snippet', default: '—', description: 'Tooltip content displayed next to the label via an info icon.' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: '"base"', description: 'Controls height, padding, font size, and child icon size.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the input and every button in the group.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes for the group root. Remaining attributes are forwarded.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'InputGroupInput, InputGroupAddon, InputGroupButton, and InputGroupSuffix parts.' },
    ],
  },
  InputGroupInput: {
    description: 'The text input element. Inherits `size`, `disabled`, `error`, and `aria-describedby` from InputGroup context.',
    props: [
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes. Remaining attributes are forwarded to the native input.' },
    ],
  },
  InputGroupAddon: {
    description: 'Container for icons, text, or compact buttons positioned at the start or end of the input.',
    props: [
      { name: 'align', type: '"start" | "end"', default: '"start"', description: 'Position relative to the input.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Icons, text, spinners, or an InputGroupButton.' },
    ],
  },
  InputGroupButton: {
    description: 'Button for secondary actions like toggle, copy, or help. Renders inside an Addon in container mode, or standalone in individual/hybrid mode.',
    props: [
      { name: 'tooltip', type: 'string | Snippet', default: '—', description: 'When provided, wraps the button in a Tooltip. Automatically sets aria-label from a string value.' },
      { name: 'tooltipSide', type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: 'Preferred side for the tooltip popup.' },
      { name: 'variant', type: '"primary" | "secondary" | "ghost" | "destructive" | "secondary-destructive" | "outline"', default: '"ghost"', description: 'Button visual style. Defaults to ghost.' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: 'derived from group', description: 'One size down inside an Addon; matches the group size in individual mode.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes for the button.' },
    ],
  },
  InputGroupSuffix: {
    description: 'Inline text that flows seamlessly next to the typed value (e.g., `.workers.dev`).',
    props: [
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Suffix content.' },
    ],
  },
  Text: {
    description: 'Typography component for various heading and copy styles.',
    props: [
      { name: 'variant', type: '"heading" | "heading1" | "heading2" | "heading3" | "body" | "secondary" | "success" | "error" | "mono" | "mono-secondary"', default: '"body"', description: 'Text style variant. heading1-3 deprecated, use heading.' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: '"base"', description: 'Text size. heading: base 16px / lg 20px. mono: sm 13px / lg 14px.' },
      { name: 'bold', type: 'boolean', default: 'false', description: 'Bold font weight (only body variants: body, secondary, success, error).' },
      { name: 'truncate', type: 'boolean', default: 'false', description: 'Clip overflowing text with ellipsis. Adds truncate min-w-0.' },
      { name: 'as', type: '"h1"-"h6" | "p" | "span" | ...', default: 'body→p, mono/heading→span', description: 'HTML element override. Required for heading1-3.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Text content.' },
    ],
  },
  Link: {
    description: 'Styled anchor for inline text links: inline, current (inherits color), and plain variants, with Link.ExternalIcon and LinkProvider routing hooks.',
    props: [
      { name: 'variant', type: '"inline" | "current" | "plain"', default: '"inline"', description: 'Visual style: inline (link color + underline), current (inherits parent color + underline), plain (link color, no underline).' },
      { name: 'href', type: 'string', default: '—', description: 'Link destination. Use this for internal and external URLs alike.' },
      { name: 'render', type: 'Snippet<[props]>', default: '—', description: 'Snippet receiving the merged anchor props; bypasses LinkProvider for full control over the rendered element.' },
      { name: 'to', type: 'string', default: '—', description: 'Deprecated. Use href. Still resolves as a fallback and logs a dev warning.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes merged after the variant classes.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Link content.' },
    ],
  },
  LinkExternalIcon: {
    description: 'Arrow-out-of-box SVG marking links that open outside the current site. aria-hidden and sized 1em to sit inline with text.',
    props: [
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes (link-external-icon is always applied).' },
      { name: '...props', type: 'SVGProps<SVGSVGElement>', default: '—', description: 'Any other native SVG attribute (width, height, stroke-width, …).' },
    ],
  },
  LayerCard: {
    description: 'Card container for both simple surfaces and layered layouts.',
    props: [
      { name: 'layered', type: 'boolean', default: 'auto-detect', description: 'Layered mode (Secondary + Primary). Auto-detect dari children; set false/true untuk override manual.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Card content, or LayerCardSecondary + LayerCardPrimary.' },
      { name: 'className', type: 'string', default: "''", description: 'Additional CSS classes.' },
    ],
  },
  LayerCardPrimary: {
    description: 'Main content area of a layered card.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Primary content.' },
      { name: 'className', type: 'string', default: "''", description: 'Additional CSS classes.' },
    ],
  },
  LayerCardSecondary: {
    description: 'Header row of a layered card.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Header content.' },
      { name: 'className', type: 'string', default: "''", description: 'Additional CSS classes.' },
    ],
  },
  Icon: {
    description: 'Ikon Phosphor regular — 52 ikon lokal tanpa dependensi.',
    props: [
      { name: 'name', type: 'string', default: '—', description: 'Nama ikon (mis. "bell", "check", "arrow-right"). Lihat grid di halaman ini.' },
      { name: 'size', type: 'number', default: '16', description: 'Ukuran ikon dalam px (width & height).' },
      { name: 'variant', type: '"default" | "primary" | "success" | "danger"', default: '"default"', description: 'Warna semantik ikon.' },
      { name: 'class', type: 'string', default: "''", description: 'Kelas CSS tambahan (juga didukung `className`).' },
    ],
  },
  Collapsible: {
    description: 'Disclosure component for showing/hiding content with animated transitions.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Collapsible content including Trigger and Panel.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes for the root.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables interaction.' },
      { name: 'open', type: 'boolean', default: '—', description: 'Controlled open state when paired with `onOpenChange`; use `bind:open` for Svelte two-way state.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', default: '—', description: 'Controlled-state change request. The parent must update `open` to accept it.' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Initial open state when uncontrolled.' },
    ],
  },
  CollapsibleTrigger: {
    description: 'Button that toggles the collapsible panel visibility.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Trigger content.' },
      { name: 'render', type: 'Snippet<[props]>', default: '—', description: 'Custom trigger element. Terima props primitive (aria/handler) dan spread ke elemen sendiri; pengganti Svelte-native dari `render` prop upstream.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
    ],
  },
  CollapsiblePanel: {
    description: 'Container for collapsible content; shows/hides with animation. Rendering unstyled (parity dengan `Collapsible.Panel` upstream).',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Panel content.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
      { name: 'keepMounted', type: 'boolean', default: 'false', description: 'Keep the panel in the DOM when closed so internal state (input value, scroll) survives.' },
      { name: 'forceMount', type: 'boolean', default: 'false', description: 'Alias kompatibilitas lokal untuk `keepMounted` (meneruskan prop `forceMount` bits-ui).' },
    ],
  },
  CollapsibleDefaultTrigger: {
    description: 'Pre-styled trigger with text label and animated caret icon.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Trigger label text.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
    ],
  },
  CollapsibleDefaultPanel: {
    description: 'Pre-styled panel with left border accent and standard spacing.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Panel content.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
      { name: 'keepMounted', type: 'boolean', default: 'false', description: 'Keep the panel in the DOM when closed so internal state (input value, scroll) survives.' },
      { name: 'forceMount', type: 'boolean', default: 'false', description: 'Alias kompatibilitas lokal untuk `keepMounted` (meneruskan prop `forceMount` bits-ui).' },
    ],
  },
  Code: {
    description: 'Simple code display without syntax highlighting. Deprecated — use CodeHighlighted for highlighted code.',
    props: [
      { name: 'code', type: 'string', default: '—', description: 'Code string to display.' },
      { name: 'lang', type: '"ts" | "tsx" | "jsonc" | "bash" | "css"', default: '"ts"', description: 'Language hint for the code content.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
      { name: 'style', type: 'CSS properties', default: '—', description: 'Inline styles.' },
    ],
  },
  CodeBlock: {
    description: 'Code in a bordered container with surface background. Deprecated — use CodeHighlighted for highlighted code.',
    props: [
      { name: 'code', type: 'string', default: '—', description: 'Code string to display.' },
      { name: 'lang', type: '"ts" | "tsx" | "jsonc" | "bash" | "css"', default: '"ts"', description: 'Language hint for the code content.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
    ],
  },
  CloudflareLogo: {
    description: 'Cloudflare logo as an inline SVG, in glyph or full wordmark form.',
    props: [
      { name: 'variant', type: '"glyph" | "full"', default: '"full"', description: 'Glyph is the cloud mark only; full adds the CLOUDFLARE wordmark.' },
      { name: 'color', type: '"color" | "black" | "white"', default: '"color"', description: 'Brand colors, solid black, or solid white for dark backgrounds.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes, typically for width. Remaining SVG attributes are forwarded.' },
    ],
  },
  PoweredByCloudflare: {
    description: '"Powered by Cloudflare" badge linking to cloudflare.com.',
    props: [
      { name: 'color', type: '"color" | "black" | "white"', default: '"color"', description: 'Color scheme for the glyph and badge.' },
      { name: 'href', type: 'string', default: '"https://www.cloudflare.com"', description: 'Link destination. Opens in a new tab with rel="noopener noreferrer".' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
    ],
  },
  DropdownMenu: {
    description: 'Accessible action menu anchored to a trigger.',
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Bindable open state.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', default: '—', description: 'Called when the primitive requests an open-state change.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Trigger, content, and other compound parts.' },
    ],
  },
  DropdownMenuTrigger: {
    description: 'Button that opens or closes the dropdown.',
    props: [
      { name: 'render', type: 'Snippet<[props]>', default: '—', description: 'Custom trigger snippet that spreads primitive props.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the trigger.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional trigger classes.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Default trigger content.' },
    ],
  },
  DropdownMenuContent: {
    description: 'Portalled, positioned and styled dropdown surface.',
    props: [
      { name: 'side', type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: 'Preferred popup side.' },
      { name: 'align', type: '"start" | "center" | "end"', default: '"start"', description: 'Popup alignment.' },
      { name: 'sideOffset', type: 'number', default: '8', description: 'Distance from the trigger.' },
      { name: 'forceMount', type: 'boolean', default: 'false', description: 'Keep content mounted while closed.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional popup classes.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Menu rows.' },
    ],
  },
  DropdownMenuItem: {
    description: 'Action row in a dropdown menu.',
    props: [
      { name: 'variant', type: '"default" | "danger"', default: '"default"', description: 'Normal or destructive styling.' },
      { name: 'icon', type: 'string | Snippet', default: '—', description: 'Local icon name or icon snippet.' },
      { name: 'inset', type: 'boolean', default: 'false', description: 'Force text alignment with icon rows.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables selection.' },
      { name: 'onSelect', type: '(event: Event) => void', default: '—', description: 'Selection handler; prevent default to cancel closing.' },
      { name: 'href', type: 'string', default: '—', description: 'Deprecated link compatibility; use LinkItem.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional row classes.' },
    ],
  },
  DropdownMenuLinkItem: {
    description: 'Canonical semantic anchor row for navigation.',
    props: [
      { name: 'href*', type: 'string', default: 'required', description: 'Link destination.' },
      { name: 'variant', type: '"default" | "danger"', default: '"default"', description: 'Normal or destructive styling.' },
      { name: 'icon', type: 'string | Snippet', default: '—', description: 'Local icon name or icon snippet.' },
      { name: 'inset', type: 'boolean', default: 'false', description: 'Force icon-aligned indentation.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional anchor classes.' },
    ],
  },
  DropdownMenuCheckboxItem: {
    description: 'Independently toggleable menu item.',
    props: [
      { name: 'checked', type: 'boolean', default: 'false', description: 'Bindable checked state.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', default: '—', description: 'Checked-state callback.' },
      { name: 'closeOnSelect', type: 'boolean', default: 'true', description: 'Whether selection closes the menu.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables selection.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional row classes.' },
    ],
  },
  DropdownMenuSub: { description: 'State root for a nested submenu.', props: [
    { name: 'open', type: 'boolean', default: 'false', description: 'Bindable submenu state.' },
    { name: 'onOpenChange', type: '(open: boolean) => void', default: '—', description: 'Submenu state callback.' },
    { name: 'children', type: 'Snippet', default: '—', description: 'SubTrigger and SubContent.' },
  ] },
  DropdownMenuSubTrigger: { description: 'Row that opens a nested submenu.', props: [
    { name: 'icon', type: 'string | Snippet', default: '—', description: 'Optional leading icon.' },
    { name: 'inset', type: 'boolean', default: 'false', description: 'Force icon-aligned indentation.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the submenu trigger.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional row classes.' },
  ] },
  DropdownMenuSubContent: { description: 'Portalled popup for nested menu items.', props: [
    { name: 'sideOffset', type: 'number', default: '8/2', description: 'Offset for the menu-to-trigger edge: 8 for top/bottom, 2 for left/right. Caller value wins.' },
    { name: 'alignOffset', type: 'number', default: '0/-6', description: 'Offset along the align line: 0 for top/bottom, -6 for left/right. Caller value wins.' },
    { name: 'onPlaced', type: '(args: { sideOffset: number, alignOffset: number }) => void', default: '—', description: 'Callback fired after the popup is laid out; caller callback is composed, never discarded.' },
    { name: 'forceMount', type: 'boolean', default: 'false', description: 'Keep content mounted while closed.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional popup classes.' },
  ] },
  DropdownMenuSeparator: { description: 'Visual divider between menu rows.', props: [
    { name: 'class', type: 'string', default: "''", description: 'Additional separator classes.' },
  ] },
  DropdownMenuGroup: { description: 'Groups related menu rows.', props: [
    { name: 'children', type: 'Snippet', default: '—', description: 'Grouped rows and label.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional group classes.' },
  ] },
  DropdownMenuLabel: { description: 'Non-selectable heading for a menu group.', props: [
    { name: 'inset', type: 'boolean', default: 'false', description: 'Force icon-aligned indentation.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional label classes.' },
  ] },
  DropdownMenuRadioGroup: { description: 'Controls one selected radio item.', props: [
    { name: 'value', type: 'string', default: "''", description: 'Bindable selected value.' },
    { name: 'onValueChange', type: '(value: string) => void', default: '—', description: 'Selected-value callback.' },
    { name: 'children', type: 'Snippet', default: '—', description: 'Radio items.' },
  ] },
  DropdownMenuRadioItem: { description: 'Single-select item inside a RadioGroup.', props: [
    { name: 'value*', type: 'string', default: 'required', description: 'Value selected by this row.' },
    { name: 'icon', type: 'string | Snippet', default: '—', description: 'Optional leading icon.' },
    { name: 'inset', type: 'boolean', default: 'false', description: 'Force icon-aligned indentation.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables selection.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional row classes.' },
  ] },
  CodeHighlighted: { description: 'Shiki-powered syntax highlighting with optional line numbers, highlighted lines, themes, and copy action.', props: [
    { name: 'code', type: 'string', default: '—', description: 'Source code to highlight.' },
    { name: 'lang', type: '"svelte" | "js" | "ts" | "tsx" | "bash" | "css" | "json" | "jsonc"', default: '"ts"', description: 'Syntax language used by Shiki.' },
    { name: 'variant', type: '"surface" | "plain"', default: '"surface"', description: 'Whether to render a bordered surface container.' },
    { name: 'highlightLines', type: 'number[]', default: '[]', description: 'One-based line numbers to mark as highlighted.' },
    { name: 'showLineNumbers', type: 'boolean', default: 'false', description: 'Display one-based line numbers.' },
    { name: 'showCopyButton', type: 'boolean', default: 'false', description: 'Display an accessible copy action.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
  ] },
  DropdownMenuRadioItemIndicator: { description: 'Check indicator for the selected radio item. Bits UI 2.x has no primitive — this is a Svelte adapter that renders a check when `checked` is true.', props: [
    { name: 'checked', type: 'boolean', default: 'false', description: 'Whether to show the check.' },
    { name: 'children', type: 'Snippet', default: '—', description: 'Custom check element.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional indicator classes.' },
  ] },
  DropdownMenuShortcut: { description: 'Presentational span for keyboard shortcut hints. Matches upstream styling.', props: [
    { name: 'children', type: 'Snippet', default: '—', description: 'Shortcut text.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional shortcut classes.' },
  ] },
  DropdownMenuPortal: { description: 'Moves the menu popup to a target element. Wraps Bits UI Portal; prefer Content for most use cases.', props: [
    { name: 'to', type: 'string | HTMLElement', default: 'document.body', description: 'Portal target container or selector.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Render inline without portalling.' },
    { name: 'children', type: 'Snippet', default: '—', description: 'Content to portal.' },
  ] },
  DropdownMenuPositioner: { description: 'Positions the popup against the trigger using the Content primitive. Prefer Content for most use cases; use Positioner for custom popup layout.', props: [
    { name: 'sideOffset', type: 'number', default: '8', description: 'Distance from the trigger.' },
    { name: 'alignOffset', type: 'number', default: '0', description: 'Alignment offset.' },
    { name: 'forceMount', type: 'boolean', default: 'false', description: 'Keep content mounted while closed.' },
    { name: 'container', type: 'string | HTMLElement', default: '—', description: 'Portal target container.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional positioner classes.' },
    { name: 'children', type: 'Snippet', default: '—', description: 'Menu rows. The child snippet receives positional props from the primitive.' },
  ] },
  DropdownMenuPopup: { description: 'Styled popup surface that receives positional props from Positioner. Prefer Content for most use cases.', props: [
    { name: 'children', type: 'Snippet', default: '—', description: 'Menu rows.' },
    { name: 'class', type: 'string', default: "''", description: 'Additional popup surface classes.' },
  ] },
  Surface: {
    description: 'Surface container. Deprecated — use LayerCard instead. Compatibility wrapper that keeps the Surface API.',
    props: [
      { name: 'color', type: '"primary" | "secondary"', default: '"primary"', description: 'Surface color variant.' },
      { name: 'render', type: 'Snippet', default: '—', description: 'Custom root element. Replaces the deprecated `as` prop.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Surface content.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes.' },
    ],
  },
  Tabs: {
    description: 'Tab navigation with segmented or underline style, built on bits-ui Tabs with an animated active indicator.',
    props: [
      { name: 'tabs', type: 'TabsItem[]', default: '—', description: 'Array of tab items: `{ value, label: Snippet, className?, render?, nativeButton? }`.' },
      { name: 'value', type: 'string', default: '—', description: 'Bindable controlled value. When set, the component becomes controlled.' },
      { name: 'selectedValue', type: 'string', default: 'first tab', description: 'Default selected value for uncontrolled mode. Ignored when `value` is set.' },
      { name: 'onValueChange', type: '(value: string) => void', default: '—', description: 'Callback fired when the active tab changes.' },
      { name: 'activateOnFocus', type: 'boolean', default: 'false', description: 'When true, tabs activate immediately upon arrow-key focus instead of requiring Enter/Space.' },
      { name: 'variant', type: '"segmented" | "underline"', default: '"segmented"', description: 'Pill indicator on a filled track, or underline indicator below tab text.' },
      { name: 'size', type: '"base" | "sm"', default: '"base"', description: 'Compact size matches `Input size="sm"` height (h-6.5).' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes for the root element.' },
      { name: 'listClassName', type: 'string', default: '—', description: 'Additional CSS classes for the tab list element.' },
      { name: 'indicatorClassName', type: 'string', default: '—', description: 'Additional CSS classes for the indicator element.' },
      { name: 'labels', type: '{ scrollStart?: string, scrollEnd?: string }', default: '—', description: 'Aria labels for the scroll buttons; English defaults.' },
    ],
  },
  Popover: {
    description: 'A floating panel anchored to a trigger: rooted at Popover.Root, positioned through bits-ui, and portalled to body.',
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Bindable open state of the popover.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', default: '—', description: 'Open-state callback fired on every state change.' },
      { name: 'side', type: '"top" | "bottom" | "left" | "right"', default: '"bottom"', description: 'Edge of the trigger the popup opens toward.' },
      { name: 'align', type: '"start" | "center" | "end"', default: '"center"', description: 'Alignment along the edge axis.' },
      { name: 'sideOffset', type: 'number', default: '8', description: 'Distance between the trigger and the popup in pixels.' },
      { name: 'alignOffset', type: 'number', default: '0', description: 'Offset along the alignment axis in pixels.' },
      { name: 'strategy', type: '"absolute" | "fixed"', default: '"absolute"', description: 'Which CSS position property to use.' },
      { name: 'anchor', type: 'VirtualElement | Element | Function', default: '—', description: 'Render the popup against this element instead of the trigger.' },
      { name: 'customAnchor', type: 'VirtualElement | Element | Function', default: '—', description: 'Same as anchor, required when the anchor is in the popper tree.' },
      { name: 'container', type: 'string | HTMLElement', default: '—', description: 'Portal target container; document.body by default.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Root markup: Trigger, Portal, Content, Title, Description, Close.' },
      { name: 'class', type: 'string', default: "''", description: 'Additional CSS classes. Not used on the root; forwarded to parts on request.' },
    ],
  },
  'TableOfContents': {
    description: 'Presentational compound component for section navigation with an active indicator bar.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Root markup: Title, List, Item, Group.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes for the root <nav> element.' },
      { name: 'aria-label', type: 'string', default: '"Table of contents"', description: 'Accessible label for the nav landmark.' },
    ],
  },
  'TableOfContents.Title': {
    description: 'Optional uppercase heading displayed above the list (renders a <p>).',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Heading text.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes.' },
    ],
  },
  'TableOfContents.List': {
    description: 'List container with a left border rail (renders a <ul>).',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Item and Group children.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes.' },
    ],
  },
  'TableOfContents.Item': {
    description: 'Individual navigation link. Set `active` for the current section. Use the `render` snippet to swap the anchor for a router link or button.',
    props: [
      { name: 'active', type: 'boolean', default: 'false', description: 'Whether this item represents the currently active section.' },
      { name: 'href', type: 'string', default: '—', description: 'Anchor target.' },
      { name: 'render', type: 'Snippet', default: '—', description: 'Custom element snippet receiving merged anchor props (`{ props, children }`).' },
      { name: 'onclick', type: '(e: MouseEvent) => void', default: '—', description: 'Click handler merged into the rendered anchor/custom element.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes for the link element.' },
    ],
  },
  'TableOfContents.Group': {
    description: 'Groups items under a labeled section with indented children. Pass `href` to make the label a clickable link, or omit for a plain title.',
    props: [
      { name: 'label*', type: 'string', default: 'required', description: 'Label displayed above the group\'s items.' },
      { name: 'href', type: 'string', default: '—', description: 'URL the group label links to. When provided, the label renders as a clickable link with item styling.' },
      { name: 'active', type: 'boolean', default: 'false', description: 'Whether this group\'s label represents the currently active section. Only applies when `href` is provided.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'Item children, rendered in a nested list.' },
    ],
  },
  Radio: {
    description: 'Exclusive single selection with semantic <fieldset>/<legend> grouping, built on bits-ui RadioGroup with typography-driven visual states.',
    props: [
      { name: 'legend', type: 'string | Snippet', default: '—', description: 'Accessible label shown above the group.' },
      { name: 'children*', type: 'Snippet', default: '—', description: 'Radio.Item and Radio.Legend children.' },
      { name: 'orientation', type: '"vertical" | "horizontal"', default: '"vertical"', description: 'Orientation of Radio.Item elements within the group.' },
      { name: 'appearance', type: '"default" | "card" | "segmented"', default: '"default"', description: 'Appearance of Radio.Item elements. Card wraps items in a bordered card, segmented places them side by side.' },
      { name: 'error', type: 'string', default: '—', description: 'Group-level error shown below the group, applies a danger ring to items.' },
      { name: 'description', type: 'string', default: '—', description: 'Group-level description shown below the group.' },
      { name: 'value*', type: 'any', default: 'controlled', description: 'Controlled selected value.' },
      { name: 'defaultValue', type: 'any', default: '—', description: 'Initial selected value when uncontrolled.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable all items in the group.' },
      { name: 'controlPosition', type: '"start" | "end"', default: '"end" (card) | "start" (segmented) | "start" (default)', description: 'Placement of the radio control relative to the label.' },
      { name: 'name', type: 'string', default: '—', description: 'Form name for the radio group.' },
      { name: 'onValueChange', type: '(value: any) => void', default: '—', description: 'Called when selection changes; receives the selected value.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes for the group.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the group.' },
    ],
  },
  'Radio.Group': {
    description: '<fieldset> root. Wraps Radio.Legend (if used as child) and the items container; body-level label rendered as a styled <div>.',
    props: [
      { name: 'legend', type: 'string | Snippet', default: '—', description: 'Accessible label shown above the group.' },
      { name: 'children*', type: 'Snippet', default: '—', description: 'Radio.Item and Radio.Legend children.' },
      { name: 'orientation', type: '"vertical" | "horizontal"', default: '"vertical"', description: 'Orientation of Radio.Item elements within the group.' },
      { name: 'appearance', type: '"default" | "card" | "segmented"', default: '"default"', description: 'Appearance of Radio.Item elements. Card wraps items in a bordered card, segmented places them side by side.' },
      { name: 'error', type: 'string', default: '—', description: 'Group-level error shown below the group, applies a danger ring to items.' },
      { name: 'description', type: 'string', default: '—', description: 'Group-level description shown below the group.' },
      { name: 'value', type: 'any', default: 'controlled', description: 'Controlled selected value.' },
      { name: 'defaultValue', type: 'any', default: '—', description: 'Initial selected value when uncontrolled.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable all items in the group.' },
      { name: 'controlPosition', type: '"start" | "end"', default: '"end" (card) | "start" (segmented) | "start" (default)', description: 'Placement of the radio control relative to the label.' },
      { name: 'name', type: 'string', default: '—', description: 'Form name for the radio group.' },
      { name: 'onValueChange', type: '(value: any) => void', default: '—', description: 'Called when selection changes; receives the selected value.' },
      { name: 'size', type: '"sm" | "base" | "lg"', default: '"base"', description: 'Size of the radio control + dot across all items. Per-item `size` overrides this.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes for the group.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the group.' },
    ],
  },
  'Radio.Legend': {
    description: 'Accessible label for the group. Inside Radio.Group it registers itself and renders above the items; standalone it renders in place.',
    props: [
      { name: 'children*', type: 'Snippet', default: '—', description: 'Legend content.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes.' },
    ],
  },
  'Radio.Item': {
    description: 'Individual radio option. Builds on bits-ui RadioGroup.Item (role="radio" button). Control dot always mounted (keepMounted parity).',
    props: [
      { name: 'label', type: 'string | Snippet', default: '—', description: 'Item label text or snippet.' },
      { name: 'description', type: 'string', default: '—', description: 'Item description (card appearance only).' },
      { name: 'value', type: 'any', default: 'required', description: 'Value of the item.' },
      { name: 'variant', type: '"default" | "error"', default: '"default"', description: 'Variant of the item.' },
      { name: 'appearance', type: '"default" | "card" | "segmented"', default: 'inherits group', description: 'Override group appearance for this item.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes for the label element.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the label element.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables this item.' },
      { name: 'size', type: '"sm" | "base" | "lg"', default: 'inherits group', description: 'Size of this item\'s radio control and dot. Inherits the group size when not set.' },
    ],
  },

  Checkbox: {
    description: 'A control that allows the user to toggle between checked and not checked. Features built-in label support with automatic horizontal layout.',
    props: [
      { name: 'label', type: 'string | Snippet', default: '—', description: 'Label content. When present, the checkbox is wrapped in a label for an automatic accessible name.' },
      { name: 'labelTooltip', type: 'string', default: '—', description: 'Tooltip shown next to the label via the info icon.' },
      { name: 'controlFirst', type: 'boolean', default: 'true', description: 'When true, the checkbox appears before the label; false puts the label first.' },
      { name: 'checked', type: 'boolean', default: 'false', description: 'Checked state. Bindable with `bind:checked`.' },
      { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Indeterminate state. Bindable with `bind:indeterminate`.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the checkbox is disabled.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', default: '—', description: 'Called with the new checked value whenever it changes.' },
      { name: 'name', type: 'string', default: '—', description: 'Name for form submission.' },
      { name: 'required', type: 'boolean', default: 'false', description: 'Whether the field is required.' },
      { name: 'variant', type: '"default" | "error"', default: '"default"', description: 'Visual variant; error renders a danger ring (visual only).' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes for the control.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the control.' },
    ],
  },
  'Checkbox.Group': {
    description: 'Wrapper for multiple checkboxes with legend, description, and error support.',
    props: [
      { name: 'legend', type: 'string', default: '—', description: 'Accessible label shown above the group.' },
      { name: 'children*', type: 'Snippet', default: '—', description: 'Checkbox.Item and Checkbox.Legend children.' },
      { name: 'error', type: 'string', default: '—', description: 'Error message for the group (only appears in groups).' },
      { name: 'description', type: 'string | Snippet', default: '—', description: 'Helper text for the group.' },
      { name: 'defaultValue', type: 'string[]', default: '—', description: 'Values of checkboxes initially checked (uncontrolled).' },
      { name: 'value', type: 'string[]', default: 'controlled', description: 'Checked values. Bindable with `bind:value`.' },
      { name: 'onValueChange', type: '(value: string[]) => void', default: '—', description: 'Called when checkbox values change.' },
      { name: 'allValues', type: 'string[]', default: '—', description: 'All possible checkbox values (parent checkbox pattern).' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether all checkboxes in the group are disabled.' },
      { name: 'orientation', type: '"vertical" | "horizontal"', default: '"vertical"', description: 'Layout direction of the checkbox items.' },
      { name: 'appearance', type: '"default" | "card"', default: '"default"', description: 'Visual appearance applied to all items; per-item `appearance` overrides.' },
      { name: 'controlFirst', type: 'boolean', default: 'true (default) | false (card)', description: 'Checkbox-first layout for all items.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes for the group.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the group.' },
    ],
  },
  'Checkbox.Legend': {
    description: 'Composable legend sub-component for Checkbox.Group. Use instead of the legend string prop when you need custom legend styling.',
    props: [
      { name: 'children*', type: 'Snippet', default: '—', description: 'Legend content.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes (e.g. "sr-only" to visually hide).' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes.' },
    ],
  },
  'Checkbox.Item': {
    description: 'Individual checkbox within Checkbox.Group.',
    props: [
      { name: 'label', type: 'string', default: '—', description: 'Label text displayed next to the checkbox.' },
      { name: 'description', type: 'string | Snippet', default: '—', description: 'Description text below the label (card appearance only).' },
      { name: 'value', type: 'string', default: '—', description: 'Value of the checkbox (required in a group).' },
      { name: 'checked', type: 'boolean', default: 'false', description: 'Checked state. Bindable with `bind:checked`.' },
      { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Indeterminate state. Bindable with `bind:indeterminate`.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables this item.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', default: '—', description: 'Called with the new checked value whenever it changes.' },
      { name: 'name', type: 'string', default: '—', description: 'Name for form submission.' },
      { name: 'variant', type: '"default" | "error"', default: '"default"', description: 'Visual variant; error renders a danger ring.' },
      { name: 'appearance', type: '"default" | "card"', default: 'inherits group', description: 'Override the group appearance for this item.' },
      { name: 'className', type: 'string', default: '—', description: 'Additional CSS classes for the label wrapper.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the label wrapper.' },
    ],
  },

  Switch: {
    description:
      'Two-state toggle with a built-in label. Squircle track + sliding thumb, default (blue) and neutral (monochrome) variants, three sizes.',
    props: [
      { name: 'label', type: 'string | Snippet', default: '—', description: 'Label content. When present, the switch is wrapped in a Field; omit it for a bare switch.' },
      { name: 'labelTooltip', type: 'string', default: '—', description: 'Tooltip shown next to the label via the info icon.' },
      { name: 'variant', type: '"default" | "neutral"', default: '"default"', description: 'Visual variant: default is brand-blue when on, neutral is monochrome.' },
      { name: 'size', type: '"sm" | "base" | "lg"', default: '"base"', description: 'Track/thumb size.' },
      { name: 'checked', type: 'boolean', default: 'false', description: 'Checked state. Bindable with `bind:checked`.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', default: '—', description: 'Called with the new value whenever the switch toggles.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the switch.' },
      { name: 'required', type: 'boolean', default: 'false', description: 'Marks the control as required; `required={false}` shows "(optional)".' },
      { name: 'controlFirst', type: 'boolean', default: 'true', description: 'When `true` the switch precedes its label; `false` puts the label first.' },
      { name: 'transitioning', type: 'boolean', default: 'false', description: 'Sets `aria-busy` while an async change is in flight.' },
      { name: 'id', type: 'string', default: '—', description: 'Forwarded to the button so a custom label `for` stays in sync.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the track.' },
    ],
  },

  'Switch.Group': {
    description:
      'Fieldset wrapper for a set of switches: shared legend, description and error message, with optional disable-all.',
    props: [
      { name: 'legend', type: 'string', default: '—', description: 'Legend text. Omit it to use `<Switch.Legend>` as a child instead.' },
      { name: 'children', type: 'Snippet', default: '—', description: 'The group content — typically `<Switch.Item>` children.' },
      { name: 'error', type: 'string', default: '—', description: 'Error message rendered under the group.' },
      { name: 'description', type: 'string', default: '—', description: 'Helper text rendered under the group.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables every switch in the group.' },
      { name: 'controlFirst', type: 'boolean', default: 'true', description: 'Layout inherited by the items: switch before label by default.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the fieldset.' },
    ],
  },

  'Switch.Legend': {
    description:
      'Composable legend for `<Switch.Group>`. Exists so the legend can be styled (for example `class="sr-only"`) instead of using the `legend` string prop.',
    props: [
      { name: 'children', type: 'Snippet', default: '—', description: 'Legend content.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes, e.g. `sr-only` to hide it visually.' },
    ],
  },

  'Switch.Item': {
    description:
      'A single labelled switch inside `<Switch.Group>`; reads `controlFirst` from the group and renders the switch plus its label.',
    props: [
      { name: 'label', type: 'string', default: '—', description: 'Label text displayed next to the switch.' },
      { name: 'variant', type: '"default" | "neutral"', default: '"default"', description: 'Visual variant of this item.' },
      { name: 'size', type: '"sm" | "base" | "lg"', default: '"base"', description: 'Track/thumb size.' },
      { name: 'checked', type: 'boolean', default: 'false', description: 'Checked state. Bindable with `bind:checked`.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', default: '—', description: 'Called with the new value whenever this item toggles.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables this item.' },
      { name: 'transitioning', type: 'boolean', default: 'false', description: 'Sets `aria-busy` while an async change is in flight.' },
      { name: 'class', type: 'string', default: '—', description: 'Additional CSS classes for the label wrapper.' },
    ],
  },
};

export function getComponentData(name) {
  return COMPONENT_REGISTRY[name] ?? null;
}
