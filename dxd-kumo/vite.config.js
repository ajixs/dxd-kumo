import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { readFileSync } from 'node:fs';
import { parse } from 'svelte/compiler';


/**
 * Dev-only: rewrite named imports from the `@dxd/kumo` barrel into direct
 * component/utility imports. Keeps docs snippets as `import { X } from
 * '@dxd/kumo'` on disk while Vite only loads the modules a demo uses.
 */
function kumoDevSplit() {
  const customDir = path.resolve('src/lib/custom');
  function buildMap() {
    const src = readFileSync(path.join(customDir, 'index.js'), 'utf8');
    const local = new Map();
    for (const m of src.matchAll(/import\s+([\s\S]*?)\s+from\s+['"]([^'"]+)['"]\s*;?/g)) {
      const clause = m[1].trim();
      const file = m[2];
      const defaultName = clause.match(/^([A-Za-z_$][\w$]*)/);
      if (defaultName) local.set(defaultName[1], { file, imported: 'default' });
      const braces = clause.match(/\{([\s\S]*?)\}/);
      if (!braces) continue;
      for (const part of braces[1].split(',')) {
        const mm = part.trim().match(/^([\w$]+)(?:\s+as\s+([\w$]+))?$/);
        if (mm) local.set(mm[2] || mm[1], { file, imported: mm[1] });
      }
    }
    const map = new Map();
    for (const m of src.matchAll(/export\s*\{([\s\S]*?)\}\s*(?:from\s+['"]([^'"]+)['"])?\s*;?/g)) {
      const file = m[2];
      for (const part of m[1].split(',')) {
        const mm = part.trim().match(/^([\w$]+)(?:\s+as\s+([\w$]+))?$/);
        if (!mm) continue;
        const exported = mm[2] || mm[1];
        const original = mm[1];
        if (file) map.set(exported, { file, imported: original });
        else if (local.has(original)) map.set(exported, local.get(original));
      }
    }
    const compounds = {
      Combobox: { file: '../components/combobox.js', imported: 'Combobox' },
      Select: { file: '../components/select.js', imported: 'Select' },
      Autocomplete: { file: '../components/autocomplete.js', imported: 'Autocomplete' },
    };
    for (const [name, entry] of Object.entries(compounds)) {
      if (!map.has(name)) map.set(name, entry);
    }
    return map;
  }
  const map = buildMap();
  return {
    name: 'kumo-dev-split',
    apply: 'serve',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.svelte') || !id.includes('/src/lib/docs/')) return null;
      const ast = parse(code);
      const scripts = [ast.instance, ast.module].filter(Boolean);
      const edits = [];
      for (const script of scripts) {
        for (const node of script.content?.body || []) {
          if (node.type !== 'ImportDeclaration' || node.source.value !== '@dxd/kumo') continue;
          if (!node.specifiers?.length || node.specifiers.some((s) => s.type !== 'ImportSpecifier')) continue;
          const lines = [];
          let ok = true;
          for (const s of node.specifiers) {
            const imported = typeof s.imported === 'string' ? s.imported : (s.imported.name ?? s.imported.value);
            const localName = s.local.name;
            const hit = map.get(imported);
            if (!hit) { ok = false; break; }
            const target = path.resolve(customDir, hit.file);
            let rel = path.relative(path.dirname(id), target).replaceAll('\\', '/');
            if (!rel.startsWith('.')) rel = './' + rel;
            if (hit.imported === 'default') {
              lines.push(`import ${localName} from '${rel}';`);
            } else {
              const alias = localName === hit.imported ? '' : ` as ${localName}`;
              lines.push(`import { ${hit.imported}${alias} } from '${rel}';`);
            }
          }
          if (!ok) continue;
          edits.push({ start: node.start, end: node.end, text: lines.join('\n') });
        }
      }
      if (!edits.length) return null;
      let out = code;
      for (const e of edits.sort((a, b) => b.start - a.start)) {
        out = out.slice(0, e.start) + e.text + out.slice(e.end);
      }
      return { code: out, map: null };
    },
  };
}


/** Dev-only: drop inline source maps to cut transfer size. */
function stripDevSourcemap() {
  return {
    name: 'strip-dev-sourcemap',
    apply: 'serve',
    enforce: 'post',
    transform(code, id) {
      if (process.env.VITEST) return null;
      if (id.includes('/node_modules/')) return null;
      return { code: code + '\n', map: { mappings: '' } };
    },
  };
}

export default defineConfig({
  plugins: [kumoDevSplit(), stripDevSourcemap(), svelte({
    configFile: false,
  }), tailwindcss()],
  resolve: {
    alias: {
      '@dxd/kumo': path.resolve('./src/lib/custom'),
      $docs: path.resolve('./src/lib/docs')
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: ['sv.momoland.my.id'],
    watch: {
      ignored: [
        '**/tests/**',
        '**/visual-results/**',
        '**/KUMO-COMPONENTS.md',
        '**/CHANGELOG.md',
        '**/.build-number',
        '**/.consumer-*/**',
        '**/.visual-fixture-*/**',
        '**/dist/**',
      ],
    },
  },
  optimizeDeps: {
    include: [
      'echarts/core',
      'echarts/charts',
      'echarts/components',
      'echarts/features',
      'echarts/renderers',
      'shiki/core',
      'shiki/engine/javascript',
      'shiki/langs/svelte.mjs',
      'shiki/langs/javascript.mjs',
      'shiki/langs/typescript.mjs',
      'shiki/langs/tsx.mjs',
      'shiki/langs/bash.mjs',
      'shiki/langs/css.mjs',
      'shiki/langs/json.mjs',
      'shiki/themes/github-light.mjs',
      'shiki/themes/vesper.mjs',
    ],
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve('index.html'),
        dashboard: path.resolve('dashboard.html'),
        traffic: path.resolve('traffic.html'),
        deployments: path.resolve('deployments.html'),
        trading: path.resolve('trading.html')
      }
    }
  }
});
