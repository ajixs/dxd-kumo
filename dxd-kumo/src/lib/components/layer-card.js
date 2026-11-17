// Granular entry point for LayerCard, mirroring the upstream
// `@cloudflare/kumo/components/layer-card` export shape.
//
// `LayerCard` is the compound namespace so `<LayerCard.Primary>` and
// `<LayerCard.Secondary>` work, matching upstream. The parts are also exported
// flat, because the docs page imports them individually.
import LayerCard from '../custom/layer-card-compound.js';
import LayerCardPrimary from '../custom/LayerCardPrimary.svelte';
import LayerCardSecondary from '../custom/LayerCardSecondary.svelte';

export { LayerCard, LayerCardPrimary, LayerCardSecondary };
