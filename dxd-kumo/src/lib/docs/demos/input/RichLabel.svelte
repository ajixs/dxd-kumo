<script>
  import { Input } from "@dxd/kumo";
</script>

<Input placeholder="billing@company.com" type="email" required>
  {#snippet label()}
    <span>Email for <strong>billing</strong></span>
  {/snippet}
</Input>
