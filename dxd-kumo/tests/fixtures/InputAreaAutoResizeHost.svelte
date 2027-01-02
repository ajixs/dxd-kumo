<script>
  import { InputArea } from '../../src/lib/custom/index.js';
  let { value = '' } = $props();
</script>

<InputArea label="Notes" autoResize minRows={1} maxRows={8} {value} />
