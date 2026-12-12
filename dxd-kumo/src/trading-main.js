import './app.css';
import TradingDashboard from './lib/docs/TradingDashboard.svelte';
import { mount } from 'svelte';

// A trading desk is dark by default because price marks need separation from
// the canvas during long sessions. A stored choice from the docs still wins.
try {
  const mode = localStorage.getItem('kumo-mode');
  document.documentElement.dataset.mode = mode === 'light' ? 'light' : 'dark';
} catch {
  document.documentElement.dataset.mode = 'dark';
}

mount(TradingDashboard, { target: document.getElementById('app') });
