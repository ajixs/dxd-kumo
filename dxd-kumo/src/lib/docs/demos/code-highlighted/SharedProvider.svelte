<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const tsCode = `const greeting: string = 'Hello, Kumo!';
console.log(greeting);`;
  const shellCode = `# Install Kumo
npm install @dxd/kumo

# Start the development server
npm run dev`;
</script>

<div class="w-full space-y-4">
  <CodeHighlighted code={tsCode} lang="ts" />
  <CodeHighlighted code={shellCode} lang="bash" />
</div>
