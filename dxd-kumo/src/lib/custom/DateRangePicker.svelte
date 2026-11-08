<script>
  // DateRangePicker — port upstream components/date-range-picker (DEPRECATED).
  //
  // Upstream menandai seluruh komponen ini deprecated:
  // "Use DatePicker with mode="range" instead. DateRangePicker will be
  // removed in a future release."
  //
  // This port is a compatibility alias: Forwards all props to
  // <DatePicker mode="range">. No docs page (upstream parity).
  import { cn } from '../../utils/cn.js';
  import DatePicker from './DatePicker.svelte';

  let {
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  if (import.meta.env?.DEV) {
    console.warn(
      '[Kumo DateRangePicker]: DateRangePicker is deprecated. ' +
        'Use DatePicker with mode="range" instead. DateRangePicker will be removed in a future release.',
    );
  }
</script>

<DatePicker
  mode="range"
  class={cn(klass, className)}
  {...rest}
/>
