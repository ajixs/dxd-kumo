<script>
  import { Button, Icon, Tooltip, TooltipProvider } from '@dxd/kumo';
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

{#snippet translateIcon()}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 256 256"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="16"
    aria-hidden="true"
  >
    <polyline points="240 216 184 104 128 216" />
    <line x1="144" y1="184" x2="224" y2="184" />
    <line x1="96" y1="32" x2="96" y2="56" />
    <line x1="32" y1="56" x2="160" y2="56" />
    <path d="M128,56a96,96,0,0,1-96,96" />
    <path d="M69.47,88A96,96,0,0,0,160,152" />
  </svg>
{/snippet}

{#snippet addChild({ props })}
  <Button {...props} shape="square" icon={plusIcon} aria-label="Add" />
{/snippet}

{#snippet languageChild({ props })}
  <Button {...props} shape="square" icon={translateIcon} aria-label="Change language" />
{/snippet}

<TooltipProvider>
<div class="flex flex-wrap gap-2">
  <Tooltip content="Add" child={addChild} />
  <Tooltip content="Change language" child={languageChild} />
</div>
</TooltipProvider>
