import CodeRoot from './Code.svelte';
import CodeBlock from './CodeBlock.svelte';

const Code = Object.assign(CodeRoot, { Block: CodeBlock });

export default Code;
export { CodeRoot, CodeBlock };
