import './app.css';
import App from './App.svelte';
import { mount } from 'svelte';

// Terapkan theme tersimpan SEBELUM mount (anti-FOUC + konsisten habis reload).
try {
  const m = localStorage.getItem('kumo-mode');
  if (m === 'light' || m === 'dark') document.documentElement.dataset.mode = m;
} catch {}

mount(App, { target: document.getElementById('app') });
