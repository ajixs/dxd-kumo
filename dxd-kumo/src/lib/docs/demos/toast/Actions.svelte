<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();

  const examples = [
    {
      label: 'Default with Actions',
      variant: 'default',
      title: 'Need help?',
      description: 'Get assistance with your deployment.',
      secondary: 'Support',
      primary: 'Ask AI',
    },
    {
      label: 'Error with Actions',
      variant: 'error',
      title: 'Deployment failed',
      description: 'Your Worker could not be deployed.',
      secondary: 'View logs',
      primary: 'Retry',
    },
    {
      label: 'Warning with Actions',
      variant: 'warning',
      title: 'Rate limit warning',
      description: "You're approaching your API quota.",
      secondary: 'View usage',
      primary: 'Upgrade plan',
    },
    {
      label: 'Info with Actions',
      variant: 'info',
      title: 'Update available',
      description: 'A new version of Wrangler is ready to install.',
      secondary: 'Release notes',
      primary: 'Update',
    },
  ];
</script>

<Toasty {toastManager}>
  <div class="flex flex-wrap gap-2">
    {#each examples as example (example.variant)}
      <Button
        onclick={() =>
          toastManager.add({
            title: example.title,
            description: example.description,
            variant: example.variant,
            actions: [
              {
                children: example.secondary,
                variant: 'secondary',
                onclick: () => console.log(`${example.secondary} clicked`),
              },
              {
                children: example.primary,
                variant: 'primary',
                onclick: () => console.log(`${example.primary} clicked`),
              },
            ],
          })
        }
      >
        {example.label}
      </Button>
    {/each}
  </div>
</Toasty>
