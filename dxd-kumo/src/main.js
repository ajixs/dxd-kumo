import './app.css';
import App from './App.svelte';
import { mount } from 'svelte';

// Apply the stored theme BEFORE mount (anti-FOUC + consistent after reload).
try {
  const m = localStorage.getItem('kumo-mode');
  if (m === 'light' || m === 'dark') document.documentElement.dataset.mode = m;
} catch {}

mount(App, { target: document.getElementById('app') });
