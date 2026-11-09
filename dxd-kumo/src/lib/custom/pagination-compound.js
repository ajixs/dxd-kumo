// Compound (namespace) surface for the Pagination family:
//
//   <Pagination page={page} setPage={setPage} perPage={25} totalCount={500}>
//     <Pagination.Info />
//     <Pagination.Separator />
//     <Pagination.PageSize {value} {onChange} />
//     <Pagination.Controls />
//   </Pagination>
//
// `Object.assign` onto the root component is the compiler-safe way to build a
// member namespace in Svelte 5 — the same object stays renderable, with the
// parts attached as static members.
import PaginationRoot from './Pagination.svelte';
import PaginationInfo from './PaginationInfo.svelte';
import PaginationPageSize from './PaginationPageSize.svelte';
import PaginationControls from './PaginationControls.svelte';
import PaginationSeparator from './PaginationSeparator.svelte';

const Pagination = Object.assign(PaginationRoot, {
  Info: PaginationInfo,
  PageSize: PaginationPageSize,
  Controls: PaginationControls,
  Separator: PaginationSeparator,
});

export default Pagination;
export { Pagination, PaginationRoot, PaginationInfo, PaginationPageSize, PaginationControls, PaginationSeparator };
