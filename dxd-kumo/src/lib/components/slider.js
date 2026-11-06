/** Slider granular barrel — single-component export.
 *
 *  Slider tidak punya compound namespace (single component, bukan
 *  Root/Item/Group/Legend), jadi granular barrel cukup export `Slider`.
 */
import Slider from '../custom/Slider.svelte';

export { Slider };
export { KUMO_SLIDER_VARIANTS, KUMO_SLIDER_DEFAULT_VARIANTS, sliderVariants } from '../custom/slider-variants.js';
