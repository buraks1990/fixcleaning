// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Live op het eigen domein https://fixcleaning.nl (GitHub Pages met eigen domein), dus geen submap.
// Weer in een submap publiceren (bijv. buraks1990.github.io/fixcleaning)? Zet BASE_PATH=/fixcleaning.
const BASE = (process.env.BASE_PATH ?? '').replace(/\/$/, '');

// De pagina's gebruiken links als "/diensten/". Op GitHub Pages staat de site in een submap,
// dus na het bouwen zetten we die submap voor alle interne links, afbeeldingen en lettertypes.
function basisPad() {
  const fix = (s) =>
    s
      .replace(/\b(href|src|action|poster)="\/(?!\/)/g, `$1="${BASE}/`)
      .replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${BASE}/`)}"`)
      .replace(/url\(\/(?!\/)/g, `url(${BASE}/`)
      .replace(/(content="\d+;\s*url=)\/(?!\/)/gi, `$1${BASE}/`)
      .replace(/`\/(en\/)?offerte\/bedankt\/`/g, (_, en) => `\`${BASE}/${en || ''}offerte/bedankt/\``);
  async function walk(dir) {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (/\.(html|css)$/.test(e.name)) await writeFile(p, fix(await readFile(p, 'utf8')));
    }
  }
  return {
    name: 'basis-pad',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (BASE) await walk(fileURLToPath(dir));
      },
    },
  };
}

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://fixcleaning.nl',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  compressHTML: false,
  integrations: [basisPad()],
  // Oude webadressen doorsturen naar de nieuwe
  redirects: {
    '/diensten/zonnepanelen-reinigen/': '/diensten/zonnepanelen-reiniging/',
    '/diensten/dakpannen-reinigen/': '/diensten/dakpannen-reiniging/',
    '/diensten/drone-bewassing/': '/diensten/drone-reiniging/',
  },
});
