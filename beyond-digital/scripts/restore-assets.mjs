import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
await mkdir(new URL('public/images/', root), { recursive: true });
for (const name of ['disasterlens-hero.jpg', 'disasterlens-radar.jpg']) {
  const encoded = await readFile(new URL(`assets/${name}.b64`, root), 'utf8');
  await writeFile(new URL(`public/images/${name}`, root), Buffer.from(encoded.trim(), 'base64'));
}
