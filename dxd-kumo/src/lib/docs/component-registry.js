// Manual component registry — 1:1 dari TSDoc source (button.tsx).
// Sementara sampai ada generator otomatis dari source.
export const COMPONENT_REGISTRY = {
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
  RefreshButton: {
    description: 'Icon-only refresh button with spinning animation while loading.',
    props: [
      { name: 'aria-label', type: 'string', default: '"Refresh"', description: 'Accessible label.' },
      { name: 'loading', type: 'boolean', default: '—', description: 'When `true`, the icon spins (`animate-refresh`).' },
      { name: 'size', type: '"xs" | "sm" | "base" | "lg"', default: '"base"', description: 'Button size.' },
    ],
  },
};

export function getComponentData(name) {
  return COMPONENT_REGISTRY[name] ?? null;
}
