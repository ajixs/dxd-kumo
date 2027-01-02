<script>
  import { Button, Toasty, createKumoToastManager } from '@dxd/kumo';

  const toastManager = createKumoToastManager();

  function simulateDeployment() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.3) {
          resolve({ name: 'my-worker' });
        } else {
          reject(new Error('Network error'));
        }
      }, 2000);
    });
  }
</script>

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.promise(simulateDeployment(), {
        loading: {
          title: 'Deploying...',
          description: 'Please wait while we deploy your Worker.',
        },
        success: (data) => ({
          title: 'Deployed!',
          description: `Worker "${data.name}" is now live.`,
        }),
        error: (err) => ({
          title: 'Deployment failed',
          description: err.message,
          variant: 'error',
        }),
      })
    }
  >
    Deploy with promise
  </Button>
</Toasty>
