<script>
  import { Checkbox } from '@dxd/kumo';

  let scanTargets = $state(['gateway']);
</script>

<Checkbox.Group
  legend="Where should this profile scan?"
  appearance="card"
  bind:value={scanTargets}
>
  <Checkbox.Item
    value="gateway"
    label="Web traffic"
    description="Uploads and downloads through Gateway HTTP policies."
  />
  <Checkbox.Item
    value="ai"
    label="AI prompts"
    description="Prompts sent to AI apps, and the responses they return."
  />
  <Checkbox.Item
    value="casb"
    label="SaaS and cloud storage"
    description="Files stored in connected apps and cloud accounts."
  />
  <Checkbox.Item
    value="email"
    label="Outbound email"
    description="Email leaving your organization."
  />
</Checkbox.Group>
