import './app.css';
import DashboardStandalone from './lib/docs/DashboardStandalone.svelte';
import { mount } from 'svelte';

// Apply the stored theme before mount so the standalone pages match the
// documentation site instead of flashing a light screen.
try {
  const mode = localStorage.getItem('kumo-mode');
  if (mode === 'light' || mode === 'dark') document.documentElement.dataset.mode = mode;
} catch {}

const view = document.body.dataset.page || 'overview';
mount(DashboardStandalone, { target: document.getElementById('app'), props: { view } });
