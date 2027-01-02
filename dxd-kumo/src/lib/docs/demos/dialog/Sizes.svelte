<script>
  import { Button, Dialog, Icon } from '@dxd/kumo';

  const sizes = [
    { size: 'sm', label: 'Small', width: '288px' },
    { size: 'base', label: 'Base', width: '384px' },
    { size: 'lg', label: 'Large', width: '512px' },
    { size: 'xl', label: 'Extra Large', width: '768px' },
  ];
</script>

{#snippet closeIcon()}
  <Icon name="x" size={16} />
{/snippet}

<div class="flex w-full flex-wrap gap-2">
  {#each sizes as { size, label, width } (size)}
    <Dialog.Root>
      <Dialog.Trigger>
        {#snippet render({ props })}
          <Button variant="secondary" {...props}>{label} ({width})</Button>
        {/snippet}
      </Dialog.Trigger>
      <Dialog {size} class="p-8">
        <div class="mb-4 flex items-start justify-between gap-4 border-b border-kumo-hairline pb-4">
          <Dialog.Title class="text-2xl font-semibold">{label} Dialog</Dialog.Title>
          <Dialog.Close aria-label="Close">
            {#snippet render({ props })}
              <Button {...props} variant="ghost" shape="square" icon={closeIcon} aria-label="Close" />
            {/snippet}
          </Dialog.Close>
        </div>
        <Dialog.Description class="text-kumo-subtle">
          This <code>size="{size}"</code> dialog should stay at {width} wide
          regardless of the content below.
        </Dialog.Description>
        <div class="mt-4 overflow-auto rounded-md border border-kumo-line">
          <table class="w-max text-sm">
            <thead class="bg-kumo-elevated text-left">
              <tr>
                <th class="px-3 py-2">Resource</th>
                <th class="px-3 py-2">Region</th>
                <th class="px-3 py-2">Status</th>
                <th class="px-3 py-2">Latency</th>
                <th class="px-3 py-2">Requests</th>
                <th class="px-3 py-2">Last Deployed</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-kumo-hairline">
              <tr>
                <td class="px-3 py-2">api-gateway-prod</td>
                <td class="px-3 py-2">us-east-1</td>
                <td class="px-3 py-2 text-kumo-success">Healthy</td>
                <td class="px-3 py-2">12ms</td>
                <td class="px-3 py-2">1,234,567</td>
                <td class="px-3 py-2">2026-06-23</td>
              </tr>
              <tr>
                <td class="px-3 py-2">worker-analytics</td>
                <td class="px-3 py-2">eu-west-1</td>
                <td class="px-3 py-2 text-kumo-warning">Degraded</td>
                <td class="px-3 py-2">89ms</td>
                <td class="px-3 py-2">456,789</td>
                <td class="px-3 py-2">2026-06-22</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="mt-6 flex justify-end gap-2">
          <Dialog.Close>
            {#snippet render({ props })}<Button variant="secondary" {...props}>Close</Button>{/snippet}
          </Dialog.Close>
        </div>
      </Dialog>
    </Dialog.Root>
  {/each}
</div>
