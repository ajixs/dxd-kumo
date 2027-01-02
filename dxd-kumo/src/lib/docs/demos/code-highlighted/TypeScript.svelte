<script>
  import { CodeHighlighted } from '@dxd/kumo';

  const code = `interface User {
  id: string;
  name: string;
}

async function fetchUser(id: string): Promise<User> {
  const response = await fetch(\`/api/users/\${id}\`);
  return response.json();
}`;
</script>

<CodeHighlighted {code} lang="ts" />
