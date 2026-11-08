/** Slider granular barrel — single-component export.
 *
 *  Slider has no compound namespace (single component, not a
 *  Root/Item/Group/Legend), so the granular barrel just exports `Slider`.
 */
import Slider from '../custom/Slider.svelte';

export { Slider };
export { KUMO_SLIDER_VARIANTS, KUMO_SLIDER_DEFAULT_VARIANTS, sliderVariants } from '../custom/slider-variants.js';
