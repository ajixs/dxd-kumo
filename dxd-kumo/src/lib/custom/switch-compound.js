/** Compound (namespace) surface for the Switch family.

  <Switch label="Enable notifications" checked={on} onCheckedChange={setOn} />

  <Switch.Group legend="Notification settings">
    <Switch.Item label="Email" checked={emailOn} onCheckedChange={setEmail} />
    <Switch.Item label="SMS" checked={smsOn} onCheckedChange={setSms} />
  </Switch.Group>

  <Switch.Legend className="sr-only">Hidden legend for screen readers</Switch.Legend>
  */
import SwitchRoot from './Switch.svelte';
import SwitchItem from './SwitchItem.svelte';
import SwitchGroup from './SwitchGroup.svelte';
import SwitchLegend from './SwitchLegend.svelte';

const Switch = Object.assign(SwitchRoot, {
  Item: SwitchItem,
  Group: SwitchGroup,
  Legend: SwitchLegend,
});

export default Switch;
export { Switch, SwitchItem, SwitchGroup, SwitchLegend };
