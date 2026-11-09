// Compound (namespace) surface for the Breadcrumbs family:
//
//   <Breadcrumbs size="sm">
//     <Breadcrumbs.Link href="/docs">Docs</Breadcrumbs.Link>
//     <Breadcrumbs.Separator />
//     <Breadcrumbs.Current>Current Page</Breadcrumbs.Current>
//     <Breadcrumbs.Clipboard text="https://…" />
//   </Breadcrumbs>
//
// `Object.assign` onto the root component is the compiler-safe way to build a
// member namespace in Svelte 5 — the same object stays renderable, with the
// parts attached as static members.
import BreadcrumbsRoot from './Breadcrumbs.svelte';
import BreadcrumbsLink from './BreadcrumbsLink.svelte';
import BreadcrumbsCurrent from './BreadcrumbsCurrent.svelte';
import BreadcrumbsSeparator from './BreadcrumbsSeparator.svelte';
import BreadcrumbsClipboard from './BreadcrumbsClipboard.svelte';

const Breadcrumbs = Object.assign(BreadcrumbsRoot, {
  Link: BreadcrumbsLink,
  Current: BreadcrumbsCurrent,
  Separator: BreadcrumbsSeparator,
  Clipboard: BreadcrumbsClipboard,
});

export default Breadcrumbs;
export { BreadcrumbsRoot, BreadcrumbsLink, BreadcrumbsCurrent, BreadcrumbsSeparator, BreadcrumbsClipboard };
