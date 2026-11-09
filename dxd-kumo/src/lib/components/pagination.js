/** Pagination granular barrel — 1:1 port of upstream
 *  packages/kumo/src/components/pagination/index.ts.
 *
 *  Export shape: `Pagination` (compound namespace with Info / PageSize /
 *  Controls / Separator) plus the standalone parts and variant helpers.
 */
import Pagination from '../custom/pagination-compound.js';

export { Pagination };
export {
  PaginationRoot,
  PaginationInfo,
  PaginationPageSize,
  PaginationControls,
  PaginationSeparator,
} from '../custom/pagination-compound.js';
export {
  paginationVariants,
  KUMO_PAGINATION_VARIANTS,
  KUMO_PAGINATION_DEFAULT_VARIANTS,
  DEFAULT_PAGE_SIZE_OPTIONS,
} from '../custom/pagination-variants.js';
