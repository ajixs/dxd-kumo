// Granular export consumed by the composite docs demos and the package-export
// contract: `import { TableOfContents } from '@dxd/kumo/components/table-of-contents'`.
// It re-prompts the compound namespace so the dotted API stays intact at both
// entry points.
import TableOfContents from '../custom/table-of-contents-compound.js';
import TableOfContentsRoot from '../custom/TableOfContentsRoot.svelte';
import TableOfContentsTitle from '../custom/TableOfContentsTitle.svelte';
import TableOfContentsList from '../custom/TableOfContentsList.svelte';
import TableOfContentsItem from '../custom/TableOfContentsItem.svelte';
import TableOfContentsGroup from '../custom/TableOfContentsGroup.svelte';

export {
  TableOfContents,
  TableOfContentsRoot as Root,
  TableOfContentsTitle as Title,
  TableOfContentsList as List,
  TableOfContentsItem as Item,
  TableOfContentsGroup as Group,
};
export {
  tocVariants,
  KUMO_TABLE_OF_CONTENTS_VARIANTS,
  KUMO_TABLE_OF_CONTENTS_DEFAULT_VARIANTS,
  KUMO_TABLE_OF_CONTENTS_ITEM_BASE,
  KUMO_TABLE_OF_CONTENTS_NESTED_LIST_CLASSES,
} from '../custom/table-of-contents-variants.js';
