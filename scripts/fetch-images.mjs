// Haalt de foto's en logo's van de huidige site op naar public/img/ (alleen als ze nog ontbreken).
// Draait automatisch in de GitHub-workflow. Lokaal: `npm run images`.
import { mkdir, writeFile, access } from 'node:fs/promises';

const SRC = 'https://fixcleaning.nl';
const files = {
  'logo.svg': '/brand/fixcleaning-logo.svg',
  'logo-dark.svg': '/brand/fixcleaning-logo-dark.svg',
  'og.jpg': '/og.jpg',
  'hero-gevel-na.webp': '/_astro/hero-gevel-na.Cr1I-b2G_Z1GCwyv.webp',
  'hero-gevel-voor.webp': '/_astro/hero-gevel-voor.DoM1rOaz_Z1oK8k.webp',
  'bedrijfspand.webp': '/_astro/bedrijfspand.BQ7cIy3I_Z1Do4yY.webp',
  'medewerker-borst.webp': '/_astro/medewerker-borst.Bb3CWrMZ_8B5et.webp',
  'graffiti.webp': '/_astro/graffiti.CM4OA0C5_10JMkb.webp',
  'vve-complex.webp': '/_astro/vve-complex.DYPJoVPH_8x4My.webp',
  'school.webp': '/_astro/school.LeuwUAxl_Z24s4H9.webp',
  'particulier-woning.webp': '/_astro/particulier-woning.Bt4ishox_1YWges.webp',
  'gevelreiniging.webp': '/_astro/gevelreiniging.LipxPbtc_Z1EMOQd.webp',
  'dakpannen.webp': '/_astro/dakpannen.B22FMwZ3_ZKOaec.webp',
  'industrieel.webp': '/_astro/industrieel.B0PQCf3s_15MTlf.webp',
  'zandstralen.webp': '/_astro/zandstralen.D0u2z43t_DMmUQ.webp',
  'impregneren.webp': '/_astro/impregneren.C0BZOPrH_Z2fzhBh.webp',
  'voegwerk.webp': '/_astro/voegwerk.D_iFHyS8_Z1Brdnc.webp',
  'medewerker-rug.webp': '/_astro/medewerker-rug.Ce_aDgge_Z2lMdeS.webp',
};

await mkdir('public/img', { recursive: true });
for (const [name, path] of Object.entries(files)) {
  const target = `public/img/${name}`;
  try { await access(target); continue; } catch {}
  try {
    const res = await fetch(SRC + path);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
    console.log('opgehaald:', name);
  } catch (e) {
    console.warn(`LET OP: ${name} niet opgehaald (${e.message})`);
  }
}
