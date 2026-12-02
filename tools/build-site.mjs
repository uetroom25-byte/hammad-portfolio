// Copy the files the live site needs into public/, the folder Vercel (and most static hosts) serve.
// Source files, tools and reference media stay out of the deployment.
// Run via `npm run build`, which builds styles.css first.
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public');

const FILES = ['index.html', 'styles.css', 'script.js', 'loader.js', 'wheel.js', 'favicon.ico'];
const SKIP_ASSETS = new Set([          // originals the site's images were made from; not loaded by the page
  'cars.png',
  'a_wide_high_contrast_black_and_white_manga_ink_il.png',
]);

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const f of FILES) {
  if (!existsSync(join(root, f))) throw new Error(`missing ${f}`);
  cpSync(join(root, f), join(out, f));
}
cpSync(join(root, 'assets'), join(out, 'assets'), {
  recursive: true,
  filter: src => !SKIP_ASSETS.has(src.split(/[\\/]/).pop()),
});
console.log('site copied to public/');
