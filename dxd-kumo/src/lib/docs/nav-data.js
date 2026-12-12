export const NAV_STATIC = [
  { slug: 'installation', label: 'Installation' },
  { slug: 'contributing', label: 'Contributing' },
  { slug: 'colors', label: 'Colors' },
  { slug: 'accessibility', label: 'Accessibility' },
  { slug: 'figma', label: 'Figma' },
  { slug: 'cli', label: 'CLI' },
  { slug: 'skill', label: 'Design Skill' },
  { slug: 'registry', label: 'Registry' },
  { slug: 'changelog', label: 'Changelog' },
  { slug: 'components-vs-blocks', label: 'Components vs Blocks' }
];

export const NAV_COMPONENTS = [
  'autocomplete',
  'badge',
  'banner',
  'breadcrumbs',
  'button',
  'button-group',
  'checkbox',
  'clipboard-text',
  'cloudflare-logo',
  'code-highlighted',
  'collapsible',
  'combobox',
  'command-palette',
  'date-picker',
  'dialog',
  'dropdown',
  'empty',
  'flow',
  'grid',
  'icon',
  'inline-copy-text',
  'input',
  'input-area',
  'input-group',
  'label',
  'layer-card',
  'layer-dialog',
  'pagination',
  'link',
  'loader',
  'meter',
  'popover',
  'radio',
  'select',
  'sensitive-input',
  'sidebar',
  'skeleton-line',
  'slider',
  'switch',
  'table',
  'table-of-contents',
  'tabs',
  'tag-input',
  'text',
  'toast',
  'toolbar',
  'tooltip',
  'field'
].map((slug) => ({ slug, label: labelOf(slug) }));

// Mirrors upstream SidebarNav.tsx `chartItems`: exact labels and order.
// The index entry keeps its bare slug; the rest get the `charts/` prefix.
export const NAV_CHARTS = [
  { slug: 'charts', label: 'Charts' },
  { slug: 'charts/colors', label: 'Colors' },
  { slug: 'charts/timeseries', label: 'Timeseries' },
  { slug: 'charts/maps', label: 'Maps' },
  { slug: 'charts/sankey', label: 'Sankey' },
  { slug: 'charts/custom', label: 'Custom Chart' },
];

export const NAV_BLOCKS = [
  { slug: 'blocks/dashboard', label: 'Dashboard', href: '/dashboard.html' },
  { slug: 'blocks/trading-dashboard', label: 'Trading dashboard', href: '/trading.html' },
  'page-header',
  'resource-list',
  'delete-resource'
].map((entry) =>
  typeof entry === 'string' ? { slug: 'blocks/' + entry, label: labelOf(entry) } : entry
);

export const AVAILABLE_SLUGS = [
  // Static / guide pages (ported — must be clickable).
  'installation',
  'contributing',
  'colors',
  'accessibility',
  'figma',
  'cli',
  'registry',
  'components-vs-blocks',
  // Component pages.
  'autocomplete',
  'checkbox',
  'loader',
  'tooltip',
  'button',
  'button-group',
  'label',
  'field',
  'input',
  'input-area',
  'input-group',
  'text',
  'layer-card',
  'icon',
  'badge',
  'grid',
  'meter',
  'collapsible',
  'dropdown',
  'code-highlighted',
  'cloudflare-logo',
  'link',
  'popover',
  'radio',
  'switch',
  'tabs',
  'table-of-contents',
  'surface',
  'slider',
  'select',
  'sensitive-input',
  'sidebar',
  'tag-input',
  'combobox',
  'date-picker',
  'command-palette',
  'skeleton-line',
  'banner',
  'dialog',
  'breadcrumbs',
  'pagination',
  'toast',
  'toolbar',
  'layer-dialog',
  'empty',
  'clipboard-text',
  'inline-copy-text',
  'table',
  'flow',
  'charts',
  'charts/timeseries',
  'charts/custom',
  'charts/maps',
  'charts/sankey',
  'charts/colors',
  'blocks/dashboard',
  'blocks/trading-dashboard',
  'blocks/page-header',
  'blocks/delete-resource',
  'blocks/resource-list',
];

export const AVAILABLE_PAGES = new Set(AVAILABLE_SLUGS);

// Bentuk lama (kompat): grup Get Started + Components.
export const NAV = [
  { title: 'Get Started', items: NAV_STATIC.slice(0, 4) },
  { title: 'Components', items: NAV_COMPONENTS }
];

function labelOf(slug) {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}
