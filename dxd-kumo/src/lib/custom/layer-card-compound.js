// Compound (namespace) surface for the LayerCard family:
//
//   <LayerCard class="p-4">Get started</LayerCard>
//   <LayerCard>
//     <LayerCard.Secondary>Next Steps</LayerCard.Secondary>
//     <LayerCard.Primary>Get started</LayerCard.Primary>
//   </LayerCard>
//
// Upstream builds this with Object.assign on the root (`LayerCard.Primary`,
// `LayerCard.Secondary`), so the dotted form is the documented API there. The port
// exported only the flat names, which is why AGENTS-KOMPONEN.md originally
// described a namespace that did not exist. `Object.assign` onto the root keeps
// the object renderable, with the parts attached as static members.
import LayerCardRoot from './LayerCard.svelte';
import LayerCardPrimary from './LayerCardPrimary.svelte';
import LayerCardSecondary from './LayerCardSecondary.svelte';

const LayerCard = Object.assign(LayerCardRoot, {
  Primary: LayerCardPrimary,
  Secondary: LayerCardSecondary,
});

export default LayerCard;
export { LayerCardRoot, LayerCardPrimary, LayerCardSecondary };
