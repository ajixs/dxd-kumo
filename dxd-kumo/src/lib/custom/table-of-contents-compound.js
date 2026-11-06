// Compound (namespace) surface for the TableOfContents family, so both entry
// points — `import { TableOfContents } from '@dxd/kumo'` and
// `import { TableOfContents } from '@dxd/kumo/components/table-of-contents'` —
// expose the documented dotted API used by the docs page and fixtures:
//
//   <TableOfContents>
//     <TableOfContents.Title>On this page</TableOfContents.Title>
//     <TableOfContents.List>
//       <TableOfContents.Item href="#intro" active>Introduction</TableOfContents.Item>
//       <TableOfContents.Group label="Getting Started">
//         <TableOfContents.Item href="#setup">Setup</TableOfContents.Item>
//       </TableOfContents.Group>
//     </TableOfContents.List>
//   </TableOfContents>
//
// `Object.assign` onto the root component is the proven, compiler-safe way to
// build a member namespace in Svelte 5 — the same object stays a component
// (callable / renderable as `<TableOfContents>`), with the parts attached as
// static members. Member access in markup (`<TableOfContents.List>`) resolves
// to those members at compile time.

import TableOfContentsRoot from './TableOfContentsRoot.svelte';
import TableOfContentsTitle from './TableOfContentsTitle.svelte';
import TableOfContentsList from './TableOfContentsList.svelte';
import TableOfContentsItem from './TableOfContentsItem.svelte';
import TableOfContentsGroup from './TableOfContentsGroup.svelte';
import { useTableOfContentsActiveId } from './use-table-of-contents-active-id.svelte.js';
import { tocVariants, KUMO_TABLE_OF_CONTENTS_VARIANTS, KUMO_TABLE_OF_CONTENTS_DEFAULT_VARIANTS } from './table-of-contents-variants.js';

const TableOfContents = Object.assign(TableOfContentsRoot, {
  Root: TableOfContentsRoot,
  Title: TableOfContentsTitle,
  List: TableOfContentsList,
  Item: TableOfContentsItem,
  Group: TableOfContentsGroup,
});

export default TableOfContents;
export { TableOfContents };
export {
  TableOfContentsRoot as Root,
  TableOfContentsTitle as Title,
  TableOfContentsList as List,
  TableOfContentsItem as Item,
  TableOfContentsGroup as Group,
};
export { tocVariants, KUMO_TABLE_OF_CONTENTS_VARIANTS, KUMO_TABLE_OF_CONTENTS_DEFAULT_VARIANTS };
export { useTableOfContentsActiveId };
