/**
 * Radio granular barrel — 1:1 port of the granular output of
 * upstream `packages/kumo/src/components/radio/index.ts`.
 *
 * Export shape: `Radio` (the compound namespace) and the three
 * primitives `Radio.Group`, `Radio.Item`, `Radio.Legend`.
 */
import RadioGroup from '../custom/RadioGroup.svelte';
import RadioItem from '../custom/RadioItem.svelte';
import RadioLegend from '../custom/RadioLegend.svelte';

const Radio = Object.assign(RadioGroup, { Group: RadioGroup, Item: RadioItem, Legend: RadioLegend });

export { RadioGroup, RadioItem, RadioLegend, Radio };
