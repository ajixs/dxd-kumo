// Compound (namespace) surface for the Table family, so both entry points
// expose the Svelte-idiomatic API used throughout the docs:
//
//   <Table layout="fixed">
//     <Table.Header>
//       <Table.Row>
//         <Table.CheckHead checked onCheckedChange={toggleAll} />
//         <Table.Head>Name</Table.Head>
//       </Table.Row>
//     </Table.Header>
//     <Table.Body>
//       <Table.Row variant="selected">
//         <Table.CheckCell checked onCheckedChange={() => toggle(id)} />
//         <Table.Cell>Row content</Table.Cell>
//       </Table.Row>
//     </Table.Body>
//   </Table>
//
// `Object.assign` onto the root component is the proven, compiler-safe way to
// build a member namespace in Svelte 5 — the same object stays a component
// (renderable as `<Table …>`), with the parts attached as static members.
// Member access in markup (`<Table.Cell>`) resolves at compile time.

import TableRoot from './TableRoot.svelte';
import TableHeader from './TableHeader.svelte';
import TableHead from './TableHead.svelte';
import TableRow from './TableRow.svelte';
import TableBody from './TableBody.svelte';
import TableCell from './TableCell.svelte';
import TableFooter from './TableFooter.svelte';
import TableCheckCell from './TableCheckCell.svelte';
import TableCheckHead from './TableCheckHead.svelte';
import TableResizeHandle from './TableResizeHandle.svelte';

export { KUMO_TABLE_VARIANTS, KUMO_TABLE_DEFAULT_VARIANTS, stickyColumnClasses } from './table-variants.js';

const Table = Object.assign(TableRoot, {
  Root: TableRoot,
  Header: TableHeader,
  Head: TableHead,
  Row: TableRow,
  Body: TableBody,
  Cell: TableCell,
  CheckCell: TableCheckCell,
  CheckHead: TableCheckHead,
  Footer: TableFooter,
  ResizeHandle: TableResizeHandle,
});

export default Table;
export { Table };
export {
  TableRoot as Root,
  TableHeader as Header,
  TableHead as Head,
  TableRow as Row,
  TableBody as Body,
  TableCell as Cell,
  TableFooter as Footer,
  TableCheckCell as CheckCell,
  TableCheckHead as CheckHead,
  TableResizeHandle as ResizeHandle,
};
