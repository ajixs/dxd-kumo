import './app.css';
import ToastDoc from './lib/docs/ToastDoc.svelte';
import { mount } from 'svelte';

mount(ToastDoc, { target: document.getElementById('app') });
