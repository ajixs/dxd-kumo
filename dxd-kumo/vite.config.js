import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [svelte({
    configFile: false,
  }), tailwindcss()],
  resolve: {
    alias: {
      '@dxd/kumo': path.resolve('./src/lib/custom'),
      $docs: path.resolve('./src/lib/docs')
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: ['sv.momoland.my.id']
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve('index.html'),
        dashboard: path.resolve('dashboard.html'),
        traffic: path.resolve('traffic.html'),
        deployments: path.resolve('deployments.html'),
        trading: path.resolve('trading.html')
      }
    }
  }
});
