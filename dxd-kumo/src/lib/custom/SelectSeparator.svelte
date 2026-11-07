<script>
  // SelectSeparator — 1:1 port dari upstream Select.Separator
  // (select.tsx:740-755).
  //
  // CATATAN PARITY LIVE (kumo-ui.com/components/select, 6 Nov 2026):
  // separator live BUKAN role=separator melainkan div role=presentation
  // kelas my-1 h-px bg-kumo-hairline. bits-ui tidak punya Select.Separator,
  // jadi kita render div sendiri dengan atribut yang sama.
  import { cn } from '../../utils/cn.js';

  let { class: klass = '', className = '', ...rest } = $props();

  const classes = $derived(cn('my-1 h-px bg-kumo-hairline', klass, className));
</script>

<div role="presentation" class={classes} {...rest}></div>
