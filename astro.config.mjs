// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: https://buraks1990.github.io/fixcleaning/
// Gebruik je later een eigen domein (bijv. fixcleaning.nl)? Zet dan SITE_URL=https://fixcleaning.nl en BASE_PATH=/
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://buraks1990.github.io',
  base: process.env.BASE_PATH ?? '/fixcleaning',
  trailingSlash: 'always',
});
