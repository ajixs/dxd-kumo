<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = `import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>
    Count: {count}
  </button>;
}`;
</script>

<CodeHighlighted {code} lang="tsx" />
