import svelte from 'eslint-plugin-svelte';

export default [
  ...svelte.configs['flat/recommended'],
  {
    rules: {
      'svelte/no-reactive-literals': 'off',
    },
  },
  {
    languageOptions: {
      globals: {
        process: 'readonly',
        console: 'readonly',
        window: 'readonly',
        document: 'readonly',
      },
    },
  },
];
