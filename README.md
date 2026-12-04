# Fix Cleaning – website

Website voor Fix Cleaning (glasbewassing, gevelreiniging en gebouwonderhoud), gebouwd met [Astro](https://astro.build).

## Publiceren
Elke push naar `main` bouwt de site en zet hem op GitHub Pages (zie `.github/workflows/deploy.yml`).
Eénmalig instellen: **Settings → Pages → Source: GitHub Actions**.

Adres: https://buraks1990.github.io/fixcleaning/

## Aanpassen
- Teksten, diensten, doelgroepen en contactgegevens: `src/data/site.ts`
- Kleuren en opmaak: `src/styles/global.css`
- Foto's: `public/img/` (worden bij de eerste build van fixcleaning.nl opgehaald als ze ontbreken)

## Eigen domein
Wil je de site op een eigen domein (bijv. fixcleaning.nl)? Voeg in de workflow bij de build-stap
`env: { SITE_URL: https://fixcleaning.nl, BASE_PATH: / }` toe, zet het domein in Settings → Pages en voeg een `public/CNAME` toe.

## Lokaal
```bash
npm install
npm run images
npm run dev
```
