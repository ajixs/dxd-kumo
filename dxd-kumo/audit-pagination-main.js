import { mount } from 'svelte';
import PaginationDoc from './src/lib/docs/PaginationDoc.svelte';

const app = document.getElementById('app');
mount(PaginationDoc, { target: app });
