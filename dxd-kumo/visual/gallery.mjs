import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const catalog = JSON.parse(readFileSync(new URL('../gallery/catalog.json', import.meta.url)));
export default {
  pages: catalog.map(({slug, label}) => ({
    id: slug, template: slug, density: 'default', label, url: pathToFileURL('dist/gallery/index.html').href + '#/' + slug,
    ready: '.preview h1'
  })),
  async prepare(page, { theme, label }) {
    await page.locator('.intro h1').filter({hasText: label}).waitFor();
    if (theme === 'light') await page.getByRole('button', { name: 'Tema terang' }).click();
    await page.locator('html[data-mode="' + theme + '"]').waitFor();
    await page.mouse.move(0, 0);
  },
  // The five templates share these layout contracts. Changes in the rest of
  // the shell (including the sidebar) are covered by full-page snapshots.
  scope: '.preview',
  rows: 'header, .actions, .filters, .settings .row, .status',
  gutters: '.page, .frame'
};
