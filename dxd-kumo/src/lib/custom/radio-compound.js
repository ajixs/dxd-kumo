/**
 * Radio compound namespace — 1:1 port of upstream `packages/kumo/src/components/radio/index.ts`.
 *
 * Export shape mirrors Base UI's Object.assign surface so that
 * `<Radio.Group>`, `<Radio.Item>` dan `<Radio.Legend>` resolve saat compile
 * time. Tiga entry point tersedia (compound, named import, granular barrel)
 * tanpa perbedaan perilaku.
 */
import RadioGroup from './RadioGroup.svelte';
import RadioItem from './RadioItem.svelte';
import RadioLegend from './RadioLegend.svelte';

export { default as RadioGroup } from './RadioGroup.svelte';
export { default as RadioItem } from './RadioItem.svelte';
export { default as RadioLegend } from './RadioLegend.svelte';

const Radio = Object.assign(RadioGroup, { Group: RadioGroup, Item: RadioItem, Legend: RadioLegend });
export { Radio };
export default Radio;
