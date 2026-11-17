<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = `export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>
    Count: {count}
  </button>;
}`;
</script>

<CodeHighlighted {code} lang="tsx" />
