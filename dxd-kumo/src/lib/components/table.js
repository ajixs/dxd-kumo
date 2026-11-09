// Granular export: `import { Table } from '@dxd/kumo/components/table'`.
// The same imports keep the compound namespace intact.
import Table from '../custom/table-compound.js';
import TableRoot from '../custom/TableRoot.svelte';
import TableHeader from '../custom/TableHeader.svelte';
import TableHead from '../custom/TableHead.svelte';
import TableRow from '../custom/TableRow.svelte';
import TableBody from '../custom/TableBody.svelte';
import TableCell from '../custom/TableCell.svelte';
import TableFooter from '../custom/TableFooter.svelte';
import TableCheckCell from '../custom/TableCheckCell.svelte';
import TableCheckHead from '../custom/TableCheckHead.svelte';
import TableResizeHandle from '../custom/TableResizeHandle.svelte';

export {
  Table,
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
export { KUMO_TABLE_VARIANTS, KUMO_TABLE_DEFAULT_VARIANTS, stickyColumnClasses } from '../custom/table-variants.js';
